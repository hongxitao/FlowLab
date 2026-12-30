import {checkNozzle} from './nozzle.js'
import {network,surfaces,modules,remote,coupled} from './water.js'
import {medium,validateFilter} from './filtration.js'
import {migrate} from './migrate.js'
import {validateProject,applyValues,definitions} from './project.js'
import filtered from './projects/filtered.json' with {type:'json'}
import rear from './projects/rear.json' with {type:'json'}
import mytank from './projects/mytank.json' with {type:'json'}
import channel from './projects/channel.json' with {type:'json'}
import tank from './projects/tank.json' with {type:'json'}
import no3 from './projects/no3.json' with {type:'json'}
import split from './projects/split.json' with {type:'json'}
import waves from './projects/waves.json' with {type:'json'}
import side from './projects/side.json' with {type:'json'}
import tote from './projects/tote.json' with {type:'json'}
import overflow from './projects/overflow.json' with {type:'json'}
import backpack from './projects/backpack.json' with {type:'json'}
import duckbill from './examples/duckbill.json' with {type:'json'}
import pond1 from './projects/pond1.json' with {type:'json'}
import pond2 from './projects/pond2.json' with {type:'json'}
import pond3 from './projects/pond3.json' with {type:'json'}
import pond4 from './projects/pond4.json' with {type:'json'}
export const catalog={rear,duckbill,pond1,pond2,pond3,pond4,mytank,filtered,side,tote,overflow,backpack,split,waves,tank,no3,channel}
import * as T from 'three'
export const types={media:'滤材',inlet:'进水口',outlet:'出水口',pump:'造流泵',rock:'造景石',plant:'水草',box:'长方体',cylinder:'圆柱',sphere:'球体',cone:'圆锥',polygon:'拉伸多边形',pipe:'管道',mesh:'导入网格',probe:'测点'}
export const modes={solid:'实体障碍',void:'切除实体',water:'流体区',reference:'参考模型'}
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const isPort=o=>['inlet','outlet','pump'].includes(o.type)
export const clone=x=>structuredClone(x)
export const vec=a=>new T.Vector3(...a)
export const rotation=o=>new T.Euler(...o.rotation.map(v=>v*Math.PI/180),'YXZ')
export const direction=o=>new T.Vector3(1,0,0).applyEuler(rotation(o)).toArray()
export const rnd=(seed=258)=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
export const meshType=o=>['rock','box','cylinder','sphere','cone','mesh','polygon','pipe'].includes(o.type)
export function defaults(type,s){
 const {size:[L,H,W],level}=s.domain, a=Math.min(L,W,level),d=a*.25
 const obj={type,position:[L*.5,d*.5,W*.5],size:[d,d,d],rotation:[0,0,0],role:meshType({type})?'solid':'reference'}
 if(type==='media')Object.assign(obj,medium())
 if(type==='plant')obj.position[1]=0
 if(type==='polygon')obj.points=[[0,0],[1,0],[1,.4],[.5,1],[0,.6]]
 if(type==='pipe')Object.assign(obj,{inner:.73,size:[d,2*d,d],position:[L/2,d,W/2]})
 if(isPort(obj)){
  let outlet=type==='outlet'
  Object.assign(obj,{position:[outlet?L-a*.15:a*.15,level*(outlet?.38:.77),W*.5],diameter:+(a*.11).toFixed(3),flow:Math.max(1,Math.round(1200*(a/32)**2)),rotation:[0,0,0]})
 }
 if(type==='probe')obj.position=[L/2,level/2,W/2]
 return obj
}
export function template(id='tank'){
 if(id==='blank')return normalize({name:'未命名实验',domain:{shape:'box',size:[90,45,45],level:39},objects:[]})
 if(!Object.hasOwn(catalog,id))throw Error('未知模板 '+id)
 return normalize(catalog[id])
}
function check(truth,msg){if(!truth)throw Error(msg)}
function number(n,min,max,k){check(typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max,k+' 应在 '+min+' 和 '+max+' 之间');return n}
function triple(v,k,min=-1e5){check(Array.isArray(v)&&v.length===3,'需提供 '+k+' [x,y,z]');return v.map(n=>number(n,min,1e5,k))}
export function normalize(src){
 check(src&&typeof src==='object'&&src.domain,'缺少 domain 流体容器')
 check(!src.version||src.version===1,'项目版本不兼容')
 const s=clone(src),d=s.domain
 s.version=1;s.name=String(s.name||'新建实验').slice(0,70)
 check(['box','cylinder','custom'].includes(d.shape),'容器应为 box、cylinder 或 custom')
 d.size=triple(d.size,'容器尺寸',.01)
 number(d.level,.001,d.size[1],'水位')
 s.settings={resolution:42,motion:'none',frequency:1,angle:7,radius:5.5,amplitude:1,duration:5,...s.settings}
 const a=s.settings
 for(let [k,min,max] of [['resolution',16,90],['frequency',0,20],['angle',0,90],['radius',0,200],['amplitude',0,200],['duration',0,600]])number(a[k],min,max,k)
 check(['none','rotary','x','z','orbit','timeline'].includes(a.motion),'不支持的运动')
 s.objects??=[]
 check(Array.isArray(s.objects)&&s.objects.length<=350,'单项目最多 350 个对象')
 const extra=s.objects.filter(o=>o.type==='flowSection'||o.type==='speedRegion')
 if(extra.length){s.objects=s.objects.filter(o=>!extra.includes(o));s.measurements=[...(s.measurements||[]),...extra]}
 if((modules.includes(s.water?.preset)||coupled(s)&&[...remote,'loop'].includes(s.water.preset))&&d.shape==='box'){
   for(const type of ['inlet','outlet'])if(!s.objects.some(o=>o.type===type&&!o.disabled)){
     const o=defaults(type,s),suction=type==='outlet',id='filter-'+type
     let key=id,i=1
     while(s.objects.some(o=>o.id===key))key=id+'-'+i++
     o.position[2]=d.size[2]*.16
     if(suction&&!['loop','hob','tray'].includes(s.water.preset))o.position[1]=Math.min(d.level,s.water.crest??d.level*.95)
     o.flow=s.water.flow??s.objects.find(p=>p.type===(suction?'inlet':'outlet')&&!p.disabled)?.flow??o.flow
     s.objects.push({...o,id:key,name:suction?'过滤吸口':'过滤回水'})
   }
 }
 const ids=new Set();let verts=0
 s.objects=s.objects.map((input,i)=>{
   check(Object.hasOwn(types,input.type),'未知类型 '+input.type)
   const o={...defaults(input.type,s),...(input.type==='media'&&input.material&&['floss','sponge','rings','custom'].includes(input.material)?medium(input.material):{}),...input}
   if(!o.id)o.id=o.type+'-'+(i+1)
   check(typeof o.id==='string'&&/^[\w.-]{1,64}$/.test(o.id)&&!ids.has(o.id)&&o.id!=='domain','ID 重复或无效 '+o.id)
   ids.add(o.id);o.name=String(o.name||types[o.type]+' '+(i+1)).slice(0,64)
   o.size=triple(o.size,'尺寸',.0001);o.position=triple(o.position,'位置');o.rotation=triple(o.rotation,'角度')
   check(Object.hasOwn(modes,o.role),'未知几何用途')
   if(o.type==='pipe')number(o.inner,.01,.99,'管径比')
   if(isPort(o)){number(o.diameter,.0001,1e4,'直径');number(o.flow,0,1e8,'流量')}
   if(o.nozzle!==undefined)checkNozzle(o)
   if(o.spray){
     check(o.type==='inlet','雨淋管必须是进水口')
     if(o.spray.bodyRadius!=null)number(o.spray.bodyRadius,.01,1000,'管体半径')
     number(o.spray.length,.1,10000,'雨淋管长度')
     number(o.spray.holes,2,60,'孔数')
     check(Number.isInteger(o.spray.holes),'孔数应为整数')
   }
   if(o.skimmer!=null){check(o.type==='outlet','表面吸口必须是出水口');number(o.skimmer,0,100,'表吸比例')}
   if(o.drag!=null)number(o.drag,0,100,'植被阻力')
   if(o.opacity!=null)number(o.opacity,0,1,'不透明度')
   if(o.color)check(/^#[0-9a-f]{6}$/i.test(o.color),'颜色格式 #rrggbb')
   if(o.type==='polygon')check(Array.isArray(o.points)&&o.points.length>=3&&o.points.length<1000&&o.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)),'多边形至少需要 3 个二维点')
   if(o.nozzleMesh!==undefined){
     check(isPort(o)&&o.nozzleMesh,'喷口外观需要水口对象')
     number(o.nozzleMesh.width,.01,1000,'模型开口净宽')
     number(o.nozzleMesh.height,.01,1000,'模型开口净高')
   }
   if(o.type==='mesh'||o.nozzleMesh){
     const vertices=o.type==='mesh'?o.vertices:o.nozzleMesh.vertices
     check(Array.isArray(vertices)&&vertices.length>=9&&vertices.length%9===0&&vertices.every(v=>Number.isFinite(v)&&Math.abs(v)<1e7),'网格需要三角形坐标')
     verts+=vertices.length;check(verts<=2700000,'请将总面数简化到 30 万以内')
   }
   return o
 })
 if(s.rear||s.photo||s.machine&&!s.ui)migrate(s)
 validateFilter(s)
 check(Object.hasOwn(surfaces,a.surface??'auto'),'水面模式应为 auto、fixed 或 wave')
 if(s.water!=null)network(s)
 return validateProject(s)
}
export function edit(scene,request){return normalize(compose(scene,request))}
export function compose(scene,request){
 let s=request.template?template(request.template):request.scene?normalize(request.scene):clone(scene)
 check(s,'请提供 scene 或 template')
 if(request.name)s.name=request.name
 for(const key of ['controls','measurements','ui'])if(request[key]!=null)s[key]=clone(request[key])
 for(const key of ['tracking','hydraulics'])if(Object.hasOwn(request,key)){
   const value=request[key]
   if(value===null)delete s[key]
   else{
     check(typeof value==='object'&&!Array.isArray(value),key+' 应为对象')
     s[key]={...s[key],...clone(value)}
   }
 }

 if(Object.hasOwn(request,'water')){
   if(request.water===null)delete s.water
   else s.water=clone(request.water)
   if(!request.controls)s.controls=s.controls.filter(c=>c.targets.every(t=>t.scope!=='link'||s.water?.links?.some(q=>q.id===t.id&&Object.hasOwn(q,t.field))))
 }
 if(request.domain)Object.assign(s.domain,request.domain)
 if(request.settings)Object.assign(s.settings,request.settings)
 for(const a of request.ops||[]){
   let i=s.objects.findIndex(o=>o.id===a.id)
   if(a.op==='add')s.objects.push(a.object)
   else if(a.op==='clear')s.objects=[]
   else if(a.op==='set'){check(i>=0,'找不到对象 '+a.id);const o=s.objects[i]
     if(o.type==='media'&&a.patch?.material&&o.material!==a.patch.material)Object.assign(o,medium(a.patch.material))
     Object.assign(o,a.patch)
     if(a.patch?.nozzle===null)delete o.nozzle
   }
   else if(a.op==='delete'){check(i>=0,'找不到对象 '+a.id);s.objects.splice(i,1)}
   else if(a.op==='array'){
     check(i>=0,'找不到阵列对象');let o=s.objects[i];number(a.count,2,100,'数量');triple(a.step,'阵列步长')
     for(let j=1;j<a.count;j++)s.objects.push({...o,id:o.id+'-'+j,name:(o.name||o.id)+' '+(j+1),position:o.position.map((v,k)=>v+j*a.step[k])})
   }else throw Error('未知操作 '+a.op)
 }
 if(request.ops?.some(o=>['clear','delete'].includes(o.op))){
   const ids=new Set(s.objects.map(o=>o.id))
   s.controls=s.controls.filter(c=>c.targets.every(t=>t.scope&&t.scope!=='object'||ids.has(t.id)))
   if(s.tracking?.returnId&&!ids.has(s.tracking.returnId))s.tracking.returnId=''
   for(const m of s.measurements)if(m.track&&!ids.has(m.track))delete m.track
 }
 if(request.values)applyValues(s,request.values)
 return s
}
export function geometry(o){
 let g
 switch(o.type){
 case 'media':case 'box':g=new T.BoxGeometry();break
 case 'sphere':g=new T.SphereGeometry(.5,32,20);break
 case 'cylinder':g=new T.CylinderGeometry(.5,.5,48);break
 case 'cone':g=new T.ConeGeometry(.5,40);break
 case 'polygon':case 'pipe':{
   const sh=new T.Shape()
   if(o.type==='pipe'){
     sh.absarc(0,0,.5,0,Math.PI*2)
     let hole=new T.Path();hole.absarc(0,0,o.inner*.5,0,Math.PI*2,true);sh.holes.push(hole)
   }else o.points.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z))
   g=new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false,curveSegments:28});g.rotateX(-Math.PI/2)
   break
 }
 case 'mesh':g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o.vertices,3));g.computeVertexNormals();break
 case 'rock':{
   g=new T.IcosahedronGeometry(.5,2)
   const p=g.attributes.position,seed=o.id.split('').reduce((a,c)=>a+c.charCodeAt(0),0)
   for(let i=0;i<p.count;i++){
     let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
     const r=1+.14*Math.sin(8*x+5*z+seed)*Math.sin(y*8+3*z)+.06*Math.cos(17*z-9*y+seed)
     p.setXYZ(i,x*r*(1-.42*y)+.24*y,Math.max(-.33,y*r),z*r)
   }
   g.computeVertexNormals();break
 }
 default:throw Error('不支持的网格')
 }
 g.center();g.computeBoundingBox()
 let size=g.boundingBox.getSize(new T.Vector3())
 g.scale(...size.toArray().map(x=>x>1e-9?1/x:1))
 return g
}
export function fitDomain(s,newD){
 let old=s.domain.size,sz=newD.size
 const scale=sz.map((v,i)=>v/old[i])
 for(const o of s.objects){
   o.position=o.position.map((v,i)=>v*scale[i])
   o.size=o.size.map((v,i)=>v*scale[i])
   if(isPort(o)&&!s.ui?.scaleLayout)o.diameter*=Math.min(...scale)
   if(o.nozzle?.kind==='duckbill'&&!s.ui?.scaleLayout){
     o.nozzle.width*=Math.min(...scale);o.nozzle.height*=Math.min(...scale)
   }
   if(o.spray)o.spray.length*=scale[0]
 }
 s.domain=newD
}
export const apiDoc={version:1,...definitions,water:'Optional {preset:loop|hob|tray|rearbox|sidebox|ports|rear|sump|siphon|backpack|custom,seconds,stopAt,restartAt,coupled:true,particles:false}. Run outage for pump restart and overflow by phase, levels for storage, or simulate for dynamic 3D boundaries. For custom links bind intake, returnId and reverseId. Use fixed surface with coupled, wave separately.',units:'cm, L/h, degrees, seconds. X right, Y up, Z front. Positions are centers from back-left floor. +X port normal, YXZ Euler rotation [x,y,z]. Outlet points downstream into drain.',filtration:'media = porous box, resistance /s, clogging %, capturePct per cm, local axis for series head. tracking = frozen field transport. hydraulics.curve = [L/h,cm] pairs',ports:{nozzle:'inlet / pump only. Optional {kind:duckbill,width:2.4,height:0.4,spread:25} cm, full angle in degrees across local Z, local Y height. Or {kind:diffuser,spread:36} / {kind:swirl,angle:30} signed edge angle, diameter is exit diameter. Optional nozzle.refine = 1 (off), 2, 4, 8 for static tanks without a water network. Separate from spray. Prescribed profiles only.',spray:'inlet only {holes:2..60,length:cm between end holes,bodyRadius:cm}, diameter is per hole. [0,-90,22] faces front/up',skimmer:'outlet surface share 0..100 (%)',drag:'plant resistance 0..100 /s'},photoDesign:{preset:'mytank',params:'flow L/h, elevation degrees, skimmer %, holes, holeDiameter cm, span cm, drag per second'},rearDesign:{preset:'rear',params:'depth 15 cm, flow 600 L/h, level 36 cm, gap 4 cm, crest 32 cm, angle -12 deg'},templates:['blank',...Object.keys(catalog)],types,roles:modes,operations:['add object','set id patch','delete id','array id count step','clear'],domain:{shape:'box | cylinder | custom',size:'[length,height,width]',level:'water depth'},settings:{resolution:'16-90',motion:'none|x|z|orbit|rotary|timeline',angle:'deg',radius:'cm',frequency:'Hz',duration:'s',amplitude:'cm'}}

// Split one filter head into flow-conserving subgrid ports. Keep these positions
// identical in the renderer, the streamline seeds and the projection solver.
export function outlets(o,level){
 if(o.type==='inlet'&&o.spray){
   const {length,holes}=o.spray
   const axis=vec([0,0,-1]).applyEuler(rotation(o)),normal=vec(direction(o))
   return Array.from({length:holes},(_,i)=>({...o,flow:o.flow/holes,
     position:vec(o.position).addScaledVector(axis,length*(i/(holes-1)-.5)).addScaledVector(normal,o.spray.bodyRadius||.75).toArray()}))
 }
 if(o.type==='outlet'&&o.skimmer!=null){
   const [x,,z]=o.position
   return [{...o,flow:o.flow*(1-o.skimmer/100)},{...o,flow:o.flow*o.skimmer/100,position:[x,level-.4,z+1.55],diameter:2.2}].filter(p=>p.flow>0)
 }
 return [o]
}
