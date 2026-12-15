import {outage} from './outage.js'
import {levels} from './water.js'
import {inspectProject,parseInput} from './diagnostics.js'
import {projectSchema} from './schema.js'
import {existsSync,readFileSync,writeFileSync,renameSync} from 'node:fs'
import {resolve,dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createInterface} from 'node:readline'
import {template,edit,apiDoc,normalize} from './model.js'
import {layout,fromText} from './layout.js'
import {triangles} from './importer.js'
import {traceExport} from './transport.js'
import {run,csv} from './sim.js'
const home=dirname(fileURLToPath(import.meta.url))
const live=join(home,'agent-scene.json')
const read=f=>JSON.parse(readFileSync(f,'utf8'))
const currentScene=()=>existsSync(live)?read(live).scene||template():template()
function apply(a){
 if(a.action==='diagnose'){const {action,...input}=a;return inspectProject(input,currentScene()).report}
 if(a.design||a.description){a.scene=layout(a.design||fromText(a.description));delete a.template}

 if(a.action==='schema')return {...apiDoc,projectSchema,example:template('channel')}
 let s=edit(a.scene||(!a.template?(currentScene()):null),a)
 if(a.outage!==undefined&&a.action!=='outage')throw Error('outage 参数仅用于 outage 命令或 flow_outage')
 if(a.action==='outage'){
   if(a.seconds!=null)throw Error('停电试算时长请填写 outage.seconds')
   return outage(s,a.outage)
 }
 if(a.action==='levels')return levels(s)
 if(a.action==='get')return s
 const r=run(s,a.seconds??(a.action==='simulate'?3:0),a.action==='run'&&!!traceFile)
 if(a.action==='publish'){
   const tmp=live+'.'+process.pid
   writeFileSync(tmp,JSON.stringify({rev:Date.now(),scene:s}))
   renameSync(tmp,live)
 }
 return {scene:s,report:r.report,field:r}
}
const [cmd,input,outfile,seconds,traceFile]=process.argv.slice(2)
const print=x=>console.log(JSON.stringify(x))
if(cmd==='mcp'){
 const changes={type:'object',additionalProperties:{type:'object'}}
 const experiment={type:'object',additionalProperties:false,description:'Read-only overrides. Use links and tanks keyed by ID, e.g. {"links":{"down":{"crest":37}}}. Units cm, cm², L/h and seconds.',properties:{
   seconds:{type:'number',minimum:.1,maximum:3600},stopAt:{type:'number',minimum:0},restartAt:{type:'number',minimum:0},
   holdSeconds:{type:'number',exclusiveMinimum:0},minFraction:{type:'number',exclusiveMinimum:0,maximum:1},tanks:changes,links:changes}}
 const tools=['schema','get','levels','outage','simulate','publish','diagnose'].map(action=>({name:'flow_'+action,description:({outage:'Check power failure, spills by phase, pump restart and sustained circulation. Use a project or template and optional outage overrides. No publishing.',levels:'Simulate water storage, power loss and siphon break without running CFD; time in water.seconds',diagnose:'Inspect a full project passed as scene. Returns issues and suggested changes without modifying or publishing.',schema:'Get modeling conventions and example',get:'Get current or build new project JSON',simulate:'Build and simulate a scene without changing the browser project',publish:'Explicitly publish a validated scene to this local workspace for preview'})[action],inputSchema:{type:'object',properties:{...(action==='outage'?{outage:experiment}:{}),design:{type:'object',description:'Aquarium design in cm: length, width, height, level, flow, diameter, inlet and outlet (left-high, left-low, right-high, right-low), probes, bare. Or preset rear (60x40x40) with depth, flow, level, gap, crest and angle. Or preset mytank (photo aquarium) with flow, elevation deg, skimmer %, holes, holeDiameter cm, span cm and drag /s. Or preset no3 with frequency, angle, duration, volumeMl.'},template:{type:'string',enum:apiDoc.templates},scene:{type:'object'},name:{type:'string'},domain:{type:'object'},settings:{type:'object'},water:projectSchema.properties.water,tracking:{type:'object',description:'Frozen-field particle experiment. Use template filtered or supply count, seconds, settling, lift, center, size, entry and returnId.'},hydraulics:{type:'object',description:'Series pump curve [L/h,cm] pairs, staticHead and pipeHead in cm'},controls:{type:'array',items:{type:'object'}},values:{type:'object'},measurements:{type:'array',items:{type:'object'}},ui:{type:'object'},ops:{type:'array',items:{type:'object'}},...(action==='outage'?{}:{seconds:{type:'number',minimum:0,maximum:180}})}}}))
 for await(const line of createInterface({input:process.stdin})){
   let m
   try{
     m=JSON.parse(line)
     if(m.id===undefined)continue
     let result={}
     if(m.method==='initialize')result={protocolVersion:m.params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:'flowlab',version:'1.0.0'}}
     else if(m.method==='tools/list')result={tools}
     else if(m.method==='tools/call'){
       if(!tools.some(t=>t.name===m.params.name))throw Error('Unknown tool')
       const r=apply({...m.params.arguments,action:m.params.name.slice(5)})
       result={content:[{type:'text',text:JSON.stringify(r.report||r)}]}
     }else if(m.method!=='ping'){print({jsonrpc:'2.0',id:m.id,error:{code:-32601,message:'Method not found'}});continue}
     print({jsonrpc:'2.0',id:m.id,result})
   }catch(e){print({jsonrpc:'2.0',id:m?.id??null,result:{isError:true,content:[{type:'text',text:e.message}]}})}
 }
}else try{
 if(cmd==='schema'||!cmd)print(input==='--json'?projectSchema:apply({action:'schema'}))
 else if(cmd==='diagnose'||cmd==='repair'){
   const raw=readFileSync(input==='-'?0:input,'utf8')
   const {report,candidate,alternative}=inspectProject(raw,currentScene())
   if(cmd==='repair'&&candidate){
     if(!outfile||outfile.startsWith('--'))throw Error('请指定新的项目 JSON 输出路径')
     if(process.argv[5]&&process.argv[5]!=='--omit-profile')throw Error('无法识别的修复选项')
     if(process.argv[5]==='--omit-profile'&&alternative){
       delete candidate.ui.profile
       report.profileOmitted=true
     }
     const checked=inspectProject(candidate)
     if(checked.report.status!=='ok')throw Error('修复后未通过复查，已停止写入')
     writeFileSync(outfile,JSON.stringify(candidate,null,2)+'\n',{flag:'wx'})
     report.saved=outfile
     report.rechecked=checked.report.status
   }else if(report.status!=='ok')process.exitCode=report.status==='review'?2:1
   print(report)
 }
 else if(cmd==='template')print(template(input))
 else if(cmd==='get')print(currentScene())
 else if(cmd==='mesh'){
   const raw=readFileSync(input),ext=input.toLowerCase().split('.').pop()
   const {vertices,size}=await triangles(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),ext)
   const factor=Number(seconds??1)
   if(!(factor>0))throw Error('Positive unit scale required')
   const scaled=size.map(n=>n*factor)
   const mesh={id:'body',type:'mesh',vertices,size:scaled,position:scaled.map(n=>n/2),role:'water'}
   const s=edit(null,{template:'blank',domain:{shape:'custom',size:scaled,level:scaled[1]},ops:[{op:'add',object:mesh}]})
   writeFileSync(outfile,JSON.stringify(s))
   print({size:scaled,faces:vertices.length/9})
 }
 else{
   if(!['build','validate','levels','outage','run','publish','page'].includes(cmd))throw Error('Commands: template, mesh, schema, diagnose, repair, page, build, levels, outage, run, validate, publish, get, mcp')
   const raw=readFileSync(input==='-'?0:input,'utf8')
   if(cmd==='validate'){
     const {report}=inspectProject(raw,currentScene())
     if(report.status!=='ok'){
       process.exitCode=report.status==='review'?2:1
       throw Error(JSON.stringify(report))
     }
   }
   const a=parseInput(raw)
   const request=(a.version||(a.domain&&a.objects))?{scene:a,outage:a.outage}:a
   const r=apply({...request,action:cmd,seconds:cmd==='run'?Number(seconds??a.seconds??3):cmd==='outage'?request.seconds:0})
   if(cmd==='levels'||cmd==='outage')print(r)
   else if(cmd==='page'){
     if(!outfile||resolve(outfile)===join(home,'index.html'))throw Error('请选择新的 HTML 文件名')
     const html=readFileSync(join(home,'index.html'),'utf8')
     const data=JSON.stringify(r.scene).replaceAll('<','\\u003c')
     writeFileSync(outfile,html.replace('<body>',()=>'<body><script type="application/json" id="embedded">'+data+'</script>'))
   }
   if(cmd==='build'&&outfile)writeFileSync(outfile,JSON.stringify(r.scene,null,2))
   if(cmd==='run'&&traceFile){
     if(!r.field.replay)throw Error('导出颗粒轨迹需要 tracking 设置与正的水流仿真时长')
     if(outfile&&resolve(traceFile)===resolve(outfile))throw Error('请分开保存流场 CSV 与轨迹 JSON')
     writeFileSync(traceFile,JSON.stringify(traceExport(r.scene,r.field.replay)),{flag:'wx'})
   }
   if(cmd==='run'&&outfile&&outfile!=='-')writeFileSync(outfile,csv(r.field.g,r.field.wet,r.field.data))
   if(cmd!=='levels'&&cmd!=='outage')print(cmd==='build'&&!outfile?r.scene:r.report)
 }
}catch(e){console.error(e.message);process.exitCode??=1}
