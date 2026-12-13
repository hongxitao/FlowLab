import {createElement, Fish,TestTube,Waves,CircleHelp,Download,RotateCcw,Wind,ScatterChart,Layers,
  Box,Ruler,Maximize,Minimize,Pause,Play,StepForward,Timer,ChevronDown,Droplets,Gauge,Zap,CircleDashed,ArrowUpDown,
  X,Container,Fan,MoveHorizontal,Grid3x3,Cylinder} from 'lucide'
import {geometry,stats,presets,clamp} from './model.js'
import {View} from './view.js'
const icons={Fish,TestTube,Waves,CircleHelp,Download,RotateCcw,Wind,ScatterChart,Layers,Box,Ruler,Maximize,
  Minimize,Pause,Play,StepForward,Timer,ChevronDown,Droplets,Gauge,Zap,CircleDashed,ArrowUpDown,X,Container,Fan,MoveHorizontal,Grid3x3,Cylinder}
const $=id=>document.getElementById(id)
function paintIcons(){document.querySelectorAll('[i]').forEach(el=>el.replaceWith(createElement(icons[el.getAttribute('i')])))}
const view=new View($('view'))
const worker=new Worker(URL.createObjectURL(new Blob([WORKER],{type:'text/javascript'})))
let target=0,s,scenario=0,g,run=true,speed=1,id=0,frame=null,failed=false
function send(m={}){worker.postMessage({run,id,speed,...m})}
function status(){
  $('play').replaceChildren(createElement(run?Pause:Play))
  $('play').title=run?'暂停模拟 (空格)':'继续模拟 (空格)'
  $('status').classList.toggle('paused',!run)
  $('status').lastChild.textContent=run?(target?'计算至 '+target+' s':'运行中'):failed?'已停止':'已暂停'
}
function failure(error){
  failed=true;run=false;status()
  $('note').textContent=error
  $('note').hidden=false
}
worker.onerror=e=>failure('计算线程异常，请重新加载页面。')
let pending=null
worker.onmessage=({data:m})=>{
  if(!pending)requestAnimationFrame(()=>{const latest=pending;pending=null;render(latest)})
  pending=m
}
function render(m){
  if(m.id!==id)return
  if(m.error){failure(m.error);return}
  if(m.done){run=false;target=0;status()}
  frame=m
  const a=stats(g,m.data)
  const cap=Math.max(.001,Math.ceil(a.max*(a.max<.1?1000:100))/(a.max<.1?1000:100))
  $('time').textContent=m.time.toFixed(2)
  const number=(key,q,d,u)=>$(key).innerHTML=q.toFixed(d)+' <small>'+u+'</small>'
  number('volume',a.vol*(s.tube?1000:1),s.tube?2:1,s.tube?'mL':'L')
  number('avg',a.avg,3,'m/s')
  number('max',a.max,3,'m/s')
  number('slow',a.slow,1,'%')
  number('diff',a.diff*1000,2,'mm')
  const ticks=Array.from({length:6},(_,i)=>'<span>'+(cap*((5-i)/5)**2).toFixed(cap<.02?4:cap<.3?3:2)+'</span>').join('')
  if($('ticks').innerHTML!==ticks)$('ticks').innerHTML=ticks
  view.update(g,s,m.data,m.time,cap)
}
function reset(home=false,until=0){
  target=until
  id++;failed=false;frame=null
  $('time').textContent='0.00'
  $('note').hidden=true
  g=geometry(s)
  $('grid').innerText=g.nx+' × '+g.ny+' × '+g.nz
  view.reset(s,g,home)
  status();send({reset:true,target,s})
}
function toggle(){
  target=0;run=!run
  if(failed)return reset()
  status();send()
}
function setActive(key,n){for(const e of $(key).children)e.classList.toggle('active',+e.dataset.n===n)}
function preset(n){
  scenario=n;s={...presets[n]}
  run=true
  setActive('scenarios',n)
  controls()
  $('settings').scrollTop=0
  reset(true)
}
function fill(el){el.style.setProperty('--p',100*(el.value-el.min)/(el.max-el.min)+'%')}
function constraints(){
  if(s.tube)s.W=s.L
  s.level=clamp(s.level,s.tube?1:5,s.H-(s.tube?.2:1))
  s.diam=clamp(s.diam,1,Math.min(10,s.level*.48,s.W*.45))
  s.pos=clamp(s.pos,Math.ceil(s.diam*.9),Math.floor(s.level-s.diam*.9))
  const margin=Math.ceil(90*s.diam/s.W)
  s.depth=clamp(s.depth,margin,100-margin)
  s.od=clamp(s.od,2,Math.min(20,s.L*.24,s.W*.45))
  s.oz=clamp(s.oz,Math.ceil(50*s.od/s.W)+1,99-Math.ceil(50*s.od/s.W))
}
function controls(){
  constraints()
  const icon=i=>'<i i="'+i+'"></i>'
  const unit=(key,label,u,min,max,step)=>'<span class="unit"><input id="v-'+key+'" aria-label="'+label+'" data-key="'+key+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+(+s[key].toFixed(3))+'">'+u+'</span>'
  const dim=(...ary)=>'<div class="dim">'+ary.map(([key,label,u,min,max,step=1])=>'<label>'+label+unit(key,label,u,min,max,step)+'</label>').join('')+'</div>'
  const row=(label,content)=>'<div class="row">'+label+content+'</div>'
  const slider=(key,label,u,min,max,step=1)=>row(label,unit(key,label,u,min,max,step))+'<input type="range" aria-label="'+label+'调节" data-key="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+s[key]+'">'
  const select=(key,label,opts)=>row(label,'<select aria-label="'+label+'" data-key="'+key+'">'+opts.map(([k,v])=>'<option value="'+k+'" '+(k==s[key]?'selected':'')+'>'+v+'</option>').join('')+'</select>')
  const section=(name,i,body,key)=>'<section><div class="sectionhead"><span>'+icon(i)+name+'</span>'+(key?'<button role="switch" aria-checked="'+s[key]+'" aria-label="'+name+'" class="switch '+(s[key]?'active':'')+'" data-switch="'+key+'"></button>':'')+'</div>'+(!key||s[key]?body:'')+'</section>'
  let html=section(s.tube?'试管尺寸':'容器尺寸','Box',
    (s.tube?dim(['L','内径','cm',1,6,.1],['H','高度','cm',5,25,.5]):dim(['L','长度','cm',20,200],['W','宽度','cm',10,100],['H','高度','cm',10,100]))+
    slider('level','水位高度','cm',s.tube?1:5,s.H-(s.tube?.2:1),s.tube?.1:1))
  const margin=Math.ceil(90*s.diam/s.W)
  if(!s.tube)html+=section('造流泵','Fan',
    slider('flow','额定流量','L/h',0,6000,50)+
    select('side','安装位置',[[1,'左侧壁'],[-1,'右侧壁']])+
    slider('pos','泵心高度','cm',Math.ceil(s.diam*.9),Math.floor(s.level-.9*s.diam))+
    slider('angle','出水仰角','°',-45,45)+
    dim(['diam','出口直径','cm',1,Math.min(10,s.level*.48,s.W*.45),.1],['depth','距后壁比例','%',margin,100-margin]),'pump')
  html+=section('容器晃动','MoveHorizontal',
    select('axis','运动方向',[['x','左右 · X'],['z','前后 · Z'],['orbit','水平圆周']])+
    slider('amp','振幅','cm',0,s.tube?.8:8,s.tube?.01:.1)+
    slider('freq','频率','Hz',.1,s.tube?8:3,.05),'shake')
  const m=Math.ceil(50*s.od/s.W)+1
  if(!s.tube)html+=section('圆柱障碍物','Cylinder',
    slider('od','直径','cm',2,Math.min(20,s.L*.24,s.W*.45),.5)+
    slider('ox','距左壁比例','%',30,70)+slider('oz','距后壁比例','%',m,100-m),'post')
  html+=section('计算精度','Grid3x3','<div class="options">'+['快速','标准','精细'].map((l,i)=>'<button data-quality="'+i+'" class="'+(s.quality===i?'active':'')+'">'+l+'</button>').join('')+'</div>')
  if(s.pump){
    const geom=geometry(s)
    if(geom.r*2<2*Math.max(geom.dx,geom.dy,geom.dz))html+='<p class="warning">泵出口小于两个网格宽度，射流会被展宽。请提高精度或减小容器尺寸。</p>'
  }
  $('settings').innerHTML=html
  $('settings').querySelectorAll('[type=range]').forEach(fill)
  paintIcons()
}
function apply(k,val){
  const old=s[k]
  s[k]=val
  controls()
  if(old===s[k])return
  if(['L','H','W','level','post','ox','oz','od','quality'].includes(k)||failed)reset()
  else{g=geometry(s);send({s})}
}
$('settings').oninput=e=>{
  const a=e.target
  if(a.type==='range'){
    $('v-'+a.dataset.key).value=a.value
    fill(a)
  }
}
$('settings').onchange=e=>{
  const a=e.target,key=a.dataset.key
  if(!key)return
  if(!a.value)return controls()
  const v=a.tagName==='SELECT'?(key==='axis'?a.value:+a.value):clamp(+a.value,+a.min,+a.max)
  apply(key,v)
}
$('settings').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
$('settings').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.switch)apply(b.dataset.switch,!s[b.dataset.switch])
  else apply('quality',+b.dataset.quality)
}
$('scenarios').onclick=e=>{const b=e.target.closest('button');if(b)preset(+b.dataset.n)}
$('defaults').onclick=()=>preset(scenario)
$('modes').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const n=+b.dataset.n
  setActive('modes',n)
  $('sliceTools').hidden=n!==2
  view.change(n)
}
$('plane').onchange=e=>{view.axis=e.target.value;view.home(true)}
$('slice').oninput=e=>{
  fill(e.target)
  $('sliceNum').textContent=e.target.value+'%'
  view.fraction=e.target.value/100;view.draw()
}
fill($('slice'))
$('home').onclick=()=>view.home(view.mode===2)
$('dims').onclick=()=>{view.dims=!view.dims;$('dims').classList.toggle('on',view.dims);view.draw()}
$('clock').onclick=()=>$('timed').showModal()
$('cancelTime').onclick=()=>$('timed').close()
$('timeForm').onsubmit=e=>{
  e.preventDefault()
  $('timed').close();run=true;reset(false,Number($('until').value))
}
$('play').onclick=toggle
$('step').onclick=()=>{
  target=0;run=false
  if(failed)reset()
  status();send({single:true})
}
$('restart').onclick=()=>reset()
$('speed').onchange=e=>{speed=parseFloat(e.target.value);send()}
document.onkeydown=e=>{
  if(e.code==='Space'&&!$('timed').open&&!$('manual').open&&!['INPUT','SELECT','BUTTON'].includes(e.target.tagName)){
    e.preventDefault();toggle()
  }
}
$('help').onclick=()=>$('manual').showModal()
$('close').onclick=()=>$('manual').close()
$('full').onclick=async()=>{
  if(document.fullscreenElement)await document.exitFullscreen()
  else try{await $('stage').requestFullscreen()}catch{$('stage').classList.toggle('expanded')}
}
document.onfullscreenchange=()=>{$('full').replaceChildren(createElement(document.fullscreenElement?Minimize:Maximize))}
$('export').onclick=()=>{
  if(!frame)return
  const csv=['time_s,x_m,y_m,z_m,vx_m_s,vy_m_s,vz_m_s,speed_m_s,surface_m']
  const t=frame.time.toFixed(6)
  stats(g,frame.data,(...values)=>csv.push(t+','+values.map(v=>v.toFixed(7)).join(',')))
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([csv.join('\r\n')],{type:'text/csv'}))
  a.download='FlowLab-'+['tank','tube','wave'][scenario]+'-'+t+'s.csv'
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
preset(0)
