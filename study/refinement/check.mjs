import assert from 'node:assert/strict'
import {mesh,plan} from './interface.mjs'
import {pressure} from './pressure.mjs'
import {jet} from './jet.mjs'
const tank=[90,45,45]
const boxes=[
 {lo:[1,16,13],hi:[21,28,31]},
 {lo:[3,18,15],hi:[17,26,29]},
 {lo:[4,20,17],hi:[14,24,27]}
]
const counts=plan(tank,boxes)
console.log('60 cm tank, 30 cm water, active cells by level',counts,'total',counts.reduce((a,b)=>a+b))
assert.throws(()=>plan(tank,[boxes[0],boxes[0]]))
const domain=mesh([12,8,8],[{lo:[2,1,1],hi:[10,7,7]},{lo:[4,2,2],hi:[8,6,6]}])
const {cells,faces}=domain
assert.equal(cells.length,domain.counts.reduce((a,b)=>a+b))
assert.equal(cells.reduce((s,c)=>s+c.h**3,0),12*8*8)
const groups=new Map()
for(const f of faces){
 const a=cells[f.i],b=cells[f.j]
 if(a.h===b.h)continue
 const k=[f.k,a.h>b.h?f.i:f.j,a.h>b.h?1:-1].join(':')
 if(!groups.has(k))groups.set(k,[])
 groups.get(k).push(f.area/Math.max(a.h,b.h)**2)
}
assert(groups.size>0)
for(const fractions of groups.values())assert.deepEqual(fractions,[.25,.25,.25,.25])
console.log('3D fixture',cells.length,'cells,',groups.size,'coarse transition faces')
// A linear pressure field has the same normal gradient on every face
// of a given axis, including joins that have offset cell centres.
const test=pressure(domain),slope=[2,-3,1.25]
const grad=new Float64Array(faces.length)
test.gradient(cells.map(({c})=>c.reduce((v,x,k)=>v+x*slope[k],0)),grad)
faces.forEach(({k,area},i)=>assert(Math.abs(grad[i]/area+slope[k])<1e-11))
function project(speed,predict){
 const rhs=Float64Array.from(cells,({a,h})=>speed*h*h*((a[0]===0)-(a[0]+h===domain.size[0])))
 const q=Float64Array.from(faces,f=>f.area*predict(f.center,f.k))
 const stats=pressure(domain).project(q,rhs,1e-10)
 faces.forEach((f,i)=>f.flux=q[i])
 return stats
}
for(const sign of [1,-1]){
 const speed=sign*2
 const uniform=project(speed,(_,axis)=>axis===0?speed:0)
 assert.equal(uniform.before,0)
 assert.equal(uniform.after,0)
 const stats=project(speed,([x,y,z],axis)=>axis===0?
    speed*(1+3*Math.exp(-((y-4)**2+(z-4)**2/4))*Math.sin(Math.PI*x/12)):
    sign*.25*Math.sin(y+z+x+axis))
 const planes=[2,4,6,8,10].map(x=>faces.reduce((q,f)=>q+(f.k===0&&f.center[0]===x?f.flux:0),0))
 assert(stats.before>1&&stats.after<1e-8)
 for(const q of planes)assert(Math.abs(q-speed*64)<1e-8)
 console.log({speed,...stats,planes})
}

// Dynamic case. Check the outlet and the two transition planes before
// and after the jet arrives, independently of the net flow constraint.
assert.throws(()=>jet({flow:NaN}))
const sim=jet()
assert.equal(sim.ports.length,24*4)
assert.equal(sim.grid.counts.reduce((a,b)=>a+b),22296)
let worst=0,steps=0
for(let f=1;f<=40;f++){
 const t=f*.02
 while(sim.time<t-1e-12){
   const s=sim.step(t-sim.time)
   assert(s.dt>0&&s.dt<.01&&s.after<=1.01e-4)
   worst=Math.max(worst,s.after)
   steps++
 }
 assert(Math.abs(sim.time-t)<1e-10)
 const planes=[1,6,13,21,25].map(x=>sim.section(x))
 for(const {flow,momentum} of planes)assert(Math.abs(flow-120)<.005&&Number.isFinite(momentum))
 const peaks=planes.map(p=>p.peak)
 if([2,10,25,40].includes(f))console.log(t,'s, peak axial cm/s at x = 4, 24, 52, 84, 100 mm',peaks.map(x=>x.toFixed(2)))
 if(f===2)assert(peaks[0]>20&&peaks[1]<5)
 if(t===.2)assert(peaks[1]>15&&peaks[2]<5)
 if(t===.5)assert(peaks[2]>10&&peaks[3]<5)
 if(t===.8)assert(peaks[3]>8)
 for(const v of sim.u)assert(v.every(x=>Number.isFinite(x)&&Math.abs(x)<sim.speed*2))
 // A symmetric inlet must not impart net transverse momentum.
 for(const k of [1,2]){
   let drift=0
   sim.grid.cells.forEach(({h},i)=>drift+=h**3*sim.u[k][i])
   assert(Math.abs(drift)<.01)
 }
}
console.log({worst,steps})
