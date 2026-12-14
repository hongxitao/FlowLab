// Re-run with Node 22+. All the input JSON is in studio/projects.
import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const agent=fileURLToPath(new URL('../dist/agent.mjs',import.meta.url))
const rows=[['项目','流量 L/h','滤棉堵塞 %','U 管口高 cm','时长 s','主缸最高 cm','末仓最低 cm','断虹吸 s','首次溢水 s','吸口露出 s','溢水 L','收支误差 L']]
function test(template,flow,extra={},clog=''){
 const input={template,values:{flow,...(clog===''?{}:{clog})},...extra}
 const r=JSON.parse(execFileSync(process.execPath,[agent,'levels','-'],{input:JSON.stringify(input)}))
 assert.ok(Math.abs(r.balanceErrorL)<1e-7)
 const event=k=>r.events.find(e=>e.kind===k)?.time.toFixed(2)??''
 rows.push([template,flow,clog,extra.water?.mouth??'',r.seconds,r.tanks[0].max.toFixed(2),r.tanks.at(-1).min.toFixed(2),event('break'),event('spill'),event('dry'),r.spillL.toFixed(3),r.balanceErrorL.toExponential(2)])
}
for(const clog of [0,50,85,95])for(const flow of [600,1500,2400,3000,3600,4500,6000])
 test('filtered',flow,{water:{preset:'rear',seconds:90}},clog)
for(const mouth of [3,9.5])test('backpack',950,{water:{preset:'backpack',seconds:180,stopAt:20,restartAt:55,mouth}})
test('tote',1600)
test('side',900)
writeFileSync(new URL('water-results.csv',import.meta.url),'\uFEFF'+rows.map(row=>row.join(',')).join('\n')+'\n')
