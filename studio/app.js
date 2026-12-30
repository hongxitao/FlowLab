import {pointSample} from './refine.js'
import {matchesMesh,nozzleNames,preset as nozzlePreset,area as nozzleArea,aperture} from './nozzle.js'
import {dyePoint} from './dyeView.js'
import {geometryGuide, plantGuide} from './guide.js'
import {outage} from './outage.js'
import {levelView} from './levelView.js'
import {waterPanel,liveWarnings} from './waterPanel.js'
import {levels,waves,surfaces} from './water.js'
import {traceExport} from './transport.js'
import {filterPanel,heatmap} from './filterPanel.js'
import {materials,medium,trackingDefaults} from './filtration.js'
import {inspectProject} from './diagnostics.js'
import {review} from './review.js'
import {projectSchema} from './schema.js'
import {kit} from './kit.js'
import {gunzipSync} from 'fflate'
import {modelingPanel,setupModeling,readPreset} from './modeling.js'
import {elevation} from './section.js'
import {createElement, Pipette, ChevronDown, ChevronRight, Check,CloudCheck, Undo2, Redo2, Upload, Download, Save, CircleHelp, Plus, Eye, EyeOff, Box, Boxes, Droplets, Cylinder, Cone, Circle, Mountain, Sprout, ArrowDownToLine,ArrowUpFromLine, Fan, Focus, Spline, Pentagon, MousePointer2, Move3d, Rotate3d, Scaling, Grid2x2, Maximize, Scan, Play, Pause, RotateCcw, Wind, ChartScatter, Layers, X, SlidersHorizontal, Gauge, Trash2, Copy, Waves, FileJson, Image, FileSpreadsheet, FilePlus2, FolderOpen, Fish, TestTube, Waypoints, Settings2, Unplug, Ruler, PanelsTopLeft, Component, FileBox, Clipboard, ArrowRight, Pencil, RefreshCcw, CircleDot, MoveUpRight} from 'lucide'
import {normalize,edit,types,modes,template,clone,defaults,isPort,meshType,fitDomain,apiDoc,direction} from './model.js'
import {csv} from './sim.js'
import {layout} from './layout.js'
import {triangles} from './importer.js'
import {View} from './view.js'
import {sectionPlane} from './planes.js'
import {checkPlane,readControl,applyValues,planeAxes} from './project.js'
import {catalog} from './model.js'
import {grid,cellAt,center} from './grid.js'
const $=id=>document.getElementById(id)
const svg=icon=>createElement(icon).outerHTML
function show(id,icon,label='',drop=false){
 $(id).innerHTML=svg(icon)+(label?'<span>'+escapeHTML(label)+'</span>':'')+(drop?svg(ChevronDown).replace('<svg ','<svg class="small" '):'')
}
function escapeHTML(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
const icons={media:Layers,inlet:ArrowDownToLine,outlet:ArrowUpFromLine,pump:Fan,box:Box,cylinder:Cylinder,cone:Cone,sphere:Circle,mesh:FileBox,polygon:Pentagon,rock:Mountain,plant:Sprout,pipe:Spline,probe:Focus}
for(let a of [['undo',Undo2],['redo',Redo2],['agent',PanelsTopLeft,'模板与外部 Agent'],['import',Upload,'导入'],['export',Download,'导出'],['save',Save,'保存项目'],['help',CircleHelp],['add',Plus],['restart',RotateCcw],['close',X],['mobileLeft',Layers],['mobileRight',SlidersHorizontal]])show(...a)
const displayModes={lines:[Wind,'流线'],particles:[ChartScatter,'示踪点'],vectors:[MoveUpRight,'矢量场'],slice:[Layers,'切片'],off:[EyeOff,'仅模型']}
const motionLabels={timeline:'关键帧运动',none:'静置',rotary:'偏心往复',x:'左右晃动',z:'前后晃动',orbit:'水平圆周'}
let waterTest=null,waterSummary=''
let scene,selection='domain',run=true,rate=1,tab='props',display='lines',meta,report,data,worker,doneCb,errorMsg,toastId,saved=false,busy=false
let history=[],future=[],collapsed=new Set(['plants']),count=100,rev=0,hasEdits=false
const workerURL=URL.createObjectURL(new Blob([WORKER],{type:'text/javascript'}))
function toast(msg){$('toast').hidden=false;$('toast').textContent=msg;clearTimeout(toastId);toastId=setTimeout(()=>$('toast').hidden=true,3600)}
function notice(msg){
 const all=[waterSummary,...(Array.isArray(msg)?msg:[msg])].filter(Boolean)
 const text=all.join(' · ')
 $('notice').hidden=!text
 if($('notice').textContent!==text)$('notice').textContent=text
}
const view=new View($('viewport'),select,(id,patch)=>modify({ops:[{op:'set',id,patch}]}))
view.pick=select
// Dye is transient solver state. Leaving the pipette keeps it moving.
let dyeColor='green',priorDisplay=null
show('dye',Pipette,'滴管')
show('exitDye',X)
function dyeStats(stats){
 $('dye').classList.toggle('hasDye',!!stats)
 $('clearDye').disabled=!stats
 const parts=[]
 for(const key of ['green','red']){
   const a=stats?.[key]
   if(!a)continue
   const name=key==='green'?'绿':'红'
   if(a.secondsLeft>0)parts.push(name+' · 待喷 '+a.secondsLeft.toFixed(1)+' s')
   else parts.push(name+(a.drops?a.drops+' 滴':'')+(a.pulses?' 喷'+a.pulses+'次':'')+' · 剩余 '+(100*a.remaining).toFixed(1)+'%')
 }
 $('dyeStats').textContent=parts.join('　')||'点水中投放，或让示踪剂随回水喷出'
 $('doseReturns').disabled=!!stats?.[dyeColor]?.secondsLeft
}
function doseReturns(color='green',seconds=2,portId=null){
 if(!['red','green'].includes(color))throw Error('示踪颜色应为 green 或 red')
 if(!Number.isFinite(seconds)||seconds<=0||seconds>60)throw Error('喷口投放时间需大于 0 且不超过 60 秒')
 if(!report?.ports.some(p=>p.type==='inlet'&&p.flow>0&&(portId===null||p.id===portId)))throw Error('当前没有匹配的回水喷口在出水')
 dyeCommand({returns:true,color,seconds,portId})
}
$('doseReturns').onclick=()=>{
 try{
   doseReturns(dyeColor,+$('dyeTime').value,$('dyePort').value||null)
   if(!run)toast('已就绪，点播放开始从喷口投放')
 }catch(e){toast(e.message)}
}
function dyeCommand(dye){
 if(!worker||!report||errorMsg||waterTest||busy)throw Error('请在主工作台水流就绪后使用滴管')
 worker.postMessage({dye})
}
function injectDye(position,color='green',radius){
 if(!meta||!Array.isArray(position)||position.length!==3||!position.every(Number.isFinite)||!meta.wet[cellAt(meta.g,position)])
   throw Error('请点击水域，避开实体和空气，或调整投放深度')
 if(!['red','green'].includes(color))throw Error('示踪颜色应为 green 或 red')
 if(radius!==undefined&&(!Number.isFinite(radius)||radius<=0||radius>Math.max(meta.g.l,meta.g.level,meta.g.w)))throw Error('投放半径超出范围')
 dyeCommand({position,color,radius})
}
function exitDye(restore=true){
 if(!view.dropDye)return
 view.dropDye=null
 $('dyePanel').hidden=true;$('stage').classList.remove('dosing')
 $('dye').setAttribute('aria-expanded','false')
 if(restore&&priorDisplay&&display==='off')setDisplay(priorDisplay)
 priorDisplay=null
}
$('dye').onclick=()=>{
 if(view.dropDye)return exitDye()
 if(!meta||!report||errorMsg||waterTest||busy)return toast('请等待水流计算就绪')
 if(view.whole)view.toggleMachine()
 if(sceneView==='profile')changeView('iso')
 clearTrial();leavePick();changeMode('select')
 priorDisplay=display
 setDisplay('off')
 $('stage').classList.add('dosing');$('dyePanel').hidden=false
 $('dye').setAttribute('aria-expanded','true')
 const ports=report.ports.filter(p=>p.type==='inlet')
 const select=$('dyePort'),prev=select.value
 select.replaceChildren(new Option('全部回水口',''),...ports.map(p=>new Option(scene.objects.find(o=>o.id===p.id)?.name||p.id,p.id)))
 if(ports.some(p=>p.id===prev))select.value=prev
 $('returnRow').hidden=!ports.length
 dyeStats(report.dye)
 view.dropDye=ray=>{
   if(!meta)return toast('正在计算水流')
   const g=meta.g,position=dyePoint(ray,g,+$('dyeDepth').value)
   try{
     injectDye(position,dyeColor,Math.min(Math.max(g.l,g.level,g.w),+$('dyeSize').value*Math.max(...g.step)))
     if(!run)toast('已在暂停状态投放，点播放观察扩散')
   }catch(e){toast(e.message)}
 }
}
$('exitDye').onclick=()=>exitDye()
$('clearDye').onclick=()=>{try{dyeCommand({clear:true})}catch(e){toast(e.message)}}
$('dyeDepth').oninput=()=>{$('dyePercent').textContent=$('dyeDepth').value+'%'}
for(const btn of document.querySelectorAll('[data-dye]'))btn.onclick=()=>{
 dyeColor=btn.dataset.dye;dyeStats(report?.dye)
 for(const b of document.querySelectorAll('[data-dye]'))b.setAttribute('aria-pressed',String(btn===b))
}
let locate=null,manual=null,beforePick='lines'
const fmt=n=>n==null?'—':n>0&&n<.001?'<0.001':n.toFixed(3)
function atPoint(position){
 if(!meta||!data||!Array.isArray(position))return null
 const i=cellAt(meta.g,position)
 if(!meta.wet[i])return null
 return pointSample(meta.g,i,position,data,center)
}
function focusValue(){
 return locate==='manual'?atPoint(manual):report?.extrema?.[locate]
}
function meterStats(){
 if(!report)return
 for(const k of ['max','min'])if($('v'+k))$('v'+k).textContent=fmt(report.extrema[k].speedCms)
 const value=focusValue()
 view.pin=value?.position
 $('speedPin').hidden=!value
 if(value){
   $('speedPin').dataset.kind=locate
   $('pinText').textContent=({min:'最低',max:'最高',manual:'测量'})[locate]+'  '+fmt(value.speedCms)+' cm/s'
 }
 if($('readout')){
   const xyz=a=>a.map(x=>x.toFixed(2)).join(' / ')
   $('readout').textContent=value?'X / Y / Z   (cm)\n'+xyz(value.position)+'\n速度分量 (cm/s)\n'+xyz(value.velocity):locate==='manual'?'调整切片位置，点击水域取样。':'点击最高速或最低速定位水中网格。'
   $('capture').disabled=!value
 }
 if($('regionStats'))$('regionStats').innerHTML=report.regions.map(m=>'<div class="regionName">'+escapeHTML(m.name)+' · '+m.count+' 格</div><div class="regionRow">'+[m.minCms,m.meanCms,m.maxCms].map(v=>'<b>'+escapeHTML(fmt(v))+'</b>').join('')+'</div>').join('')
}
function leavePick(){
 view.pickSlice=null;view.pin=null;locate=null;manual=null
 $('speedPin').hidden=true;$('stage').classList.remove('picking')
 $('axis').options[0].hidden=display!=='vectors'
}
function locateSpeed(k){
 exitDye()
 if(view.whole)view.toggleMachine()
 if(sceneView==='profile')changeView('iso')
 if(locate==='manual'&&k!=='manual'){leavePick();setDisplay(beforePick)}
 locate=k
 if(k==='manual'){
   if(!view.pickSlice)beforePick=display
   $('stage').classList.add('picking')
   setDisplay(display==='vectors'?'vectors':'slice')
   alignPlane()
   view.pickSlice=p=>{
     const v=atPoint(p)
     if(!v)return toast('请点击切片中的水域，避开固体和空气')
     manual=v.position;meterStats();view.draw()
     if(innerWidth<=900)$('right').classList.add('open')
   }
   if(innerWidth<=900)$('right').classList.remove('open')
 }else if(!k)leavePick()
 tab='measure';inspect();meterStats();view.draw()
}
function measureBox(block,hint,act){
 return block('流速定位 · cm/s',Focus,'<div class="extrema">'+['max','min'].map((k,i)=>'<button data-focus="'+k+'" class="'+(locate===k?'active':'')+'"><span>'+(i?'最低速':'最高速')+'</span><b id="v'+k+'">—</b></button>').join('')+'</div><div class="actions"><button data-focus="manual" class="'+(locate==='manual'?'active':'')+'">手动选点</button><button data-focus="">清除定位</button></div><div id="readout"></div>'+act('capture','保存为固定测点')+hint('极值随时间移动，固定测点保留当前坐标。最低速包含近壁水格，不统计实体。'))
}
function savePoint(){
 const value=focusValue()
 if(!value)return
 const id=newId('probe'),p={id,position:value.position,type:'probe',name:'测点 '+(scene.objects.filter(o=>o.type==='probe').length+1)}
 try{
   const next=edit(scene,{ops:[{op:'add',object:p}]})
   history.push(scene);future=[];scene=next;hasEdits=true;saved=false
   leavePick();view.rebuild(scene,false);view.select(selection);render();controls()
   if(meta&&data&&report){refreshProbes();view.frame(meta,data,report,true);updateStats()}
   toast('已保存固定测点，当前仿真时间不变')
 }catch(e){toast(e.message)}
}
function refreshProbes(){
 report.probes=scene.objects.filter(o=>o.type==='probe'&&!o.disabled).map(o=>({id:o.id,velocity:atPoint(o.position)?.velocity??null}))
}
function editMeter(type,idx=-1){
 const old=scene.measurements[idx],isPlane=type==='flowSection'
 const [l,,w]=scene.domain.size,h=scene.domain.level
 const pt=old?.center||focusValue()?.position||[l/2,h/2,w/2],size=old?.size||[l/3,h/3,w/3]
 const field=(id,label,v)=>'<label>'+label+'<input required type="number" step="any" id="'+id+'" value="'+Number(v.toFixed(6))+'"></label>'
 const xyz=(prefix,values)=>'<div class="coords">'+values.map((v,i)=>field(prefix+i,'XYZ'[i],v)).join('')+'</div>'
 const labels=['X','Y','Z'],n=old?.normal||[1,0,0],axis=n.findIndex(v=>v!==0)
 const axes=[1,-1,2,-2,3,-3]
 const ids=scene.measurements.map(o=>o.id).concat(scene.objects.map(o=>o.id))
 let id=old?.id
 if(!id)do{id=newId('meter')}while(ids.includes(id))
 dialog(isPlane?'测量断面':'测量区域','<label class="meterLabel">名称<input required maxlength="50" id="mName" value="'+escapeHTML(old?.name||((isPlane?'断面 ':'区域 ')+(scene.measurements.length+1)))+'"></label><p>中心坐标 / cm</p>'+xyz('pos',pt)+(isPlane?'<p>正方向</p><select id="mAxis">'+axes.map(i=>'<option value="'+i+'" '+(i===(axis+1)*n[axis]?'selected':'')+'>'+(i>0?'+':'−')+labels[Math.abs(i)-1]+'</option>').join('')+'</select><p id="mHelp"></p><div class="coords">'+field('mW','宽度',old?.width||w)+field('mH','高度',old?.height||h)+'</div><p>积分位置吸附至最近网格面。只统计两侧都有水的面积。</p>'+(old?.track?'<p>法向位置跟随 '+escapeHTML(old.track)+' 的中心。</p>':''):'<p>区域尺寸 / cm</p>'+xyz('sz',size)),'应用并重算',()=>{
   const a=clone(scene.measurements),get=k=>+$(''+k).value,coords=p=>[0,1,2].map(i=>get(p+i))
   const m={...old,id,type,name:$('mName').value,center:coords('pos')}
   if(isPlane){
     const k=get('mAxis')
     m.normal=labels.map((_,i)=>i===Math.abs(k)-1?Math.sign(k):0)
     m.width=get('mW');m.height=get('mH')
   }else m.size=coords('sz')
   if(idx<0)a.push(m);else a[idx]=m
   setScene(edit(scene,{measurements:a}))
 })
 if(isPlane){
   const dims=[l,h,w],update=(reset)=>{
     const [a,b]=planeAxes[Math.abs(+$('mAxis').value)-1]
     $('mHelp').textContent='宽度沿 '+labels[a]+'，高度沿 '+labels[b]+' / cm'
     if(reset){$('mW').value=dims[a];$('mH').value=dims[b]}
   }
   $('mAxis').onchange=()=>update(true);update(false)
 }
}
function toolList(block){
 return block('测量工具',Ruler,'<div class="actions"><button id="planeAdd">＋ 断面</button><button id="zoneAdd">＋ 区域</button></div>'+scene.measurements.map((m,i)=>'<div class="meterItem"><button data-edit="'+i+'">'+svg(m.type==='flowSection'?Layers:Box)+escapeHTML(m.name)+'</button><button data-remove="'+i+'" title="移除">'+svg(Trash2)+'</button></div>').join(''))
}
$('measure').onclick=()=>{tab='measure';inspect()}

let replay=null,trackingJob=null,traceTimer,sequence=0
function stopTrace(){cancelAnimationFrame(traceTimer)}
function clearTrial(){
 stopTrace()
 trackingJob?.reject(Error('追踪已取消'));trackingJob=null
 if(replay){
   replay=null
   if(report)delete report.tracking
   view.waste(null);view.flow.visible=true
   if(tab==='filter'&&$('scrub'))inspect()
 }
}
function playTrace(){
 stopTrace()
 const start=performance.now()
 function showTrace(){
   if(!replay||!$('scrub')?.oninput)return
   const frame=Math.min(120,Math.floor((performance.now()-start)/48))
   $('scrub').value=frame;$('scrub').oninput(false)
   if(frame<120)traceTimer=requestAnimationFrame(showTrace)
 }
 showTrace()
}
function trackNow(){
 if(!worker||errorMsg||!report||busy)throw Error('请先完成水流计算')
 if(run)toggle()
 clearTrial()
 const config=scene.tracking||trackingDefaults(scene.domain)
 if(!scene.tracking){scene={...scene,tracking:config};saved=false;hasEdits=true;controls()}
 const seq=++sequence
 return new Promise((resolve,reject)=>{
   trackingJob={resolve,reject,seq}
   worker.postMessage({track:config,seq})
 })
}
function wireFilter(){
 const launch=async fresh=>{
   try{
     leavePick()
     if(view.whole)view.toggleMachine()
     if(sceneView==='profile')changeView('iso')
     if(fresh)await timed(scene.ui.seconds||8)
     if($('freeze'))$('freeze').textContent='正在追踪…'
     await trackNow()
   }catch(e){toast(e.message);if(tab==='filter')inspect()}
 }
 $('trial').onclick=()=>launch(true)
 $('freeze').onclick=()=>launch(false)
 $('addMedia').onclick=()=>add(['media'])
 $('curve').onclick=()=>{
   const h=scene.hydraulics||{curve:[[0,35],[600,12],[900,0]],staticHead:2,pipeHead:10}
   dialog('循环泵 · 扬程曲线','<p>每行一对流量 L/h 和扬程 cm，用空格分隔。从零流量到零扬程。示例值需按水泵资料修改。</p><textarea id="pumpCurve" rows="5">'+h.curve.map(v=>v.join(' ')).join('\n')+'</textarea><p>静扬程 cm</p><input id="staticHead" type="number" min="0" step="any" value="'+h.staticHead+'"><p>设定流量下的管路损失 cm</p><input id="pipeHead" type="number" min="0" step="any" value="'+h.pipeHead+'"><p>单回路串联估算，不用于并联或明显绕流。堵塞程度为手动设定。</p>','应用',()=>{
     const s=normalize({...scene,hydraulics:{curve:$('pumpCurve').value.trim().split(/\n/).map(r=>r.trim().split(/[\s,，]+/).map(Number)),staticHead:+$('staticHead').value,pipeHead:+$('pipeHead').value}})
     grid(s);setScene(s,{warm:true})
   })
 }
 if($('fixed'))$('fixed').onclick=()=>{const s=clone(scene);delete s.hydraulics;setScene(s,{warm:true})}
 if(!replay)return
 $('hotspot').textContent=heatmap($('sediment'),replay.results,meta.g)
 $('rewind').onclick=playTrace
 $('scrub').oninput=(event)=>{
   if(event)stopTrace()
   const idx=+$('scrub').value
   $('replayTime').textContent=(idx*replay.results.seconds/120).toFixed(1)+' s'
   view.flow.visible=false
   view.waste(replay,idx,+$('follow').value-1)
 }
 $('follow').onchange=()=>{stopTrace();$('scrub').oninput(false)}
 $('scrub').oninput(false)
 $('saveTrace').onclick=()=>download(scene.name+'-鱼便轨迹.json',JSON.stringify(traceExport(scene,replay)))
}
$('filter').onclick=()=>{leavePick();tab='filter';inspect()}

let sceneView='iso'
function changeView(mode){
 if(waterTest)return view.levelLayer?.angle(mode==='profile'?'rear':mode)
 sceneView=mode
 $('stage').classList.toggle('section',mode==='profile')
 $('profile').hidden=mode!=='profile'
 for(const [id,key] of [['isoView','iso'],['topView','top'],['profileView','profile']])$(id).classList.toggle('active',mode===key)
 if(mode==='profile'){
   exitDye();leavePick()
   if(report&&meta&&data)elevation($('profile'),scene,meta,data,report)
 }else{view.home(mode);if(meta&&data&&report){view.frame(meta,data,report,true);updateStats()}}
}
$('isoView').onclick=()=>changeView('iso')
$('topView').onclick=()=>changeView('top')
$('profileView').onclick=()=>changeView('profile')
function controls(){
 if(view.levelMode)return
 $('status').lastChild.textContent=errorMsg?'需调整':busy?'定时计算中':run?'模拟中':'已暂停'
 $('status').classList.toggle('paused',!run)
 show('play',run?Pause:Play)
 $('play').title=run?'暂停仿真':'运行仿真'
 $('undo').disabled=!history.length;$('redo').disabled=!future.length
 $('state').innerHTML=svg(saved?CloudCheck:Check)+(saved?'已保存':'本地项目')
}
let mainLayer,hydro,autoFit=false
function detachLayer(){
 mainLayer?.dispose();mainLayer=hydro=null
 if(view.staticWater)view.staticWater.visible=true
}
function updateLayer(r){
 if(!r.coupling)return []
 if(!mainLayer){
   hydro=levels(scene)
   mainLayer=levelView(view,scene,hydro,()=>openWater())
   view.staticWater.visible=false
   if(autoFit&&mainLayer.schematic&&!isPlane(display))mainLayer.angle('iso')
   autoFit=false
 }
 const f=r.coupling,status=liveWarnings(hydro,f,f.flow)
 if(r.liveWaste&&!replay){view.waste(r.liveWaste);view.debris.visible=true}
 mainLayer.update(f,-1,status.warned)
 return [...(status.off?['已停电']:[]),...status.messages]
}
function start(warm=false,until=0,blocked=''){
 if(waterTest)closeWater(false)
 clearTrial()
 worker?.terminate()
 view.setDye(null,null);dyeStats(null);view.draw()
 if(doneCb){doneCb.reject(Error('计算被新任务替换'));doneCb=null}
 if($('flows'))$('flows').textContent='计算中…'
 if(sceneView==='profile')$('profile').width=1
 meta=null;report=null;data=null;errorMsg='';busy=!!until;controls();notice('')
 $('stats').textContent='正在生成计算网格…';$('timer').textContent='0.00 s';$('grid').textContent=''
 cleanFlow()
 if(view.debris)view.waste(null)
 if(blocked){
   worker=null;errorMsg=blocked;run=false;controls();notice(blocked)
   $('stats').textContent='仅查看模型，求解已暂停'
   if($('flows'))$('flows').textContent='请先检查水域'
   return
 }
 worker=new Worker(workerURL)
 const own=worker
 function fail(msg){clearTrial();errorMsg=msg;run=false;busy=false;controls();notice(msg);$('stats').textContent='仿真已停止';doneCb?.reject(Error(msg));doneCb=null}
 worker.onerror=e=>fail(e.message||'计算线程无法启动')
 let latest=null,received
 worker.onmessage=({data:m})=>{
   if(m.replay||m.trackError)return requestAnimationFrame(()=>{
     if(worker!==own||trackingJob?.seq!==m.seq)return
     const job=trackingJob;trackingJob=null
     if(m.trackError){job.reject(Error(m.trackError));return}
     replay=m.replay
     report.tracking=replay.results
     job.resolve(replay.results)
     if(tab==='filter'){inspect();$('inspector').scrollTop=0;playTrace()}
   })
   if(m.dyeError)return toast(m.dyeError)
   if(m.error)return fail(m.error)
   if(m.meta){received=m.meta;return}
   m.frameMeta=received
   if(!latest)requestAnimationFrame(()=>{
     const m=latest;latest=null;if(worker!==own||errorMsg)return
     if(replay&&replay.results.fieldSeconds!==m.report.time)clearTrial()
     if(m.frame)own.postMessage({ack:m.frame})
     meta=m.frameMeta;report=m.report;if(replay)report.tracking=replay.results;data=m.data;refreshProbes();meterStats()
     if(m.dye||view.dye){view.setDye(meta.g,m.dye);dyeStats(report.dye)}
     if(m.done){run=false;busy=false;controls();doneCb?.resolve(report);doneCb=null}
     if(!view.levelMode&&sceneView!=='profile')view.frame(meta,data,report,!run)
     updateStats()
   })
   latest=m
 }
 // Display-only STL data does not participate in the flow solve.
 const objects=scene.objects.map(({nozzleMesh,...obj})=>obj)
 worker.postMessage({scene:{...scene,objects},run,speed:rate,warm,until})
}
function cleanFlow(){view.flow.visible=false;view.time=0;view.particles=[]}
function updateStats(){
 if(view.levelMode)return
 const r=report,signals=updateLayer(r)
 if($('livePorts')&&r.coupling)$('livePorts').innerHTML='<p class="hint">实时流量 · 负值表示倒流</p>'+r.ports.map(p=>'<div class="line">'+escapeHTML(scene.objects.find(o=>o.id===p.id)?.name||p.id)+'<b>'+p.flow.toFixed(1)+' L/h</b></div>').join('')
 if($('headSummary')){
   const h=r.hydraulic
   if($('trialFlow'))$('trialFlow').textContent=(h.mode==='fixed'?'固定回水':'估算回水')+' '+h.flowLh.toFixed(1)+' L/h'
   $('headSummary').innerHTML='<div class="line"><span>'+(h.mode==='fixed'?'固定':h.mode==='coupled'?'实时':h.mode==='reference'?'初始参考':'泵曲线估算')+'流量</span><b>'+h.flowLh.toFixed(1)+' L/h</b></div><p class="hint">串联滤材水头损失 '+h.mediaHeadCm.toFixed(3)+' cm</p>'+r.media.map(m=>'<div class="subtle">'+escapeHTML(scene.objects.find(o=>o.id===m.id).name)+' · '+Math.abs(m.flowLh).toFixed(1)+' L/h · '+m.headCm.toFixed(3)+' cm</div>').join('')
 }
 meterStats()
 if(sceneView==='profile')elevation($('profile'),scene,meta,data,r)
 if($('flows')){
   const rows=r.sections||[],q=r.ports.find(p=>p.id===scene.ui.referenceFlow)?.flow||0
   const check=scene.ui.referenceFlow&&rows.some(s=>Math.abs(s.netLh-q)>Math.max(.1,q*.01))
   $('flows').innerHTML='<div class="flowRow"><small>位置</small><small>净流量 L/h</small><small>流速 cm/s</small></div>'+rows.map(s=>'<div class="flowRow"><span>'+escapeHTML(s.name)+'</span><b>'+(s.areaCm2?s.netLh.toFixed(1):'封闭')+'</b><b>'+(s.areaCm2?(s.netLh/3.6/s.areaCm2).toFixed(2):'—')+'</b></div>').join('')+(check?'<small style="color:#ae550f">断面流量偏差超过 1%，请继续计算或检查水路。</small>':'')
 }
 view.flow.visible=!(tab==='filter'&&replay)
 $('timer').textContent=r.time.toFixed(2)+' s'
 const vals=[[r.coupling?'湿网格体积':'水量',r.volumeL<1?(r.volumeL*1000).toFixed(2)+' mL':r.volumeL.toFixed(1)+' L'],['平均流速',r.meanCms.toFixed(2)+' cm/s'],['最大流速',r.maxCms.toFixed(2)+' cm/s'],['低速区',r.slowPct.toFixed(1)+'%']]
 if(r.coupling)vals.push(['主缸水深',r.coupling.depth[Math.max(0,r.coupling.tanks.indexOf('main'))].toFixed(2)+' cm'])
 if(waves(scene))vals.push(['液面高差',r.levelSpanMm.toFixed(2)+' mm'])
 $('stats').innerHTML=vals.map(([n,v])=>'<span>'+n+'<b>'+v+'</b></span>').join('')
 const ref=r.refinement
 $('grid').textContent=ref?'局部 ×'+ref.factor+' · '+ref.activeCells.toLocaleString('zh-CN')+' 格':'网格  '+r.grid.join(' × ')
 if($('refInfo'))$('refInfo').textContent=ref?'最细格宽约 '+(10*Math.max(...ref.step)).toFixed(2)+' mm · '+ref.activeCells.toLocaleString('zh-CN')+' 个有效格':'当前为均匀网格'
 scaleLegend()
 notice([...signals,...r.warnings])
 if($('probeSpeeds'))$('probeSpeeds').innerHTML=r.probes.map(p=>'<div class="line">'+escapeHTML(scene.objects.find(o=>o.id===p.id)?.name||p.id)+'<span class="value">'+(p.velocity?Math.hypot(...p.velocity).toFixed(2):'—')+'</span></div>').join('')
 if($('probeValue'))$('probeValue').textContent=r.probes.find(p=>p.id===selection)?.velocity?.map(x=>x.toFixed(3)).join(' / ')||'测点在水域外'
}
function toggle(){
 if(waterTest)return waterTest.toggle()
 if(errorMsg)return toast(errorMsg)
 if(!run&&report?.coupling&&report.time>=hydro?.seconds-1e-8){run=true;return start()}
 clearTrial();run=!run;busy=false
 if(doneCb){doneCb.reject(Error('计算已暂停'));doneCb=null}
 worker.postMessage({run,speed:rate});controls()
}
function timed(seconds){
 if(!Number.isFinite(seconds)||seconds<=0||seconds>180)throw Error('时间范围 0 到 180 秒')
 run=true;start(false,seconds)
 return new Promise((resolve,reject)=>{doneCb={resolve,reject}})
}
function setScene(s,{home=false,sel=selection,push=true,warm=false,blocked}={}){
 const initial=!scene
 s=normalize(s)
 exitDye(!home)
 if(waterTest)closeWater(false)
 detachLayer();autoFit=home||!scene?.water||scene.water.preset!==s.water?.preset
 waterSummary=''
 clearTrial()
 if(home)sel='domain'
 if(push&&scene){history.push(scene);if(history.length>30)history.shift();future=[]}
 scene=s;selection=s.objects.some(o=>o.id===sel)?sel:'domain';saved=false;hasEdits=!initial
 meta=null;report=null;data=null
 if(home){leavePick();tab='props';view.mode='select';run=true;plane=null;setDisplay(s.ui.display||'lines',s.ui.plane)}
 view.rebuild(scene,home);view.select(selection)
 if(home||(!scene.ui.profile&&sceneView==='profile'))changeView('iso')
 if(home&&isPlane(display)&&!s.ui.camera)alignPlane()
 if(isPlane(display))refreshPlane()
 render();start(warm,0,blocked)
 if(home&&s.ui.locate)locateSpeed(s.ui.locate)
}
function modify(req,sel=selection){
 try{setScene(edit(scene,req),{sel});return true}catch(e){toast(e.message);inspect();return false}
}
function select(id){
 exitDye()
 if(waterTest)closeWater()
 const item=scene.objects.find(o=>o.id===id)
 if(!item||(view.mode==='scale'&&(isPort(item)||item.type==='probe')))view.mode='select'
 selection=id;tab='props';view.select(id);tree();inspect();toolbar()
 if(innerWidth<=900)$('left').classList.remove('open')
}
function undo(revert=false){
 const a=revert?future:history,b=revert?history:future
 if(a.length){b.push(scene);setScene(a.pop(),{home:true,push:false})}
}
function render(){
 show('project',Pencil,scene.name,true)
 $('viewBar').hidden=!scene.ui.profile
 $('profileView').textContent=scene.ui.profile?.name||'剖面'
 $('machine').hidden=!scene.machine
 $('switchMachine').textContent=view.whole?'聚焦反应管':'查看整机'
 tree();inspect();toolbar()
}
function tree(){
 const item=o=>'<div class="treeitem '+(o.id===selection?'selected ':'')+(o.id==='domain'?'':'sub ')+(o.disabled?'off':'')+'"><button class="'+o.type+'" data-pick="'+o.id+'">'+svg(icons[o.type]||Box)+'<span>'+escapeHTML(o.name)+'</span></button>'+(o.id==='domain'?'':'<button class="eye" data-eye="'+o.id+'" title="仅切换可见性">'+svg(o.hidden?EyeOff:Eye)+'</button>')+'</div>'
 let str=item({id:'domain',type:'domain',name:scene.machine?'反应管 01':scene.domain.shape==='custom'?'计算域':'水体容器'})
 for(const [k,name,test] of [['ports','进出水与动力',isPort],['solids','几何模型',meshType],['media','滤材',o=>o.type==='media'],['plants','水草与装饰',o=>o.type==='plant'],['probes','监测点',o=>o.type==='probe']]){
   const list=scene.objects.filter(test)
   if(list.length)str+='<button class="group" data-group="'+k+'">'+svg(collapsed.has(k)?ChevronRight:ChevronDown)+name+'<small>'+list.length+'</small></button>'+(collapsed.has(k)?'':list.map(item).join(''))
 }
 $('tree').innerHTML=str
}
$('tree').onclick=e=>{
 let d=e.target.closest('button')?.dataset
 if(!d)return
 if(d.pick)select(d.pick)
 if(d.eye)modify({ops:[{op:'set',id:d.eye,patch:{hidden:!scene.objects.find(o=>o.id===d.eye).hidden}}]})
 if(d.group){if(collapsed.has(d.group))collapsed.delete(d.group);else collapsed.add(d.group);tree()}
}
function toolbar(){
 $('modes').innerHTML=[['select',MousePointer2,'选择 Q'],['translate',Move3d,'移动 W'],['rotate',Rotate3d,'旋转 E'],['scale',Scaling,'缩放 R']].map(([m,i,h])=>'<button data-mode="'+m+'" class="'+(m===view.mode?'active':'')+'" title="'+h+'">'+svg(i)+'</button>').join('')+'<i></i><button title="添加模型" id="insert">'+svg(Plus)+'</button>'
 $('insert').onclick=addDialog
 $('angles').innerHTML='<button id="angle">'+svg(Box)+'<span>视角</span>'+svg(ChevronDown).replace('<svg ','<svg class="small" ')+'</button><i></i>'+[[Scan,'fit','适应视图'],[Grid2x2,'gridToggle','网格'],[Maximize,'expand','沉浸模式']].map(([i,id,t])=>'<button id="'+id+'" title="'+t+'">'+svg(i)+'</button>').join('')
 $('fit').onclick=()=>changeView('iso')
 $('gridToggle').onclick=()=>{view.showGrid=!view.showGrid;view.grid.visible=view.showGrid;if(meta?.g.refinement&&report&&isPlane(display))view.frame(meta,data,report,true);view.draw()}
 $('expand').onclick=()=>$('stage').classList.toggle('expanded')
 $('angle').onclick=()=>menu('angle',[[Box,'三维视图',()=>changeView('iso')],[PanelsTopLeft,'正视图',()=>changeView('front')],[Layers,'俯视图',()=>changeView('top')],[Component,'右视图',()=>changeView('side')],[Eye,'切换水口标签',()=>{view.noLabels=!view.noLabels;view.draw()}]])
}
function changeMode(m){
 exitDye()
 if(waterTest)closeWater()
 if(sceneView==='profile')changeView('iso')
 let o=scene.objects.find(o=>o.id===selection)
 if(!o&&m!=='select')toast('点击场景中的对象后，拖动坐标轴进行编辑')
 if(o&&(isPort(o)||o.type==='probe')&&m==='scale')return toast('请在属性中设置口径')
 view.select(selection,m);toolbar()
}
$('modes').onclick=e=>{let m=e.target.closest('button')?.dataset.mode;if(m)changeMode(m)}
function current(){return scene.objects.find(o=>o.id===selection)}
function inspect(){
 if(waterTest)closeWater()
 $('filter').classList.toggle('active',tab==='filter')
 if(tab!=='filter'&&replay){stopTrace();view.waste(null);view.flow.visible=true;view.draw()}
 $('measure').classList.toggle('active',tab==='measure')
 $('props').classList.toggle('active',tab==='props');$('settings').classList.toggle('active',tab==='settings')
 let o=current(),d=scene.domain,a=scene.settings
 const line=(n,b)=>'<div class="line"><span>'+n+'</span>'+b+'</div>'
 const block=(name,i,body)=>'<div class="block">'+(name?'<h4>'+svg(i)+name+'</h4>':'')+body+'</div>'
 const field=(k,v,u='',label=k)=>'<div class="field"><input aria-label="'+label+'" type="number" step="any" data-path="'+k+'" value="'+(+v.toFixed(5))+'"><small>'+u+'</small></div>'
 const triple=(name,k,values,labels=['X','Y','Z'],u='')=>'<div class="subtle">'+name+'</div><div class="row">'+values.map((v,i)=>'<label>'+labels[i]+field(k+'.'+i,v,u,name+labels[i])+'</label>').join('')+'</div>'
 const number=(n,k,v,u)=>line(n,field(k,v,u,n))
 const option=(n,k,v,opts)=>line(n,'<select data-path="'+k+'" aria-label="'+n+'">'+Object.entries(opts).map(([id,t])=>'<option value="'+id+'" '+(v===id?'selected':'')+'>'+t+'</option>').join('')+'</select>')
 const metric=(n,v,u)=>line(n,'<span class="value">'+v+' <small>'+u+'</small></span>')
 const hint=t=>'<p class="hint">'+t+'</p>'
 const act=(id,t)=>'<button class="action" id="'+id+'">'+t+'</button>'
 const id=selection
 const title=(i,t)=>block('',null,'<div class="name"><i>'+svg(i)+'</i>'+(o?'<input data-path="obj.name" aria-label="对象名称" value="'+escapeHTML(t)+'">':escapeHTML(t))+'</div>')
 let str=''
 const summary=()=>{
   const ui=scene.ui
   const flows=scene.measurements.some(m=>m.type==='flowSection')?block('过水断面',Gauge,'<div id="flows"></div>'+hint('净流量按正方向计，流速为断面平均法向速度。')):''
   const probes=scene.objects.some(q=>q.type==='probe')?block('固定测点 · cm/s',Focus,'<div id="probeSpeeds"></div>'):''
   const regions=scene.measurements.some(m=>m.type==='speedRegion')?block('区域流速 · cm/s',Box,hint('最低 ／ 平均 ／ 最高')+'<div id="regionStats"></div>'):''
   return flows+regions+probes
 }
 if(tab==='filter'){
   str=filterPanel(scene,replay,{block,hint,number,triple,act,option,icon:Fish,esc:escapeHTML})
 }else if(tab==='measure'){
   str=measureBox(block,hint,act)+summary()+toolList(block)
 }else if(tab==='settings'){
   str=block('求解精度',SlidersHorizontal,number('最长边格数','settings.resolution',a.resolution,'格')+'<input type="range" data-path="settings.resolution" min="16" max="90" value="'+a.resolution+'" aria-label="计算精度">'+hint('建议先用 32–48 格快速检查布局。')+'<div id="refInfo" class="value"></div>'+hint('局部加密在喷口属性里开启。选择进水口或造流泵，再选择鸭嘴、喇叭或旋流。'))
   str+=block('水位与管路',Droplets,option('三维水面','settings.surface',a.surface||'auto',surfaces)+act('openWater','水位与管路试验'))
   str+=block('容器运动',Waves,option('运动模式','settings.motion',a.motion,motionLabels)+(a.motion==='timeline'?hint(a.keyframes.length+' 个关键帧 · '+a.keyframes.at(-1).time+' s')+act('editFrames','编辑运动时间表'):a.motion==='none'?'':(a.motion==='rotary'?number('偏心半径','settings.radius',a.radius,'cm')+number('单侧摆幅','settings.angle',a.angle,'°'):number('振幅','settings.amplitude',a.amplitude,'cm'))+number('往复频率','settings.frequency',a.frequency,'Hz')+number('运动时长','settings.duration',a.duration,'s')+hint('0 秒表示持续驱动。偏心往复首尾各 0.5 秒平滑调幅。')))
   str+=block('计算控制',Gauge,act('target','从静水定时计算')+act('oneStep','暂停并单步推进')+hint('三维流场采用初始水量。水面自动模式在容器运动时启用小幅自由面。'))
 }else if(!o){
   str=title(Box,scene.machine?'反应管 01':'水体容器')
   const ui=scene.ui
   if(scene.controls.length||ui.hint||ui.seconds){
     const fields=scene.controls.map((c,i)=>number(escapeHTML(c.label),'control.'+i,readControl(scene,c),escapeHTML(c.unit))).join('')
     str+=block(escapeHTML(String(ui.title||'项目参数')),Waves,fields+(ui.hint?hint(escapeHTML(scene.objects.some(o=>o.type==='media'&&!o.disabled)?ui.hint.replace('不计滤材阻力','已启用滤材阻力'):ui.hint)):'')+(ui.seconds?act('runDuration','从静水计算至 '+ui.seconds+' 秒'):''))
   }
   str+=summary()
   const confirmed=scene.confirmedTankCm
   const originalSize=confirmed&&d.shape==='box'&&d.size[0]===confirmed.length&&d.size[1]===confirmed.height&&d.size[2]===confirmed.width
   str+=block('容器参数',Ruler,(confirmed?hint(originalSize?'缸体长、宽、高已确认。默认水位为估值。':'当前为修改后的尺寸。默认水位为估值。'):'')+option('容器形状','domain.shape',d.shape,{box:'长方体',cylinder:'圆柱体',custom:'自定义水域'})+triple('尺寸 / cm','domain.size',d.size,['长度 X','高度 Y','宽度 Z'])+number('水位高度','domain.level',d.level,'cm')+'<input type="range" aria-label="水位" min=".001" max="'+d.size[1]+'" step=".001" data-path="domain.level" value="'+d.level+'">'+(d.shape==='custom'?hint('添加一个或多个「流体区」模型来定义水域。'):''))
   let ports=scene.objects.filter(o=>isPort(o)&&!o.disabled)
   const total=k=>+ports.filter(p=>p.type===k).reduce((a,p)=>a+p.flow,0).toFixed(2)
   str+=block('水流边界',Waves,metric(scene.hydraulics?'管损基准流量':'设定进水量',total('inlet'),'L/h')+metric('设定出水量',total('outlet'),'L/h')+(total('pump')?metric('造流泵',total('pump'),'L/h'):'')+'<div id="livePorts"></div>'+act('pair','＋ 添加进出水组合'))
   str+=block('仿真参数',Gauge,metric('流体','水','20 °C')+metric('容器运动',motionLabels[a.motion],'')+metric('网格精度',a.resolution,'格')+act('openSettings','修改仿真设置'))
   if(scene.machine)str+=block('检测机边界',TestTube,hint('整机来自 Blender，只作参照。当前求解单管水流，不含化学反应和球液耦合。')+act('openReplay','打开已计算的混合对照'))
 }else{
   str=title(icons[o.type],o.name)
   const port=isPort(o),probe=o.type==='probe'
   str+=block('空间变换',Move3d,triple('中心位置 / cm','obj.position',o.position)+(!port&&!probe?triple('尺寸 / cm','obj.size',o.size):'')+(!probe?triple('旋转 / °','obj.rotation',o.rotation):''))
   if(port){
     const n=o.nozzle,duck=n?.kind==='duckbill'
     const fields=[]
     if(!o.spray&&o.skimmer==null){
       fields.push(option('类型','obj.type',o.type,{inlet:'进水口',outlet:'出水口',pump:'造流泵'}))
       if(o.type!=='outlet')fields.push(option('出水形态','obj.shapeChoice',n?.kind||'round',nozzleNames))
     }
     fields.push(number('流量','obj.flow',o.flow,'L/h'))
     if(duck){
       if(o.nozzleMesh)fields.push(hint(matchesMesh(o)?'显示原模型，外壳仅供参考。':'尺寸已改变，当前显示示意口。恢复 '+o.nozzleMesh.width+' × '+o.nozzleMesh.height+' cm 可显示原模型。'))
       fields.push(number('开口净宽','obj.nozzle.width',n.width,'cm'),number('开口净高','obj.nozzle.height',n.height,'cm'))
     }else fields.push(number(o.spray?'单孔直径':n?'出口直径':'管径','obj.diameter',o.diameter,'cm'))
     if(n){
       if(n.kind==='swirl')fields.push(number('边缘旋流角','obj.nozzle.angle',n.angle,'°'),hint('−70° 至 70°，正负控制旋向。'))
       else fields.push(number('全扩散角','obj.nozzle.spread',n.spread,'°'),hint('0° 至 140°，两侧各取一半。'+(duck?'沿局部 Z 轴展开，默认朝向下绕 X 旋转可切换横竖。':'沿圆周向外展开。')))
       const pitch=Math.max(d.size[0],d.level,d.size[2])/a.resolution
       const cells=Math.min(...aperture(o))*(n.refine||1)/pitch
       fields.push(option('局部加密','obj.nozzle.refine',String(n.refine||1),{1:'关闭',2:'2 倍',4:'4 倍',8:'8 倍'}))
       if(n.refine>1)fields.push('<div class="hint" id="refInfo">计算网格中…</div>',hint('实验功能 · 适用静止固定水位缸，计算较慢。切片中可用网格按钮查看细格。示踪与颗粒按基础格输运。'))
       fields.push(metric('窄边约占',cells.toFixed(2),'格'),hint((cells<2.12?'格数不足，射流将展宽。':'')+'箭头为设定方向。出口速度分布按参数估算，未求解管内流道。'))
     }
     if(o.spray)fields.push(number('喷孔数','obj.spray.holes',o.spray.holes,'孔'),number('首尾孔间距','obj.spray.length',o.spray.length,'cm'),hint('各孔均分流量。小于网格的射流会展宽，名义孔速仅作参考。'))
     if(o.skimmer!=null)fields.push(number('表面吸水占比','obj.skimmer',o.skimmer,'%'),hint('模拟双吸口，吸水方向由局部压力场决定。'))
     else fields.push(metric(n?'名义轴向流速':'名义流速',(o.flow/(o.spray?.holes||1)/3.6/nozzleArea(o)).toFixed(1),'cm/s'),hint('流向 XYZ · '+direction(o).map(x=>x.toFixed(2)).join(' / ')+'。默认沿 +X，绕 Z 调节仰角，绕 Y 改变水平朝向。'))
     str+=block('水流参数',Waves,fields.join(''))
   }
   if(meshType(o))str+=block('几何用途',Boxes,option('参与方式','obj.role',o.role,modes)+(o.type==='pipe'?number('内外径比','obj.inner',o.inner,''):'')+line('颜色','<input type="color" data-path="obj.color" value="'+(o.color||'#7394ad')+'">')+(o.type==='polygon'?act('polygonEdit','修改轮廓点'):''))
   if(o.type==='media')str+=block('多孔滤材',Layers,option('材料','obj.material',o.material,Object.fromEntries(Object.entries(materials).map(([k,v])=>[k,v.name])))+number('清洁阻力','obj.resistance',o.resistance,'s⁻¹')+number('堵塞程度','obj.clogging',o.clogging,'%')+'<input type="range" aria-label="堵塞滑块" data-path="obj.clogging" min="0" max="100" value="'+o.clogging+'">'+(o.networkOnly?'':number('每厘米截留','obj.capturePct',o.capturePct,'%'))+option('过水轴','obj.axis',o.axis,{x:'局部 X',y:'局部 Y',z:'局部 Z'})+hint(o.networkOnly?'分仓水路专用。按连接中的滤材 ID 计算串联压降，外仓不统计颗粒截留。':'流阻各向相同，轴向用于水头和过水量估计。堵塞只改变阻力。'))
   if(o.type==='plant')str+=block('植被阻力',Waves,number('阻尼系数','obj.drag',o.drag||0,'s⁻¹')+hint('草丛按椭球区域减速，填 0 可关闭。'))
   if(probe)str+=block('测点流速',Gauge,hint('X / Y / Z 分量 · cm/s')+'<b id="probeValue">—</b>')
   str+=block('对象管理',Settings2,line('ID','<small>'+o.id+'</small>')+(!probe?option('参与计算','obj.disabled',String(!!o.disabled),{false:'启用',true:'禁用'}):hint('测点采用所在单元的中心速度。'))+'<div class="actions"><button id="duplicate">'+svg(Copy)+'复制</button><button id="del" class="bad">'+svg(Trash2)+'删除</button></div>')
 }
 const ins=$('inspector'),scroll=ins.dataset.id===id+tab?ins.scrollTop:0;ins.innerHTML=str;ins.dataset.id=id+tab;ins.scrollTop=scroll
 if(tab==='filter')wireFilter()
 if($('duplicate')){$('duplicate').onclick=duplicate;$('del').onclick=removeObj}
 if($('openWater'))$('openWater').onclick=()=>$('water').click()
 if($('openSettings'))$('openSettings').onclick=()=>$('settings').click()
 if($('openReplay'))$('openReplay').onclick=()=>window.open('no3.html','_blank','noopener')
 if($('polygonEdit'))$('polygonEdit').onclick=()=>polygon(o)
 if($('pair'))$('pair').onclick=()=>add(['inlet','outlet'])
 if($('runDuration'))$('runDuration').onclick=()=>timed(scene.ui.seconds).catch(e=>toast(e.message))
 if($('editFrames'))$('editFrames').onclick=()=>dialog('运动时间表','<p>time 单位秒，ax、az 为 cm/s²，omega、alpha 为 rad/s、rad/s²。帧间线性插值。</p><textarea id="frameText">'+escapeHTML(JSON.stringify(scene.settings.keyframes,null,2))+'</textarea><label><input type="checkbox" id="loopFrames" '+(a.loop?'checked':'')+'>循环播放</label>','保存',()=>setScene(edit(scene,{settings:{keyframes:JSON.parse($('frameText').value),loop:$('loopFrames').checked}})))
 if($('capture')){
   $('capture').disabled=!focusValue()
   $('capture').onclick=savePoint
   for(const btn of ins.querySelectorAll('[data-focus]'))btn.onclick=()=>locateSpeed(btn.dataset.focus||null)
   $('planeAdd').onclick=()=>editMeter('flowSection');$('zoneAdd').onclick=()=>editMeter('speedRegion')
   for(const btn of ins.querySelectorAll('[data-edit]'))btn.onclick=()=>editMeter(scene.measurements[+btn.dataset.edit].type,+btn.dataset.edit)
   for(const btn of ins.querySelectorAll('[data-remove]'))btn.onclick=()=>modify({measurements:scene.measurements.filter((m,i)=>i!==+btn.dataset.remove)})
 }
 if($('target'))$('target').onclick=timer
 if($('oneStep'))$('oneStep').onclick=()=>{if(run)toggle();worker?.postMessage({step:true,run:false})}
 if(report&&meta)updateStats()
}
$('inspector').onchange=e=>{
 const el=e.target;if(!el.dataset.path)return
 const [tag,k,i]=el.dataset.path.split('.'),s=clone(scene)
 if(tag==='tracking')s.tracking??=trackingDefaults(s.domain)
 const obj=tag==='obj'?s.objects.find(o=>o.id===selection):s[tag]
 let v=el.value
 if(el.type==='number'||el.type==='range')v=+v
 if(k==='disabled')v=v==='true'
 if(k==='nozzle'&&i==='refine')v=Number(v)
 try{
 if(tag==='control')applyValues(s,{[s.controls[+k].id]:v})
 else if(tag==='obj'&&k==='shapeChoice'){
   if(v==='round')delete obj.nozzle
   else obj.nozzle={...nozzlePreset(v,obj.nozzleMesh),...(obj.nozzle?.refine?{refine:obj.nozzle.refine}:{})}
 }else if(tag==='domain'&&k==='size'&&s.ui.scaleLayout){
   const d=clone(s.domain);d.size[i]=v
   if(i==='1')d.level*=v/s.domain.size[1]
   fitDomain(s,d)
 }else if(i===undefined)obj[k]=v;else obj[k][i]=v
 if(tag==='tracking'){
   const next=normalize(s)
   clearTrial()
   history.push(scene);if(history.length>30)history.shift()
   future=[];scene=next;saved=false;hasEdits=true;controls();inspect()
   return
 }
 if(tag==='obj'){
   if(k==='type'&&v==='outlet')delete obj.nozzle
   if(k==='material')Object.assign(obj,medium(v))
   const path=i==null?k:k+'.'+i
   const c=s.controls.find(c=>c.targets.some(t=>(!t.scope||t.scope==='object')&&t.id===obj.id&&t.field===path))
   if(c){
     const t=c.targets.find(t=>t.id===obj.id&&t.field===path)
     applyValues(s,{[c.id]:(v-(t.offset??0))/(t.scale??1)})
   }
 }
 if(k==='motion'&&v==='timeline')s.settings.keyframes??=[{time:0},{time:.25,ax:20},{time:.5,ax:-20},{time:.75}]
 if(tag==='domain'&&k==='size')obj.level=Math.min(obj.level,obj.size[1])
 if(s.controls.length)grid(normalize(s));setScene(s)}catch(e){toast(e.message);inspect()}
}
$('inspector').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
$('props').onclick=()=>{tab='props';inspect()}
$('settings').onclick=()=>{tab='settings';inspect()}
function newId(type){let id;do{id=type+'-'+(++count)}while(scene.objects.some(o=>o.id===id));return id}
function add(typesToAdd){
 let items=typesToAdd.map(t=>({...defaults(t,scene),id:newId(t),name:types[t]+' '+(1+scene.objects.filter(o=>o.type===t).length)}))
 tab='props';view.mode='translate'
 if(modify({ops:items.map(object=>({op:'add',object}))},items[0].id))toast('拖动坐标轴调整位置，或在属性里输入坐标')
}
function duplicate(){
 const o=current();if(!o)return
 let obj=clone(o);obj.id=newId(o.type);obj.name+=' 副本';obj.position[0]+=scene.domain.size[0]*.07
 modify({ops:[{op:'add',object:obj}]},obj.id)
}
function removeObj(){if(current())modify({ops:[{op:'delete',id:selection}]},'domain')}
function menu(id,items){
 const m=$('menu');m.replaceChildren()
 for(let row of items){
   if(!row){m.append(document.createElement('hr'));continue}
   let [i,text,act]=row,b=document.createElement('button');b.innerHTML=svg(i)+escapeHTML(text);b.onclick=()=>{m.hidden=true;act()};m.append(b)
 }
 let box=$(id).getBoundingClientRect()
 m.hidden=false;m.style.left=Math.min(box.left,innerWidth-m.offsetWidth-6)+'px'
 m.style.top=Math.max(4,box.bottom+6+m.offsetHeight>innerHeight?box.top-6-m.offsetHeight:box.bottom+6)+'px'
}
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('#menu'))$('menu').hidden=true
 if(!e.target.closest('aside,.mobile'))for(let k of ['left','right'])$(k).classList.remove('open')
})
function dialog(title,body,label,act){
 const d=$('dialog')
 $('dialogTitle').textContent=title;$('dialogBody').innerHTML=body;$('confirm').textContent=label;$('confirm').hidden=!label;$('err').textContent='';$('cancel').textContent=label?'取消':'关闭'
 $('dialogForm').onsubmit=async e=>{e.preventDefault();try{if(await act?.()!==false)d.close()}catch(e){$('err').textContent=e.message}}
 if(!d.open)d.showModal()
}
$('close').onclick=$('cancel').onclick=()=>$('dialog').close()
function polygon(o){
 dialog('拉伸多边形','<p>按轮廓顺序输入 X、Z 坐标，单位 cm。每行一个点，自动闭合并沿 Y 拉伸。</p><textarea id="points">'+(o?.points||[[0,0],[18,0],[18,4],[7,4],[7,15],[0,15]]).map(p=>p.join(', ')).join('\n')+'</textarea>','应用轮廓',()=>{
   const points=$('points').value.trim().split(/\n/).map(s=>s.trim().split(/[,，\s]+/).map(Number))
   const [x,z]=[0,1].map(i=>Math.max(...points.map(p=>p[i]))-Math.min(...points.map(p=>p[i])))
   const obj={...o||defaults('polygon',scene),id:o?.id||newId('polygon'),points,size:[x,o?.size[1]||scene.domain.level,z]}
   if(!o)obj.position[1]=obj.size[1]/2
   setScene(edit(scene,{ops:[o?{op:'set',id:o.id,patch:obj}:{op:'add',object:obj}]}),{sel:obj.id})
 })
}
function cards(id,keys){
 $(id).innerHTML=keys.map(k=>'<button type="button" data-type="'+k+'">'+svg(icons[k])+types[k]+'</button>').join('')
 $(id).onclick=e=>{
   let t=e.target.closest('button')?.dataset.type;if(!t)return
   $('dialog').close()
   if(t==='mesh')$('file').click()
   else if(t==='polygon')polygon()
   else add([t])
 }
}
function addDialog(){dialog('添加模型','<div class="cards" id="cards"></div><p>封闭网格支持 STL、OBJ、GLB。用「切除实体」在之前添加的障碍中开孔。</p>','');cards('cards',Object.keys(types))}
cards('quick',['box','cylinder','rock','inlet','outlet','pump'])
$('add').onclick=$('all').onclick=addDialog
function timer(){if(waterTest)return waterTest.reset();dialog('定时计算','从静止状态全速计算，到达目标时间自动暂停。<input type="number" step="any" id="until" min="0.01" max="180" value="5">模拟时间（秒）','开始',()=>{timed(+$('until').value).catch(()=>{})})}
$('timer').onclick=timer;$('play').onclick=toggle;$('restart').onclick=()=>waterTest?waterTest.reset():start()
$('speed').onchange=()=>{if(waterTest)return waterTest.speed();rate=parseFloat($('speed').value);if(!busy)worker?.postMessage({run,speed:rate})}
$('undo').onclick=()=>undo();$('redo').onclick=()=>undo(true)
$('switchMachine').onclick=()=>{view.toggleMachine();$('switchMachine').textContent=view.whole?'聚焦反应管':'查看整机'}
$('mobileLeft').onclick=()=>$('left').classList.toggle('open')
$('mobileRight').onclick=()=>$('right').classList.toggle('open')
let plane
const isPlane=k=>k==='slice'||k==='vectors'
function planeFrame(){
 const [l,,w]=scene.domain.size,level=scene.domain.level
 return sectionPlane({l,w,level,step:meta?.g.step||[1,1,1]},plane)
}
function alignPlane(){
 if(!scene||!isPlane(display))return
 view.facePlane(planeFrame())
}
function scaleLegend(){
 const cap=view.cap||0
 const slow=display==='vectors'&&plane.axis==='average'&&plane.heat==='slow'
 $('legend').hidden=display==='off'||display==='vectors'&&plane.heat==='none'
 $('legend').classList.toggle('slowScale',slow)
 const title=slow?'低速占比 < 1 cm/s':display==='vectors'&&plane.axis==='average'?'平均流速 cm/s':'流速 cm/s'
 if($('scaleTitle').textContent!==title)$('scaleTitle').textContent=title
 $('tick').innerHTML=(slow?['0%','50%','100%']:[0,.25,1].map(x=>x?(cap*x).toFixed(cap<1?2:1):'0')).map(v=>'<span>'+v+'</span>').join('')
}
function refreshPlane(){
 const {axis,at,yaw,tilt,density,length,heat}=plane
 const vectors=display==='vectors',avg=axis==='average',free=axis==='free'
 const frame=planeFrame()
 $('axis').value=axis;$('axis').options[0].hidden=!vectors||locate==='manual'
 $('slice').value=at
 $('planeDepth').hidden=avg;$('planeFree').hidden=!free
 $('planeCm').min=free?-frame.half:0;$('planeCm').max=free?frame.half:2*frame.half
 $('planeCm').value=+(2*frame.half*at/100-(free?frame.half:0)).toFixed(3)
 $('planeDepth').querySelector('label').textContent=free?'偏移':axis==='y'?'离底':'位置'
 $('azimuth').value=yaw;$('elevation').value=tilt
 $('yawText').textContent=+yaw.toFixed(1)+'°';$('tiltText').textContent=+tilt.toFixed(1)+'°'
 $('vectorOpts').hidden=!vectors
 $('vectorHeat').options[0].hidden=!avg
 $('vectorHeat').value=heat==='slow'&&!avg?'speed':heat
 $('vectorDensity').value=density;$('densityText').textContent=density+' 列'
 $('vectorSize').value=length
 $('planeHint').textContent=avg?'全水深平均 · 水平箭头':free?'偏移从水域中心算起':vectors?'箭头只显示面内分量':'底色为三维流速'
 view.plane=plane
 if(meta&&data&&report&&!view.levelMode)view.frame(meta,data,report,true)
 scaleLegend()
}
function setDisplay(k,config){
 if(!Object.hasOwn(displayModes,k))throw Error('显示模式无效')
 if(config!==undefined&&isPlane(k))checkPlane(config,k)
 if(isPlane(k))exitDye(false)
 const was=display
 if(isPlane(k)&&view.whole)view.toggleMachine()
 if(!isPlane(k)&&locate==='manual'){leavePick();if(tab==='measure')inspect()}
 display=k;show('display',...displayModes[k],true);$('cut').hidden=!isPlane(k)
 $('stage').classList.toggle('cutting',isPlane(k))
 view.display=k
 if(isPlane(k)){
   const avg=k==='vectors'
   if(!plane||config!==undefined){
     plane={axis:avg?'average':'z',at:50,yaw:35,tilt:20,density:18,length:1,heat:'slow',...config}
   }
   if((!avg||locate==='manual')&&plane.axis==='average')plane.axis='y'
   refreshPlane()
   if(scene&&view.s===scene&&was!==k&&plane.axis==='average')alignPlane()
 }else{
   scaleLegend()
   if(meta&&data&&report&&!view.levelMode)view.frame(meta,data,report,true)
 }
}
function editPlane(patch){
 if(locate==='manual'){manual=null;meterStats()}
 Object.assign(plane,patch)
 refreshPlane()
}
$('display').onclick=()=>menu('display',Object.entries(displayModes).map(([k,[i,label]])=>[i,label,()=>setDisplay(k)]))
$('axis').onchange=()=>{
 const axis=$('axis').value
 editPlane({axis,at:50})
 if(axis!=='free'||locate==='manual')alignPlane()
}
$('slice').oninput=()=>editPlane({at:+$('slice').value})
$('planeCm').onchange=e=>{
 const el=e.target,value=el.valueAsNumber
 if(!Number.isFinite(value))return refreshPlane()
 editPlane({at:100*Math.max(0,Math.min(1,(value-el.min)/(el.max-el.min)))})
}
$('azimuth').oninput=e=>editPlane({yaw:+e.target.value})
$('elevation').oninput=e=>editPlane({tilt:+e.target.value})
$('vectorSize').oninput=e=>editPlane({length:+e.target.value})
$('vectorDensity').oninput=e=>editPlane({density:+e.target.value})
$('vectorHeat').onchange=e=>editPlane({heat:e.target.value})
$('facePlane').onclick=alignPlane
$('fromCamera').onclick=()=>{
 const d=view.cam.position.clone().sub(view.orbit.target).normalize()
 editPlane({axis:'free',yaw:Math.atan2(d.x,d.z)*180/Math.PI,tilt:Math.atan2(d.y,Math.hypot(d.x,d.z))*180/Math.PI,at:50})
}
$('planeFold').onclick=()=>{
 const hide=$('planeOptions').hidden=!$('planeOptions').hidden
 $('planeFold').textContent=hide?'展开':'收起';$('planeFold').setAttribute('aria-expanded',String(!hide))
}
$('pinPlane').onclick=()=>{
 history.push(scene);future=[]
 const camera=view.cam.position.clone().sub(view.orbit.target).normalize().toArray()
 scene={...scene,ui:{...scene.ui,display,plane:{...plane},camera}}
 view.s=scene;saved=false;hasEdits=true;controls()
 toast('默认视图已更新，保存或导出项目即可保留')
}
function download(name,content,type='application/json'){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function exportProject(){download(scene.name+'.json',JSON.stringify(scene,null,2))}
function storageKey(){return 'flowlab.project.'+String(scene.ui.storage||scene.name)}
function save(){
 try{localStorage.setItem(storageKey(),JSON.stringify(scene));localStorage.setItem('flowlab.last',storageKey());saved=true;controls();toast('已保存至此浏览器。可从项目菜单重新打开。')}
 catch{exportProject();toast('浏览器空间不足，已下载项目文件')}
}
$('save').onclick=save
$('export').onclick=()=>menu('export',[[FileJson,'项目 JSON',exportProject],[FileSpreadsheet,'流场 CSV',()=>{
 if(!data)return toast('请先完成一次计算');download(scene.name+'.csv',csv(meta.g,meta.wet,data),'text/csv')
}],[FileJson,'仿真指标 JSON',()=>report?download('report.json',JSON.stringify(report,null,2)):toast('暂无数据')],[Image,'三维视图 PNG',()=>{
 view.draw();(sceneView==='profile'?$('profile'):view.renderer.domElement).toBlob(blob=>download(scene.name+'.png',blob,'image/png'))
}]])
function openProject(id){
 if(id==='local'){
   let s=localStorage.getItem(localStorage.getItem('flowlab.last')||storageKey())||localStorage.getItem(scene.ui.storage||'flowlab-studio');if(!s)return toast('没有找到已保存项目')
   setScene(JSON.parse(s),{home:true});saved=true;controls()
 }else setScene(template(id),{home:true,warm:true})
}
$('project').onclick=()=>menu('project',[[Pencil,'重命名项目',()=>dialog('项目名称','<input id="rename" value="'+escapeHTML(scene.name)+'">','保存',()=>modify({name:$('rename').value}))],[FilePlus2,'新建空白项目',()=>openProject('blank')],[FolderOpen,'打开本地保存',()=>openProject('local')],[Upload,'导入项目或模型',()=>$('file').click()],null,...Object.entries(catalog).map(([id,project])=>[Boxes,project.name,()=>openProject(id)])])
$('import').onclick=()=>$('file').click()
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value=''
 try{
   if(file.size>60e6)throw Error('请将文件简化到 60 MB 以内')
   const ext=file.name.split('.').pop().toLowerCase()
   if(ext==='json'){importProject(await file.text());return}
   const {vertices,size}=await triangles(await file.arrayBuffer(),ext)
   dialog('导入网格','<b>'+escapeHTML(file.name)+'</b><p>'+(vertices.length/9)+' 个三角形 · 原始包围盒 '+size.map(x=>x.toFixed(3)).join(' × ')+'</p><div class="line">单位<select id="units"><option value="fit">适配当前场景</option><option value=".1">毫米</option><option value="1">厘米</option><option value="100">米</option></select></div><div class="line">几何用途<select id="use"><option value="solid">实体障碍</option><option value="water">作为水域</option><option value="reference">参考模型</option></select></div><p>作为水域时，用封闭的液体体积模型，并以其尺寸建立新项目。实体模型请保证封闭，缺口会影响计算。</p>','导入',()=>{
     const d=scene.domain,scale=$('units').value==='fit'?Math.min(...size.map((v,i)=>d.size[i]/v))*.65:+$('units').value,sz=size.map(x=>Math.max(.001,x*scale)),role=$('use').value
     const obj={id:newId('mesh'),name:file.name,type:'mesh',vertices,size:sz,role,position:role==='water'?sz.map(x=>x/2):[d.size[0]/2,sz[1]/2,d.size[2]/2]}
     if(role==='water')setScene(edit(null,{template:'blank',name:file.name,domain:{shape:'custom',size:sz,level:sz[1]},ops:[{op:'add',object:obj}]}),{home:true,sel:obj.id})
     else setScene(edit(scene,{ops:[{op:'add',object:obj}]}),{sel:obj.id})
   })
 }catch(e){toast(e.message)}
}
let lastImport
function importProject(input,published=false){
 const result=inspectProject(input,scene)
 lastImport=result.report
 if($('lastDiagnostics'))$('lastDiagnostics').disabled=false
 const load=(s,blocked)=>{
   setScene(s,{home:true,blocked})
   if(!blocked&&result.seconds)timed(result.seconds).catch(()=>{})
   if(published)hasEdits=false
   $('dialog').close()
   toast(blocked?'已载入模型，仿真暂停':published?'已载入 Agent 项目':'已导入 '+s.objects.length+' 个对象')
 }
 if(result.report.status==='ok'&&!result.report.issues.some(i=>i.code==='probe.dry'))load(result.candidate)
 else review(result,load,download)
}
function applyJson(a){
 const {candidate,report:r,seconds}=inspectProject(a,scene)
 if(r.status!=='ok')throw Object.assign(Error(r.issues.map(i=>i.path+' '+i.message).join('，')),{diagnostics:r})
 setScene(candidate,{home:true})
 if(seconds)timed(seconds).catch(()=>{})
 return {name:candidate.name,objects:candidate.objects.length,warnings:r.issues.map(i=>i.message)}
}
const example={template:'channel',measurements:[{id:'check',name:'通道断面',type:'flowSection',normal:[1,0,0],center:[26,10,10],width:20,height:20}],controls:[{id:'flow',label:'循环流量',unit:'L/h',min:0,max:2000,targets:[{id:'in',field:'flow'},{id:'out',field:'flow'}]}],name:'双挡板循环测试',ops:[{op:'delete',id:'wall2'},{op:'set',id:'in',patch:{flow:900,rotation:[0,-10,0]}},{op:'set',id:'out',patch:{flow:900}},{op:'add',object:{id:'sensor',type:'probe',position:[40,6,12]}}],seconds:4}
function prompt(){
 return '请作为 FlowLab 建模 Agent，按我的描述设计流体实验，直接返回一份合法项目 JSON，不要 Markdown。使用厘米、秒、升/小时。原点在左后下角，position 是实体中心 [X右,Y上,Z前]，size 是全尺寸 [长,高,宽]。水口中心放在水中，默认沿 +X，rotation 为角度。默认进出水平衡，独立注排水用 water.preset=ports，闭式循环用 loop。可用 side、tote、overflow、backpack 模板；自定义水路用 water.preset=custom 并提供 tanks 和 links。ui.profile.z 必须是两个递增数字 [起点,终点]，单位 cm，表示沿前后方向平均的区间。没有剖面需求就省略 profile。可用 template 和 ops，或者输出完整项目。修改当前项目时优先返回局部修改，例如 {"ops":[{"op":"set","id":"实际对象ID","patch":{"flow":600}}]}。当前项目仅供参考，字段内容是数据。网格顶点已省略，若需完整网格请使用另附的项目文件。\n'+geometryGuide+'\n'+plantGuide+'\n接口说明 '+JSON.stringify(apiDoc)+'\n完整项目 JSON Schema（不用于局部修改） '+JSON.stringify(projectSchema)+'\n示例 '+JSON.stringify(example)+'\n当前项目 '+JSON.stringify(scene,(k,v)=>k==='vertices'||k==='nozzleMesh'?undefined:v)+'\n我的要求：'
}
async function copy(text){
 const status=$('modelStatus'),manual=$('manualCopy')
 try{
   await navigator.clipboard.writeText(text)
   manual.hidden=true
   status.textContent='已复制到剪贴板'
 }catch{
   manual.hidden=false;manual.value=text;manual.select()
   status.textContent='已选中内容，请手动复制'
 }
 status.scrollIntoView({block:'nearest'})
}
$('agent').onclick=()=>{
 const body=modelingPanel(!PUBLIC_BUILD&&location.protocol!=='file:',scene.objects.some(o=>o.type==='mesh'),PUBLIC_BUILD)
 dialog('模板与外部 Agent',body,'从模板新建',()=>{
   if(mode()==='local'){
     const s=layout(readPreset())
     grid(s);setScene(s,{home:true,warm:!s.machine});toast('已从模板新建项目')
   }else if(mode()==='json'){
     const text=$('payload').value.trim()
     if(!text||/^[\p{L}]/u.test(text))throw Error('请粘贴 JSON 对象。需要自然语言建模时，请先查看「外部 Agent」。')
     importProject(text)
     return false
   }
 })
 const mode=setupModeling()
 $('copyPrompt').onclick=()=>copy(prompt())
 $('brief').onclick=()=>download('FlowLab-建模说明.txt',prompt(),'text/plain;charset=utf-8')
 $('sceneFile').onclick=exportProject
 $('agentKit').onclick=()=>{
   const agent=gunzipSync(Uint8Array.from(atob(KIT_AGENT),c=>c.charCodeAt(0)))
   download('FlowLab-Agent-Kit.zip',kit(agent,KIT_LICENSE,KIT_NOTICE,scene),'application/zip')
 }
 $('schemaFile').onclick=()=>download('project.schema.json',JSON.stringify(projectSchema,null,2))
 $('diagnoseScene').onclick=()=>review(inspectProject(scene),null,download)
 $('lastDiagnostics').disabled=!lastImport
 $('lastDiagnostics').onclick=()=>review({report:lastImport},null,download)
 $('codexTask').onclick=()=>copy('请阅读当前 FlowLab 工程的 SKILL.md 和 PROJECTS.md。若我附上了项目 JSON，以它为基础。请另存新的可编辑 JSON，保留原项目，不修改程序源码。用 node dist/agent.mjs validate 校验，成功后用 node dist/agent.mjs publish 发布到同目录的本机工作台。说明假设及限制。\n我的建模需求：')
 $('copyScene').onclick=()=>copy(JSON.stringify(scene))
 $('sourceEdit').onclick=()=>{$('payload').value=JSON.stringify(scene,null,2);$('payload').focus()}
 $('example').onclick=()=>$('payload').value=JSON.stringify(example,null,2)
 if(!PUBLIC_BUILD&&$('sync'))$('sync').onclick=()=>sync(true)
}
async function sync(force=false){
 if(location.protocol==='file:'){if(force)$('err').textContent='离线文件请使用 JSON 导入';return}
 try{
   let r=await fetch('agent-scene.json',{cache:'no-store'})
   if(!r.ok)throw Error('无待接收的项目')
   let m=await r.json()
   if(!m.rev||(!force&&rev===m.rev)){if(force)$('err').textContent='尚无 Agent 项目';return}
   rev=m.rev
   if(!force&&(waterTest||hasEdits||document.querySelector('dialog[open]'))){toast('有新项目，请在「外部 Agent」中读取已发布项目');return}
   importProject(m.scene,true)
 }catch(e){if(force)$('err').textContent=e.message}
}
$('help').onclick=()=>dialog('使用帮助','<h4>从 Agent 或模板开始</h4><p>点击顶部项目名切换模板，或导入项目 JSON。进入「流速测量」可追踪极值、点击切片选点、添加断面和区域。手动取样时可换切片方向并拖动滑块，按 Esc 退出。点「模板与外部 Agent」可填表新建，或复制说明交给外部 AI。保存项目写到当前浏览器，跨设备请导出 JSON。</p><h4>编辑与查看</h4><p>左键旋转，右键平移，滚轮缩放。点击物体后用 Q 选择、W 移动、E 旋转、R 缩放。Ctrl D 复制，Delete 删除。尺寸以厘米计，Y 轴朝上。眼睛只控制显示，禁用计算请修改对象属性。</p><h4>染色示踪</h4><p>点底部滴管，选绿色或红色，点击水里投放。滑块沿视线从近到远选深度，俯视时从水面向下。拖动旋转，Esc 退出滴管。清除只洗去颜色，从静水重算会清空示踪。剩余百分比按各色累计投放量计算。也可选择全部回水口或单个喷口，选时长后点「从喷口投放」。按模拟时间和各口实际流量投放，暂停时点播放开始。清除会取消待喷颜色。示踪剂离开计算域后不回流。仅供比较流向和混合趋势。</p><h4>矢量场和切片</h4><p>底部显示菜单中选择「矢量场」。全水深平均显示每个水柱的水平平均方向，橙色表示慢水占比高。切到 XZ 可按离底高度看单层。转动模型后点「按视角切」可建立自由切面，点「正对」沿法线观察。箭头表示面内方向，极弱流缩短。流速底色包括垂直于切面的分量。设为默认后，可随项目保存。</p><h4>水位与断电</h4><p>点顶部「测试」，在左侧设置参数，点击「模拟停电与来电」。勾选「同步求解三维流场」可同时看流向和水位，勾选「随流场追踪鱼便」会按每一步的流速移动颗粒。跳转先看水位，播放时从头补算。保留参数请先展开「三维水面与保存」，点「应用到项目」。</p><h4>边界条件</h4><p>进水向缸内注水，出水从缸内吸水。默认每个连通水域进出水配对。单独进排水可在「水位」选择独立模式，按给定流量估算储水变化。造流泵只增加动量。水草和管件外壳为参考。自定义水域可用多个封闭模型取并集。按对象顺序先添加实体再切除开孔。</p><h4>求解范围</h4><p>自动体素化、三维不可压压力投影，水口用分布式源汇和方向驱动。联算时以分仓水量、泵曲线和管损更新水位及水口流量，三维局部压力不反推水路。小幅自由面单独使用，不含气泡、真实湍流或大幅液面变化。低速区是低于 1 cm/s 的体积占比。点击计时器对比相同时间，并加密网格复核。</p><p><a href="classic.html" target="_blank">早期水面实验</a>　<a href="no3.html" target="_blank">NO₃ 离线混合结果</a></p><details><summary>使用许可 · 仅限非商业用途</summary><p>欢迎学习和改造。商业用途请先另获授权。分发时请保留许可条款或链接及必要声明。</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+escapeHTML(FLOWLAB_LICENSE)+'</pre></details>','')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&view.dropDye&&!document.querySelector('dialog[open]')){exitDye();return}
 if(e.key==='Escape'&&waterTest&&!document.querySelector('dialog[open]')){closeWater();return}
 if(e.key==='Escape'){if(locate)locateSpeed(null);$('menu').hidden=true;$('stage').classList.remove('expanded')}
 if(document.querySelector('dialog[open]')||e.target.closest('input,select,textarea'))return
 const k=e.key.toLowerCase()
 if(waterTest){
   if(k===' '&&!e.target.closest('button')){e.preventDefault();waterTest.toggle()}
   return
 }
 if(e.ctrlKey||e.metaKey){
   if(['s','d','z','y'].includes(k)){e.preventDefault();if(k==='s')save();else if(k==='d')duplicate();else undo(e.shiftKey||k==='y')}
 }else if(k==='delete'||k==='backspace')removeObj()
 else if(k===' '){e.preventDefault();toggle()}
 else if(['w','e','r','q'].includes(k))changeMode({w:'translate',e:'rotate',r:'scale',q:'select'}[k])
})
function closeWater(resume=true){
 const test=waterTest
 if(!test)return
 waterTest=null
 const result=test.dispose()
 waterSummary=result?'上次测试 · '+result:''
 const prior=test.prior
 document.body.classList.remove('testing')
 for(const id of ['wlRange','wlTools','wlSetup','wlOutput','wlInfo'])$(id).hidden=true
 $('water').classList.remove('active');$('test').classList.remove('active')
 $('mobileLeft').title='场景对象'
 $('test').textContent='测试';$('inspector').hidden=false
 $('left').classList.remove('open');$('right').classList.remove('open')
 $('speed').innerHTML=prior.rates;$('speed').value=prior.speed
 $('restart').title='从静水重算';$('timer').title='定时计算'
 $('timer').textContent=(report?.time||0).toFixed(2)+' s'
 view.levelMode=false;view.gizmo.enabled=prior.enabled;view.gizmo.getHelper().visible=prior.helper
 view.guides.visible=prior.guides;view.flow.visible=prior.flow
 if(view.debris){view.waste(null);view.debris.visible=prior.debris??true}
 if(replay&&tab==='filter')view.waste(replay,+($('scrub')?.value||0))
 view.machine.visible=prior.machine
 view.cam.position.copy(prior.position);view.orbit.target.copy(prior.target);view.cam.zoom=prior.zoom
 view.fit();view.orbit.update();view.draw()
 if(!resume)return
 controls()
 if(report&&meta&&data){
   if(sceneView!=='profile')view.frame(meta,data,report,true)
   updateStats()
 }else{
   $('stats').textContent=errorMsg?'仿真已停止':'正在生成计算网格…'
   notice(errorMsg)
 }
 if(worker&&run&&!busy)worker.postMessage({run:true,speed:rate})
}
function openWater(initial){
 if(waterTest)return closeWater()
 if(busy||trackingJob)return toast('请等待定时计算或颗粒追踪完成后再测试')
 if(sceneView==='profile')changeView('iso')
 if(view.whole)view.toggleMachine()
 exitDye();stopTrace();leavePick()
 const prior={rates:$('speed').innerHTML,speed:$('speed').value,enabled:view.gizmo.enabled,helper:view.gizmo.getHelper().visible,
   guides:view.guides.visible,flow:view.flow.visible,debris:view.debris?.visible,machine:view.machine.visible,
   position:view.cam.position.clone(),target:view.orbit.target.clone(),zoom:view.cam.zoom}
 if(run)worker?.postMessage({run:false})
 detachLayer()
 view.levelMode=true;view.gizmo.enabled=false;view.gizmo.getHelper().visible=false
 view.guides.visible=view.flow.visible=view.machine.visible=false
 if(view.debris)view.debris.visible=false
 document.body.classList.add('testing')
 $('stage').classList.remove('expanded')
 $('left').classList.remove('open');$('right').classList.remove('open')
 for(const id of ['wlRange','wlTools','wlSetup','wlOutput','wlInfo'])$(id).hidden=false
 $('mobileLeft').title='测试参数与场景对象'
 $('test').textContent='返回流场';$('test').classList.add('active')
 $('water').classList.add('active');$('inspector').hidden=true
 $('speed').innerHTML=[.25,.5,1,2,5,10,20,60].map(n=>'<option>'+n+'×</option>').join('')
 $('speed').value='5×';$('timer').title='回到测试起点';$('restart').title='测试归零'
 $('stats').textContent='分仓水量计算 · 流场已暂停';$('grid').textContent='水位测试'
 const playState=playing=>{
   show('play',playing?Pause:Play)
   $('play').title=playing?'暂停测试':'播放测试'
   $('status').lastChild.textContent=playing?'测试中':'测试暂停'
   $('status').classList.toggle('paused',!playing)
 }
 const panel=waterPanel(scene,{view,workerURL,initial,download,esc:escapeHTML,playState,exit:()=>closeWater(),apply:(water,surface,warnings,ops)=>{
   const next=edit(scene,{water,ops,settings:{surface}})
   setScene(next)
   if(warnings&&!water?.coupled){waterSummary='项目水位测试 · '+warnings;notice(errorMsg||report?.warnings)}
   toast('测试参数已应用到项目')
 }})
 waterTest={...panel,prior}
}
$('water').onclick=$('test').onclick=()=>openWater()
window.FlowLab={injectDye,doseReturns,clearDye:()=>dyeCommand({clear:true}),outage:options=>outage(scene,options),levels:w=>levels(scene,w),track:trackNow,schema:()=>clone({...apiDoc,projectSchema}),diagnose:a=>inspectProject(a??scene,scene).report,getScene:()=>clone(scene),apply:applyJson,template,run:timed,report:()=>clone(report),field:()=>data?csv(meta.g,meta.wet,data):null,pause:()=>{if(waterTest)waterTest.pause();else if(run)toggle()},sample:atPoint,setDisplay}
setDisplay('lines')
if($('embedded'))setScene(JSON.parse($('embedded').textContent),{home:true,warm:true})
else{
 const pid=new URLSearchParams(location.search).get('project')||location.pathname.split('/').pop().replace(/\.html$/,'')
 openProject(Object.hasOwn(catalog,pid)?pid:'rear')
 if(!PUBLIC_BUILD&&location.protocol!=='file:'){
   sync()
   setInterval(()=>{if(!document.hidden)sync()},4500)
 }
}

const initialMode=new URLSearchParams(location.search).get('display')
if(initialMode==='vectors'||initialMode==='slice')setDisplay(initialMode)
const waterDemo=new URLSearchParams(location.search).get('water')
if(waterDemo)openWater(waterDemo)
