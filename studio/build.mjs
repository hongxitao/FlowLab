import {publicZip} from './public.mjs'
import {execFileSync} from 'node:child_process'
import {gzipSync} from 'node:zlib'
import standalone from 'ajv/dist/standalone/index.js'
import check,{compiler} from './schemaCheck.js'
import {projectSchema} from './schema.js'
import {kit} from './kit.js'
import {build} from 'esbuild'
import fs from 'node:fs'
const read=p=>fs.readFileSync('studio/'+p,'utf8')
const WASM=JSON.stringify(fs.readFileSync('studio/fluid.wasm').toString('base64'))
const compiled={name:'static-project-schema',setup(builder){
 builder.onLoad({filter:/schemaCheck\.js$/},()=>({
   contents:standalone(compiler,check),loader:'js',resolveDir:process.cwd()
 }))
}}
async function bundle(file,platform='browser',define={}){
 const res=await build({entryPoints:['studio/'+file+'.js'],bundle:true,plugins:[compiled],write:false,platform,format:platform==='node'?'esm':'iife',minify:true,define:{WASM,...define}})
 return res.outputFiles[0].text
}
import {notices, projectNotice} from '../notices.mjs'
const notice=[notices,...['ajv','fast-deep-equal','fflate'].map(dep=>dep+'\n'+fs.readFileSync('node_modules/'+dep+'/LICENSE','utf8'))].join('\n\n')
fs.writeFileSync('dist/project.schema.json',JSON.stringify(projectSchema,null,2)+'\n')
fs.writeFileSync('dist/agent.mjs',await bundle('agent','node')+'\n/*'+notice+'*/')
const agent=fs.readFileSync('dist/agent.mjs')
const license=fs.readFileSync('LICENSE','utf8'),copyright=fs.readFileSync('NOTICE','utf8')
fs.writeFileSync('dist/FlowLab-Agent-Kit.zip',kit(agent,license,copyright))
if(fs.existsSync('studio/app.js')){
 const common={FLOWLAB_LICENSE:JSON.stringify(projectNotice),
   KIT_AGENT:JSON.stringify(gzipSync(agent).toString('base64')),KIT_LICENSE:JSON.stringify(license),KIT_NOTICE:JSON.stringify(copyright),
   WORKER:JSON.stringify(await bundle('worker'))}
 async function render(hosted){
   const main=await bundle('app','browser',{...common,PUBLIC_BUILD:String(hosted)})
   let html=read('index.html')
   if(hosted)html=html.replace('<style>', '<link rel="alternate" type="text/plain" href="/llms.txt"><style>')
     .replace('<body>', '<body><noscript>工作台需要 JavaScript。<a href="/ai/">阅读静态 AI 建模指南和示例</a></noscript>')
   return html.replace('/*css*/',()=>read('style.css')).replace('/*script*/',()=>main.replaceAll('</script','<\\/script'))+'\n<!--'+notice+'-->'
 }
 fs.writeFileSync('dist/index.html',await render(false))
 fs.writeFileSync('dist/FlowLab-Portable.zip',publicZip(await render(true),fs.readFileSync('dist/project.schema.json','utf8'),license,copyright))
 fs.copyFileSync('dist/index.html','dist/rear.html')
 for(const [source,name] of [['mytank','mytank'],['two-inlets','example']]){
   execFileSync(process.execPath,['dist/agent.mjs','page','studio/examples/'+source+'.json','dist/'+name+'.html'])
 }
}
