import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {create,stats,tank,presets} from '../src/model.js'
const module=new WebAssembly.Module(readFileSync('dist/solver.wasm'))
function run(s,duration,tilt=0){
  const sim=create(module,s,tilt),g=sim.g,initial=stats(g,sim.snapshot()).vol
  const t=performance.now()
  let prev=0,zeros=[]
  do{
    sim.step(duration-sim.time)
    if(tilt){
      let q=sim.snapshot()[g.sx+1]-g.level
      if(q*prev<0)zeros.push(sim.time)
      prev=q
    }
  }while(sim.time<duration)
  const result=stats(g,sim.snapshot())
  console.log(g.nx,g.ny,g.nz,sim.steps,Math.round(performance.now()-t)+'ms',result)
  assert.ok(Math.abs(result.vol/initial-1)<1e-6)
  if(tilt){
    const k=Math.PI/g.l,period=2*Math.PI/Math.sqrt(9.81*k*Math.tanh(k*g.level))
    const measured=(zeros.at(-1)-zeros[0])*2/(zeros.length-1)
    console.log({measured,period,error:measured/period-1})
    assert.ok(Math.abs(measured/period-1)<.05)
  }
  return result
}
assert.equal(run({...tank,pump:false},1).max,0)
run({...tank,pump:false},4,.001)
for(let s of presets)assert.ok(run(s,4).max>0)
run({...tank,post:true},3)
if(process.env.LONG)for(const s of presets)run(s,45)
if(process.env.COMPARE)for(const quality of [0,1,2])run({...tank,quality},4)
