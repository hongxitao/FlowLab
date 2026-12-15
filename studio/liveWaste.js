import {center,cellAt} from './grid.js'
import {rnd} from './model.js'
import {trackingDefaults} from './filtration.js'

// Advance with the live face field. Sinks are rebuilt on each hydraulic update.
// A particle leaving the resolved domain is only recirculated on a closed loop.
export function liveWaste(s,grid,faces){
 const {g,cells,wet,filters,layer}=grid,{M,sx,sy,step:h}=g,stride=[1,sy,sx]
 const a=s.tracking||trackingDefaults(s.domain),{count,release,settling,lift}=a
 const paths=new Float64Array(3*count),states=new Uint8Array(count),random=rnd(a.seed)
 const pool=cells.filter(i=>(release!=='bottom'||!wet[i-sy])&&center(g,i).every((v,k)=>Math.abs(v-a.center[k])<=a.size[k]/2))
 if(release==='point'?!wet[cellAt(g,a.center)]:!pool.length)throw Error('初始水域内没有有效的颗粒投放点')
 for(let n=0;n<count;n++){
   const p=release==='point'?a.center:center(g,pool[Math.floor(random()*pool.length)])
   if(release!=='point')for(let k=0;k<3;k++)p[k]+=h[k]*(release==='bottom'&&k===1?-.499:random()-.5)
   paths.set(p,n*3)
 }
 const sinks=new Map(),v=[0,0,0]
 let prev,returned=0
 function clip(){
   for(let n=0;n<count;n++)if(states[n]<2){
     const p=paths.subarray(3*n,3*n+3)
     while(p[1]>0&&!wet[cellAt(g,p)])p[1]-=h[1]
     if(p[1]<=0)states[n]=3
   }
 }
 function move(dt){
   if(prev!==grid.ports){
     prev=grid.ports;sinks.clear()
     for(const {o,active} of prev)if(o.type==='outlet'){
       const loop=grid.loops.find(q=>q.intake===o.id)
       const targets=loop?prev.filter(p=>p.o.id===loop.returnId&&p.o.type==='inlet'):[]
       for(const [i] of active)sinks.set(i,{targets,capture:loop?.capturePct??(o.id===s.objects.find(x=>x.type==='outlet'&&!x.disabled)?.id?s.water.capturePct:0)})
     }
   }
   for(let n=0;n<count;n++){
     if(states[n]>=2)continue
     const p=paths.subarray(3*n,3*n+3)
     let id=cellAt(g,p)
     const sink=sinks.get(id)
     if(sink){
       if(sink.capture&&random()*100<sink.capture)states[n]=2
       else if(!sink.targets.length)states[n]=3
       else{p.set(center(g,sink.targets[Math.floor(random()*sink.targets.length)].active[0][0]));returned++}
       continue
     }
     for(let k=0;k<3;k++){
       const j=id+k*M
       v[k]=faces[j]+p[k]/h[k]%1*(faces[j+stride[k]]-faces[j])
     }
     v[1]-=settling
     states[n]=0
     if(!wet[id-sy]&&p[1]%h[1]<h[1]*.002&&v[1]<=0){
       const lateral=Math.hypot(v[0],v[2])
       if(lateral<=lift){states[n]=1;continue}
       v[0]*=.55;v[2]*=.55;v[1]=lateral>2*lift?.25*lateral:0
     }
     for(let k=0;k<3;k++){
       const d=Math.sign(v[k]),step=Math.min(.96*h[k],Math.abs(v[k]*dt))*d
       const next=p[k]+step,old=Math.floor(p[k]/h[k])
       if(Math.floor(next/h[k])!==old){
         if(!wet[id+d*stride[k]]){p[k]=(old+(d>0?.999999:.000001))*h[k];continue}
         id+=d*stride[k]
       }
       p[k]=next
       const medium=layer?.[id]
       if(medium&&step&&random()<1-(1-filters[medium-1].o.capturePct/100)**Math.abs(step)){states[n]=2;break}
     }
   }
 }
 function snapshot(){
   const totals=[0,0,0,0]
   for(const state of states)totals[state]++
   const [moving,settled,captured,exited]=totals
   return {paths,states,results:{count,moving,settled,captured,exited,returned}}
 }
 return {clip,move,snapshot}
}
