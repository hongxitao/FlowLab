// Declarative project interface. All bindings address existing scalar leaves;
// no expressions, property chains from the host, or script execution.
const num=Number.isFinite
const vec3=a=>Array.isArray(a)&&a.length===3&&a.every(num)
const idRE=/^[a-zA-Z0-9_.-]{1,64}$/
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
export const planeAxes=[[2,1],[0,2],[0,1]]
export function leaf(s,t){
 const parts=String(t.field).split('.')
 let o=t.scope==='link'?s.water?.links?.find(l=>l.id===t.id):t.scope==='settings'?s.settings:t.scope==='domain'?s.domain:t.scope==='measurement'?s.measurements.find(m=>m.id===t.id):s.objects.find(p=>p.id===t.id)
 check(o&&/^(area|length|friction|lossK|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|nozzle\.(width|height|spread|angle)|spray\.(holes|length|bodyRadius)|(center|position|rotation|size)\.[012]|keyframes\.\d+\.(time|ax|az|omega|alpha))$/.test(t.field),'无效绑定 '+t.id+' / '+t.field)
 for(const part of parts.slice(0,-1)){check(o&&Object.hasOwn(o,part),'绑定路径不存在');o=o[part]}
 const key=parts.at(-1)
 check(o&&Object.hasOwn(o,key)&&num(o[key]),'字段须为已有数字 '+t.field)
 return {o,key}
}
export function readControl(s,c){
 const t=c.targets[0],{o,key}=leaf(s,t)
 return (o[key]-(t.offset??0))/(t.scale??1)
}
export function applyValues(s,values){
 for(const [id,v] of Object.entries(values)){
   const c=s.controls.find(c=>c.id===id)
   check(c&&num(v)&&v>=(c.min??-Infinity)&&v<=(c.max??Infinity),'控件不存在或超出范围 '+id)
   for(const t of c.targets){
     const {o,key}=leaf(s,t)
     o[key]=v*(t.scale??1)+(t.offset??0)
   }
 }
}
export function checkPlane(p,display){
 check(p&&typeof p==='object'&&!Array.isArray(p),'切面参数应为对象')
 if(p.axis!==undefined)check(['z','x','y','average','free'].includes(p.axis)&&!(p.axis==='average'&&display==='slice'),'切面方向无效')
 if(p.heat!==undefined)check(['speed','slow','none'].includes(p.heat),'矢量底色无效')
 for(const [key,min,max] of [['at',0,100],['yaw',-180,180],['tilt',-90,90],['density',6,45],['length',.5,1.6]]){
   const value=p[key]
   if(value!==undefined)check(num(value)&&value>=min&&value<=max&&(key!=='density'||Number.isInteger(value)),'切面参数无效 '+key)
 }
}
export function validateProject(s){
 s.measurements??=[];s.controls??=[];s.ui??={}
 const {ui,measurements,controls,settings}=s
 check(Array.isArray(measurements)&&measurements.length<=100&&Array.isArray(controls)&&controls.length<=80,'最多 100 个测量和 80 个控件')
 check(typeof ui==='object'&&!Array.isArray(ui),'ui 应为对象')
 const identifiers=new Set(s.objects.map(o=>o.id))
 for(const [i,m] of measurements.entries()){
   m.id??='meter-'+(i+1)
   check(idRE.test(m.id)&&typeof m.id==='string'&&!identifiers.has(m.id),'测量 ID 无效或重复 '+m.id)
   identifiers.add(m.id)
   m.name=String(m.name||m.id).slice(0,50)
   check(['flowSection','speedRegion'].includes(m.type)&&vec3(m.center),'测量需要类型和 center')
   if(m.type==='flowSection'){
     check(vec3(m.normal)&&m.normal.filter(x=>x!==0).length===1&&Math.hypot(...m.normal)===1,'断面法向须为 ±X、±Y 或 ±Z 的单位向量')
     check([m.width,m.height].every(x=>num(x)&&x>0),'断面宽高必须为正数')
   }else check(vec3(m.size)&&m.size.every(x=>x>0),'区域需要正的三维尺寸')
   if(m.track)check(s.objects.some(o=>o.id===m.track),'断面跟随对象不存在 '+m.track)
 }
 const keys=new Set()
 for(const c of controls){
   check(typeof c.id==='string'&&idRE.test(c.id)&&!keys.has(c.id)&&Array.isArray(c.targets)&&c.targets.length>0&&c.targets.length<=350,'控件 ID 重复或缺少绑定')
   keys.add(c.id)
   c.label=String(c.label||c.id).slice(0,48);c.unit=String(c.unit||'').slice(0,18)
   check((c.min==null||num(c.min))&&(c.max==null||num(c.max))&&!(c.min>c.max),'控件范围不合法')
   for(const t of c.targets){
     check(num(t.scale??1)&&(t.scale??1)!==0&&num(t.offset??0),'绑定系数不合法')
     leaf(s,t)
   }
 }
 if(ui.locate!=null)check(['min','max'].includes(ui.locate),'ui.locate 应取 min 或 max')
 if(ui.display!=null)check(['lines','slice','vectors','particles','off'].includes(ui.display),'显示模式无效')
 if(ui.plane!=null)checkPlane(ui.plane,ui.display)
 if(ui.seconds!=null)check(num(ui.seconds)&&ui.seconds>0&&ui.seconds<=180,'定时时间超出范围')
 if(ui.camera)check(vec3(ui.camera)&&Math.hypot(...ui.camera)>0,'相机方向无效')
 if(ui.profile){
   const p=ui.profile
   check(Array.isArray(p.z)&&p.z.length===2&&p.z.every(num)&&p.z[0]<p.z[1]&&p.z[1]>0&&p.z[0]<s.domain.size[2],'剖面 z 范围无效')
   check(Array.isArray(p.labels??[])&&(p.labels??[]).every(l=>num(l.x)&&(l.y==null||num(l.y))&&typeof l.text==='string'),'标注需包含 x、text 和可选 y')
 }
 if(settings.motion==='timeline'||settings.keyframes!=null){
   const f=settings.keyframes
   check(Array.isArray(f)&&f.length>=2&&f.length<=5000,'运动时间表需 2 至 5000 个关键帧')
   for(const [i,k] of f.entries()){
     check(num(k.time)&&(i?k.time>f[i-1].time:k.time===0)&&['ax','az','omega','alpha'].every(a=>num(k[a]??0)),'运动时间须从 0 开始且严格递增，缺省分量为 0')
   }
 }
 return s
}
export function motionAt(a,t){
 const f=a.keyframes,end=f.at(-1).time
 if(a.loop)t%=end
 if(t>end)return [0,0,0,0]
 let i=1
 while(i<f.length-1&&t>f[i].time)i++
 const p=f[i-1],q=f[i],u=(t-p.time)/(q.time-p.time)
 return ['ax','az','alpha','omega'].map(k=>(p[k]??0)*(1-u)+(q[k]??0)*u)
}
export function meters(s,g,wet,cells,center){
 const dims=[g.nx,g.ny,g.nz],stride=[1,g.sy,g.sx],{step}=g
 const planes=[],zones=[]
 for(const m of s.measurements){
   if(m.disabled)continue
   const {id,name}=m,pt=m.center.slice()
   if(m.type==='speedRegion'){
     const ids=cells.filter(i=>center(g,i).every((x,k)=>x>=pt[k]-m.size[k]/2&&x<pt[k]+m.size[k]/2))
     zones.push({id,name,ids});continue
   }
   const a=m.normal.findIndex(v=>v!==0),[b,c]=planeAxes[a],sign=m.normal[a]
   if(m.track)pt[a]=s.objects.find(o=>o.id===m.track).position[a]
   const n=Math.round(pt[a]/step[a]),faces=[]
   const range=(k,size)=>[Math.max(1,Math.ceil((pt[k]-size/2)/step[k]+.5)),Math.min(dims[k]+1,Math.ceil((pt[k]+size/2)/step[k]+.5))]
   const [left,right]=range(b,m.width),[bottom,top]=range(c,m.height)
   if(n>0&&n<dims[a])for(let x=left;x<right;x++)for(let y=bottom;y<top;y++){
     const i=(n+1)*stride[a]+x*stride[b]+y*stride[c]
     if(wet[i]&&wet[i-stride[a]])faces.push(i+a*g.M)
   }
   pt[a]=n*step[a]
   planes.push({id,name,center:pt,faces,area:step[b]*step[c],sign})
 }
 return {planes,zones}
}
export const definitions={
 controls:[{id:'flow',label:'流量',unit:'L/h',min:0,max:3000,targets:[{id:'in',field:'flow'},{id:'out',field:'flow'}]}],
 values:{flow:600},measurements:[{type:'flowSection',id:'gate',center:[10,5,5],normal:[1,0,0],width:10,height:10},{type:'speedRegion',id:'zone',center:[5,5,5],size:[5,5,5]}],
 axes:'Section width/height axes for normals X,Y,Z are Z/Y, X/Z, X/Y. Optional track object id follows normal coordinate. Point probe is an object.',
 ui:{display:'vectors',plane:{axis:'average',heat:'slow',density:18,length:1},locate:'max',title:'参数',hint:'',seconds:8,profile:{name:'正剖面',z:[0,10]}},
 binding:'targets = {id,field,scale=1,offset=0,scope=object|domain|settings|measurement|link}. field = value * scale + offset',
 timeline:'settings.motion = timeline, keyframes [{time:0,ax:0,az:0,omega:0,alpha:0},...], time s, cm/s², rad/s, rad/s². loop optional.'
}
