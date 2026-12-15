import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {edit,template,normalize} from './model.js'
import {levels,network,modules,portRates} from './water.js'
import {simulation} from './sim.js'
import {grid} from './grid.js'
import {coupling} from './coupling.js'
globalThis.WASM=readFileSync(new URL('fluid.wasm',import.meta.url)).toString('base64')
const near=(x,y,eps=1e-6)=>assert.ok(Math.abs(x-y)<eps,x+' vs '+y)
function advance(sim,t){
 while(sim.time<t-1e-8)sim.next(t-sim.time)
 const r=sim.result()
 near(r.time,t)
 assert.ok(Number.isFinite(r.maxCms)&&Number.isFinite(r.divRms))
 near(r.coupling.correctionLh,0)
 const p=r.coupling.particles
 if(p)assert.equal(p.moving+p.settled+p.captured+p.exited,p.count)
 return r
}
const project=template('backpack')
project.settings.resolution=18
Object.assign(project.water,{seconds:60,mouth:9.5,particles:true})
const sim=simulation(project)
const port=(r,id)=>r.ports.find(p=>p.id===id).flow
const initial=advance(sim,0)
near(port(initial,'in'),950)
near(port(initial,'out'),790.92,.1)
const off=advance(sim,20)
assert.ok(port(off,'in')<0&&port(off,'out')>0)
near(off.hydraulic.flowLh,0)
const broken=advance(sim,25)
assert.ok(broken.coupling.events.some(e=>e.kind==='break'))
near(broken.coupling.flow[1],0)
assert.ok(broken.coupling.depth[0]<initial.coupling.depth[0])
const restart=advance(sim,55)
near(port(restart,'in'),950)
near(restart.coupling.flow[1],0)
assert.ok(restart.coupling.version>1)
const g=grid(project,true),binding=coupling(project,g)
for(const t of [0,19,20,22,24.7,55,59]){
 binding.update(t)
 near(g.src.reduce((a,b)=>a+b,0),0)
 for(const p of g.ports)for(const [i] of p.active)assert.ok(g.wet[i])
}
for(const preset of ['loop',...modules,'sump','siphon']){
 const s=edit(null,{template:'blank',settings:{resolution:18},water:{preset,coupled:true,flow:750,stopAt:.25,seconds:2}})
 assert.equal(s.objects.length,2)
 const {links}=network(s)
 assert.ok(links.some(q=>q.intake)&&links.some(q=>q.returnId))
 const r=advance(simulation(s),.5)
 near(r.hydraulic.flowLh,0)
 near(levels(s).balanceErrorL,0)
}
const loop=edit(null,{template:'blank',water:{preset:'loop',coupled:true,particles:true,seconds:2,stopAt:0,restartAt:1,capturePct:100}})
loop.tracking={count:4,release:'point',center:loop.objects.find(o=>o.type==='outlet').position,settling:0}
const trace=simulation(loop)
assert.equal(advance(trace,.9).coupling.particles.captured,0)
assert.equal(advance(trace,1.1).coupling.particles.captured,4)
const small=normalize({domain:{shape:'box',size:[10,10,10],level:5},settings:{resolution:16},
 objects:[{id:'bar',type:'inlet',flow:360,position:[1,4,5]}],water:{preset:'ports',seconds:6,coupled:true}})
const filling=simulation(small)
const filled=advance(filling,5.5)
near(filled.volumeL,1)
near(filled.coupling.spillL,.05)
assert.ok(filled.coupling.version>=8)
const rear=edit(template('filtered'),{water:{preset:'rear',flow:6000,coupled:true,seconds:12}})
const rg=grid(rear,true),link=coupling(rear,rg)
link.update(0)
const before=rg.cells.length
assert.ok(link.update(9.5).changed)
assert.ok(rg.cells.length<before)
near(rg.hydraulic.flowLh,0)
near(rg.src.reduce((a,b)=>a+b,0),0)
const raw=network(project)
const custom={preset:'custom',seconds:3,coupled:true,...raw}
const original=levels(project,custom).frames[0].flow[1]
Object.assign(raw.links[1],{length:100,lossK:4,friction:.03})
assert.ok(levels(project,custom).frames[0].flow[1]<original)
assert.throws(()=>levels(project,{...custom,links:raw.links.slice(1)}),/绑定/)
const cli=JSON.parse(execFileSync(process.execPath,['dist/agent.mjs','run','-','-','0.5'],{
 input:JSON.stringify({template:'backpack',water:{preset:'backpack',coupled:true,stopAt:.25,seconds:2}})}))
assert.ok(port(cli,'in')<0)
near(portRates(cli.water.links,cli.coupling.flow).get('in'),port(cli,'in'))
console.log('Dynamic boundaries, separated intake/return, power loss, reverse flow, wet cells, particles, module defaults, pipe losses and CLI passed.')
