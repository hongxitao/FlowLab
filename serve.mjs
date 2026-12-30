import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const port=Number(process.argv[2]||3000)
const files=new Set(['index.html','jet.html','rear.html','mytank.html','example.html','classic.html','no3.html','agent-scene.json'])
createServer(async(req,res)=>{
 const path=req.url.split('?')[0].slice(1)||'index.html'
 if(!files.has(path)||!['GET','HEAD'].includes(req.method)){res.writeHead(404);res.end();return}
 try{
   const bytes=await readFile(new URL('dist/'+path,import.meta.url))
   res.writeHead(200,{'content-type':path.endsWith('.json')?'application/json':'text/html; charset=utf-8','cache-control':'no-store'})
   res.end(bytes)
 }catch(error){
   if(path==='agent-scene.json'&&error.code==='ENOENT'){
     res.writeHead(200,{'content-type':'application/json','cache-control':'no-store'})
     res.end('{"rev":0}')
   }else{res.writeHead(404);res.end()}
 }
}).listen(port,'127.0.0.1',()=>console.log('FlowLab   http://127.0.0.1:'+port+'/'))
