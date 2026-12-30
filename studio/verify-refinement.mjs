import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {edit,template,normalize} from './model.js'
import {simulation,csv} from './sim.js'
import {cutCells} from './planes.js'
import {cellAt,center} from './grid.js'
import {indexAt,pointSample} from './refine.js'
import {inspectProject} from './diagnostics.js'
import schema from './schemaCheck.js'
globalThis.WASM=readFileSync(new URL('fluid.wasm',import.meta.url)).toString('base64')
function near(a,b,tol=1e-5){assert(Math.abs(a-b)<tol,a+' vs '+b)}
const scene=template('duckbill')
assert(schema(scene))
const feed=scene.objects[0]
for(const refine of [-1,0,3,16,'4']){
 const invalid=structuredClone(scene)
 invalid.objects[0].nozzle.refine=refine
 assert(!schema(invalid))
 assert.throws(()=>normalize(invalid))
}
scene.objects.push({id:'point',type:'probe',position:[4.3,4.1,4.1]})
scene.measurements=[
 {type:'flowSection',id:'mid',center:[8,4,4],normal:[1,0,0],width:8,height:8},
 {type:'speedRegion',id:'tank',center:[8,4,4],size:[16,8,8]}
]
const sim=simulation(scene),{g,wet}=sim.meta
assert.deepEqual(inspectProject(scene).report.summary.refinement,sim.result().refinement)
const {factor}=g.refinement
assert.equal(factor[cellAt(g,feed.position)],4)
assert.equal(factor[cellAt(g,[15,4,4])],1)
for(const i of wet.keys())if(wet[i]){
 for(const s of [1,g.sy,g.sx])if(wet[i+s]){
   assert(factor[i]<=2*factor[i+s]&&factor[i+s]<=2*factor[i])
 }
}
sim.dye.doseReturns('green',.02,'feed')
while(sim.time<.04-1e-10)sim.next(.04-sim.time)
const r=sim.result(),dye=sim.dye.snapshot().stats.green
near(dye.added,120/3.6*.02/.5**3)
near(dye.remaining+dye.removed,1)
near(r.sections[0].netLh,120,.05)
near(r.volumeL,1.024)
near(r.regions[0].meanCms,r.meanCms)
assert(r.divRms<.001&&r.maxCms>20)
assert.equal(r.fluidCells,r.regions[0].count)
assert.equal(r.fluidCells,csv(g,wet,sim.data).split('\n').length-1)
const p=scene.objects.at(-1).position,i=cellAt(g,p)
assert(indexAt(g,i,p)>g.M)
assert.deepEqual(pointSample(g,i,p,sim.data,center).velocity,r.probes[0].velocity)
const layout=cutCells(sim.meta,{axis:'y',at:50})
assert(layout.cells.some(c=>c.index>g.M))
let area=0
const v=layout.positions
for(let j=0;j<v.length;j+=9)area+=.5*Math.abs((v[j+3]-v[j])*(v[j+8]-v[j+2])-(v[j+6]-v[j])*(v[j+5]-v[j+2]))
near(area,128)
const basic=edit(scene,{ops:[{op:'set',id:'feed',patch:{nozzle:{...feed.nozzle,refine:1}}}]})
assert(!simulation(basic).meta.g.refinement)
const wave=simulation(edit(scene,{settings:{surface:'wave'}}))
assert(!wave.meta.g.refinement&&wave.meta.warnings.some(w=>w.includes('局部加密未启用')))
// Multiple overlapping, rotated patches, different dx/dy/dz, and an obstacle.
const mixed=structuredClone(scene)
mixed.domain.level=7.8
mixed.domain.size[2]=8.2
mixed.objects.push({id:'b',type:'inlet',position:[4.5,4,5],rotation:[15,10,20],flow:60,diameter:1,nozzle:{kind:'diffuser',spread:40,refine:2}},
 {id:'stone',type:'box',role:'solid',position:[5,2,4],size:[1,2,2]})
mixed.objects[1].flow=180
const multi=simulation(mixed)
for(let t=0;t<5;t++)multi.next()
const y=multi.result()
assert.equal(y.refinement.ports.length,2)
assert.equal(multi.meta.g.refinement.factor[cellAt(multi.meta.g,[5,2,4])],0)
near(y.sections[0].netLh,180,.05)
const huge=template('duckbill')
huge.objects[0].nozzle={...huge.objects[0].nozzle,width:7,height:7,refine:8}
const limited=simulation(huge)
assert(!limited.meta.g.refinement&&limited.meta.warnings.some(w=>w.includes('12 万')))
const pipe=template('backpack')
pipe.settings.resolution=24
pipe.objects.find(o=>o.id==='in').nozzle=feed.nozzle
const linked=simulation(pipe)
assert(!linked.meta.g.refinement&&linked.meta.warnings.some(w=>w.includes('局部加密未启用')))
linked.next()
const pump=template('duckbill')
pump.objects=[{...pump.objects[0],type:'pump',rotation:[90,-45,0],nozzle:{kind:'swirl',angle:-25,refine:2}}]
const closed=simulation(pump)
closed.next()
assert(closed.result().maxCms>0&&closed.result().divRms<.001)
console.log('Nested jet: leaf sampling, sections, volume weights, masks, cuts, dosing, rotation, overlap, pump and fallback passed')
