import {profile,drive} from './nozzle.js'
import {reference} from './water.js'
import {operatingPoint,resistance} from './filtration.js'
import {Matrix4,Quaternion} from 'three'
import {geometry,vec,rotation,clamp,isPort,direction,meshType,outlets} from './model.js'
// Triangle scan conversion along vertical rays. Parity in each column defines the interior.
export function raster(o,g){
 const {nx,ny,nz,sx,sy,step}=g
 const geo=geometry(o)
 geo.applyMatrix4(new Matrix4().compose(vec(o.position),new Quaternion().setFromEuler(rotation(o)),vec(o.size)))
 const p=geo.attributes.position,idx=geo.index?.array
 const hits=new Map(),result=[]
 for(let i=0;i<(idx?.length||p.count);i+=3){
   const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2
   const x=p.getX(a),z=p.getZ(a),vx=p.getX(b)-x,vz=p.getZ(b)-z,wx=p.getX(c)-x,wz=p.getZ(c)-z
   const det=vx*wz-vz*wx
   if(Math.abs(det)<1e-13)continue
   let x0=Math.max(1,Math.ceil((x+Math.min(0,vx,wx))/step[0]+.4999)),x1=Math.min(nx,Math.floor((x+Math.max(0,vx,wx))/step[0]+.5001))
   let z0=Math.max(1,Math.ceil((z+Math.min(0,vz,wz))/step[2]+.4999)),z1=Math.min(nz,Math.floor((z+Math.max(0,vz,wz))/step[2]+.5001))
   for(let j=z0;j<=z1;j++)for(let k=x0;k<=x1;k++){
     const X=(k-.4999983)*step[0]-x,Z=(j-.4999991)*step[2]-z
     const u=(X*wz-Z*wx)/det,v=(vx*Z-vz*X)/det
     if(u<0||v<0||u+v>1)continue
     let key=k+j*sx
     if(!hits.has(key))hits.set(key,[])
     hits.get(key).push(p.getY(a)*(1-u-v)+p.getY(b)*u+p.getY(c)*v)
   }
 }
 for(const [k,values] of hits){
   values.sort((a,b)=>a-b)
   for(let i=0;i+1<values.length;i+=2){
     const bottom=Math.max(1,Math.ceil(values[i]/step[1]+.5)),top=Math.min(ny,Math.floor(values[i+1]/step[1]+.5))
     for(let y=bottom;y<=top;y++)result.push(k+y*sy)
   }
 }
 geo.dispose()
 return result
}
function gridError(message,port){
 const error=new Error(message)
 if(port)error.portId=port.id
 throw error
}
export const sprayWarning='喷孔小于两格，近场流速仅供参考'
export function grid(s,dynamic=false){
 const {shape,size:[l,h,w]}=s.domain,level=dynamic?h:s.domain.level
 const pitch=Math.max(l,level,w)/s.settings.resolution
 const [nx,ny,nz]=[l,level,w].map(x=>Math.max(4,Math.round(x/pitch)))
 const sx=nx+2,sy=sx*(nz+2),M=sy*(ny+2),step=[l/nx,level/ny,w/nz]
 const wet=new Uint8Array(M),warnings=[],g={nx,ny,nz,sx,sy,M,step,l,h,w,level}
 for(let y=1;y<=ny;y++)for(let z=1;z<=nz;z++)for(let x=1;x<=nx;x++){
   if(shape==='box'||shape==='cylinder'&&((x-.5)/nx-.5)**2+((z-.5)/nz-.5)**2<=.25)wet[x+z*sx+y*sy]=1
 }
 const solids=new Uint8Array(M)
 for(const o of s.objects)if(meshType(o)&&o.role!=='reference'&&!o.disabled){
   let a=raster(o,g)
   if(!a.length)warnings.push(o.name+' 未覆盖网格中心，请加密或检查坐标和封闭性')
   for(const i of a){
     if(o.role==='water')wet[i]=1
     else solids[i]=o.role==='solid'?1:0
   }
 }
 const cells=[]
 for(let i=0;i<M;i++){
   if(solids[i])wet[i]=0
   if(wet[i])cells.push(i)
 }
 if(!cells.length)throw Error('流体区为空。自定义容器需添加用途为「流体区」的封闭模型。')
 const component=new Int32Array(M),regions=[]
 for(const i of cells)if(!component[i]){
   const queue=[i],id=regions.length+1;component[i]=id
   for(let t=0;t<queue.length;t++)for(const d of [1,-1,sx,-sx,sy,-sy]){
     const j=queue[t]+d
     if(wet[j]&&!component[j]){component[j]=id;queue.push(j)}
   }
   regions.push({count:queue.length,in:0,out:0})
 }
 const vol=step[0]*step[1]*step[2]
 const filters=[],layer=s.objects.some(o=>o.type==='media'&&!o.disabled&&!o.networkOnly)?new Uint16Array(M):null
 for(const o of s.objects.filter(o=>o.type==='media'&&!o.disabled&&!o.networkOnly)){
   const ids=[...new Set(raster(o,g).filter(i=>wet[i]))]
   if(!ids.length)gridError(o.name+' 未覆盖水域网格，请检查位置或加密网格',o)
   const axis=vec([0,0,0]);axis[o.axis]=1;axis.applyEuler(rotation(o))
   filters.push({o,ids,axis:axis.toArray(),rate:resistance(o)})
   for(const i of ids){
     if(layer[i])gridError(o.name+' 与其他滤材重叠，请分开放置',o)
     layer[i]=filters.length
   }
   if(ids.length*vol<.85*o.size.reduce((a,b)=>a*b))warnings.push(o.name+' 部分未浸没或被遮挡，串联压降估算可能偏低')
 }
 if(s.tracking?.entry&&!s.measurements.some(m=>!m.disabled&&m.type==='flowSection'&&m.id===s.tracking.entry))throw Error('tracking.entry 应引用启用的入滤断面')
 if(s.tracking?.returnId&&!s.objects.some(o=>o.type==='inlet'&&!o.disabled&&o.id===s.tracking.returnId))throw Error('tracking.returnId 应引用启用的回水口')
 if(s.tracking?.release==='point'&&!wet[cellAt(g,s.tracking.center)])throw Error('tracking.center 投放点不在水域内')
 const ref=reference(s)
 const objects=ref?s.objects.map(o=>ref.rates.has(o.id)?{...o,flow:dynamic?1:ref.rates.get(o.id)}:o):s.objects
 const hydraulic=operatingPoint(dynamic?{objects:s.objects}:ref?{objects}:s,filters)
 if(ref){
   hydraulic.mode='reference'
   if(!dynamic)warnings.push('三维流场取初始水位和流量。分仓变化与断电请看「测试」。')
 }
 if(!ref&&s.hydraulics&&regions.filter(r=>r.count>1).length>1)throw Error('泵曲线只支持单一连通循环水域')
 if(!ref&&s.hydraulics&&!hydraulic.flowLh)warnings.push('泵扬程不足，循环停止')
 const requested=objects.some(o=>!o.disabled&&o.flow&&o.nozzle?.refine>1)
 const refining=requested&&!s.water&&s.settings.motion==='none'&&s.settings.surface!=='wave'
 if(requested&&!refining)warnings.push('局部加密未启用 · 水路、运动或波动液面使用均匀网格')
 const ports=[],src=new Float64Array(M),jets=new Float64Array(M*4)
 const stepMax=Math.max(...step)
 for(const o of s.objects.filter(o=>o.type==='plant'&&o.drag&&!o.disabled)){
   const rev=new Quaternion().setFromEuler(rotation(o)).invert()
   const r=vec(o.size).multiplyScalar(.5),p=vec(o.position),v=vec([0,0,0])
   for(const i of cells){
     v.fromArray(center(g,i)).sub(p).applyQuaternion(rev).divide(r)
     const norm=v.x**2+(v.y-1)**2+v.z**2
     if(norm<1)jets[4*i]=Math.max(jets[4*i],o.drag*(1-norm*norm))
   }
 }
 for(const o of objects.filter(o=>isPort(o)&&!o.disabled&&o.flow).flatMap(o=>outlets(o,level))){
   const dir=direction(o),r=o.diameter/2,wid=Math.max(r,stepMax*1.06)
   const nozzle=o.nozzle&&profile(o,dir,stepMax)
   const depth=nozzle?.depth??Math.max(r*.82,stepMax*1.25)
   let nearest=1e20,group=-1
   const list=[]
   const [X,Y,Z]=o.position
   if(X<0||Y<0||Z<0||X>l||Y>level||Z>w)gridError(o.name+' 中心必须在水内或边界上',o)
   for(const i of cells){
     const u=(i%sx-.5)*step[0]-X,v=((i/sy|0)-.5)*step[1]-Y,w=((i%sy/sx|0)-.5)*step[2]-Z
     const d=u*u+v*v+w*w,t=u*dir[0]+v*dir[1]+w*dir[2]
     if(d<nearest){nearest=d;group=component[i]-1}
     if(nozzle){nozzle.sample(list,i,u,v,w,t);continue}
     const weight=Math.max(0,1-(d-t*t)/(1.6*wid*wid))*Math.max(0,1-t*t/(1.45*depth*depth))
     if(weight>0)list.push([i,weight])
   }
   const active=list.filter(([i])=>component[i]===group+1)
   if(!active.length||Math.sqrt(nearest)>Math.max(stepMax*1.3,r))gridError(o.name+' 被阻挡或不在流体区',o)
   if(nozzle){
     const min=o.nozzle.kind==='duckbill'?Math.min(o.nozzle.width,o.nozzle.height):o.diameter
     if(min<stepMax*2.12&&!(refining&&o.nozzle.refine>1))warnings.push(o.name+' 开口小于约两格，计算中已展宽，近场速度仅供参考')
     if(nozzle.extent.some((e,j)=>e>Math.min(o.position[j],[l,level,w][j]-o.position[j])+1e-6))
       warnings.push(o.name+' 出水截面超出水域，流量分配至有效网格')
   }else if(o.spray&&o.diameter<stepMax*1.9){
     const message=sprayWarning
     if(!warnings.includes(message))warnings.push(message)
   }else if(o.diameter<stepMax*1.9)warnings.push(o.name+' 管径小于两格，局部射流将被展宽')
   const reg=regions[group]
   if(o.type==='inlet')reg.in+=o.flow
   if(o.type==='outlet')reg.out+=o.flow
   ports.push({o,active,dir,r,wid,depth,reg,jetArea:nozzle?.area})
 }
 if(dynamic)return {g,wet,cells,src,jets,filters,layer,hydraulic,loops:ref.loops,ports,actual:[],warnings,volume:0,maxSpeed:0}
 const separate=!!ref
 for(const [idx,reg] of regions.entries()){
   if(separate){
     // Linearized storage flux on the initial surface keeps the reference
     // projection compatible without rescaling any of the physical ports.
     if(Math.abs(reg.in-reg.out)>1e-8){
       const top=cells.filter(i=>component[i]===idx+1&&i>=ny*sy)
       if(!top.length)throw Error('独立水口所在水域未接触顶部水面')
       for(const i of top)src[i]+=(reg.out-reg.in)/(3.6*vol*top.length)
       warnings.push('初始三维参考场在顶部均摊储水通量，进出水口保留设定流量')
     }
     continue
   }
   if(!reg.in!==!reg.out)gridError('每个连通水域都须同时有进水和出水。请检查隔板、开口与水位。仅推动缸内水流请使用造流泵。',ports.find(p=>p.reg===reg&&p.o.type!=='pump')?.o)
   if(Math.abs(reg.in-reg.out)>.0001)warnings.push('固定水量模式已按比例将出水调整到 '+reg.in+' L/h')
 }
 let maxSpeed=0
 const actual=[]
 const drag=refining?Float64Array.from({length:M},(_,i)=>jets[4*i]):null
 for(const port of ports){
   const {o,dir,r,wid,reg}=port
   const out=o.type==='outlet',Q=o.flow*(out&&!separate?reg.in/reg.out:1)*(ref||o.type==='pump'||!s.hydraulics?1:hydraulic.flowLh/hydraulic.ratedLh)
   port.Q=Q
   if(o.type==='inlet')port.inflow=Q/3.6/vol/port.active.reduce((sum,t)=>sum+t[1],0)
   maxSpeed=Math.max(maxSpeed,drive(port,Q,jets,(i,q)=>{src[i]+=q/vol}))
   const prior=actual.find(a=>a.id===o.id)
   if(prior)prior.flow+=Q
   else actual.push({id:o.id,type:o.type,flow:Q,direction:dir,...(o.spray?{holes:o.spray.holes,subgrid:r<wid}:{}),...(o.skimmer!=null?{surfacePct:o.skimmer}:{})})
 }
 if(regions.length>1)warnings.push('检测到 '+regions.length+' 个互不连通的水域')
 if(s.settings.motion!=='none'&&s.settings.motion==='rotary'&&s.settings.radius===0)warnings.push('偏心半径为零，仅自转')
 return {g,wet,cells,src,jets,maxSpeed,drag,component,filters,layer,hydraulic,loops:ref?.loops||[],ports,actual,warnings,volume:vol*cells.length/1000}
}
export function cellAt(g,p){
 let [x,y,z]=p.map((v,i)=>Math.floor(v/g.step[i])+1)
 if(x<1||y<1||z<1||x>g.nx||y>g.ny||z>g.nz)return 0
 return x+z*g.sx+y*g.sy
}
export function center(g,i){
 return [(i%g.sx-.5)*g.step[0],((i/g.sy|0)-.5)*g.step[1],((i%g.sy/g.sx|0)-.5)*g.step[2]]
}
