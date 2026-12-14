import {presets,surfaces,defaultsWater,network,levels,suggest} from './water.js'
import {levelView,waterColors as colors} from './levelView.js'
const units={uDiameter:'U 管内径 / cm',retention:'保水堰高 / cm',mouth:'U 管口高 / cm',boxArea:'单盒面积 / cm²',seconds:'试验时长 / s',flow:'泵流量 / L/h',capturePct:'截留率 / %',cutoff:'停泵水深 / cm',stopAt:'停电 / s',restartAt:'来电 / s',base:'主缸底标高 / cm',sumpArea:'底滤面积 / cm²',sumpHeight:'底滤缸高 / cm',sumpLevel:'底滤水深 / cm',diameter:'下水内径 / cm',width:'堰宽 / cm',crest:'堰顶高度 / cm',returnDiameter:'回水内径 / cm',breakLevel:'破虹吸高度 / cm',area:'有效面积 / cm²'}
const notes={
 loop:'按进水口流量等量吸水、回水。截留率按每次通过虚拟过滤器计算。无需建立外置过滤器。',
 ports:'直接采用当前进水口和出水口的各自流量。吸口中心露出水面时停止排水。请在对象属性修改流量。',
 rear:'采用标准背滤板尺寸和全截面串联滤材阻力。泵流量留空时跟随回水口。改过隔板拓扑或旁通时请转自定义。',
 sump:'主缸经溢流堰排入下方的等效底滤仓。停电后回水管会倒流，回水内径填 0 可模拟止回阀。',
 backpack:'内外盒由 U 管连通，任一端露出即断虹吸。两盒底位于初始水面下 15 cm，保水堰与管口高度从盒底量起。',
 siphon:'模拟一根已灌水的满管虹吸。吸入口露出即失去虹吸，来电不会自动灌水。未模拟背包内的保水盒与积气。',
 custom:'按下方 JSON 定义水仓与连接。水深相对各仓底部，底标高共用零点。未绑定的三维水口不参与水量计算。'
}
const linkNames={fill:'注水',drain:'排水',pump:'回水泵',loop:'虚拟循环',siphon:'虹吸',backflow:'停泵倒流',opening:'过水孔',weir:'溢流堰'}
export function waterPanel(scene,{view,dialog,esc,download,apply,initial}){
 const $=k=>document.getElementById(k)
 const options=(list,v)=>Object.entries(list).map(([key,name])=>'<option value="'+key+'" '+(v===key?'selected':'')+'>'+name+'</option>').join('')
 const target=initial&&Object.hasOwn(presets,initial)?initial:scene.water?.preset||suggest(scene)
 const source=k=>{
   const base=defaultsWater(scene,k)
   if(scene.water?.preset!==k)return base
   delete base.stopAt;delete base.restartAt
   return {...base,...scene.water}
 }
 let w=source(target),r=null,play,viewer
 const trialFlow=Number(new URLSearchParams(location.search).get('waterFlow'))
 if(initial&&trialFlow>0&&trialFlow<=1e7&&['loop','rear','siphon','sump','backpack'].includes(target))w.flow=trialFlow
 dialog('水位与管路','<div id="waterLab"><div class="wlSetup"><h4>试验参数</h4><label>三维水面<select id="wlSurface">'+options(surfaces,scene.settings.surface||'auto')+'</select></label><label>水量模型<select id="wlMode">'+options({off:'关闭 · 原有水流模式',...presets},target)+'</select></label><div id="wlFields"></div></div><div id="wlOutput"></div></div>','应用到项目',()=>{
   const value=read()
   if(value)levels(scene,value)
   apply(value,$('wlSurface').value)
 })
 const stop=()=>{cancelAnimationFrame(play);play=null;if($('wlPlay'))$('wlPlay').textContent='播放'}
 const clear=()=>{stop();viewer?.dispose();viewer=null}
 $('dialog').addEventListener('close',clear,{once:true})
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
   return x
 }
 function fields(){
   clear()
   const k=w.preset,remote=['sump','siphon','backpack'].includes(k)
   if(k==='off'){
     $('wlFields').innerHTML=''
     $('wlOutput').innerHTML='<p>保留原有三维进出水平衡规则。自动模式仅在容器运动时启用小幅自由面。可在上方独立切换三维水面模型。</p>'
     return
   }
   const keys=['seconds']
   if(k==='ports')keys.push('area')
   if(['rear','loop','sump','siphon','backpack'].includes(k))keys.push('flow')
   if(k==='loop')keys.push('capturePct')
   if(remote||k==='rear')keys.push('cutoff')
   if(k!=='ports')keys.push('stopAt','restartAt')
   if(remote)keys.push('base','sumpArea','sumpHeight','sumpLevel','diameter',...(k!=='siphon'?['width']:[]),'crest','returnDiameter','breakLevel')
   if(k==='backpack')keys.push('uDiameter','boxArea','retention','mouth')
   const placeholders={flow:scene.objects.find(o=>o.type==='inlet'&&!o.disabled)?.flow??1500,cutoff:scene.objects.find(o=>o.type==='outlet'&&!o.disabled)?.position[1],stopAt:'不停电',restartAt:'不恢复',area:'按容器计算'}
   $('wlFields').innerHTML='<p>'+notes[k]+'</p><div class="wlGrid">'+keys.map(key=>'<label>'+(key==='crest'&&k==='siphon'?'吸口高度 / cm':units[key])+'<input type="number" min="0" step="any" data-k="'+key+'" value="'+esc(w[key]??'')+'" placeholder="'+(placeholders[key]??'')+'"></label>').join('')+'</div>'+
     (['siphon','backpack'].includes(k)?'<label class="wlPrime"><input data-k="primed" type="checkbox" '+(w.primed?'checked':'')+'>已灌水引虹吸</label>':'')+
     (k==='custom'?'<textarea id="wlJSON" aria-label="水路 JSON">'+esc(JSON.stringify({tanks:w.tanks,links:w.links},null,2))+'</textarea>':'')+
     '<button type="button" class="green" id="wlRun">计算水位</button>'+
     (k!=='custom'?'<button type="button" id="wlExpand">转为自定义水路</button>':'')
   $('wlRun').onclick=()=>{
     draw()
     if(innerWidth<=900)$('wlOutput').scrollIntoView({block:'start'})
   }
   $('wlFields').oninput=()=>{
     stop()
     $('wlOutput').classList.add('stale')
     $('err').textContent='参数已改变，点击「计算水位」刷新回放'
     if($('wlExport'))$('wlExport').disabled=true
   }
   if($('wlExpand'))$('wlExpand').onclick=()=>{
     try{
       const x=read()
       w={preset:'custom',seconds:x.seconds,stopAt:x.stopAt,restartAt:x.restartAt,...network(scene,x)}
       $('wlMode').value='custom';fields()
     }catch(e){$('err').textContent=e.message}
   }
   draw()
 }
 function draw(){
   clear();$('err').textContent=''
   const out=$('wlOutput')
   out.classList.remove('stale')
   let config
   try{config=read();r=levels(scene,config)}catch(e){out.textContent=e.message;return}
   const {tanks,links,frames,seconds,events}=r
   const risk=e=>!['stop','restart'].includes(e.kind)
   const color=i=>colors[i%colors.length]
   const tx=t=>36+546*t/seconds,h=Math.max(...tanks.map(t=>t.height)),ty=y=>123-112*y/h
   const xy=(f,i)=>tx(f.time).toFixed(3)+','+ty(f.depth[i]).toFixed(3)
   const names=new Map(tanks.map(t=>[t.id,t.name]))
   const eventName=e=>names.get(e.id)??new Map([['power',''],['pump','回水泵'],['down','下水'],['bridge','U 管']]).get(e.id)??e.id
   const eventText=e=>esc([eventName(e),e.label].filter(Boolean).join(' '))
   const button=(id,name)=>'<button type="button" id="'+id+'">'+name+'</button>'
   const summary=events.some(risk)
   out.innerHTML='<div class="wlCenter">'+
     '<div class="wlStage"><div class="wlCamera">'+[['iso','立体'],['front','正面'],['rear','背面'],['top','俯视'],['side','侧面']].map(([key,title])=>'<button type="button" data-view="'+key+'">'+title+'</button>').join('')+button('wlDetail','局部')+button('wlLabels','标注')+'</div>'+
     '<div id="wlModel" aria-label="三维水位回放"></div><div class="wlLegend"><span id="wlState"></span><span id="wlScale"></span></div></div>'+
     '<div class="wlScrub">'+button('wlPlay','播放')+button('wlStart','归零')+'<input type="range" id="wlRange" min="0" step="any" max="'+seconds+'" value="0" aria-label="水位时间轴"><select id="wlSpeed" aria-label="回放速度">'+[1,2,5,10,20,60].map(n=>'<option value="'+n+'" '+(n===(seconds<=20?1:seconds<=90?5:seconds<=300?10:60)?'selected':'')+'>'+n+'×</option>').join('')+'</select><b id="wlTime"></b></div>'+
     '<div class="wlGraph"><div class="wlHeading">各仓水深 / cm <span>点击曲线区跳转 · 时间 / s</span></div>'+
     '<svg id="wlChart" viewBox="0 0 610 147" preserveAspectRatio="none" role="img" aria-label="各仓水深随时间变化">'+
     [0,.25,.5,.75,1].map(v=>'<path d="M36 '+ty(v*h)+'h546" stroke="#dfe7ea"/><text x="29" y="'+(ty(v*h)+4)+'" text-anchor="end">'+fmt(v*h)+'</text><text x="'+tx(v*seconds)+'" y="142" text-anchor="middle">'+fmt(seconds*v)+'</text>').join('')+
     events.map(e=>'<path d="M'+tx(e.time)+' 9V123" stroke="'+(risk(e)?'#e4784e':'#9cabb8')+'" stroke-dasharray="4 4"/>').join('')+
     tanks.map((t,i)=>'<polyline stroke="'+color(i)+'" fill="none" stroke-width="2" points="'+frames.map(f=>xy(f,i)).join(' ')+'"/>').join('')+
     '<path id="wlCursor" d="M0 8V123" stroke="#172c3a"/>'+tanks.map((t,i)=>'<circle fill="'+color(i)+'" r="3.5" stroke="white"/>').join('')+'</svg></div></div>'+
     '<div class="wlReadings"><div class="wlHeading">实时水深<span>点击水仓高亮</span></div><div id="wlDepth">'+tanks.map((t,i)=>
       '<button type="button" data-index="'+i+'" style="--c:'+color(i)+'"><b>'+esc(t.name)+'</b><strong></strong><small>最低 '+fmt(t.min)+' · 最高 '+fmt(t.max)+'</small></button>').join('')+'</div>'+
     '<div class="wlHeading">事件记录<span>点击定位</span></div><div class="wlEvents">'+(events.length?events.map(e=>'<button type="button" class="'+(risk(e)?'risk':'')+'" data-at="'+e.time+'"><b>'+fmt(e.time)+' s</b> '+eventText(e)+'</button>').join(''):'试算期内未触发事件')+'</div>'+
     '<div class="wlStats '+(summary?'wlRisk':'')+'"><div><small>当前累计溢水</small><b id="wlSpill"></b></div><div><small>最终水量</small><b>'+fmt(r.finalL)+' L</b></div></div>'+
     '<details><summary>水路流量与水量收支</summary><div id="wlFlow"></div><p>全程溢水 '+fmt(r.spillL)+' L · 外部注入 '+fmt(r.addedL)+' L · 排出 '+fmt(r.removedL)+' L · 收支误差 '+r.balanceErrorL.toExponential(1)+' L</p></details>'+
     button('wlExport','导出水位报告 JSON')+
     '<p class="wlHelp">按等截面计算水深，忽略造景排水体积。吸口露出后按保护停泵处理。流速和鱼便仍取初始工况。'+(scene.hydraulics?'泵曲线静扬程为水位差之外的附加扬程。':'固定流量请填实际工作值。')+'</p></div>'
   const slider=$('wlRange'),chart=$('wlChart'),dots=chart.querySelectorAll('circle'),lines=chart.querySelectorAll('polyline')
   const cards=out.querySelectorAll('[data-index]'),badges=out.querySelectorAll('[data-at]')
   let focus=-1,time=0,labels=true,fromStart=false
   function pick(i){
     focus=i===focus?-1:i
     if(!play)$('wlPlay').textContent='播放'
     cards.forEach((c,j)=>{
       c.setAttribute('aria-pressed',focus===j)
       lines[j].style.opacity=focus===-1||focus===j?'1':'.2'
       lines[j].style.strokeWidth=focus===j?'3':'2'
     })
     seek(time)
   }
   viewer=levelView(view,$('wlModel'),scene,r,pick)
   $('wlScale').textContent=(viewer.schematic?'含等效仓示意 · ':'')+'水深 cm'
   for(const b of out.querySelectorAll('[data-view]'))b.onclick=()=>viewer.angle(b.dataset.view)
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
     const next=frames.findIndex(f=>f.time>time+1e-9)
     const a=frames[next<0?frames.length-1:Math.max(0,next-1)],b=frames[next]||a
     const k=Math.max(0,(time-a.time)/(b.time-a.time||1))
     const f={time,depth:a.depth.map((y,i)=>y+(b.depth[i]-y)*k)}
     $('wlSpill').textContent=fmt(a.spillL+(b.spillL-a.spillL)*k)+' L'
     $('wlTime').textContent=time.toFixed(2)+' / '+seconds+' s'
     $('wlCursor').setAttribute('transform','translate('+tx(time)+',0)')
     cards.forEach((card,i)=>{
       card.querySelector('strong').textContent=f.depth[i].toFixed(2)+' cm'
       dots[i].setAttribute('cx',tx(time));dots[i].setAttribute('cy',ty(f.depth[i]))
     })
     flowText.forEach((el,i)=>el.textContent=fmt(a.flow[i])+' L/h')
     const event=events.findLast(e=>e.time<=time+1e-8)
     badges.forEach((b,i)=>b.classList.toggle('current',events[i]===event))
     $('wlState').innerHTML=event?'最近 · '+fmt(event.time)+' s '+eventText(event):'初始工况'
     $('wlState').classList.toggle('warn',!!event&&risk(event))
     viewer.update(f,focus)
   }
   slider.oninput=()=>{stop();seek(+slider.value)}
   $('wlStart').onclick=()=>{stop();seek(0)}
   function move(e){
     const box=chart.getBoundingClientRect()
     stop();seek(((e.clientX-box.left)/box.width*610-36)/546*seconds)
   }
   chart.onpointerdown=e=>{chart.setPointerCapture(e.pointerId);move(e)}
   chart.onpointermove=e=>{if(chart.hasPointerCapture(e.pointerId))move(e)}
   for(const b of badges)b.onclick=()=>{stop();seek(+b.dataset.at)}
   $('wlPlay').onclick=()=>{
     if(play){stop();return}
     if(fromStart||time>=seconds-1e-8)seek(0)
     $('wlPlay').textContent='暂停'
     let last=performance.now()
     function tick(now){
       const dt=Math.min(.2,Math.max(0,now-last)/1000)
       last=now;seek(time+dt*Number($('wlSpeed').value))
       if(time>=seconds)stop()
       else play=requestAnimationFrame(tick)
     }
     play=requestAnimationFrame(tick)
   }
   $('wlExport').onclick=()=>download(scene.name+'-水位.json',JSON.stringify({water:config,...r},null,2))
   seek(events.find(e=>e.kind==='dry'||e.kind==='break')?.time??events.find(risk)?.time??0)
   fromStart=time>0
   if(fromStart)$('wlPlay').textContent='从头播放'
 }
 $('wlMode').onchange=()=>{
   stop();$('err').textContent='';$('wlOutput').classList.remove('stale')
   const k=$('wlMode').value
   w=k==='off'?{preset:k}:source(k);fields()
 }
 fields()
}
