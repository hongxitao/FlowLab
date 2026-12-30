import {refinementPlan} from './nested.js'
import check from './schemaCheck.js'
import {normalize,compose,clone} from './model.js'
import {validateProject} from './project.js'
import {coupled} from './water.js'
import {coupling} from './coupling.js'
import {grid,cellAt,sprayWarning} from './grid.js'
import {layout,fromText} from './layout.js'

const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
const finite=Number.isFinite
const short=v=>{
 if(Array.isArray(v)&&v.length>12)return '['+v.length+' 项]'
 if(record(v))return v.id?'ID '+String(v.id).slice(0,64):'对象'
 return typeof v==='string'?v.slice(0,150):Array.isArray(v)?v.map(n=>record(n)||Array.isArray(n)?'…':short(n)):v
}
function explain({keyword,params:p,message}){
 switch(keyword){
 case 'required':return '缺少必填字段 '+p.missingProperty
 case 'type':return '期望类型 '+p.type
 case 'minimum':case 'maximum':case 'exclusiveMinimum':return '数值应满足 '+p.comparison+' '+p.limit
 case 'minItems':return '至少需要 '+p.limit+' 项'
 case 'maxItems':return '最多允许 '+p.limit+' 项'
 case 'enum':return '允许值 '+JSON.stringify(p.allowedValues)
 case 'const':return '要求值 '+JSON.stringify(p.allowedValue)
 case 'pattern':return '格式不匹配 '+p.pattern
 default:return message
 }
}
const keepProfile='沿前后方向取平均。请输入两个数值 [起点,终点]，单位 cm，起点小于终点且区间与水域相交。'
export function parseInput(raw){
 return JSON.parse(raw.trim().replace(/^```(?:json)?\s*|\s*```$/gi,''))
}

// A candidate is a private copy. Nothing is applied until the caller explicitly accepts it.
export function inspectProject(input,base){
 const issues=[],report={format:'FlowLab/diagnostics/1',projectVersion:1,status:'ok',issues}
 let candidate,preview,seconds,alternative
 const issue=(severity,code,path,message,actual,extra={})=>{
   issues.push({severity,code,path,message,actual:short(actual),...extra})
 }
 function finish(){
   report.status=issues.some(i=>i.severity==='error')?'blocked':issues.some(i=>i.severity==='repair')?'review':'ok'
   return {report,candidate:report.status==='blocked'?undefined:candidate,preview,alternative,seconds}
 }
 let a
 try{a=typeof input==='string'?parseInput(input):clone(input)}
 catch(e){
   const loc=e.message.match(/line (\d+) column (\d+)/)
   issue('error','json.syntax','/',e.message,undefined,loc?{line:+loc[1],column:+loc[2]}:{})
   return finish()
 }
 let s
 try{
   if(!record(a))throw Error('请提供完整项目或修改指令对象')
   seconds=a.seconds
   if(seconds!=null&&(!finite(seconds)||seconds<0||seconds>180))throw Error('seconds 应为 0 到 180 之间的数字')
   if('version' in a||'objects' in a)s=a
   else if(record(a.scene)&&Object.keys(a).length===1)s=a.scene
   else{
     if(!['scene','template','domain','settings','design','description','ops','values','measurements','controls','ui','name','tracking','hydraulics','water'].some(k=>Object.hasOwn(a,k)))throw Error('没有找到项目字段或修改指令')
     if(a.design||a.description){a.scene=layout(a.design||fromText(a.description));delete a.template}
     s=compose(base,a)
   }
 }catch(e){issue('error','request.invalid','/',e.message);return finish()}
 report.name=typeof s.name==='string'?s.name.slice(0,70):'新建实验'
 const omitted={objects:new Set(),controls:new Set(),measurements:new Set()}
 const skipped=new Set()
 const remove=(kind,index,message,field,actual)=>{
   if(omitted[kind].has(index))return
   omitted[kind].add(index)
   issue('repair',kind+'.omit',field||'/'+kind+'/'+index,message,actual??s[kind]?.[index],{action:'本次导入跳过该项',id:short(s[kind]?.[index]?.id??actual?.id)})
 }
 function drop(parent,key,path,reason,action='本次导入忽略该字段'){
   if(!Object.hasOwn(parent,key))return
   issue('repair','optional.omit',path,reason,parent[key],{action})
   delete parent[key]
 }
 const z=s.ui?.profile?.z,depth=s.domain?.size?.[2]
 if(record(s.ui?.profile)&&!(Array.isArray(z)&&z.length===2&&z.every(finite)&&z[0]<z[1]&&z[1]>0&&z[0]<depth)){
   const sorted=Array.isArray(z)&&z.length>=2&&z.length<=1000&&z.every(finite)?[Math.min(...z),Math.max(...z)]:null
   if(sorted&&sorted[0]<sorted[1]&&sorted[0]>=0&&sorted[1]<=depth){
     issue('repair','profile.range','/ui/profile/z',keepProfile,z,{action:'按最小值和最大值取范围',suggested:sorted})
     s.ui.profile.z=sorted
     alternative='omitProfile'
   }else{
     issue('repair','profile.invalid','/ui/profile/z',keepProfile,z,{action:'本次不加载剖面'})
     delete s.ui.profile
   }
 }
 if(!check(s)){
   for(const e of check.errors){
     if(e.keyword==='if')continue
     const path=e.keyword==='required'?e.instancePath+'/'+e.params.missingProperty:e.instancePath||'/'
     const parts=path.split('/').slice(1),[key,k,prop]=parts
     const actual=parts.reduce((v,f)=>v?.[f],s),message=explain(e)
     if(key==='ui'){
       if(!k){drop(s,'ui','/ui',message);continue}
       if(k==='profile'&&prop==='labels'&&record(s.ui.profile))drop(s.ui.profile,'labels','/ui/profile/labels',message)
       else drop(s.ui,k,'/ui/'+k,message)
     }else if(['measurements','controls'].includes(key)){
       if(!k)drop(s,key,path,message)
       else if(s[key])remove(key,+k,message,path,actual)
     }else if(key==='objects'&&k!=null&&['color','opacity','hidden'].includes(prop)){
       drop(s.objects[k],prop,path,message,'使用默认显示样式')
     }else if(key==='objects'&&s.objects?.[k]?.type==='probe'){
       remove(key,+k,message,path,actual)
     }else if(!skipped.has(path)){
       skipped.add(path)
       issue('error','schema.'+e.keyword,path,message,actual)
     }
   }
 }
 if(issues.some(i=>i.severity==='error'))return finish()
 if(s.ui?.camera&&Math.hypot(...s.ui.camera)===0)drop(s.ui,'camera','/ui/camera','相机方向不能是零向量')
 const ids=new Set(['domain'])
 for(const [i,o] of s.objects.entries()){
   if(o.id&&ids.has(o.id))issue('error','object.duplicate','/objects/'+i+'/id','对象 ID 重复或保留，请同时检查绑定引用',o.id)
   if(o.id)ids.add(o.id)
 }
 if(s.domain.level>s.domain.size[1])issue('error','domain.level','/domain/level','水位超过容器高度 '+s.domain.size[1]+' cm',s.domain.level)
 if(issues.some(i=>i.severity==='error'))return finish()
 // Validate optional elements in dependency order. Never drop solids, ports or motion.
 const {controls,measurements,...core}=s
 const indices=s.objects.map((_,i)=>i).filter(i=>!omitted.objects.has(i))
 if(omitted.objects.size)core.objects=indices.map(i=>s.objects[i])
 try{
   candidate=normalize(core)
   for(const [kind,entries] of [['measurements',measurements],['controls',controls]]){
     if(!entries)continue
     const good=candidate[kind]=[]
     for(const [i,item] of entries.entries()){
       if(omitted[kind].has(i))continue
       if(kind==='measurements')item.id??='meter-'+(i+1)
       good.push(item)
       try{validateProject(candidate)}
       catch(e){good.pop();remove(kind,i,e.message,undefined,item)}
     }
   }
   if(!check(candidate))throw Error(explain(check.errors[0]))
 }catch(e){issue('error','project.invalid','/',e.message);return finish()}
 try{
   const field=grid(candidate,coupled(candidate))
   if(coupled(candidate))coupling(candidate,field).update(0)
   const {g,wet,cells,actual,volume,warnings}=field
   const refinement=refinementPlan(field)?.summary
   report.summary={objects:candidate.objects.length,measurements:candidate.measurements.length,controls:candidate.controls.length,
     grid:[g.nx,g.ny,g.nz],fluidCells:refinement?.activeCells??cells.length,...(refinement?{refinement}:{}),volumeL:volume,ports:actual}
   for(const warning of warnings)if(warning!==sprayWarning)issue('warning','grid.warning','/objects',warning)
   if(warnings.includes(sprayWarning))for(const port of actual.filter(p=>p.subgrid)){
     const i=candidate.objects.findIndex(o=>o.id===port.id)
     const o=candidate.objects[i]
     if(o.diameter>=Math.max(...g.step)*1.9)continue
     issue('warning','spray.subgrid','/objects/'+indices[i]+'/diameter',
       '单孔直径 '+o.diameter+' cm，最大网格边长 '+Number(Math.max(...g.step).toFixed(4))+' cm。'+sprayWarning,o.diameter,{id:o.id})
   }
   for(const [i,o] of candidate.objects.entries()){
     if(o.type==='probe'&&!o.disabled&&!wet[cellAt(g,o.position)])
       issue('warning','probe.dry','/objects/'+indices[i]+'/position','测点落在水域外或实体内，读数将为空',o.position,{id:o.id})
   }
 }catch(e){
   const i=candidate.objects.findIndex(o=>o.id===e.portId)
   issue('error','grid.blocked',i<0?'/domain':'/objects/'+indices[i]+'/position',e.message,candidate.objects[i]?.position,{id:e.portId})
   preview=candidate
 }
 return finish()
}
