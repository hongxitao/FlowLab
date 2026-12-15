import {edit} from './model.js'
import {modules,waterAt,portRates,presets,surfaces,defaultsWater,network,levels,suggest} from './water.js'
import {levelView,waterColors as colors} from './levelView.js'
const units={warnCm:'预警距离 / cm',uDiameter:'U 管内径 / cm',retention:'保水堰高 / cm',mouth:'U 管口高 / cm',boxArea:'单盒面积 / cm²',seconds:'试验时长 / s',flow:'泵流量 / L/h',capturePct:'截留率 / %',cutoff:'停泵水深 / cm',stopAt:'停电 / s',restartAt:'来电 / s',base:'主缸底标高 / cm',sumpArea:'底滤面积 / cm²',sumpHeight:'底滤缸高 / cm',sumpLevel:'底滤水深 / cm',diameter:'下水内径 / cm',width:'堰宽 / cm',crest:'堰顶高度 / cm',returnDiameter:'回水内径 / cm',breakLevel:'破虹吸高度 / cm',area:'有效面积 / cm²'}
const notes={
 hob:'主缸抽水至挂盒，经堰口回流。标高从主缸底部起算。',
 tray:'泵提水至周转箱，过堰重力回水。可展开为多仓水路。',
 rearbox:'附加背滤仓，主缸过堰，仓内泵回水。精细隔板请选三仓背滤模板。',
 sidebox:'附加侧滤仓，主缸过堰，仓内泵回水。精细隔板请选侧滤模板。',
 loop:'按进水口流量等量吸水、回水。截留率按每次通过虚拟过滤器计算。无需建立外置过滤器。',
 ports:'直接采用当前进水口和出水口的各自流量。吸口中心露出水面时停止排水。请在对象属性修改流量。',
 rear:'采用标准背滤板尺寸和全截面串联滤材阻力。泵流量留空时跟随回水口。改过隔板拓扑或旁通时请转自定义。',
 sump:'主缸经溢流堰排入下方的等效底滤仓。停电后回水管会倒流，回水内径填 0 可模拟止回阀。',
 backpack:'内外盒由 U 管连通，任一端露出即断虹吸。两盒底位于初始水面下 15 cm，保水堰与管口高度从盒底量起。',
 siphon:'模拟一根已灌水的满管虹吸。吸入口露出即失去虹吸，来电不会自动灌水。未模拟背包内的保水盒与积气。',
 custom:'按下方 JSON 定义水仓与连接。水深相对各仓底部，底标高共用零点。未绑定的三维水口不参与水量计算。'
}
const linkNames={fill:'注水',drain:'排水',pump:'回水泵',loop:'虚拟循环',siphon:'虹吸',backflow:'停泵倒流',opening:'过水孔',weir:'溢流堰'}
function risk(e){return !['stop','restart'].includes(e.kind)}
function summary(r){
 const names=new Map(r.tanks.map(t=>[t.id,t.name]))
 return [...new Set([...r.events,...r.alerts].filter(risk).map(e=>(names.get(e.id)||'')+e.label))].join('、')
}
export function waterPanel(scene,{view,workerURL,esc,download,apply,initial,playState,exit}){
 const $=k=>document.getElementById(k)
 const options=(list,v)=>Object.entries(list).map(([key,name])=>'<option value="'+key+'" '+(v===key?'selected':'')+'>'+name+'</option>').join('')
 const target=initial&&Object.hasOwn(presets,initial)?initial:scene.water?.preset||suggest(scene)
 const source=k=>{
   const base=defaultsWater(scene,k)
   if(scene.water?.preset!==k)return base
   delete base.stopAt;delete base.restartAt
   return {...base,...scene.water}
 }
 let additions=[]
 let w=source(target),r=null,play,viewer,toggle,reset,summaryText="",previousMode=null
 const trialFlow=Number(new URLSearchParams(location.search).get('waterFlow'))
 if(initial&&trialFlow>0&&trialFlow<=1e7&&['loop','rear','siphon','sump','backpack'].includes(target))w.flow=trialFlow
 const panel=$('wlSetup'),out=$('wlOutput')
 panel.innerHTML='<h4>水位与断电测试<button id="wlCollapse">收起</button></h4><label>水路方案<select id="wlMode">'+options({off:'关闭水量模型',...presets},target)+'</select></label><div id="wlFields"></div><p id="wlError" role="alert"></p><details><summary>三维水面与保存</summary><label>流场水面<select id="wlSurface">'+options(surfaces,scene.settings.surface||'auto')+'</select></label><button id="wlApply">应用到项目</button><p>试调不改变原项目。联算时自动补齐矩形缸缺少的水口。小幅自由面只支持独立水位预览。</p></details>'
 $('wlCollapse').onclick=()=>$('left').classList.remove('open')
 $('wlApply').onclick=()=>{
   try{
     const value=read()
     if(value&&($('wlSurface').value==='wave'||$('wlSurface').value==='auto'&&scene.settings.motion!=='none'))value.coupled=value.particles=false
     const warnings=value?summary(levels(edit(scene,{ops:additions,water:value,settings:{surface:$('wlSurface').value}}),value)):''
     apply(value,$('wlSurface').value,warnings,additions)
   }catch(e){$('wlError').textContent=e.message}
 }
 let solver,trial,lastFrame
 const pause=()=>{cancelAnimationFrame(play);play=null;playState(false);solver?.postMessage({run:false})}
 const stop=()=>{
   solver?.terminate();solver=null;pause();lastFrame=null
   view.flow.visible=false
   if(view.debris)view.debris.visible=false
   $('stats').textContent='水位预览 · 播放时可联算流场'
   $('grid').textContent='水位测试'
 }
 const clear=()=>{
   stop();viewer?.dispose();viewer=null;reset=toggle=null
   $('wlRange').oninput=null;$('wlWarnings').hidden=true
   $('wlInfo').textContent=''
   view.staticWater.visible=true
   $('timer').textContent='0.00 s';$('wlRange').value=0
   for(const id of ['wlLabels','wlBack','wlDetail','wlRange','play','restart'])$(id).disabled=true
   view.draw()
 }
 const fmt=n=>Number(n.toFixed(2))
 function read(){
   if($('wlMode').value==='off')return null
   const x={...w}
   for(const input of $('wlFields').querySelectorAll('input')){
     const key=input.dataset.k
     if(input.type==='checkbox')x[key]=input.checked
     else if(input.value===''){
       if(!['flow','stopAt','restartAt','area','cutoff'].includes(key))throw Error('请填写'+units[key])
       delete x[key]
     }else x[key]=+input.value
   }
   if($('wlJSON')){
     const n=JSON.parse($('wlJSON').value)
     x.tanks=n.tanks;x.links=n.links
   }
   if(x.particles)x.coupled=true
   return x
 }
 function fields(){
   clear()
   const k=w.preset,remote=['sump','siphon','backpack'].includes(k)
   if(k==='off'){
     summaryText=''
     $('wlFields').innerHTML=''
     $('wlOutput').innerHTML='<p>保留原有三维进出水平衡规则。自动模式仅在容器运动时启用小幅自由面。可在上方独立切换三维水面模型。</p>'
     return
   }
   const box=modules.includes(k)
   const keys=['seconds']
   if(box)keys.push('flow','cutoff','base','sumpArea','sumpHeight','sumpLevel','diameter','crest','width','capturePct')
   if(k==='ports')keys.push('area')
   if(['rear','loop','sump','siphon','backpack'].includes(k))keys.push('flow')
   if(k==='loop')keys.push('capturePct')
   if(remote||k==='rear')keys.push('cutoff')
   if(k!=='ports')keys.push('stopAt','restartAt')
   if(remote)keys.push('base','sumpArea','sumpHeight','sumpLevel','diameter',...(k!=='siphon'?['width']:[]),'crest','returnDiameter','breakLevel')
   if(k==='backpack')keys.push('uDiameter','boxArea','retention','mouth')
   keys.push('warnCm');w.warnCm??=1
   const placeholders={flow:scene.objects.find(o=>o.type==='inlet'&&!o.disabled)?.flow??1500,cutoff:scene.objects.find(o=>o.type==='outlet'&&!o.disabled)?.position[1],stopAt:'不停电',restartAt:'不恢复',area:'按容器计算'}
   $('wlFields').innerHTML='<div class="wlGrid">'+keys.map(key=>'<label>'+(key==='crest'&&k==='siphon'?'吸口高度 / cm':box?({base:'仓底标高 / cm',diameter:'过水内径 / cm'}[key]||units[key].replace('底滤','滤仓')):units[key])+'<input type="number" min="0" step="any" data-k="'+key+'" value="'+esc(w[key]??'')+'" placeholder="'+(placeholders[key]??'')+'"></label>').join('')+'</div>'+
     '<label class="wlPrime"><input data-k="coupled" type="checkbox" '+((w.coupled??true)?'checked':'')+'>同步求解三维流场</label>'+
     '<label class="wlPrime"><input data-k="particles" type="checkbox" '+(w.particles?'checked':'')+'>随流场追踪鱼便</label>'+
     (['siphon','backpack'].includes(k)?'<label class="wlPrime"><input data-k="primed" type="checkbox" '+(w.primed?'checked':'')+'>已灌水引虹吸</label>':'')+
     (k==='custom'?'<textarea id="wlJSON" aria-label="水路 JSON">'+esc(JSON.stringify({tanks:w.tanks,links:w.links},null,2))+'</textarea>':'')+
     '<div class="wlActions"><button class="green" id="wlRun">开始测试</button>'+
     (k!=='ports'?'<button id="wlOutage">模拟停电与来电</button>':'')+'</div>'+
     '<details><summary>模型说明与自定义</summary><p>'+notes[k]+'</p><p>预警距离以缸沿和停泵水深为基准。填 0 关闭提前预警，实际故障仍会提示。</p>'+
     (k!=='custom'?'<button id="wlExpand">转为自定义水路</button>':'')+'</details>'
   $('wlRun').onclick=()=>{
     draw(true)
     if(viewer&&innerWidth<=900)$('left').classList.remove('open')
   }
   if($('wlOutage'))$('wlOutage').onclick=()=>{
     const input=k=>panel.querySelector('[data-k="'+k+'"]')
     const length=+input('seconds').value
     if(input('stopAt').value===''||+input('stopAt').value>=length)input('stopAt').value=+Math.min(20,length*.25).toFixed(3)
     const at=+input('stopAt').value
     if(+input('restartAt').value<=at||+input('restartAt').value>=length)input('restartAt').value=+Math.min(at+35,(length+at)/2).toFixed(3)
     $('wlRun').click()
   }
   $('wlFields').oninput=e=>{
     const key=e.target.dataset.k
     if(key==='particles'&&e.target.checked)panel.querySelector('[data-k="coupled"]').checked=true
     if(key==='coupled'&&!e.target.checked)panel.querySelector('[data-k="particles"]').checked=false
     stop()
     out.classList.add('stale')
     $('wlError').textContent='参数已改变，点击「开始测试」更新结果'
     if($('wlExport'))$('wlExport').disabled=true
   }
   if($('wlExpand'))$('wlExpand').onclick=()=>{
     try{
       const x=read()
       const expanded=edit(scene,{water:x,settings:{surface:'fixed'}})
       additions=expanded.objects.slice(scene.objects.length).map(object=>({op:'add',object}))
       w={preset:'custom',coupled:x.coupled,particles:x.particles,seconds:x.seconds,warnCm:x.warnCm,stopAt:x.stopAt,restartAt:x.restartAt,...network(expanded,x)}
       $('wlMode').value='custom';fields()
     }catch(e){$('wlError').textContent=e.message}
   }
   draw()
 }
 function draw(autoplay=false){
   clear();$('wlError').textContent=''
   summaryText=''
   out.classList.remove('stale')
   let config
   try{
     config=read()
     trial=edit(scene,{ops:additions,water:config,settings:{surface:'fixed'}})
     r=levels(trial,config,false,config.coupled?Math.max(.1,config.seconds/12000):Infinity)
   }catch(e){out.textContent=$('wlError').textContent=e.message;return}
   const {tanks,links,frames,seconds}=r
   if($('wlOutage'))$('wlOutage').hidden=!links.some(q=>['pump','loop','backflow'].includes(q.type))
   const events=[...r.alerts,...r.events].sort((a,b)=>a.time-b.time)
   const early=e=>e.kind==='high'||e.kind==='low'
   const color=i=>colors[i%colors.length]
   const tx=t=>31+264*t/seconds,h=Math.max(...tanks.map(t=>t.height)),ty=y=>115-105*y/h
   const xy=(f,i)=>tx(f.time).toFixed(3)+','+ty(f.depth[i]).toFixed(3)
   const names=new Map(tanks.map(t=>[t.id,t.name]))
   const eventName=e=>names.get(e.id)??new Map([['power',''],['pump','回水泵'],['down','下水'],['bridge','U 管']]).get(e.id)??e.id
   const eventText=e=>esc([eventName(e),e.label].filter(Boolean).join(' '))
   const button=(id,name)=>'<button type="button" id="'+id+'">'+name+'</button>'
   summaryText=summary(r)
   out.innerHTML='<div class="wlHeading">水位测试<span id="wlState"></span></div>'+
     '<div class="wlStats"><div><small>累计溢水</small><b id="wlSpill"></b></div><div><small>当前水量</small><b id="wlTotal"></b></div></div>'+
     '<div class="wlGraph"><div class="wlHeading">各仓水深 / cm <span>点击曲线区跳转 · 时间 / s</span></div>'+
     '<svg id="wlChart" viewBox="0 0 319 140" preserveAspectRatio="none" role="img" aria-label="各仓水深随时间变化">'+
     [0,.25,.5,.75,1].map(v=>'<path d="M31 '+ty(v*h)+'h264" stroke="#dfe7ea"/><text x="24" y="'+(ty(v*h)+4)+'" text-anchor="end">'+fmt(v*h)+'</text><text x="'+tx(v*seconds)+'" y="133" text-anchor="middle">'+fmt(seconds*v)+'</text>').join('')+
     events.map(e=>'<path d="M'+tx(e.time)+' 9V115" stroke="'+(risk(e)?'#e4784e':'#9cabb8')+'" stroke-dasharray="4 4"/>').join('')+
     tanks.map((t,i)=>'<polyline stroke="'+color(i)+'" fill="none" stroke-width="2" points="'+frames.map(f=>xy(f,i)).join(' ')+'"/>').join('')+
     '<path id="wlCursor" d="M0 8V115" stroke="#172c3a"/>'+tanks.map((t,i)=>'<circle fill="'+color(i)+'" r="3.5" stroke="white"/>').join('')+'</svg></div>'+
     '<div class="wlReadings"><div class="wlHeading">实时水深<span>点击水仓高亮</span></div><div id="wlDepth">'+tanks.map((t,i)=>
       '<button type="button" data-index="'+i+'" style="--c:'+color(i)+'"><b>'+esc(t.name)+'</b><strong></strong><small>最低 '+fmt(t.min)+' · 最高 '+fmt(t.max)+'</small></button>').join('')+'</div>'+
     '<div class="wlHeading">全程事件<span>点击定位</span></div><div class="wlEvents">'+(events.length?events.map(e=>'<button type="button" class="'+(early(e)?'early':risk(e)?'risk':'')+'" data-kind="'+e.kind+'" data-at="'+e.time+'"><b>'+fmt(e.time)+' s</b> '+eventText(e)+'</button>').join(''):'试算期内未触发事件')+'</div>'+
     '<div id="wlPorts"></div><details><summary>水路流量与水量收支</summary><div id="wlFlow"></div><p>全程溢水 '+fmt(r.spillL)+' L · 外部注入 '+fmt(r.addedL)+' L · 排出 '+fmt(r.removedL)+' L · 收支误差 '+r.balanceErrorL.toExponential(1)+' L</p></details>'+
     button('wlExport','导出水位报告 JSON')+
     '<p class="wlHelp">按等截面计算水深，忽略造景排水体积。吸口露出后按保护停泵处理。联算使用分仓流量驱动三维网格，跳转只预览水位，继续播放会从头补算。外仓内不追踪鱼便。'+(scene.hydraulics?'泵曲线静扬程为水位差之外的附加扬程。':'固定流量请填实际工作值。')+'</p></div>'
   const slider=$('wlRange'),chart=$('wlChart'),dots=chart.querySelectorAll('circle'),lines=chart.querySelectorAll('polyline')
   const cards=out.querySelectorAll('[data-index]'),badges=out.querySelectorAll('[data-at]')
   let focus=-1,time=0,labels=true,fromStart=false
   function pick(i){
     focus=i===focus?-1:i

     cards.forEach((c,j)=>{
       c.setAttribute('aria-pressed',focus===j)
       lines[j].style.opacity=focus===-1||focus===j?'1':'.2'
       lines[j].style.strokeWidth=focus===j?'3':'2'
     })
     seek(time)
   }
   viewer=levelView(view,trial,r,pick)
   view.staticWater.visible=false
   for(const id of ['wlLabels','wlBack','wlDetail','wlRange','play','restart'])$(id).disabled=false
   slider.max=seconds
   if(previousMode!==config.preset&&(initial||viewer.schematic||previousMode))viewer.angle('iso')
   previousMode=config.preset
   $('wlBack').onclick=()=>viewer.angle('rear')
   $('wlInfo').textContent=(viewer.schematic?'等效仓示意 · ':'')+'水深 cm'

   $('wlDetail').title='放大选中的水仓，点击立体恢复'
   $('wlDetail').onclick=()=>viewer.detail()
   $('wlLabels').onclick=()=>{
     labels=!labels;viewer.labels(labels);$('wlLabels').setAttribute('aria-pressed',labels)
   }
   $('wlLabels').setAttribute('aria-pressed','true')
   cards.forEach((c,i)=>c.onclick=()=>pick(i))
   $('wlFlow').innerHTML=links.map(q=>'<div class="line">'+esc((names.get(q.from)||'外部')+' → '+(names.get(q.to)||'外部')+' · '+linkNames[q.type])+'<b></b></div>').join('')
   const flowText=$('wlFlow').querySelectorAll('b')
   function seek(value){
     fromStart=false
     time=Math.min(seconds,Math.max(0,value));slider.value=time
     // Interpolate depth between recorded states. Keep flows piecewise
     // constant to avoid turning a pump on before its restart event.
     const f=waterAt(r,time)
     $('wlSpill').textContent=fmt(f.spillL)+' L'
     if(!solver)$('wlInfo').textContent=config.coupled?'水位预览 · 播放时联算':'分仓水位 · cm'
     $('timer').textContent=time.toFixed(2)+' / '+seconds+' s'
     $('wlTotal').textContent=fmt(f.depth.reduce((sum,d,i)=>sum+d*tanks[i].area,0)/1000)+' L'
     $('wlCursor').setAttribute('transform','translate('+tx(time)+',0)')
     cards.forEach((card,i)=>{
       card.querySelector('strong').textContent=f.depth[i].toFixed(2)+' cm'
       dots[i].setAttribute('cx',tx(time));dots[i].setAttribute('cy',ty(f.depth[i]))
     })
     flowText.forEach((el,i)=>el.textContent=fmt(f.flow[i])+' L/h')
     const portText=Array.from(portRates(links,f.flow),([id,rate])=>esc(trial.objects.find(o=>o.id===id)?.name||id)+' '+fmt(rate)).join(' · ')
     $('wlPorts').innerHTML=portText?'<p>'+portText+' L/h<br>负值表示倒流 · 青色泵送，橙色过水，红色反向</p>':''
     const event=events.findLast(e=>e.time<=time+1e-8)
     badges.forEach((b,i)=>b.classList.toggle('current',events[i]===event))
     const status=liveWarnings(r,f,f.flow)
     const panel=$('wlWarnings')
     const text=status.messages.join(' · ')
     if(panel.textContent!==text)panel.textContent=text
     panel.hidden=!text;panel.classList.toggle('critical',status.critical)
     $('wlState').textContent=status.off?'已停电':status.critical?'故障':text?'水位预警':'运行中'
     $('wlState').classList.toggle('warn',!!text)
     viewer.update(f,focus,status.warned)
   }
   slider.oninput=()=>{stop();seek(+slider.value)}
   reset=()=>{stop();seek(0)}
   function move(e){
     const box=chart.getBoundingClientRect()
     stop();seek(((e.clientX-box.left)/box.width*319-31)/264*seconds)
   }
   chart.onpointerdown=e=>{chart.setPointerCapture(e.pointerId);move(e)}
   chart.onpointermove=e=>{if(chart.hasPointerCapture(e.pointerId))move(e)}
   for(const b of badges)b.onclick=()=>{stop();seek(+b.dataset.at)}
   toggle=()=>{
     if(play){pause();return}
     if(out.classList.contains('stale')){draw(true);return}
     if(fromStart||time>=seconds-1e-8)seek(0)
     playState(true)
     if(config.coupled){
       play=-1
       const speed=parseFloat($('speed').value)
       if(solver){solver.postMessage({run:true,speed});return}
       const own=solver=new Worker(workerURL),target=time
       let meta,pending
       const fail=msg=>{if(own!==solver)return;stop();$('wlError').textContent=msg}
       own.onerror=e=>fail(e.message)
       own.onmessage=({data:m})=>{
         if(own!==solver)return
         if(m.error)return fail(m.error)
         if(m.meta){meta=m.meta;return}
         if(!pending)requestAnimationFrame(()=>{
           const frame=pending;pending=null
           if(own===solver){if(frame.frame)own.postMessage({ack:frame.frame});render(frame)}
         })
         pending={...m,meta}
       }
       function render({report:q,data,meta,done}){
         if(q.time<target-1e-7){
           $('wlInfo').textContent='补算流场 '+fmt(q.time)+' / '+fmt(target)+' s'
           return
         }
         if(done&&target&&q.time<seconds-1e-8&&play)own.postMessage({run:true,speed:parseFloat($('speed').value)})
         lastFrame=q
         const waste=q.liveWaste
         view.deferDraw=true
         try{
           seek(q.time)
           view.flow.visible=true
           view.frame(meta,data,q,done)
           if(waste){view.waste(waste);view.debris.visible=true}
         }finally{view.deferDraw=false}
         view.draw()
         $('wlInfo').textContent='三维联算 · '+q.grid.join(' × ')+' · '+fmt(q.meanCms)+' cm/s'
         $('stats').textContent=q.ports.map(p=>(trial.objects.find(o=>o.id===p.id)?.name||p.id)+' '+fmt(p.flow)+' L/h').join(' · ')
         $('grid').textContent=waste?'悬浮 '+waste.results.moving+' · 沉底 '+waste.results.settled+' · 截留 '+waste.results.captured+' · 离域 '+waste.results.exited:'负值表示倒流'
         if(q.time>=seconds-1e-8){solver.terminate();solver=null;play=null;playState(false)}
       }
       own.postMessage({scene:trial,run:true,speed,until:target||0})
       return
     }
     let last=performance.now()
     function tick(now){
       const dt=Math.min(.2,Math.max(0,now-last)/1000)
       last=now;seek(time+dt*parseFloat($('speed').value))
       if(time>=seconds)stop()
       else play=requestAnimationFrame(tick)
     }
     play=requestAnimationFrame(tick)
   }
   $('wlExport').onclick=()=>download(scene.name+'-水位.json',JSON.stringify({water:config,...r,coupling:lastFrame?.coupling},null,2))
   seek(autoplay?0:events.find(e=>e.kind==='dry'||e.kind==='break')?.time??events.find(risk)?.time??0)
   fromStart=time>0
   if(autoplay)toggle()
 }
 $('wlMode').onchange=()=>{
   stop();$('wlError').textContent='';$('wlOutput').classList.remove('stale')
   const k=$('wlMode').value
   additions=[];w=k==='off'?{preset:k}:source(k);fields()
 }
 fields()
 $('wlExit').onclick=exit
 return {toggle:()=>toggle?.(),reset:()=>reset?.(),pause,speed:()=>{if(play)solver?.postMessage({run:true,speed:parseFloat($('speed').value)})},dispose(){
   clear()
   for(const id of ['wlExit','wlBack','wlDetail','wlLabels'])$(id).onclick=null
   $('play').disabled=$('restart').disabled=false
   panel.replaceChildren();out.replaceChildren()
   return summaryText
 }}
}

// Evaluate active conditions separately from the event log. A later power
// event does not re-prime a failed siphon or erase water already spilled.
export function liveWarnings(r,f,flow){
 const occurred=r.events.filter(e=>e.time<=f.time+1e-8)
 const faults=new Map(),warned=new Set(),danger=new Set(),warnings=new Set()
 let off=false
 for(const e of occurred){
   if(e.kind==='stop')off=true
   else if(e.kind==='restart'){
     off=false
     for(const q of r.links)if(['pump','loop'].includes(q.type))faults.delete(q.id)
   }else if(e.kind==='spill'){
     const i=r.tanks.findIndex(t=>t.id===e.id),t=r.tanks[i]
     danger.add(t.name+(f.depth[i]>=t.height-1e-6?'溢水':'曾溢水'))
   }else faults.set(e.id,e)
 }
 for(const [i,t] of r.tanks.entries()){
   if(r.warnCm&&t.height-f.depth[i]<=r.warnCm+1e-8&&!occurred.some(e=>e.kind==='spill'&&e.id===t.id)){
     warnings.add(t.name+'高水位，距缸沿 '+Math.max(0,t.height-f.depth[i]).toFixed(2)+' cm')
     warned.add(t.id)
   }
 }
 for(const [j,q] of r.links.entries()){
   const i=r.tanks.findIndex(t=>t.id===q.from),t=r.tanks[i]
   if(!t)continue
   const fault=faults.get(q.id)
   if(fault){
     if(fault.kind==='stall'&&(off||flow[j]>0))continue
     if(fault.kind==='dry'&&q.type==='drain'&&flow[j]>0)continue
     danger.add((q.wetBoth?(q.id==='bridge'?'U 管':q.id):t.name)+' · '+fault.label)
   }else if(['drain','loop','pump'].includes(q.type)&&q.flow&&r.warnCm&&f.depth[i]-(q.cutoff??0)<=r.warnCm+1e-8){
     warnings.add(t.name+'低水位，距吸口 '+Math.max(0,f.depth[i]-(q.cutoff??0)).toFixed(2)+' cm')
     warned.add(t.id)
   }
 }
 return {off,warned,critical:danger.size>0,messages:[...danger,...warnings]}
}
