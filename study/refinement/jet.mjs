import {mesh} from './interface.mjs'
import {advance} from './advance.mjs'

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
 const solver=advance(grid,{pitch,nu,boundary,inject(du){
   for(const {i,lateral} of ports){
     du[0][i]+=boundary[i]*speed
     du[side][i]+=boundary[i]*lateral
   }
 }})
 const {q}=solver
 function section(x){
   // Plane must align with a base face. Only signed normal flux is summed.
   if(!Number.isInteger(x)||x<=0||x>=size[0])throw Error('Invalid section index')
   let flux=0,peak=0,momentum=0
   for(let f=0;f<m;f++)if(faces[f].k===0&&faces[f].center[0]===x){
     flux+=q[f];peak=Math.max(peak,q[f]/(faces[f].area*pitch*pitch));momentum+=q[f]**2/(faces[f].area*pitch*pitch)
   }
   return {cm:x*pitch,flow:flux*3.6,peak,momentum}
 }
 return Object.assign(solver,{grid,pitch,ports,speed,section})
}
