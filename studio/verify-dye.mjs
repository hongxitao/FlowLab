import assert from 'node:assert/strict'
import fs from 'node:fs'
import {Ray,Vector3} from 'three'
import {dyeTransport} from './dye.js'
import {dyePoint} from './dyeView.js'
import {edit} from './model.js'
import {grid,cellAt,center} from './grid.js'
import {simulation} from './sim.js'
globalThis.WASM=fs.readFileSync('studio/fluid.wasm').toString('base64')
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} vs ${b}`)
const box=edit(null,{template:'blank',domain:{size:[16,16,16],level:16},settings:{resolution:16}})
const field=grid(box),{g,cells,wet,src}=field
const faces=new Float64Array(3*g.M)
const dye=dyeTransport(field,faces)
assert.equal(dye.snapshot(),null)
const p=[7.5,7.5,7.5],q=[8.5,7.5,7.5],i=cellAt(g,p),j=cellAt(g,q)
assert.throws(()=>dye.inject([20,10,3]))
assert.throws(()=>dye.inject(p,'blue'))
assert.throws(()=>dye.inject(p,'green',-1))
assert.equal(dye.snapshot(),null)
dye.inject(p,'green',.4)
dye.advance(1)
assert.deepEqual(dye.sample(p),{green:1,red:0})
assert.equal(dye.sample(q).green,0)
// Face velocity 1 cm/s, clean inflow at p and equal withdrawal at q.
src[i]=1;src[j]=-1;faces[j]=1
dye.advance(.25)
close(dye.sample(p).green,.75);close(dye.sample(q).green,.25)
dye.inject(q,'red',.4)
dye.advance(.25)
close(dye.sample(q).red,.75)
close(dye.snapshot().stats.green.removed,.0625)
close(dye.snapshot().stats.red.removed,.25)
dye.advance(4)
for(const a of Object.values(dye.snapshot().stats))close(a.remaining+a.removed,1)
wet[j]=0;dye.remask();wet[j]=1
assert.equal(dye.sample(q).red,0)
const red=dye.snapshot().stats.red
close(red.remaining+red.removed+red.dry,1)
assert.ok(red.dry>0)
dye.clear();assert.equal(dye.snapshot(),null)
// Even a large dose against a sealed wall cannot seed the opposite side.
for(const k of cells)if(center(g,k)[0]===8.5)wet[k]=0
dye.inject(p,'green',5)
assert.equal(dye.sample([9.5,7.5,7.5]).green,0)
assert.throws(()=>dye.inject(q))
const front=new Ray(new Vector3(2,4,40),new Vector3(0,0,-1))
assert.deepEqual(dyePoint(front,g,25),[2,4,12])
const top=new Ray(new Vector3(2,40,4),new Vector3(0,-1,0))
assert.deepEqual(dyePoint(top,g,75),[2,4,4])
assert.equal(dyePoint(new Ray(new Vector3(-1,3,4),new Vector3(0,0,1)),g,50),null)
// Real WASM flow. Dye must be one-way coupled, not affect velocity.
const scene=edit(null,{template:'pond4',settings:{resolution:32}})
const sim=simulation(scene),control=simulation(scene)
sim.dye.inject([51,10,17],'red',4)
sim.dye.inject([4,10,4],'green',4)
const initial=sim.dye.snapshot().pixels
for(let n=0;n<80;n++){sim.next();control.next()}
assert.deepEqual(sim.data,control.data)
const {pixels,stats}=sim.dye.snapshot()
assert.notDeepEqual(pixels,initial)
for(const a of Object.values(stats))close(a.remaining+a.removed,1)
for(let k=0;k<sim.meta.wet.length;k++)if(sim.meta.wet[k]){
 const v=sim.dye.sample(center(sim.meta.g,k))
 assert.ok(v.green>=0&&v.red>=0)
}
console.log('Dye transport: conservation, wet masks, occlusion, independent colors, direction and one-way coupling OK')
