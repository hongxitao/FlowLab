import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {levels,defaultsWater,suggest} from './water.js'
import {liveWarnings} from './waterPanel.js'
import {grid} from './grid.js'
import {normalize,template,edit} from './model.js'
import {transport} from './transport.js'
import {inspectProject} from './diagnostics.js'
const near=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b)
const api=(cmd,input,seconds=.1)=>JSON.parse(execFileSync(process.execPath,['dist/agent.mjs',cmd,'-','-',String(seconds)],{input:JSON.stringify(input)}))
function check(s,w){
 const r=levels(s,w)
 near(r.balanceErrorL,0)
 assert.ok(r.tanks.every(t=>t.min>=0&&t.max<=t.height))
 return r
}
const main=template('mytank'),rear=template('filtered')
assert.equal(suggest(main),'loop')
assert.equal(suggest(rear),'rear')
const old=grid(main)
const loop=edit(main,{water:{preset:'loop',seconds:5}})
assert.deepEqual(grid(loop).src,old.src)
near(check(loop).tanks[0].end,32)
const small={domain:{shape:'box',size:[10,10,10],level:5},settings:{resolution:16},objects:[],water:{preset:'ports',seconds:10}}
const inlet={id:'bar',type:'inlet',flow:360,position:[1,4,5]}
const outlet={id:'drain',type:'outlet',flow:180,position:[9,2,5]}
const withPorts=(...objects)=>normalize({...small,objects})
let r=check(withPorts(inlet))
near(r.addedL,1);near(r.spillL,.5);near(r.tanks[0].end,10)
r=check(withPorts(outlet))
near(r.removedL,.3);near(r.tanks[0].end,2)
near(r.events[0].time,6)
const both=withPorts(inlet,outlet)
near(check(both).tanks[0].end,10)
assert.deepEqual(grid(both).actual.map(a=>a.flow),[360,180])
near(grid(both).src.reduce((a,v)=>a+v),0)
assert.equal(inspectProject(withPorts(inlet)).report.status,'ok')
assert.throws(()=>grid(edit(withPorts(inlet),{water:null})))
const wave=api('run',{...small,settings:{resolution:16,surface:'wave'}})
near(wave.maxCms,0);near(wave.levelSpanMm,0)
const response=api('run',{...both,settings:{resolution:16,surface:'wave'}})
assert.ok(response.levelSpanMm>0&&response.maxCms>0)
near(response.water.tanks[0].end,10)
const linked=edit(both,{water:{preset:'loop',capturePct:100}})
const gd=grid(linked)
assert.deepEqual(gd.actual.map(o=>o.flow),[360,360])
const tr=transport({count:4,seconds:1,seed:42,release:'point',center:outlet.position,settling:0,lift:1},gd,[],new Float64Array(gd.g.M*3),0)
assert.equal(tr.results.virtualCaptured,4)
assert.throws(()=>edit(main,{water:{preset:'custom',tanks:[{id:'a',height:10,level:5,area:10,rect:[0,0,-1,10]}],links:[]}}))
const big=check(rear,{preset:'rear',seconds:30,flow:6000})
assert.deepEqual(big.events.map(e=>e.kind),['spill','dry'])
assert.deepEqual(big.alerts.map(e=>e.kind),['high','low'])
for(const e of big.alerts){
 const frame=big.frames.find(f=>Math.abs(f.time-e.time)<1e-8)
 assert.ok(liveWarnings(big,frame,frame.flow).warned.has(e.id))
}
const silent=check(rear,{preset:'rear',seconds:30,flow:6000,warnCm:0})
assert.deepEqual(silent.alerts,[])
assert.deepEqual(silent.events,big.events)
near(big.tanks.at(-1).min,5)
assert.deepEqual(big.tanks.at(-1).rect,[45,0,15,15])
assert.deepEqual(big.tanks[0].rect,[0,16,60,24])
for(const t of big.tanks)near(t.rect[2]*t.rect[3],t.area)
for(const e of big.events)assert.ok(big.frames.some(f=>Math.abs(f.time-e.time)<1e-8))
const side=check(template('side'))
assert.deepEqual(side.tanks[2].rect,[50,21,10,19])
assert.equal(check(template('tote')).tanks[1].base,50)
assert.equal(check(rear,{preset:'rear'}).events.length,0)
assert.ok(check(edit(rear,{values:{clog:85}}),{preset:'rear'}).tanks.at(-1).min<check(rear,{preset:'rear'}).tanks.at(-1).min)
const base={...defaultsWater(main,'backpack'),flow:950}
const kept=check(main,base)
assert.deepEqual(kept.events.map(e=>e.kind),['stop','restart'])
assert.ok(kept.frames.at(-1).flow[1]>0)
const failed=check(main,{...base,mouth:9.5})
assert.deepEqual(failed.events.map(e=>e.kind),['stop','break','restart','spill','dry'])
assert.equal(failed.frames.at(-1).flow[1],0)
const restored=failed.frames.find(f=>f.time>=55)
const status=liveWarnings(failed,restored,restored.flow)
assert.equal(status.off,false)
assert.match(status.messages.join(),/断虹吸/)
const empty=check(main,{...base,primed:false})
assert.equal(empty.events[0].kind,'unprimed')
const sump=check(main,{...defaultsWater(main,'sump'),stopAt:0,seconds:30})
near(sump.tanks[0].end,29)
const stalled=check(edit(main,{hydraulics:{curve:[[0,10],[1000,0]]}}),{preset:'sump',seconds:1})
assert.equal(stalled.events[0].kind,'stall')
const direct=api('levels',{template:'filtered',water:{preset:'rear',flow:6000,seconds:30}})
near(direct.spillL,big.spillL)
const tanks=[{id:'a',area:225,height:40,level:36},{id:'b',area:1500,height:50,level:20}]
const custom={preset:'custom',seconds:20,tanks,links:[
 {id:'feed',type:'fill',to:'a',flow:1200},{id:'pump',type:'pump',from:'a',to:'b',flow:3000,cutoff:5}
]}
near(check(main,custom).events[0].time,13.95,.021)
assert.throws(()=>edit(main,{water:{...custom,links:[{type:'pump',id:'p',from:'a',to:'wrong',flow:1}]}}))
assert.throws(()=>edit(main,{water:{preset:'loop',restartAt:12,stopAt:15}}))
assert.throws(()=>edit(main,{water:{preset:'custom',tanks:[],links:[]}}))
assert.equal(inspectProject({...main,water:base}).report.status,'ok')
console.log('Storage balance, independent ports, loop capture, wave mode, rear filtration, sump and siphon events passed.')
