// Shared finite-volume time integration. Grid faces carry physical areas
// after scaling by pitch². cross[k] accounts for rectangular base cells.
import {pressure} from './pressure.mjs'
const axes=[0,1,2]
export function advance(grid,{pitch=1,nu=.01,boundary,sink=boundary,inject,drag,cross=[1,1,1],tolerance=1e-4}){
 const {cells,faces}=grid,n=cells.length,m=faces.length,alloc=()=>new Float64Array(n)
 const h=cells.map(c=>c.h*pitch)
 const {lo,hi,weight,invVolume,project,correction}=pressure(grid,pitch)
 const u=[alloc(),alloc(),alloc()],du=[alloc(),alloc(),alloc()]
 const q=new Float64Array(m),axis=new Uint8Array(m),faceArea=new Float64Array(m)
 const frac=new Float64Array(m),halfArea=axes.map(k=>Float64Array.from(h,v=>.5/(v*v*cross[k])))
 const rate=alloc(),diff=alloc()
 faces.forEach(({i,j,k,area},f)=>{
   axis[f]=k;faceArea[f]=area*pitch*pitch;frac[f]=h[i]/(h[i]+h[j])
   diff[i]+=nu*weight[f];diff[j]+=nu*weight[f]
 })
 // Project face velocities globally, then average each pair of opposite
 // face corrections into the cell. Four subfaces share one coarse area.
 function correct(){
   const stats=project(q,boundary,tolerance)
   for(let f=0;f<m;f++){
     const i=lo[f],j=hi[f],v=u[axis[f]]
     const scale=halfArea[axis[f]]
     v[i]+=correction[f]*scale[i];v[j]+=correction[f]*scale[j]
   }
   return stats
 }
 // Impulsive start: incompressibility establishes a potential flow at t=0+.
 let stats=correct(),time=0,steps=0
 function step(limit=Infinity){
   if(!(limit>0))throw Error('Positive step required')
   rate.set(diff)
   for(const v of du)v.fill(0)
   // Upwind momentum transport with one shared flux per subface.
   // The same dt is used on all levels. There are no covered parent cells.
   for(let f=0;f<m;f++){
     const i=lo[f],j=hi[f],s=q[f],from=s>=0?i:j
     rate[from]+=Math.abs(s)
     for(let k=0;k<3;k++){
       const v=u[k],a=du[k],flux=s*v[from]+nu*weight[f]*(v[i]-v[j])
       a[i]-=flux;a[j]+=flux
     }
   }
   inject(du,u,rate)
   let maxRate=0
   for(let i=0;i<n;i++){
     if(sink[i]<0){
       rate[i]-=sink[i]
       for(let k=0;k<3;k++)du[k][i]+=sink[i]*u[k][i]
     }
     maxRate=Math.max(maxRate,rate[i]*invVolume[i])
   }
   const dt=Math.min(limit,.65/maxRate)
   for(let k=0;k<3;k++)for(let i=0;i<n;i++){
     du[k][i]*=dt*invVolume[i]
     if(drag)du[k][i]=(du[k][i]-dt*drag[i]*u[k][i])/(1+dt*drag[i])
     u[k][i]+=du[k][i]
   }
   for(let f=0;f<m;f++){
     // Carry the projected normal flux forward. Relax towards interpolated
     // cell velocity on an advective time scale to limit face/cell drift.
     const i=lo[f],j=hi[f],k=axis[f],v=du[k],w=u[k]
     const blend=.5*dt*(rate[i]*invVolume[i]+rate[j]*invVolume[j])
     const predicted=q[f]+faceArea[f]*(v[i]+frac[f]*(v[j]-v[i]))
     q[f]=predicted+blend*(faceArea[f]*(w[i]+frac[f]*(w[j]-w[i]))-predicted)
   }
   stats=correct()
   time+=dt;steps++
   return {time,dt,steps,...stats}
 }
 return {u,q,step,get time(){return time},get stats(){return stats}}
}
