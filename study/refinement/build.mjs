import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

async function pack(name,define={}){
 const {outputFiles}=await build({entryPoints:[fileURLToPath(new URL(name,import.meta.url))],
   bundle:true,write:false,format:'iife',minify:true,define})
 return outputFiles[0].text
}
const script=await pack('app.mjs',{JET_WORKER:JSON.stringify(await pack('worker.mjs'))})
const page=readFileSync(new URL('index.html',import.meta.url),'utf8')
const license=readFileSync(new URL('../../LICENSE',import.meta.url),'utf8')
const notice=readFileSync(new URL('../../NOTICE',import.meta.url),'utf8')
writeFileSync(new URL('../../dist/jet.html',import.meta.url),
 page.replace('/*app*/',()=>script.replaceAll('</script','<\\/script'))+'\n<!--'+notice+'\n'+license+'-->')
