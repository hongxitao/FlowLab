// Publish the tested export and the standalone jet experiment. dist/ itself
// also contains offline tools, demos and potentially private agent state.
import {lstatSync,mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {unzipSync} from 'fflate'
import assert from 'node:assert/strict'

const files=unzipSync(readFileSync('dist/FlowLab-Portable.zip'))
const names=['ai/index.html','example.json','index.html','license.txt','llms.txt',
  'notice.txt','project.schema.json','robots.txt','slot-intake.json']
assert.deepEqual(Object.keys(files).sort(),names,'Unexpected public site files')
files['jet/index.html']=readFileSync('dist/jet.html')
const sha=process.env.WORKERS_CI_COMMIT_SHA
const commit=sha && /^[0-9a-f]{40}$/i.test(sha)?sha:'local'
files['version.json']=JSON.stringify({commit})+'\n'

// Fail closed if a previous build left unexpected files or links behind.
const root='dist/worker'
const allowed=new Set(Object.keys(files).map(name=>join(root,name)))
const subdirs=[join(root,'ai'),join(root,'jet')]
for(const dir of [root,...subdirs]){
  mkdirSync(dir,{recursive:true})
  assert.ok(lstatSync(dir).isDirectory(),'Expected a directory: '+dir)
  for(const entry of readdirSync(dir,{withFileTypes:true})){
    const path=join(dir,entry.name)
    if(subdirs.includes(path)&&entry.isDirectory())continue
    assert.ok(entry.isFile()&&allowed.has(path),'Unexpected asset: '+path)
  }
}
for(const [name,data] of Object.entries(files))writeFileSync(join(root,name),data)
console.log('Prepared',allowed.size,'public assets for FlowLab',commit)
