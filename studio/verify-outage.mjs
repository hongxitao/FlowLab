import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {outage} from './outage.js'
import {template} from './model.js'
import {levels} from './water.js'

const s=template('overflow'),copy=structuredClone(s)
const regular=outage(s)
assert.equal(regular.spillL,0)
assert.equal(regular.circulation.status,'restored')
assert.equal(regular.pumps[0].startedAt,70)
assert.ok(regular.circulation.confirmedAt>100)
assert.ok(regular.circulation.returnLh>1700) // Both tower inlet windows are needed.
const low=outage(s,{links:{down:{crest:37}}})
assert.equal(low.before.overflow,false)
assert.equal(low.outage.overflow,true)
assert.equal(low.outage.tanks.find(t=>t.id==='first').firstSpillAt,52.9)
assert.ok(Math.abs(low.outage.spillL-.85635)<1e-4)
assert.ok(Math.abs(low.spillL-low.outage.spillL-low.after.spillL)<2e-6)
assert.equal(low.circulation.status,'restored')
const high=outage(s,{links:{down:{crest:49.5}}})
assert.equal(high.outage.overflow,false)
assert.equal(high.after.overflow,true)
assert.equal(high.circulation.status,'not_confirmed')
assert.ok(high.pumps[0].endLh>0)
assert.equal(high.after.tanks[0].firstSpillAt,112.1)
assert.deepEqual(s,copy)
assert.throws(()=>outage(s,{links:{typo:{flow:100}}}))
assert.throws(()=>outage(s,{links:{down:{height:40}}}))
assert.throws(()=>outage(s,{restartAt:200}))
assert.throws(()=>outage(s,{tanks:{first:{level:40}}}))
assert.equal(outage(s,{seconds:72}).circulation.status,'short_observation')
assert.equal(outage(s,{stopAt:0}).before.tanks[0].peakCm,null)
assert.equal(outage(template('mytank')).circulation.status,'restored')
assert.throws(()=>outage(template('blank')),/pump/)
const backpack=template('backpack')
assert.equal(outage(backpack).circulation.status,'restored')
const options={links:{bridge:{cutoff:9.5}}}
const broken=outage(backpack,options)
assert.ok(broken.events.some(e=>e.kind==='break'&&e.time<55))
assert.equal(broken.pumps[0].startedAt,55)
assert.equal(broken.pumps[0].endLh,0)
assert.equal(broken.circulation.status,'pump_stopped')
assert.equal(broken.circulation.returnLh,0)
assert.ok(Math.abs(broken.balanceErrorL)<1e-6)
assert.equal(outage(backpack,{links:{pump:{flow:0}}}).circulation.status,'pump_not_started')
assert.equal(outage(s,{tanks:{main:{level:44}}}).before.tanks[0].peakCm<regular.before.tanks[0].peakCm,true)
assert.ok(Math.abs(regular.spillL-levels(s).spillL)<1e-6)

const args={template:'backpack',outage:options}
const cli=(cmd,input)=>execFileSync(process.execPath,['dist/agent.mjs',cmd,'-'],{input,encoding:'utf8'})
assert.deepEqual(JSON.parse(cli('outage',JSON.stringify(args))),broken)
assert.deepEqual(JSON.parse(cli('outage',JSON.stringify(s))),regular)
const messages=[{method:'tools/list'},{method:'tools/call',params:{name:'flow_outage',arguments:args}}]
const [list,call]=cli('mcp',messages.map((m,id)=>JSON.stringify({...m,id,jsonrpc:'2.0'})).join('\n')+'\n').trim().split('\n').map(x=>JSON.parse(x).result)
assert.ok(list.tools.find(t=>t.name==='flow_outage').inputSchema.properties.outage)
assert.deepEqual(JSON.parse(call.content[0].text),broken)
console.log('Power outage phases, spill attribution, circulation recovery, CLI and MCP passed.')
