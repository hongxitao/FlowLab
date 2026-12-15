// Read-only hydraulic experiment. All flow checks use the solver's actual
// transfer rates, not the fixed pump rating or interpolated chart samples.
import {defaultsWater,network,levels} from './water.js'

const eps=1e-8
const round=n=>Math.round(n*1e6)/1e6
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
const tankFields=['area','level','height','base']
const shared=['cd','length','lossK','friction']
const linkFields={
  pump:['flow','cutoff','diameter',...shared],loop:['flow','cutoff','diameter',...shared],
  fill:['flow'],drain:['flow','cutoff'],opening:['area','height','sill',...shared],
  weir:['width','crest','limitArea',...shared],siphon:['cutoff','area','primed',...shared],
  backflow:['area','cutoff',...shared]
}
function patch(items,changes={},tanks=false){
  if(!record(changes))throw Error('试算修改应按 ID 分组')
  for(const [id,fields] of Object.entries(changes)){
    const item=items.find(t=>t.id===id)
    if(!item||!record(fields))throw Error('无效的试算对象或参数 '+id)
    const keys=tanks?tankFields:linkFields[item.type]
    for(const [key,v] of Object.entries(fields)){
      if(!keys.includes(key)||(key==='primed'?typeof v!=='boolean':!Number.isFinite(v)))
        throw Error('无效的试算参数 '+id+'.'+key)
      item[key]=v
    }
  }
}

// How much of the measured branch flow connects the delivery tank back to
// the pump intake? Sum parallel drains, respect bottlenecks and reverse flow.
// This is a flow decomposition, not another hydraulic solve.
function passiveReturn(tanks,links,pump){
  const index=id=>tanks.findIndex(t=>t.id===id)
  const n=tanks.length,start=index(pump.to),end=index(pump.from)
  const edges=[]
  links.forEach((l,i)=>{
    if(['opening','weir','siphon'].includes(l.type))edges.push([index(l.from),index(l.to),i])
  })
  const capacity=new Float64Array(n*n),parent=new Int32Array(n),queue=new Int32Array(n)
  return rates=>{
    capacity.fill(0)
    for(const [a,b,i] of edges){
      const q=rates[i]
      capacity[q>=0?a*n+b:b*n+a]+=Math.abs(q)
    }
    let total=0
    while(true){
      parent.fill(-1);parent[start]=start;queue[0]=start
      for(let head=0,tail=1;head<tail&&parent[end]<0;head++){
        const u=queue[head]
        for(let v=0;v<n;v++)if(parent[v]<0&&capacity[u*n+v]>eps){
          parent[v]=u;queue[tail++]=v
        }
      }
      if(parent[end]<0)return total
      let q=Infinity
      for(let v=end;v!==start;v=parent[v])q=Math.min(q,capacity[parent[v]*n+v])
      for(let v=end;v!==start;v=parent[v]){
        capacity[parent[v]*n+v]-=q
        capacity[v*n+parent[v]]+=q
      }
      total+=q
    }
  }
}

export function outage(s,options={}){
  const allowed=['seconds','stopAt','restartAt','holdSeconds','minFraction','tanks','links']
  if(!record(options)||Object.keys(options).some(k=>!allowed.includes(k)))
    throw Error('outage 可用参数为 '+allowed.join(', '))
  const base=s.water??defaultsWater(s)
  const {tanks,links}=network(s,base)
  if(options.stopAt===null||options.restartAt===null||options.seconds===null)throw Error('试算时间不能为 null')
  patch(tanks,options.tanks,true);patch(links,options.links)
  const seconds=options.seconds??base.seconds??180
  const stopAt=options.stopAt??base.stopAt??Math.min(20,seconds/4)
  const restartAt=options.restartAt??base.restartAt??Math.min(stopAt+35,(stopAt+seconds)/2)
  const {holdSeconds=5,minFraction=.9}=options
  if(![seconds,stopAt,restartAt,holdSeconds,minFraction].every(Number.isFinite)||
     !(stopAt>=0&&stopAt<restartAt&&restartAt<seconds&&holdSeconds>0&&minFraction>0&&minFraction<=1))
    throw Error('需满足 0 ≤ 停电 < 来电 < 总时长，持续时间为正，流量比例在 (0,1] 内')
  const pumps=[]
  links.forEach((q,i)=>{
    if(q.type==='pump'||q.type==='loop')pumps.push({id:q.id,i,type:q.type,startedAt:null,beforeLh:null,endLh:0})
  })
  if(!pumps.length)throw Error('试算停电需要 pump 或 loop，独立进排水不受开关控制')
  const single=pumps.length===1,p=pumps[0]
  const back=single&&p.type==='pump'?passiveReturn(tanks,links,links[p.i]):null
  const phase=()=>tanks.map((t,i)=>({id:t.id,name:t.name,peakCm:null,spillL:0,firstSpillAt:null}))
  const before=phase(),off=phase(),after=phase()
  let since=null,endReturnLh=null
  const previous=tanks.map(()=>0),lastDepth=tanks.map(t=>t.level)
  function step(time,dt,rates,depth,spill){
    const part=time<stopAt-eps?before:time<restartAt-eps?off:after
    for(let i=0;i<tanks.length;i++){
      const t=part[i],extra=spill[i]-previous[i]
      if(extra>eps&&t.firstSpillAt===null)t.firstSpillAt=round(time+dt)
      t.spillL+=extra/1000
      t.peakCm=Math.max(t.peakCm??lastDepth[i],depth[i])
      lastDepth[i]=depth[i];previous[i]=spill[i]
    }
    for(const pump of pumps){
      const rate=rates[pump.i]*3.6
      if(part===before)pump.beforeLh=rate
      if(part!==after)continue
      if(rate>eps&&pump.startedAt===null)pump.startedAt=round(time)
      pump.endLh=rate
    }
    if(part!==after||!single)return
    endReturnLh=back?back(rates)*3.6:p.endLh
    if(p.endLh>eps&&endReturnLh+eps>=minFraction*p.endLh&&p.endLh+eps>=minFraction*(p.beforeLh??0))
      since??=time
    else since=null
  }
  // Include both endpoints in phase maxima. A spill belongs to the interval
  // that produced it, including the last step immediately before switching.
  const w={preset:'custom',tanks,links,seconds,stopAt,restartAt,warnCm:base.warnCm}
  const r=levels(s,w,false,Infinity,step)
  function summarize(part){
    const spillL=part.reduce((sum,t)=>sum+t.spillL,0)
    return {overflow:spillL>1e-9,spillL:round(spillL),tanks:part.map((t,i)=>({
      ...t,spillL:round(t.spillL),peakCm:t.peakCm==null?null:round(t.peakCm),
      minFreeboardCm:t.peakCm==null?null:round(tanks[i].height-t.peakCm)
    }))}
  }
  const sustained=since===null?0:seconds-since
  const status=!single?'multiple_pumps':p.endLh<=eps?(p.startedAt===null?'pump_not_started':'pump_stopped'):
    sustained+eps>=holdSeconds?'restored':seconds-restartAt+eps<holdSeconds?'short_observation':'not_confirmed'
  return {project:s.name,scenario:{preset:base.preset,stopAt,restartAt,seconds,holdSeconds,minFraction,
      autoSchedule:['stopAt','restartAt','seconds'].filter(k=>options[k]==null&&base[k]==null),
      pumpAutoRestartAssumed:true,changes:options},
    before:summarize(before),outage:summarize(off),after:summarize(after),
    pumps:pumps.map(({id,startedAt,beforeLh,endLh})=>({id,startedAt,beforeLh:beforeLh===null?null:round(beforeLh),endLh:round(endLh)})),
    circulation:{status,returnLh:endReturnLh===null?null:round(endReturnLh),sustainedSeconds:round(sustained),
      confirmedAt:status==='restored'?round(since+holdSeconds):null},
    events:r.events.map(e=>({...e,time:round(e.time)})),alerts:r.alerts.map(e=>({...e,time:round(e.time)})),
    spillL:round(r.spillL),balanceErrorL:r.balanceErrorL}
}
