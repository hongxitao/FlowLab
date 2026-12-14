import {center,cellAt} from './grid.js'
import {rnd} from './model.js'

// Frozen staggered velocity field. Each normal component interpolates between
// the two faces of the current wet cell, including zero flux at solid walls.
export function transport(config,grid,planes,faces,time,replay=false){
 const {g,wet,filters,layer,cells,ports,hydraulic}=grid
 const {step:h,M,sx,sy}=g,stride=[1,sy,sx],pitch=Math.min(...h)
 const {count,seconds,seed,settling,lift,release,entry,returnId}=config
 const plane=entry&&planes.find(p=>p.id===entry)
 if(entry&&!plane)throw Error('请选择有效的入滤断面')
 const gate=new Set(plane?.faces)
 const sinks=new Uint16Array(M),sources=[],routes=[null],loops=new Map()
 for(const loop of grid.loops){
   loops.set(loop.intake,routes.length+1)
   routes.push({...loop,targets:[]})
 }
 if(hydraulic.flowLh>0||hydraulic.mode==='reference')for(const {o,active} of ports){
   if(o.type==='outlet')for(const [i] of active)sinks[i]=loops.get(o.id)||1
   if(o.type==='inlet'){
     const target=active.reduce((a,b)=>a[1]>b[1]?a:b)[0]
     if(o.id===returnId)sources.push(target)
     for(const loop of routes)if(loop?.returnId===o.id)loop.targets.push(target)
   }
 }
 if(returnId&&hydraulic.flowLh>0&&!sources.length)throw Error('回水口未启用')
 const random=rnd(seed),pool=[]
 if(release==='point'){
   if(!wet[cellAt(g,config.center)])throw Error('投放点不在水域内')
 }else{
   for(const i of cells){
     if(release==='bottom'&&wet[i-sy])continue
     const p=center(g,i)
     if(p.every((v,k)=>Math.abs(v-config.center[k])<=config.size[k]/2))pool.push(i)
   }
   if(!pool.length)throw Error('投放范围内没有符合条件的湿网格中心')
 }
 const frames=replay?121:0
 const paths=new Float32Array(frames*count*3),states=new Uint8Array(frames*count)
 const jumps=new Uint8Array(frames*count)
 const deposits=new Map(),byMedia=Object.fromEntries(filters.map(({o})=>[o.id,0]))
 const results={fieldSeconds:time,seconds,count,seed,entered:0,captured:0,exited:0,returned:0,
   settled:0,moving:0,byMedia,heatmap:[],...(loops.size?{virtualCaptured:0}:{})}
 const v=[0,0,0],delta=[0,0,0]
 let firstSum=0,work=0
 for(let n=0;n<count;n++){
   // Independent draws keep starting points paired across material changes.
   const draw=rnd((seed+Math.imul(n+1,2654435761))>>>0)
   const p=release==='point'?[...config.center]:center(g,pool[Math.floor(random()*pool.length)])
   if(release!=='point')for(let k=0;k<3;k++)p[k]+=h[k]*(release==='bottom'&&k===1?-.499:random()-.5)
   let id=cellAt(g,p),elapsed=0,first=false,back=false,state=0,index=0
   let hazard=-Math.log(1-draw())
   function record(){
     while(index<frames&&index*seconds/(frames-1)<=elapsed+1e-8){
       const j=index++*count+n
       paths.set(p,3*j);states[j]=state
     }
   }
   function enter(at=elapsed){
     if(!first){first=true;results.entered++;firstSum+=at}
   }
   while(true){
     if(++work>18000000)throw Error('追踪超过工作量上限，请减少颗粒数量或缩短时长')
     if(sinks[id]){
       if(!plane)enter()
       const route=routes[sinks[id]-1],targets=route?.targets??sources
       if(route?.capturePct&&draw()*100<route.capturePct){
         results.captured++;results.virtualCaptured++;state=2;break
       }
       if(!targets.length){state=3;results.exited++;break}
       if(index<frames)jumps[index*count+n]=1
       id=targets[Math.floor(draw()*targets.length)]
       if(sinks[id])throw Error('回水口与吸水区域重叠')
       const q=center(g,id)
       for(let k=0;k<3;k++)p[k]=q[k]
       if(!back){results.returned++;back=true}
     }
     for(let k=0;k<3;k++){
       const j=id+k*M,w=p[k]/h[k]%1
       v[k]=faces[j]+w*(faces[j+stride[k]]-faces[j])
     }
     v[1]-=settling
     const bed=!wet[id-sy]&&p[1]%h[1]<h[1]*.002
     state=0
     if(bed&&v[1]<=0){
       const lateral=Math.hypot(v[0],v[2])
       if(lateral<=lift){state=1;break}
       // Sliding friction; strong tangential flow gives a short upward kick.
       v[0]*=.55;v[2]*=.55
       v[1]=lateral>2*lift?.25*lateral:0
     }
     if(elapsed>=seconds-1e-9)break
     record()
     const dt=Math.min(seconds-elapsed,.18,.35*pitch/Math.max(.001,Math.abs(v[0]),Math.abs(v[1]),Math.abs(v[2])))
     const prior=id
     for(let k=0;k<3;k++){
       const start=p[k],step=v[k]*dt
       const next=start+step
       const old=Math.floor(start/h[k]),diff=Math.floor(next/h[k])-old
       if(diff){
         const other=id+diff*stride[k]
         if(wet[other]){
           if(plane&&plane.sign===diff&&gate.has(Math.max(id,other)+M*k)){
             const cross=(Math.max(old,old+diff)*h[k]-start)/step
             enter(elapsed+dt*cross)
           }
           id=other;p[k]=next
         }else p[k]=(old+(diff>0?.999999:.000001))*h[k]
       }else p[k]=next
       delta[k]=p[k]-start
     }
     elapsed+=dt
     if(layer){
       const length=.5*Math.hypot(...delta)
       if(length>0)for(const idx of [prior,id]){
         if(!layer[idx])continue
         const {o}=filters[layer[idx]-1]
         hazard+=length*Math.log1p(-o.capturePct/100)
         if(o.capturePct>0&&hazard<=0){state=2;results.captured++;byMedia[o.id]++;break}
       }
       if(state===2)break
     }
   }
   if(state===1){
     results.settled++
     deposits.set(id,(deposits.get(id)||0)+1)
   }else if(state===0)results.moving++
   elapsed=seconds;record()
 }
 results.enteredPct=100*results.entered/count
 results.capturePct=100*results.captured/count
 results.firstEntryMeanS=results.entered?firstSum/results.entered:null
 results.heatmap=[...deposits].map(([id,count])=>({center:center(g,id),count})).sort((a,b)=>b.count-a.count)
 return {results,paths,states,frames,jumps}
}

export function traceExport(scene,{results,paths,states,frames,jumps}){
 return {scene,results,frames,order:'frame, particle, xyz (cm)',stateCodes:['moving','settled','captured','exited'],
   paths:Array.from(paths),states:Array.from(states),jumps:Array.from(jumps)}
}
