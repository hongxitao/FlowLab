import {rearTank} from './rear.js'
import {template,fitDomain,normalize,clamp} from './model.js'
// Compact design parameters are shared by the MCP, CLI and local preset generator.
export function layout(d){
 if(d.preset==='rear')return normalize(rearTank(d))
 const s=template(d.preset||'tank')
 if(d.preset==='filtered'){
   if(d.clogging!=null)s.objects.find(o=>o.id==='pad').clogging=d.clogging
   if(d.settling!=null)s.tracking.settling=d.settling
   if(d.flow!=null)for(const o of s.objects)if(o.type==='inlet'||o.type==='outlet')o.flow=d.flow
 }else if(s.machine){
   if(d.volumeMl)s.domain.level=d.volumeMl/(Math.PI*.8*.8)
   for(let key of ['radius','angle','frequency','duration'])if(d[key]!=null)s.settings[key]=d[key]
 }else{
   const [L,H,W]=s.domain.size
   const size=[d.length??L,d.height??H,d.width??W],level=d.level??size[1]*s.domain.level/H
   fitDomain(s,{...s.domain,size,level})
   if(d.bare)s.objects=s.objects.filter(o=>['inlet','outlet'].includes(o.type))
   const inlet=s.objects.find(o=>o.type==='inlet'),outlet=s.objects.find(o=>o.type==='outlet')
   for(const o of [inlet,outlet])if(o){
     if(d.flow!=null)o.flow=d.flow
     if(s.ui?.scaleLayout){
       if(o.spray){
         o.spray.length=d.span??o.spray.length
         o.spray.holes=d.holes??o.spray.holes
         o.rotation[2]=d.elevation??o.rotation[2]
         o.diameter=d.holeDiameter??o.diameter
       }else o.skimmer=d.skimmer??o.skimmer
       continue
     }
     if(d.diameter!=null)o.diameter=d.diameter
     const port=o===inlet?d.inlet:d.outlet
     if(port&&!['left-high','left-low','right-high','right-low'].includes(port))throw Error('水口位置应为 left-high, left-low, right-high, right-low')
     const right=port?port.startsWith('right'):o===outlet
     const high=port?port.endsWith('high'):o===inlet
     if(port||d.level!=null||d.bare){
       o.position=[size[0]*(right?.92:.08),level*(high?.82:.34),size[2]*(high?.36:.62)]
       o.rotation=[0,(right===(o===inlet))?180:0,o===inlet?(high?-6:6):0]
     }
   }
   if(d.drag!=null)for(const o of s.objects)if(o.type==='plant')o.drag=d.drag
   if(d.probes){
     if(!Number.isInteger(d.probes)||d.probes<1||d.probes>30)throw Error('测点数量范围 1–30')
     for(let i=0;i<d.probes;i++)s.objects.push({id:'probe-'+(i+1),type:'probe',name:'测点 '+(i+1),position:[size[0]*(i+1)/(d.probes+1),level*.62,size[2]*.75]})
   }
 }
 if(d.name)s.name=d.name
 return normalize(s)
}
export function fromText(text){
 const t=text.trim().toLowerCase(),get=(r)=>{let m=t.match(r);return m?Number(m[1]):undefined}
 if(/no[3₃]|试管|反应管/.test(t))return {preset:'no3',volumeMl:get(/([\d.]+)\s*(?:ml|毫升)/),frequency:get(/([\d.]+)\s*(?:hz|赫兹)/),angle:get(/([\d.]+)\s*[度°]/),duration:get(/([\d.]+)\s*(?:s|秒)/)}
 const size=t.match(/([\d.]+)\s*[x×*]\s*([\d.]+)\s*[x×*]\s*([\d.]+)/)
 if(/背滤/.test(t)){
   if(size&&(+size[1]!==60||+size[2]!==40||+size[3]!==40))throw Error('背滤快捷模板适用 60 × 40 × 40 cm，其他尺寸请用项目 JSON')
   return {preset:'rear',depth:get(/背滤(?:净深|深|宽)\s*([\d.]+)/),gap:get(/底缝\s*([\d.]+)/),crest:get(/板高\s*([\d.]+)/),level:get(/水(?:位|深)\s*([\d.]+)/),flow:get(/流量\s*([\d.]+)/)}
 }
 const own=/尼特利|我的(?:鱼|草)?缸|雨淋管/.test(t)
 if(!own&&!size&&!/缸|水槽|水位|流量|水口/.test(t))throw Error('请参考上方格式，复杂项目请使用 Agent JSON')
 const port=k=>{
   const m=t.match(new RegExp('([左右][上下])(?:方|侧)?(?:'+k+'水|'+k+'口)|'+k+'水(?:口)?(?:在|放在)?([左右][上下])'))
   let p=m?.[1]||m?.[2]
   return p?(p[0]==='右'?'right':'left')+'-'+(p[1]==='上'?'high':'low'):undefined
 }
 return {preset:own?'mytank':'tank',name:own?undefined:'自定义鱼缸',
   elevation:/水平/.test(t)?0:get(/(?:仰角|上仰|仰|向上)\s*(-?[\d.]+)/)??(/(?:下倾|向下)\s*([\d.]+)/.test(t)?-get(/(?:下倾|向下)\s*([\d.]+)/):undefined),
   skimmer:/(?:表吸|除油膜)关闭|关闭(?:表吸|除油膜)/.test(t)?0:get(/(?:表吸|除油膜)\s*([\d.]+)/),
   holes:get(/(\d+)\s*孔(?!径)/),holeDiameter:get(/孔径\s*([\d.]+)\s*(?:mm|毫米)/)?get(/孔径\s*([\d.]+)/)/10:get(/孔径\s*([\d.]+)/),
   length:size?+size[1]:get(/长\s*([\d.]+)/),width:size?+size[2]:get(/宽\s*([\d.]+)/),height:size?+size[3]:get(/高\s*([\d.]+)/),
   level:get(/水(?:位|深)\s*([\d.]+)/),flow:get(/流量\s*([\d.]+)/)??get(/([\d.]+)\s*(?:l\/h|升每小时)/),diameter:get(/(?:管径|口径)\s*([\d.]+)/),bare:/裸缸|空缸|无造景/.test(t),probes:get(/(\d+)\s*个?测点/),inlet:port('进'),outlet:port('出')}
}
