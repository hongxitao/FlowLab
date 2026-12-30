import {jet} from './jet.mjs'

// Transfer only the two centre slices, never interpolate across grid levels.
self.onmessage=({data})=>{
 const sim=jet(data),{cells,size}=sim.grid
 const planes=[2,1].map(k=>{
   const normal=3-k
   const indices=[],rects=[]
   cells.forEach(({a,h},i)=>{
     if(a[normal]<=size[normal]/2&&a[normal]+h>size[normal]/2){
       indices.push(i)
       rects.push([a[0]*4,a[k]*4,h*4])
     }
   })
   return {indices,rects,k}
 })
 postMessage({layout:planes.map(p=>p.rects),speed:sim.speed,cells:cells.length})
 let steps=0
 for(let frame=0;frame<=40;frame++){
   const t=frame*.02
   while(sim.time<t-1e-12){sim.step(t-sim.time);steps++}
   const slices=planes.map(({indices,k})=>{
     const out=new Float32Array(indices.length*3)
     const [x,y,z]=sim.u
     indices.forEach((i,n)=>{
       out[3*n]=Math.hypot(x[i],y[i],z[i])
       out[3*n+1]=x[i];out[3*n+2]=sim.u[k][i]
     })
     return out
   })
   postMessage({time:sim.time,steps,slices,sections:[6,13,21].map(x=>sim.section(x))},slices.map(a=>a.buffer))
 }
}
