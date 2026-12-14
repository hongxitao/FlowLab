import {presets,surfaces,defaultsWater,network,levels,suggest} from './water.js'
const colors=['#087c77','#4662c2','#b3770a','#8e54b2','#bc4d64','#157bb4']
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
export function waterPanel(scene,{dialog,esc,download,apply,initial}){
 const $=k=>document.getElementById(k)
 const options=(list,v)=>Object.entries(list).map(([key,name])=>'<option value="'+key+'" '+(v===key?'selected':'')+'>'+name+'</option>').join('')
 const target=initial&&Object.hasOwn(presets,initial)?initial:scene.water?.preset||suggest(scene)
 const source=k=>{
   const base=defaultsWater(scene,k)
   if(scene.water?.preset!==k)return base
   delete base.stopAt;delete base.restartAt
   return {...base,...scene.water}
 }
 let w=source(target),r=null,play
 dialog('水位与管路','<div id="waterLab"><div class="wlSetup"><label>三维水面<select id="wlSurface">'+options(surfaces,scene.settings.surface||'auto')+'</select></label><label>水量模型<select id="wlMode">'+options({off:'关闭 · 原有水流模式',...presets},target)+'</select></label><div id="wlFields"></div></div><div id="wlOutput"></div></div>','应用到项目',()=>{
   const value=read()
   if(value)levels(scene,value)
   apply(value,$('wlSurface').value)
 })
 const stop=()=>{clearInterval(play);play=null;if($('wlPlay'))$('wlPlay').textContent='播放'}
 $('dialog').addEventListener('close',stop,{once:true})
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
     $('wlOutput').scrollIntoView({block:'start'})
   }
   $('wlFields').oninput=()=>{stop();$('wlOutput').innerHTML='<p>参数已更改，点击「计算水位」更新结果。</p>'}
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
   stop();$('err').textContent=''
   const out=$('wlOutput')
   try{r=levels(scene,read())}catch(e){out.textContent=e.message;return}
   const {tanks,links,frames,seconds,events}=r,warning=events.some(e=>!['stop','restart'].includes(e.kind))
   const tx=t=>42+494*t/seconds,h=Math.max(...tanks.map(t=>t.height)),ty=y=>158-146*y/h
   const xy=(f,i)=>tx(f.time).toFixed(2)+','+ty(f.depth[i]).toFixed(2)
   const color=i=>colors[i%colors.length]
   const names=new Map(tanks.map(t=>[t.id,t.name]))
   const eventName=e=>names.get(e.id)||({power:'',pump:'回水泵',down:'下水',bridge:'U 管'})[e.id]|| (e.id==='power'?'':e.id)
   out.innerHTML='<div class="wlStats '+(warning?'wlRisk':'')+'"><div><small>水路检查</small><b>'+(warning?'存在风险':'试算期内无报警')+'</b></div><div><small>累计溢水</small><b>'+fmt(r.spillL)+' L</b></div><div><small>最终水量</small><b>'+fmt(r.finalL)+' L</b></div></div>'+
   '<div class="wlHeading">各仓水深 / cm <span id="wlTime"></span></div>'+
   '<svg id="wlChart" viewBox="0 0 554 183" role="img" aria-label="各仓水深随时间变化">'+
   [0,.25,.5,.75,1].map(v=>'<path d="M42 '+ty(v*h)+'h494" stroke="#e1e8ed"/><text x="34" y="'+(ty(v*h)+4)+'" text-anchor="end">'+fmt(v*h)+'</text><text x="'+tx(v*seconds)+'" y="178" text-anchor="middle">'+fmt(seconds*v)+'</text>').join('')+
   events.map(e=>'<path d="M'+tx(e.time)+' 12V158" stroke="#dd9258" stroke-dasharray="4 4"/>').join('')+
   tanks.map((t,i)=>'<polyline stroke="'+color(i)+'" fill="none" stroke-width="2" points="'+frames.map(f=>xy(f,i)).join(' ')+'"/>').join('')+
   '<path id="wlCursor" d="M0 10V158" stroke="#172c3a"/></svg>'+
   '<div class="wlScrub"><button type="button" id="wlPlay">播放</button><input type="range" id="wlRange" min="0" max="'+(frames.length-1)+'" value="'+(frames.length-1)+'" aria-label="水位时间轴"></div>'+
   '<div id="wlDepth"></div><div class="wlEvents">'+events.map(e=>'<button type="button" data-at="'+e.time+'">'+fmt(e.time)+' s · '+esc(eventName(e))+' '+e.label+'</button>').join('')+'</div>'+
   '<details><summary>水路流量与水量收支</summary><div id="wlFlow"></div><p>外部注入 '+fmt(r.addedL)+' L · 排出 '+fmt(r.removedL)+' L · 收支误差 '+r.balanceErrorL.toExponential(1)+' L</p></details>'+
   '<p class="wlHelp">各仓按等截面积估算，忽略造景排水体积。泵吸口露出后按保护停泵处理。三维流场和鱼便仅采用初始工况，不随此时间轴变化。'+(scene.hydraulics?'已使用项目泵曲线，静扬程为水位差以外的附加扬程。':'采用设定流量，请填实际工作流量。')+'</p>'+
   '<button type="button" id="wlExport">导出水位报告 JSON</button>'
   const slider=$('wlRange')
   function seek(){
     const f=frames[+slider.value]
     $('wlTime').textContent=fmt(f.time)+' / '+seconds+' s'
     $('wlCursor').setAttribute('transform','translate('+tx(f.time)+',0)')
     $('wlDepth').innerHTML=tanks.map((t,i)=>'<div><b style="color:'+color(i)+'">'+esc(t.name)+'</b><strong>'+f.depth[i].toFixed(2)+' cm</strong><small>最低 '+fmt(t.min)+' · 最高 '+fmt(t.max)+'</small></div>').join('')
     $('wlFlow').innerHTML=links.map((q,i)=>'<div class="line">'+esc((names.get(q.from)||'外部')+' → '+(names.get(q.to)||'外部')+' · '+linkNames[q.type])+'<b>'+fmt(f.flow[i])+' L/h</b></div>').join('')
   }
   slider.oninput=()=>{stop();seek()}
   for(const b of out.querySelectorAll('[data-at]'))b.onclick=()=>{stop();slider.value=frames.findIndex(f=>f.time>=+b.dataset.at-1e-8);seek()}
   $('wlPlay').onclick=()=>{
     if(play){stop();play=null;return}
     if(slider.value===slider.max)slider.value=0
     seek();$('wlPlay').textContent='暂停'
     play=setInterval(()=>{slider.value=+slider.value+1;seek();if(slider.value===slider.max){stop();play=null}},60)
   }
   $('wlExport').onclick=()=>download(scene.name+'-水位.json',JSON.stringify({water:read(),...r},null,2))
   seek()
 }
 $('wlMode').onchange=()=>{
   stop();$('err').textContent=''
   const k=$('wlMode').value
   w=k==='off'?{preset:k}:source(k);fields()
 }
 fields()
}
