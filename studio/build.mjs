import {build} from 'esbuild'
import fs from 'node:fs'
const read=p=>fs.readFileSync('studio/'+p,'utf8')
const WASM=JSON.stringify(fs.readFileSync('studio/fluid.wasm').toString('base64'))
async function bundle(file,platform='browser',define={}){
 const res=await build({entryPoints:['studio/'+file+'.js'],bundle:true,write:false,platform,format:platform==='node'?'esm':'iife',minify:true,define:{WASM,...define}})
 return res.outputFiles[0].text
}
import {notices as notice, projectNotice} from '../notices.mjs'
fs.writeFileSync('dist/agent.mjs',await bundle('agent','node')+'\n/*'+notice+'*/')
if(fs.existsSync('studio/app.js')){
 const main=await bundle('app','browser',{FLOWLAB_LICENSE:JSON.stringify(projectNotice),WORKER:JSON.stringify(await bundle('worker'))})
 fs.writeFileSync('dist/index.html',read('index.html').replace('/*css*/',()=>read('style.css')).replace('/*script*/',()=>main.replaceAll('</script','<\\/script'))+'\n<!--'+notice+'-->')
 fs.copyFileSync('dist/index.html','dist/rear.html')
}
