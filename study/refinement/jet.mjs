import {mesh} from './interface.mjs'
import {pressure} from './pressure.mjs'

// Static nested blocks touch the inlet wall. X downstream, Y up, Z across.
export function jet({flow=120,spread=25}={}){
 if(!(Number.isFinite(flow)&&flow>=30&&flow<=240&&Number.isFinite(spread)&&spread>=0&&spread<=60))
   throw Error('Invalid jet settings')
 const pitch=.4,nu=.01,area=2.4*.4,Q=flow/3.6,speed=Q/area
 const size=[26,12,16],blocks=[
   {lo:[0,3,2],hi:[13,9,14]},
   {lo:[0,4,4],hi:[6,8,12]}
 ]
 const grid=mesh(size,blocks),{cells,faces}=grid
 const n=cells.length,m=faces.length,alloc=()=>new Float64Array(n)
 const {lo,hi,weight,invVolume,project,correction}=pressure(grid,pitch)
 const boundary=alloc(),h=cells.map(c=>c.h*pitch),ports=[]
 const side=2,thin=1
 let inlet=0,outlet=0
 cells.forEach(({a,c,h:b},i)=>{
   if(a[0]===0&&Math.abs(c[thin]-size[thin]/2)<.5&&Math.abs(c[side]-size[side]/2)<3){
     const lateral=speed*Math.tan(spread*Math.PI/360)*(c[side]-size[side]/2)/3
     boundary[i]=h[i]**2*speed;inlet+=boundary[i]
     ports.push({i,lateral})
   }
   if(a[0]+b===size[0]){
     boundary[i]=-Q*b*b/(size[1]*size[2]);outlet-=boundary[i]
   }
 })
 if(Math.max(Math.abs(inlet-Q),Math.abs(outlet-Q))>1e-9)throw Error('Unbalanced boundaries')
 const u=[alloc(),alloc(),alloc()],du=[alloc(),alloc(),alloc()]
 const q=new Float64Array(m),axis=new Uint8Array(m),faceArea=new Float64Array(m)
 const frac=new Float64Array(m),halfArea=Float64Array.from(h,v=>.5/(v*v))
 const rate=alloc(),diff=alloc()
 faces.forEach(({i,j,k,area},f)=>{
   axis[f]=k;faceArea[f]=area*pitch*pitch;frac[f]=h[i]/(h[i]+h[j])
   diff[i]+=nu*weight[f];diff[j]+=nu*weight[f]
 })
 // Project face velocities globally, then average each pair of opposite
 // face corrections into the cell. Four subfaces share one coarse area.
 function correct(){
   const stats=project(q,boundary)
   for(let f=0;f<m;f++){
     const i=lo[f],j=hi[f],v=u[axis[f]]
     v[i]+=correction[f]*halfArea[i];v[j]+=correction[f]*halfArea[j]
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
   for(const {i,lateral} of ports){
     du[0][i]+=boundary[i]*speed
     du[side][i]+=boundary[i]*lateral
   }
   let maxRate=0
   for(let i=0;i<n;i++){
     if(boundary[i]<0){
       rate[i]-=boundary[i]
       for(let k=0;k<3;k++)du[k][i]+=boundary[i]*u[k][i]
     }
     maxRate=Math.max(maxRate,rate[i]*invVolume[i])
   }
   const dt=Math.min(limit,.65/maxRate)
   for(let k=0;k<3;k++)for(let i=0;i<n;i++){
     du[k][i]*=dt*invVolume[i]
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
 function section(x){
   // Plane must align with a base face. Only signed normal flux is summed.
   if(!Number.isInteger(x)||x<=0||x>=size[0])throw Error('Invalid section index')
   let flux=0,peak=0,momentum=0
   for(let f=0;f<m;f++)if(!axis[f]&&faces[f].center[0]===x){
     flux+=q[f];peak=Math.max(peak,q[f]/faceArea[f]);momentum+=q[f]**2/faceArea[f]
   }
   return {cm:x*pitch,flow:flux*3.6,peak,momentum}
 }
 return {grid,pitch,u,q,ports,speed,step,section,get time(){return time},get stats(){return stats}}
}
