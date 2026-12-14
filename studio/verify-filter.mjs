import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {normalize} from './model.js'
import {grid,center} from './grid.js'
import {meters} from './project.js'
import {transport} from './transport.js'
import {inspectProject} from './diagnostics.js'

const base={domain:{shape:'box',size:[16,8,8],level:8},settings:{resolution:16},objects:[]}
const track={release:'point',center:[2,5,4],count:6,seconds:2,settling:1,lift:1}
const gate={type:'flowSection',id:'gate',center:[6,4,4],normal:[1,0,0],width:8,height:8}
const pad={type:'media',id:'pad',axis:'x',size:[2,8,8],position:[9,4,4],capturePct:100}
function trial(objects,config,speed=0){
 const s=normalize({...base,objects,tracking:{...track,...config},measurements:[gate]})
 const gd=grid(s),{g,wet,cells}=gd
 const {planes}=meters(s,g,wet,cells,center)
 const faces=new Float64Array(g.M*3)
 for(const i of cells)if(wet[i-1])faces[i]=speed
 const replay=transport(s.tracking,gd,planes,faces,10,true)
 const r=replay.results
 assert.equal(r.moving+r.settled+r.exited+r.captured,r.count)
 assert.equal(r.heatmap.reduce((a,b)=>a+b.count,0),r.settled)
 return replay
}
const still=trial([],{})
assert.ok(Math.abs(still.paths.at(-2)-3)<1e-5)
assert.equal(trial([],{seconds:7}).results.settled,6)
const floor=trial([{type:'box',size:[16,1,8],position:[8,2.5,4]}],{seconds:8})
assert.equal(floor.results.settled,6)
assert.ok(floor.paths.at(-2)>=3)
const rising=trial([],{center:[2,.001,4],seconds:.1},4)
assert.ok(rising.paths.at(-2)>.001)
const filter=trial([pad],{entry:'gate',settling:0},5)
assert.equal(filter.results.entered,6)
assert.equal(filter.results.captured,6)
assert.equal(filter.results.byMedia.pad,6)
const ports=[{type:'inlet',id:'feed',position:[1,4,4],diameter:2,flow:180},{type:'outlet',position:[14,4,4],diameter:2,flow:180}]
const r=trial(ports,{center:[2,4,4],entry:'gate',settling:0,seconds:12,returnId:'feed'},5).results
assert.equal(r.returned,6);assert.equal(r.entered,6);assert.equal(r.exited,0)
assert.equal(trial(ports,{center:[2,4,4],seconds:4,settling:0},5).results.exited,6)
assert.equal(trial([],{seconds:5,entry:'gate',settling:0},4).results.captured,0)
assert.equal(inspectProject({...base,hydraulics:{curve:[[0,2],[4,5]]}}).report.status,'blocked')
assert.equal(inspectProject({...base,tracking:{count:-1}}).report.status,'blocked')
assert.equal(inspectProject({...base,objects:[pad,{...pad,id:'dup'}]}).report.status,'blocked')
function run(media,hydraulics){
 const input=JSON.stringify({...base,objects:[...ports,media],hydraulics,settings:{resolution:16,coarse:true},
   tracking:{count:32,seconds:8,seed:1,entry:'gate'},measurements:[gate]})
 return JSON.parse(execFileSync(process.execPath,['dist/agent.mjs','run','-','-','2'],{input}))
}
const clean=run(pad)
assert.equal(clean.ports[0].flow,180)
assert.ok(Math.abs(clean.sections[0].netLh-180)<1&&Math.abs(clean.media[0].flowLh-180)<1)
const bypass=run({...pad,size:[2,8,6],position:[9,4,3]})
assert.ok(bypass.media[0].flowLh<clean.media[0].flowLh*.85)
const pump={curve:[[0,10],[360,0]],staticHead:2,pipeHead:2}
const pumped=run(pad,pump),blocked=run({...pad,clogging:95},pump)
assert.ok(blocked.hydraulic.flowLh<pumped.hydraulic.flowLh)
assert.ok(Math.abs(10-blocked.hydraulic.flowLh/36-blocked.hydraulic.systemHeadCm)<1e-7)
assert.equal(run(pad,{...pump,staticHead:12}).maxCms,0)
assert.deepEqual(clean.tracking,run(pad).tracking)
console.log('Media, bypass, pump curve, tracking, bed collision and particle balance passed.')
