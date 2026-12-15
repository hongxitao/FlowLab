// Storage network. Internal units are cm, cm³ and seconds. Link rates are
// positive from "from" to "to". Only fill, drain and spills change total water.
import {resistance} from './filtration.js'
export const presets={loop:'外置滤桶 · 闭路',hob:'壁挂过滤',tray:'周转箱上滤',sidebox:'侧滤模块',rearbox:'背滤模块',ports:'独立进排水',rear:'三仓背滤',sump:'溢流底滤',backpack:'虹吸背包转底滤',siphon:'直管虹吸',custom:'自定义水路'}
export const surfaces={auto:'自动',fixed:'固定水面',wave:'小幅自由面'}
export const waves=s=>s.settings.surface==='wave'||((s.settings.surface??'auto')==='auto'&&s.settings.motion!=='none')
const has=(o,k)=>Object.hasOwn(o,k)
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const validId=id=>typeof id==='string'&&/^[\w.-]{1,64}$/.test(id)
const range=(v,a,b,label)=>check(Number.isFinite(v)&&v>=a&&v<=b,label+' 应在 '+a+' 至 '+b+' 之间')
const obj=(s,id)=>s.objects.find(o=>o.id===id&&!o.disabled)
const ports=(s,type)=>s.objects.filter(o=>o.type===type&&!o.disabled)
export function suggest(s){
 if(['sill','under0','over0','under1','over1','pickup','return'].every(id=>obj(s,id)))return 'rear'
 const a=ports(s,'inlet'),b=ports(s,'outlet')
 return a.length===1&&b.length===1&&a[0].flow===b[0].flow?'loop':'ports'
}
export const modules=['hob','tray','sidebox','rearbox']
export const remote=['sump','backpack','siphon']
export const coupled=s=>!!s.water&&(s.water.coupled??(s.water.particles||remote.includes(s.water.preset)||modules.includes(s.water.preset)))&&!waves(s)
export function defaultsWater(s,preset=suggest(s)){
 const w={preset,seconds:90}
 if(preset==='loop')w.capturePct=0
 if(modules.includes(preset)){
   const [x,h,z]=s.domain.size,l=s.domain.level
   const gravity=preset==='sidebox'||preset==='rearbox',tray=preset==='tray'
   const area=gravity?(preset==='sidebox'?z:x)*Math.min(10,x*.2,z*.4):Math.min(x*z*.6,tray?900:150)
   Object.assign(w,{sumpArea:area,sumpHeight:gravity?h:tray?25:14,sumpLevel:gravity?l:tray?12:9,
     crest:gravity?Math.max(0,l-1):tray?10:8,width:Math.min(10,x,z),diameter:3,base:gravity?0:tray?h+4:Math.max(0,h-7),capturePct:0})
 }
 if(['siphon','sump','backpack'].includes(preset))Object.assign(w,{seconds:180,base:75,sumpArea:800,sumpHeight:35,sumpLevel:20,diameter:2,cutoff:5,
   crest:Math.max(0,s.domain.level-1),width:12,breakLevel:Math.max(0,s.domain.level-3),returnDiameter:1.6,
   stopAt:20,restartAt:55,...(preset==='siphon'?{primed:true}:preset==='backpack'?{primed:true,uDiameter:2.5,retention:9,mouth:3,boxArea:120}:{})})
 if(preset==='custom'){
   const n=generated(s,defaultsWater(s,'ports'))
   w.tanks=n.tanks;w.links=n.links
 }
 return w
}
function generated(s,w){
 const [x,h,z]=s.domain.size,l=s.domain.level
 const t=(id,name,area,level=l,height=h,base=0)=>({id,name,area,level,height,base})
 const main=t('main','主缸',w.area??(x*z*(s.domain.shape==='cylinder'?Math.PI/4:1)))
 if(s.domain.shape!=='custom'){
   main.rect=[0,0,x,z]
   if(s.domain.shape==='cylinder')main.round=true
 }
 const ins=ports(s,'inlet'),outs=ports(s,'outlet')
 if(w.preset==='custom')return {tanks:structuredClone(w.tanks),links:structuredClone(w.links)}
 if(w.preset==='ports')return {tanks:[main],links:[
   ...ins.map(o=>({id:o.id,type:'fill',to:'main',flow:o.flow,returnId:o.id})),
   ...outs.map(o=>({id:o.id,type:'drain',from:'main',flow:o.flow,intake:o.id,cutoff:o.position[1]}))
 ]}
 const ret=ins[0],suc=outs[0]
 if(w.preset==='loop'||w.preset==='rear')check(ins.length===1&&outs.length===1,'该方案需要一个进水口和一个吸口，多回路请用自定义水路')
 const pair=ins.length===1&&outs.length===1?{returnId:ret.id,intake:suc.id}:{}
 const pump={id:'pump',type:'pump',from:'end',to:'main',flow:w.flow??ret?.flow??1500,...pair}
 if(w.preset==='loop')return {tanks:[main],links:[{...pump,type:'loop',from:'main',cutoff:suc.position[1],capturePct:w.capturePct??0}]}
 if(modules.includes(w.preset)){
   check(ret&&suc,'过滤模块需要进出水口')
   const gravity=['sidebox','rearbox'].includes(w.preset)
   const box=t('filter',presets[w.preset],w.sumpArea,w.sumpLevel,w.sumpHeight,w.base)
   const width=Math.min(x,Math.sqrt(w.sumpArea*2))
   box.rect=w.preset==='sidebox'?[x,0,w.sumpArea/z,z]:w.preset==='rearbox'?[0,-w.sumpArea/x,x,w.sumpArea/x]:
     w.preset==='tray'?[(x-width)/2,(z-w.sumpArea/width)/2,width,w.sumpArea/width]:
     [Math.min(Math.max(0,suc.position[0]-width/2),x-width),-w.sumpArea/width,width,w.sumpArea/width]
   box.schematic=true
   const spill={id:'overflow',type:'weir',width:w.width,crest:w.crest,limitArea:Math.PI*w.diameter**2/4}
   const rate={id:'pump',type:'pump',flow:pump.flow,capturePct:w.capturePct??0}
   return {tanks:[main,box],links:gravity?
     [{...spill,from:'main',to:'filter',intake:suc.id},{...rate,from:'filter',to:'main',returnId:ret.id,cutoff:w.cutoff??Math.min(5,w.sumpLevel*.5)}]:
     [{...rate,from:'main',to:'filter',intake:suc.id,cutoff:w.cutoff??suc.position[1]},{...spill,from:'filter',to:'main',returnId:ret.id}]}
 }
 if(w.preset==='rear'){
   const [sill,a,b,c,d]=['sill','under0','over0','under1','over1'].map(id=>obj(s,id))
   check([sill,a,b,c,d].every(o=>o?.type==='box'&&o.rotation.every(v=>v===0)),'背滤预设需要标准进水窗和四块竖直隔板')
   const back=a.size[2],edge=(o,k,sign)=>o.position[k]+sign*o.size[k]/2
   const widths=[edge(a,0,-1),edge(b,0,-1)-edge(a,0,1),edge(c,0,-1)-edge(b,0,1),edge(d,0,-1)-edge(c,0,1),x-edge(d,0,1)]
   main.area=x*(z-edge(sill,2,1))
   const ids=['first','rise1','middle','rise2','end']
   const tanks=[main,...widths.map((v,i)=>t(ids[i],['进水仓','上升道 1','滤材仓','上升道 2','泵仓'][i],v*back))]
   const front=edge(sill,2,1)
   main.rect=[0,front,x,z-front]
   const left=[0,...[a,b,c,d].map(o=>edge(o,0,1))]
   for(let i=0;i<5;i++)tanks[i+1].rect=[left[i],0,widths[i],back]
   const gate=(id,from,to,o,width)=>({id,type:'weir',from,to,crest:edge(o,1,1),width})
   const gap=(id,from,to,o,media)=>({id,type:'opening',from,to,area:back*edge(o,1,-1),height:edge(o,1,-1),...(obj(s,media)?{media:[media]}:{})})
   const links=[gate('window','main','first',sill,sill.size[0]),gap('under0','first','rise1',a,'pad'),gate('over0','rise1','middle',b,back),gap('under1','middle','rise2',c,'bio'),gate('over1','rise2','end',d,back)]
   if(edge(sill,1,-1)>1e-6)links.push({id:'slot',type:'opening',from:'main',to:'first',area:sill.size[0]*edge(sill,1,-1),height:edge(sill,1,-1)})
   links.push({...pump,cutoff:w.cutoff??suc.position[1]})
   return {tanks,links}
 }
 // The external reservoir is a lumped volume. The return can drain
 // backwards when power is off, until the anti-siphon hole reaches air.
 main.base=w.base
 const area=d=>Math.PI*d*d/4
 range(w.diameter,.01,500,'下水内径')
 range(w.returnDiameter,0,500,'回水内径')
 const drain=w.preset==='siphon'
   ?{type:'siphon',area:area(w.diameter),cutoff:w.crest,primed:w.primed,cd:.55}
   :{type:'weir',width:w.width,crest:w.crest,limitArea:area(w.diameter)}
 // The intake is the overflow, not a second end of the return pump.
 delete pump.intake
 const intake=suc?{intake:suc.id}:{}
 const links=[{id:'down',from:'main',to:'end',...drain,...intake},{...pump,cutoff:w.cutoff}]
 if(w.returnDiameter)links.push({id:'back',from:'main',to:'end',type:'backflow',cutoff:w.breakLevel,area:area(w.returnDiameter),...(ret?{reverseId:ret.id}:{})})
 const bottom=t('end','底滤仓',w.sumpArea,w.sumpLevel,w.sumpHeight)
 const span=Math.sqrt(w.sumpArea*2),spanZ=span/2
 bottom.rect=[(x-span)/2,(z-spanZ)/2,span,spanZ]
 bottom.schematic=true
 if(w.preset==='backpack'){
   range(w.uDiameter,.01,500,'U 管内径')
   const floor=Math.max(0,l-15),elev=w.base+floor,bh=h-floor
   range(w.retention,0,bh,'保水堰高度')
   const inner=t('inner','缸内盒',w.boxArea,Math.max(0,l-floor-1.5),bh,elev)
   const outer=t('outer','缸外盒',w.boxArea,Math.min(bh,Math.max(w.retention,11)),bh,elev)
   const side=Math.sqrt(w.boxArea)
   const [px,,pz]=suc?.position||[x,0,z/2]
   const back=Math.min(Math.max(0,pz-side/2),Math.max(0,z-side))
   const east=px>=x/2
   inner.rect=[east?x:-side,back,side,side]
   outer.rect=[east?x+side:-2*side,back,side,side]
   inner.schematic=outer.schematic=true
   links.splice(0,1,{id:'entry',type:'weir',from:'main',to:'inner',crest:w.crest,width:w.width,...intake},
     {id:'bridge',type:'siphon',from:'inner',to:'outer',cutoff:w.mouth,wetBoth:true,primed:w.primed,area:area(w.uDiameter)},
     {id:'down',from:'outer',to:'end',...drain,crest:w.retention})
   return {tanks:[main,inner,outer,bottom],links}
 }
 return {tanks:[main,bottom],links}
}

export function network(s,w=s.water){
 check(w&&has(presets,w.preset),'请选择水路方案')
 if(remote.includes(w.preset)||modules.includes(w.preset)){
   const fallback=defaultsWater(s,w.preset)
   delete fallback.stopAt;delete fallback.restartAt
   w={...fallback,...w}
 }
 range(w.warnCm??1,0,1000,'预警距离 / cm')
 range(w.seconds??90,.1,3600,'水位时长 / s')
 if(w.stopAt!=null)range(w.stopAt,0,3600,'停电时间')
 if(w.restartAt!=null){range(w.restartAt,0,3600,'来电时间');check(w.restartAt>w.stopAt,'来电应晚于停电')}
 if(['sump','siphon','backpack'].includes(w.preset))range(w.base,0,10000,'主缸底标高')
 for(const key of ['coupled','particles'])if(w[key]!=null)check(typeof w[key]==='boolean',key+' 应为布尔值')
 if(w.particles&&(waves(s)||w.coupled===false))throw Error('动态颗粒需要开启分仓联算')
 if(w.coupled&&waves(s))throw Error('分仓联算请使用固定水面并关闭容器晃动')
 if(modules.includes(w.preset))range(w.diameter,.01,500,'过水内径')
 const {tanks,links}=generated(s,w)
 check(Array.isArray(tanks)&&tanks.length&&tanks.length<=32&&Array.isArray(links)&&links.length<=80,'水路需要 1–32 个水仓，最多 80 条连接')
 const ids=new Map(),keys=new Set(),used=new Set()
 for(const [i,t] of tanks.entries()){
   check(validId(t?.id)&&!ids.has(t.id),'水仓 ID 无效或重复')
   ids.set(t.id,i);t.name=String(t.name||t.id).slice(0,45);t.base??=0
   if(t.rect!=null)check(Array.isArray(t.rect)&&t.rect.length===4&&t.rect.every((v,k)=>Number.isFinite(v)&&Math.abs(v)<=1e5&&(k<2||v>0)),'水仓 rect 应为 [起点 X, 起点 Z, 长, 宽]，长宽需为正')
   if(t.round!=null)check(typeof t.round==='boolean','水仓 round 应为布尔值')
   range(t.area,.01,1e8,t.name+' 面积');range(t.height,.01,1e5,t.name+' 高度')
   range(t.level,0,t.height,t.name+' 初始水深');range(t.base,-1e5,1e5,'底标高')
 }
 for(const q of links){
   check(validId(q?.id)&&!keys.has(q.id),'连接 ID 无效或重复');keys.add(q.id)
   const k=q.type
   check(['fill','drain','pump','loop','weir','opening','siphon','backflow'].includes(k),'未知连接 '+k)
   check((k==='fill'?q.from==null:ids.has(q.from))&&(k==='drain'?q.to==null:ids.has(q.to))&&((q.from===q.to)===(k==='loop')),q.id+' 的起止水仓无效')
   if(['fill','drain','pump','loop'].includes(k))range(q.flow,0,1e7,q.id+' 流量')
   if(q.capturePct!=null)range(q.capturePct,0,100,'过滤截留率')
   if(['pump','loop','drain','backflow','siphon'].includes(k))range(q.cutoff??0,0,tanks[ids.get(q.from)].height,q.id+' 停流深度')
   if(k==='weir'){range(q.crest,0,tanks[ids.get(q.from)].height,'堰顶高度');range(q.width,.01,1e5,'堰宽')}
   if(k==='opening'){range(q.sill??0,0,1e5,'开口底高');range(q.height??1,.001,1e5,'开口高度')}
   if(['opening','backflow','siphon'].includes(k))range(q.area,.0001,1e8,'过流面积')
   if(q.limitArea!=null)range(q.limitArea,.0001,1e8,'下水截面')
   if(q.wetBoth!=null)check(k==='siphon'&&typeof q.wetBoth==='boolean'&&(!q.wetBoth||(q.cutoff??0)<=tanks[ids.get(q.to)].height),'双端保水条件无效')
   if(q.primed!=null)check(typeof q.primed==='boolean','primed 应为布尔值')
   range(q.cd??.62,.001,1,'流量系数')
   if(q.path!=null)check(['weir','opening','pump','loop','siphon'].includes(k)&&!q.wetBoth&&
     Array.isArray(q.path)&&q.path.length>=2&&q.path.length<=64&&q.path.every(p=>Array.isArray(p)&&p.length===3&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<=1e5)),
     q.id+' 的 path 应为 2–64 个 [X, 标高, Z] 坐标')
   if(q.media!=null)check(k==='opening'&&Array.isArray(q.media)&&q.media.length<=32&&q.media.every(id=>obj(s,id)?.type==='media'),'开口需引用启用的滤材')
   if(q.reverseId!=null)check(k==='backflow'&&['inlet','outlet'].includes(obj(s,q.reverseId)?.type),'倒灌水口不存在')
   if(q.length!=null||q.lossK!=null){
     check(['pump','loop','siphon','weir','backflow','opening'].includes(k),'该连接不支持管损')
     range(q.length??0,0,1e6,'管长');range(q.lossK??0,0,1e6,'局部损失系数')
     range(q.friction??.03,0,1,'沿程摩阻系数')
     if(k==='pump'||k==='loop')range(q.diameter,.01,500,'泵管内径')
     else check(q.area||q.limitArea,'请提供管路过水面积')
   }
   for(const [key,type] of [['returnId','inlet'],['intake','outlet']])if(q[key]!=null){
     const id=q[key]
     check(obj(s,id)?.type===type&&!used.has(id)&&['pump','loop','weir','siphon','opening',type==='inlet'?'fill':'drain'].includes(k),'水口不存在、类型不符或重复绑定 '+id)
     used.add(id)
   }
 }
 if(coupled({...s,water:w})){
   for(const port of [...ports(s,'inlet'),...ports(s,'outlet')]){
     check(used.has(port.id)||links.some(l=>l.reverseId===port.id),'联算需将水口绑定到水路：'+port.name+'，多回路请选择自定义水路')
   }
 }
 if(s.hydraulics)check(links.filter(l=>['pump','loop'].includes(l.type)).length===1,'泵曲线需要唯一的循环泵，独立进排水请先关闭泵曲线')
 return {tanks,links}
}

// H(Q) from the same project curve as the 3D reference run. Pipe loss
// is specified at rated flow. Filter losses are counted on the openings.
function delivery(h,rated,rise,qLink){
 if(!h||!rated)return rated
 const c=h.curve
 let a=0,b=c.at(-1)[0]
 for(let i=0;i<26;i++){
   const q=(a+b)/2,j=c.findIndex(p=>p[0]>=q)
   const [x,y]=c[j-1],[u,v]=c[j]
   if(y+(v-y)*(q-x)/(u-x)>Math.max(0,h.staticHead+rise)+h.pipeHead*(q/rated)**2+pipeHead(qLink,q))a=q
   else b=q
 }
 return a
}
// Darcy-Weisbach + local losses, lengths in cm, speed in cm/s.
function pipeK(q,area){
 const d=Math.sqrt(4*area/Math.PI)
 return (q.lossK??0)+(q.friction??.03)*(q.length??0)/d
}
export function pipeHead(q,flow){
 if(!q.diameter)return 0
 const a=Math.PI*q.diameter**2/4
 return pipeK(q,a)*(flow/(3.6*a))**2/1962
}
function coefficient(q){
 const cd=q.cd??.62,a=q.area??q.limitArea
 if(!a||(!q.length&&!q.lossK))return cd
 return 1/Math.sqrt(cd**-2+pipeK(q,a))
}
export function mediaSlope(o){
 const d=o.size['xyz'.indexOf(o.axis)],area=o.size.reduce((x,y)=>x*y)/d
 return resistance(o)*d/(981*area)
}
function loss(s,q){
 return (q.media||[]).reduce((sum,id)=>sum+mediaSlope(obj(s,id)),0)
}
const labels={stop:'停电',restart:'来电',spill:'溢水',dry:'吸口露出 / 停流',break:'断虹吸',unprimed:'未灌水',stall:'扬程不足'}
export function levels(s,w=s.water??defaultsWater(s),initialOnly=false,spacing=Infinity,onTransfer=null){
 const {tanks,links}=network(s,w),seconds=initialOnly?0:w.seconds??(['sump','siphon','backpack'].includes(w.preset)?180:90)
 const period=Math.min(spacing,seconds/180)
 const n=tanks.length,m=links.length
 const index=id=>tanks.findIndex(t=>t.id===id)
 const pipes=links.map(q=>({q,a:index(q.from),b:index(q.to),cd:coefficient(q),k:loss(s,q),primed:q.primed??true,locked:false}))
 const area=tanks.map(t=>t.area),base=tanks.map(t=>t.base),depth=tanks.map(t=>t.level)
 const min=[...depth],max=[...depth],spill=tanks.map(()=>0)
 const outgoing=new Float64Array(n),change=new Float64Array(n),rates=new Float64Array(m)
 const events=[],alerts=[],seen=new Set(),frames=[],warnCm=w.warnCm??1
 const total=()=>depth.reduce((sum,d,i)=>sum+d*area[i],0)
 const start=total()
 let time=0,added=0,removed=0,off=false,steps=0,frame=0,recordedEvents=0
 const event=(kind,id,at=time)=>{
   if(seen.has(kind+':'+id))return
   seen.add(kind+':'+id);events.push({time:at,kind,id,label:labels[kind]})
 }
 function alert(kind,i){
   const id=tanks[i].id,key=kind+':'+id
   if(seen.has(key))return
   seen.add(key)
   alerts.push({kind,time,id,label:kind==='high'?'高水位预警':'低水位预警',depth:depth[i]})
 }
 const stop=w.stopAt??Infinity,restart=w.restartAt??Infinity
 while(true){
   const powerOff=time>=stop-1e-9&&time<restart-1e-9
   if(powerOff!==off){
     off=powerOff;event(off?'stop':'restart','power')
     if(!off)for(const p of pipes){
       if(p.locked)seen.delete('dry:'+p.q.id)
       p.locked=false
     }
   }
   if(warnCm&&!initialOnly){
     for(let i=0;i<n;i++)if(tanks[i].height-depth[i]<=warnCm+1e-8)alert('high',i)
     for(const {q,a} of pipes)if(q.flow>0&&['pump','loop','drain'].includes(q.type)&&depth[a]-(q.cutoff??0)<=warnCm+1e-8)alert('low',a)
   }
   const end=time>=seconds-1e-9
   const dt=end?0:Math.min(.02,seconds-time,...[stop,restart].map(v=>v>time+1e-9?v-time:Infinity))
   outgoing.fill(0);change.fill(0)
   for(let j=0;j<m;j++){
     const p=pipes[j],{q,a,b,cd,k}=p,kind=q.type
     const x=depth[a]+base[a],y=depth[b]+base[b],head=x-y
     const cut=q.cutoff??0
     let rate=0
     if(kind==='fill')rate=q.flow/3.6
     else if(kind==='opening'||kind==='weir'){
       const sill=base[a]+(kind==='weir'?q.crest:q.sill??0)
       const high=Math.max(x,y)-sill,low=Math.max(0,Math.min(x,y)-sill)
       if(high>0&&high>low){
         const dh=high-low
         if(kind==='weir'){
           // Broad screening approximation including drowned downstream crest.
           rate=cd*2/3*q.width*Math.sqrt(1962)*(high**1.5-low**1.5)
           if(q.limitArea)rate=Math.min(rate,cd*q.limitArea*Math.sqrt(1962*Math.abs(head)))
         }else{
           // dh = Q²/(2g(Cd A)²) + k Q. Rationalized positive root.
           const open=cd*q.area*Math.min(1,high/(q.height??1))
           rate=2*dh/(k+Math.sqrt(k*k+4*dh/(1962*open*open)))
         }
         if(dt)rate=Math.min(rate,Math.abs(head)/(dt*(1/area[a]+1/area[b])),high*area[head>0?a:b]/dt)
         rate*=Math.sign(head)
       }
     }else if(kind==='backflow'||kind==='siphon'){
       if(kind==='backflow'&&!off)p.primed=true
       else if(!p.primed){if(q.primed===false)event('unprimed',q.id)}
       else if(depth[a]<=cut+1e-8||(q.wetBoth&&depth[b]<=cut+1e-8)){
         p.primed=false
         if(kind==='siphon')event('break',q.id)
       }else if(head>0||q.wetBoth){
         rate=cd*q.area*Math.sqrt(1962*Math.abs(head))
         if(dt)rate=Math.min(rate,Math.abs(head)/(dt*(1/area[a]+1/area[b])))
         rate*=Math.sign(head)
       }
     }else if(kind==='drain'||!off){
       if(depth[a]<=cut+1e-8&&q.flow){
         if(kind!=='drain')p.locked=true
         event('dry',q.id)
       }else if(!p.locked){
         rate=(kind==='drain'?q.flow:delivery(s.hydraulics,q.flow,-head,q))/3.6
         if(!rate&&q.flow)event('stall',q.id)
       }
     }

     rates[j]=rate
     if(a!==b){const donor=rate<0?b:a;if(donor>=0)outgoing[donor]+=Math.abs(rate)}
   }
   // Limit all competing withdrawals together, then apply each transfer once.
   for(let j=0;j<m;j++){
     const {a,b}=pipes[j],donor=rates[j]<0?b:a
     if(a===b)continue
     if(donor>=0&&outgoing[donor]*dt>depth[donor]*area[donor])rates[j]*=depth[donor]*area[donor]/(outgoing[donor]*dt)
     const v=rates[j]*dt
     if(a>=0)change[a]-=v;else added+=v
     if(b>=0)change[b]+=v;else removed+=v
   }
   // A cutoff applies to the resulting depth, including simultaneous inflow.
   // Undo just the excess withdrawal on both sides of this transfer.
   if(dt)for(let j=0;j<m;j++){
     const {q}=pipes[j],sign=Math.sign(rates[j])
     const [a,b]=sign<0?[pipes[j].b,pipes[j].a]:[pipes[j].a,pipes[j].b]
     if(a<0||a===b||!sign||q.type==='weir'||q.type==='opening')continue
     const excess=Math.min(Math.abs(rates[j])*dt,((q.cutoff??0)-depth[a])*area[a]-change[a])
     if(excess>0){
       rates[j]-=sign*excess/dt;change[a]+=excess
       if(b>=0)change[b]-=excess;else removed-=excess
     }
   }
   // Preserve the actual solver state at every alarm, even between chart samples.
   if(end||events.length+alerts.length!==recordedEvents||time>=frame*period-1e-9){
     recordedEvents=events.length+alerts.length
     frames.push({time,depth:[...depth],flow:Array.from(rates,q=>3.6*q),spillL:spill.reduce((a,b)=>a+b,0)/1000})
     frame=Math.floor(time/(period||1)+1e-8)+1
   }
   if(end)break
   for(let i=0;i<n;i++){
     depth[i]=Math.max(0,depth[i]+change[i]/area[i])
     if(depth[i]>tanks[i].height){
       const extra=(depth[i]-tanks[i].height)*area[i]
       spill[i]+=extra;depth[i]=tanks[i].height
       if(spill[i]>1e-6)event('spill',tanks[i].id,time+dt)
     }
     min[i]=Math.min(min[i],depth[i]);max[i]=Math.max(max[i],depth[i])
   }
   onTransfer?.(time,dt,rates,depth,spill)
   time+=dt;steps++
 }
 const lost=spill.reduce((a,b)=>a+b,0)
 return {seconds,steps,initialL:start/1000,finalL:total()/1000,addedL:added/1000,removedL:removed/1000,spillL:lost/1000,
   balanceErrorL:(total()+lost-start-added+removed)/1000,events,alerts,warnCm,
   tanks:tanks.map((t,i)=>({...t,min:min[i],max:max[i],end:depth[i],spillL:spill[i]/1000})),links,frames}
}

// Signed relative to each port's usual flow. A return can become a sink.
export function portRates(links,flow){
 const rates=new Map()
 function add(id,q){if(id)rates.set(id,(rates.get(id)||0)+q)}
 links.forEach((link,i)=>{
   add(link.intake,flow[i]);add(link.returnId,flow[i]);add(link.reverseId,-flow[i])
 })
 return rates
}
export function reference(s){
 if(!s.water)return null
 const {links,frames}=levels(s,s.water,true)
 return {rates:portRates(links,frames[0].flow),loops:links.filter(q=>q.type==='loop'&&q.intake&&q.returnId)}
}
// Controls and the 3D solver read the same branch sample. Never blend across
// a power event. Depth and cumulative losses are continuous between samples.
export function waterAt(r,time){
 const a=r.frames
 let l=0,h=a.length
 while(l+1<h){
   const m=(l+h)>>1
   if(a[m].time<=time+1e-8)l=m
   else h=m
 }
 const f=a[l],b=a[h]||f,t=Math.max(0,Math.min(1,(time-f.time)/(b.time-f.time||1)))
 return {time,depth:f.depth.map((v,i)=>v+(b.depth[i]-v)*t),flow:f.flow,spillL:f.spillL+t*(b.spillL-f.spillL),next:a[h]?.time??Infinity}
}
