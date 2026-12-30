import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {normalize,edit,template} from './model.js'
import {grid,center} from './grid.js'
import {run} from './sim.js'
import {coupling} from './coupling.js'
import {preset,area} from './nozzle.js'
import schema from './schemaCheck.js'
globalThis.WASM=readFileSync(new URL('fluid.wasm',import.meta.url)).toString('base64')
const scene=(nozzle,roll=0)=>({
 domain:{shape:'box',size:[12,6,6],level:6},settings:{resolution:48},
 objects:[
  {id:'in',type:'inlet',flow:90,diameter:2,position:[2,3,3],rotation:[roll,0,0],nozzle},
  {id:'out',type:'outlet',flow:90,diameter:2,position:[11,3,3]}
 ]
})
const slit={kind:'duckbill',width:4,height:.75,spread:48}
const valid=normalize(scene(slit))
assert(schema(valid))
assert.equal(area(valid.objects[0]),3)
assert(!edit(valid,{ops:[{op:'set',id:'in',patch:{nozzle:null}}]}).objects[0].nozzle)
for(const n of [{...slit,height:0},{...slit,spread:200},{kind:'swirl',angle:-90},{kind:'unknown'}]){
 const s=scene(n)
 assert(!schema(s))
 assert.throws(()=>normalize(s))
}
for(const patch of [{type:'outlet'},{spray:{holes:3,length:2}}]){
 const s=scene(slit)
 Object.assign(s.objects[0],patch)
 assert(!schema(s))
 assert.throws(()=>normalize(s))
}
const near=(x,y)=>assert(Math.abs(x-y)<1e-6,x+' vs '+y)
function moments(n,roll){
 const {src,jets,g,ports}=grid(normalize(scene(n,roll)))
 near(src.reduce((a,x)=>a+Math.max(0,x),0)*g.step.reduce((a,x)=>a*x)*3.6,90)
 near(src.reduce((a,x)=>a+x,0),0)
 let yy=0,zz=0,curl=0
 for(const [i] of ports[0].active){
   const [,Y,Z]=center(g,i),y=Y-3,z=Z-3
   yy+=y*jets[i*4+2];zz+=z*jets[i*4+3]
   curl+=y*jets[i*4+3]-z*jets[i*4+2]
 }
 return {yy,zz,curl}
}
const normal=moments(slit),rolled=moments(slit,90)
near(normal.yy,0);near(rolled.zz,0);near(normal.zz,rolled.yy);assert(normal.zz>0)
const cone=moments(preset('diffuser'))
near(cone.yy,cone.zz);assert(cone.yy>0)
const spin=moments(preset('swirl'))
assert(spin.curl>0)
near(spin.curl,-moments({kind:'swirl',angle:-30}).curl)
assert(grid(normalize(scene({...slit,height:.1}))).warnings.some(w=>w.includes('展宽')))
const pump=scene(slit)
pump.objects.pop();pump.objects[0].type='pump'
assert(grid(normalize(pump)).src.every(x=>!x))
// Verify the actual velocity field, not only the launch weights.
function sample(roll){
 const s=scene(slit,roll)
 for(const position of [[3,3,4.25],[3,4.25,3]])s.objects.push({type:'probe',position})
 const {report}=run(s,.15)
 return report.probes.map(p=>p.velocity[0])
}
const [wide,thin]=sample(0),[thin2,wide2]=sample(90)
assert(wide>thin&&wide2>thin2)
const coupled=template('backpack')
coupled.settings.resolution=24
coupled.objects.find(o=>o.id==='in').nozzle=slit
const g=grid(normalize(coupled),true)
const link=coupling(coupled,g)
for(const t of [0,20,55]){
 link.update(t)
 near(g.src.reduce((a,x)=>a+x,0),0)
 assert(g.jets.every(Number.isFinite))
}
console.log('Nozzles: discharge, orientation, spread, swirl, coupled levels, schema and WASM passed.')
