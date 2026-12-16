import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {unzipSync} from 'fflate'
import {inspectProject} from './diagnostics.js'
import {catalog} from './model.js'
import check from './schemaCheck.js'
import {projectSchema} from './schema.js'

for(const s of Object.values(catalog)){
 assert.ok(check(s),s.name)
 assert.equal(inspectProject(s).report.status,'ok',s.name)
}
const test=structuredClone(catalog.rear)
test.ui.profile.z=[0,10,15]
assert.equal(check(test),false)
const input=JSON.stringify(test)
const {report,candidate}=inspectProject(test)
assert.equal(report.status,'review')
assert.equal(report.issues[0].path,'/ui/profile/z')
assert.deepEqual(candidate.ui.profile.z,[0,15])
assert.equal(JSON.stringify(test),input)
assert.equal(inspectProject(candidate).report.status,'ok')
const bad=structuredClone(test)
bad.ui.profile.z=[7,7];bad.ui.camera=[0,0,0]
bad.objects[0].color='red'
bad.controls[0].targets[0].id='missing'
bad.measurements[2].normal=[1,1,1]
bad.objects.push({id:'dry',type:'probe',position:[1,60,10]})
const r=inspectProject(bad)
assert.equal(r.report.status,'review')
assert.equal(r.candidate.measurements.length,test.measurements.length-1)
assert.equal(r.candidate.controls.length,test.controls.length-1)
assert.equal(r.candidate.ui.profile,undefined)
assert.equal(r.candidate.ui.camera,undefined)
assert.equal(r.candidate.objects[0].color,undefined)
assert.ok(r.report.issues.some(i=>i.code==='probe.dry'))
const invalid=structuredClone(test)
invalid.objects[0].size=[-1,5,2]
invalid.domain.level=-1
const errors=inspectProject(invalid)
assert.equal(errors.report.status,'blocked')
assert.equal(errors.candidate,undefined)
assert.ok(errors.report.issues.some(i=>i.path==='/objects/0/size/0'))
assert.ok(errors.report.issues.some(i=>i.path==='/domain/level'))
const blocked=inspectProject({template:'blank',ops:[{op:'add',object:{type:'inlet',id:'solo'}}]})
assert.equal(blocked.report.status,'blocked')
assert.ok(blocked.preview&&!blocked.candidate)
assert.equal(blocked.report.issues[0].id,'solo')
assert.equal(inspectProject('{"broken": }').report.issues[0].code,'json.syntax')
assert.equal(inspectProject({ui:{profile:{z:[0,1,10]}}},catalog.tank).report.status,'review')
const work=mkdtempSync(join(tmpdir(),'flow-kit-'))
const files=unzipSync(readFileSync('dist/FlowLab-Agent-Kit.zip'))
const site=unzipSync(readFileSync('dist/FlowLab-Portable.zip'))
assert.deepEqual(Object.keys(site).sort(),['ai/index.html','example.json','index.html','license.txt','llms.txt','notice.txt','project.schema.json','robots.txt','slot-intake.json'])
const decode=bytes=>Buffer.from(bytes).toString('utf8')
assert.doesNotMatch(decode(site['index.html']),/agent-scene\.json/)
assert.deepEqual(JSON.parse(decode(site['project.schema.json'])),projectSchema)
for(const guide of [site['ai/index.html'],site['llms.txt'],files['README.md']]){
 for(const term of ['连续开口','flowSection','slot-intake.json','drag'])assert.ok(decode(guide).includes(term),term)
}
for(const name of ['example.json','slot-intake.json']){
 const sample=decode(site[name]).trim()
 assert.ok(check(JSON.parse(sample)),name)
 assert.equal(inspectProject(JSON.parse(sample)).report.status,'ok',name)
 for(const path of ['ai/index.html','llms.txt'])assert.ok(decode(site[path]).includes(sample),path)
}
assert.deepEqual(JSON.parse(decode(site['slot-intake.json'])),JSON.parse(decode(files['slot-intake.json'])))
writeFileSync(join(work,'slot-intake.json'),files['slot-intake.json'])
for(const name of ['agent.mjs','project.schema.json','example.json','LICENSE','NOTICE','README.md'])writeFileSync(join(work,name),files[name])
assert.equal(files['current.json'],undefined)
writeFileSync(join(work,'draft.json'),input)
function cli(code,...args){
 const r=spawnSync(process.execPath,['agent.mjs',...args],{cwd:work,encoding:'utf8'})
 assert.equal(r.status,code,r.stderr.slice(-500))
 return r.stdout?JSON.parse(r.stdout):null
}
assert.deepEqual(cli(0,'schema','--json'),projectSchema)
const slot=cli(0,'validate','slot-intake.json')
assert.equal(slot.sections[0].areaCm2,45)
assert.deepEqual(slot.ports.map(p=>[p.type,p.flow]),[['inlet',1200],['inlet',1200],['outlet',2400]])
assert.equal(cli(2,'diagnose','draft.json').status,'review')
assert.equal(cli(0,'repair','draft.json','checked.json').rechecked,'ok')
cli(1,'repair','draft.json','draft.json')
assert.equal(readFileSync(join(work,'draft.json'),'utf8'),input)
assert.equal(cli(0,'diagnose','checked.json').status,'ok')
assert.equal(cli(0,'validate','checked.json').time,0)
assert.ok(cli(0,'run','checked.json','-','.05').steps>0)
assert.equal(cli(0,'repair','draft.json','skipped.json','--omit-profile').profileOmitted,true)
assert.equal(JSON.parse(readFileSync(join(work,'skipped.json'))).ui.profile,undefined)
writeFileSync(join(work,'broken.json'),'{')
assert.equal(cli(1,'diagnose','broken.json').status,'blocked')
console.log('Project schema, review, blocked geometry, repair and isolated CLI kit passed.')
