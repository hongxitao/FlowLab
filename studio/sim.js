import {nested} from './nested.js'
import {fieldCells,indexAt} from './refine.js'
import {dyeTransport} from './dye.js'
import {coupling} from './coupling.js'
import {liveWaste} from './liveWaste.js'
import {waves,levels,coupled} from './water.js'
import {transport} from './transport.js'
import {meters,motionAt} from './project.js'
import {grid,cellAt,center} from './grid.js'
import {normalize} from './model.js'
let mod
export function simulation(scene){
 const s=normalize(scene),a=s.settings,free=waves(s)
 const gridData=grid(s,coupled(s)),link=coupled(s)?coupling(s,gridData):null
 let boundary=link?.update(0),fresh=true
 const {g,wet,src,jets,cells,warnings,maxSpeed,volume,actual,filters,hydraulic}=gridData
 const {step,nx,ny,nz,M,sy}=g,h=Math.min(...step)
 const local=nested(gridData)
 let f,ptr,data,faces
 if(local){
   ;({data,faces}=local)
 }else{
   mod??=new WebAssembly.Module(Uint8Array.from(atob(WASM),c=>c.charCodeAt(0)))
   f=new WebAssembly.Instance(mod,{env:{abort(){throw Error('计算中断')}}}).exports
   ptr=f.init(nx,ny,nz,...step,free)
   const buf=f.memory.buffer
   new Uint8Array(buf,ptr,M).set(wet)
   new Float64Array(buf,f.sourcePtr(),M).set(src)
   new Float64Array(buf,f.jetPtr(),4*M).set(jets)
   if(filters.length){
     const mediaPtr=f.mediaPtr()
     const field=new Float64Array(f.memory.buffer,mediaPtr,M)
     for(const {ids,rate} of filters)for(const id of ids)field[id]=rate
   }
   const ptrData=f.setup()
   if(a.coarse&&!link&&!free&&cells.length>1){
     const start=cells.reduce((a,b)=>src[a]<src[b]?a:b)
     f.coarseSetup(start)
   }
   data=new Float32Array(f.memory.buffer,ptrData,M*3+sy)
   faces=new Float64Array(f.memory.buffer,f.facePtr(),3*M)
 }
 const field=fieldCells(g,cells,center)
 const fieldPosition=(g,i)=>field?field.position[i]:center(g,i)
 const dye=dyeTransport(gridData,faces)
 const particles=link&&s.water.particles?liveWaste(s,gridData,faces):null
 let {planes,zones}=meters(s,g,wet,field?.ids??cells,fieldPosition)
 let time=0,steps=0,peak=0
 const probes=s.objects.filter(o=>o.type==='probe'&&!o.disabled)
 const freq=a.frequency*2*Math.PI
 const waveDt=.62/Math.sqrt(981/h+8*72.14/h**3)
 const meta={g,wet,actual,volume,warnings,version:boundary?.version}
 function sync(){
   boundary=link.update(time)
   new Float64Array(f.memory.buffer,f.sourcePtr(),M).set(src)
   new Float64Array(f.memory.buffer,f.jetPtr(),4*M).set(jets)
   if(!boundary.changed)return
   new Uint8Array(f.memory.buffer,ptr,M).set(wet)
   f.remask();fresh=true
   meta.volume=gridData.volume;meta.version=boundary.version
   ;({planes,zones}=meters(s,g,wet,cells,center))
   dye.remask()
   particles?.clip()
 }
 if(free&&s.domain.shape==='custom')warnings.push('运动边界只作用于计算域顶部的液面')
 if(maxSpeed>600)warnings.push('射流速度过高，建议增大口径或减小流量')
 function next(limit=Infinity){
   if(local){
     const dt=local.step(limit)
     dye.advance(dt);steps++;time+=dt
     return dt
   }
   const cap=Math.min(free?waveDt:.04,.56*h/Math.max(.001,peak,gridData.maxSpeed))
   // Split the interval evenly. A tiny last step before a hydraulic sample
   // amplifies the pressure warm start on the following projection.
   const span=boundary?Math.min(limit,boundary.next-time):Infinity
   const dt=Number.isFinite(span)?span/Math.max(1,Math.ceil(span/cap-1e-9)):Math.min(cap,limit)
   const t=time+.5*dt,q=t*freq
   let ax=0,az=0,alpha=0,omega=0
   if(a.motion==='timeline'){[ax,az,alpha,omega]=motionAt(a,t)}else if(free&&a.motion!=='none'&&(t<a.duration||!a.duration)){
     let G=a.amplitude*freq**2
     if(a.motion==='rotary'){
       const A=a.angle*Math.PI/180
       let ramp=a.duration?Math.min(.5,a.duration/2):.5,v=a.duration?Math.min(t,a.duration-t):t
       let k=Math.PI/ramp,b=v<ramp?.5-.5*Math.cos(k*v):1,db=v<ramp?.5*k*Math.sin(k*v)*(a.duration&&t>a.duration*.5?-1:1):0,ddb=v<ramp?.5*k*k*Math.cos(k*v):0
       omega=A*(db*Math.sin(q)+b*freq*Math.cos(q));alpha=A*((ddb-b*freq**2)*Math.sin(q)+2*db*freq*Math.cos(q))
     }else{
       ax=a.motion==='z'?0:G*Math.sin(q);az=a.motion==='x'?0:G*(a.motion==='z'?Math.sin(q):Math.cos(q))
     }
   }
   peak=f.step(dt,ax,az,alpha,omega,a.radius,fresh?Math.min(500,Math.max(100,4*nx)):free?18:12)
   if(!Number.isFinite(peak)||peak>5000||dt<1e-10)throw Error('超出稳定计算范围，请减小流量或运动强度')
   dye.advance(dt)
   particles?.move(dt)
   steps++;time+=dt;fresh=false
   if(boundary&&time>=boundary.next-1e-8)sync()
   return dt
 }
 function result(){
   const div=local?local.read():f.read()
   let sum=0,slow=0,max=-1,min=Infinity,minId,maxId,lo=0,hi=0
   for(const i of field?.ids??cells){
     const j=i*3,speed=Math.sqrt(data[j]**2+data[j+1]**2+data[j+2]**2)
     if(speed>max){max=speed;maxId=i}if(speed<min){min=speed;minId=i}const w=field?.weight[i]??1;sum+=speed*w;if(speed<1)slow+=w
   }
   for(let k=0;k<sy;k++){lo=Math.min(lo,data[M*3+k]);hi=Math.max(hi,data[M*3+k])}
   if(!Number.isFinite(sum)||hi>g.level*.45||lo<-g.level*.45)throw Error('超过小幅液面模型的适用范围')
   const probeValues=probes.map(o=>{
     const base=cellAt(g,o.position),i=indexAt(g,base,o.position)
     return {id:o.id,velocity:wet[base]?Array.from(data.subarray(3*i,3*i+3)):null}
   })
   const sample=i=>({position:fieldPosition(g,i),velocity:Array.from(data.subarray(3*i,3*i+3)),speedCms:Math.hypot(...data.subarray(3*i,3*i+3))})
   if(!cells.length){max=min=0;minId=maxId=0}
   const extrema={min:sample(minId),max:sample(maxId)}
   const regions=zones.map(({id,name,ids})=>{
     let min=Infinity,max=0,total=0,weight=0
     for(const i of ids){
       const j=i*3,v=Math.hypot(data[j],data[j+1],data[j+2])
       min=Math.min(min,v);max=Math.max(max,v);const w=field?.weight[i]??1;weight+=w;total+=v*w
     }
     return {id,name,count:ids.length,minCms:ids.length?min:null,maxCms:ids.length?max:null,meanCms:ids.length?total/weight:null}
   })
   const sections=planes.map(({id,name,center,faces:ids,area,sign})=>{
     let net=0,reverse=0
     for(const i of ids){const v=faces[i]*sign;net+=v;reverse+=Math.max(0,-v)}
     return {id,name,center,meanNormalCms:ids.length?net/ids.length:null,areaCm2:area*ids.length,netLh:net*area*3.6,reverseLh:reverse*area*3.6}
   })
   const media=filters.map(({o,ids,axis,rate})=>{
     if(link)ids=ids.filter(i=>wet[i])
     let total=0
     for(const i of ids)total+=axis[0]*data[3*i]+axis[1]*data[3*i+1]+axis[2]*data[3*i+2]
     const depth=o.size['xyz'.indexOf(o.axis)],normalCms=total/(ids.length||1)
     const flowLh=total*step[0]*step[1]*step[2]/depth*3.6
     return {id:o.id,rate,normalCms,flowLh,headCm:rate*Math.abs(normalCms)*depth/981}
   })
   if(gridData.externalMedia)media.push(...gridData.externalMedia)
   let state
   if(link){
     const {depth,flow,spillL}=link.at(time)
     const {events,alerts,tanks,links}=link.model
     state={time,depth,flow,spillL,tanks:tanks.map(t=>t.id),links:links.map(q=>q.id),
       events:events.filter(e=>e.time<=time+1e-8),alerts:alerts.filter(e=>e.time<=time+1e-8),
       correctionLh:boundary.correctionLh,version:boundary.version,particles:particles?.snapshot().results}
   }
   return {time,steps,...(state?{coupling:state}:{}),extrema,hydraulic,media,minCms:min,sections,regions,volumeL:gridData.volume,grid:[nx,ny,nz],fluidCells:field?.ids.length??cells.length,...(local?{refinement:local.summary}:{}),maxCms:max,meanCms:sum/(cells.length||1),slowPct:100*slow/(cells.length||1),divRms:div,levelSpanMm:10*(hi-lo),ports:actual,probes:probeValues,warnings:[...warnings,...(hi+g.level>g.h?['预测液面超过容器顶部，未模拟溢流']:[])]}
 }
 function track(config=s.tracking,replay=false){return transport(config,gridData,planes,faces,time,replay)}
 return {link,particles,dye,get time(){return time},next,meta,data,result,track}
}
export function csv(g,wet,data){
 const rows=['x_cm,y_cm,z_cm,vx_cm_s,vy_cm_s,vz_cm_s,speed_cm_s']
 const ids=Array.from(wet.keys()).filter(i=>wet[i]),field=fieldCells(g,ids,center)
 for(const i of field?.ids??ids){
   const v=data.subarray(3*i,3*i+3)
   rows.push([...(field?field.position[i]:center(g,i)),...v,Math.hypot(...v)].map(x=>x.toFixed(6)).join(','))
 }
 return rows.join('\n')
}
export function run(s,seconds,saveTrace=false){
 if(!(Number.isFinite(seconds)&&seconds>=0&&seconds<=180))throw Error('仿真时长应为 0 到 180 秒')
 const sim=simulation(s)
 let i=0
 while(sim.time<seconds-1e-9){
   sim.next(seconds-sim.time)
   if(++i>80000)throw Error('超出 80000 步，请降低精度或缩短时长')
 }
 const report=sim.result()
 if(s.water&&seconds>0)report.water=sim.link?.model??levels(s)
 const experiment=seconds>0&&s.tracking&&!sim.particles?sim.track(s.tracking,saveTrace):null
 if(experiment)report.tracking=experiment.results
 return {report,...sim.meta,data:sim.data,replay:saveTrace?experiment:null}
}
