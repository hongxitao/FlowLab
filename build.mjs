import {build} from 'esbuild'
import fs from 'node:fs'
const read=file=>fs.readFileSync(file,'utf8')
async function bundle(src,defs){
  const result=await build({entryPoints:['src/'+src+'.js'],bundle:true,write:false,minify:true,define:defs,legalComments:'inline'})
  return result.outputFiles[0].text
}
const worker=await bundle('worker',{WASM:JSON.stringify(fs.readFileSync('dist/solver.wasm').toString('base64'))})
const main=await bundle('app',{WORKER:JSON.stringify(worker)})
fs.writeFileSync('dist/classic.html',read('src/index.html').replace('/*CSS*/',()=>read('src/style.css')).replace('/*JS*/',()=>main))
import {notices} from './notices.mjs'
fs.appendFileSync('dist/classic.html','\n<!--\n'+notices+'\n-->')
