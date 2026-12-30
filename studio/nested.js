import {advance} from '../study/refinement/advance.mjs'
import {profile,aperture} from './nozzle.js'
import {center} from './grid.js'
import {subCenter} from './refine.js'

const axes=[0,1,2]
const budget=120000

// Refine a swept box around each requested aperture. Grow a 2:1 buffer
// through actual wet neighbours, including where two patches overlap.
function plan(base,targets){
 if(base.cells.length>budget)return null
 const {cells,g,wet}=base,{step,M,sy,sx}=g
 const factor=wet.slice(),offset=new Int32Array(M)
 const stride=[1,sy,sx]
 const H=Math.max(...step)
 for(const {o,dir} of targets){
   const d=o.nozzle.refine,jet=profile(o,dir,H/d)
   const ahead=Math.max(2*H,Math.min(6,Math.max(...aperture(o))))
   const reach=axes.map(k=>jet.extent[k]+1.5*jet.depth+step[k]/2)
   const mid=o.position.map((x,k)=>x+.5*ahead*dir[k])
   for(const i of cells){
     const p=center(g,i)
     if(axes.every(k=>Math.abs(p[k]-mid[k])<=reach[k]+.5*ahead*Math.abs(dir[k])))
       factor[i]=Math.max(factor[i],d)
   }
 }
 for(let d=8;d>2;d/=2)for(const i of cells)if(factor[i]===d){
   for(const s of stride)for(const j of [i-s,i+s])if(wet[j])factor[j]=Math.max(factor[j],d/2)
 }
 const start=new Int32Array(M),counts={},first=M+Math.ceil(sy/3)
 let total=0,next=first,max=1
 for(const i of cells){
   const d=factor[i]
   start[i]=total;total+=d**3
   counts[d]=(counts[d]||0)+d**3
   if(d>1){offset[i]=next;next+=d**3;max=Math.max(max,d)}
 }
 if(max===1||total>budget)return null
 return {factor,offset,start,total,next,counts,max,stride}
}

// Interior faces only. A coarse face bordering a finer neighbour contributes
// four edges to the pressure graph. Physical areas need not be square.
function topology(base,r,cross,vol){
 const {cells,g}=base,{start,factor,stride}=r
 const nodes=[],faces=[],bridges=[]
 for(const id of cells){
   const d=factor[id],h=1/d
   for(let j=0;j<d**3;j++){
     const i=start[id]+j
     nodes.push({h,volume:vol*h**3})
     const xyz=[j%d,(j/d|0)%d,j/(d*d)|0]
     for(const k of axes){
       const edge=xyz[k]===d-1,other=edge?id+stride[k]:id,b=factor[other]
       if(!b)continue
       const area=cross[k]/Math.max(b,d)**2
       const weight=area/(g.step[k]*(h+1/b)*.5)
       if(!edge){faces.push({i,j:i+d**k,k,area,weight});continue}
       const l=(k+1)%3,m=(k+2)%3
       const a=Math.floor(xyz[l]*b/d),c=Math.floor(xyz[m]*b/d)
       for(let y=0;y<Math.max(1,b/d);y++)for(let z=0;z<Math.max(1,b/d);z++){
         const neighbour=start[other]+(a+y)*b**l+(c+z)*b**m
         bridges.push([faces.length,other+k*g.M,1/cross[k]])
         faces.push({i,j:neighbour,k,area,weight})
       }
     }
   }
 }
 return {cells:nodes,faces,bridges}
}

export function refinementPlan(base){
 if(!base.drag)return null
 const targets=base.ports.filter(p=>p.o.nozzle?.refine>1&&p.Q>0)
 if(!targets.length)return null
 const r=plan(base,targets)
 if(!r){
   base.warnings.push('局部加密未启用 · 未覆盖水域或超过 12 万有效格，已用均匀网格。请降低格数或倍率')
   return null
 }
 const summary={factor:r.max,step:base.g.step.map(h=>h/r.max),counts:r.counts,activeCells:r.total,
   baseCells:base.cells.length,ports:targets.map(p=>p.o.id)}
 for(const {o} of targets)if(Math.min(...aperture(o))*o.nozzle.refine<Math.max(...base.g.step)*2.12)
   base.warnings.push(o.name+' 加密后仍不足 2.12 格，近场射流会展宽')
 return {r,summary}
}

export function nested(base){
 const planned=refinementPlan(base)
 if(!planned)return null
 const {r,summary}=planned
 const {g,cells,ports,component,filters,src}=base
 const {start,total,factor,offset}=r
 g.refinement={offset,factor}
 const vol=g.step.reduce((a,b)=>a*b),cross=g.step.map(h=>vol/h)
 const graph=topology(base,r,cross,vol)
 const array=()=>new Float64Array(total)
 const boundary=array(),sink=array(),drag=array(),force=[]
 const faces=new Float64Array(g.M*3),data=new Float32Array(3*r.next)
 for(const i of cells)drag.fill(base.drag[i]+.08,start[i],start[i]+factor[i]**3)
 for(const {ids,rate} of filters)for(const i of ids){
   for(let j=0;j<factor[i]**3;j++)drag[start[i]+j]+=rate
 }
 src.fill(0)
 for(const port of ports){
   const {o,Q,dir,jetArea,wid,r:radius}=port
   if(!Q)continue
   const d=o.nozzle?.refine||1
   let active=[],speed=Q/3.6/(jetArea??Math.PI*wid*(o.spray?Math.max(.05,Math.min(radius,wid)):wid))
   if(d>1){
     const pitch=Math.max(...g.step)/d,jet=profile(o,dir,pitch)
     speed=Q/3.6/jet.area
     // Each fine aperture is built exactly once, on the same water body.
     const group=component[port.active[0][0]],parent=new Map()
     for(const i of cells)if(factor[i]>=d&&component[i]===group){
       const c=center(g,i)
       for(let j=0;j<factor[i]**3;j++){
         const p=subCenter(g,i,c,j).map((x,k)=>x-o.position[k])
         const before=active.length
         jet.sample(active,start[i]+j,...p,p.reduce((sum,x,k)=>sum+x*dir[k],0))
         if(active.length!==before){
           const a=active.at(-1)
           a[1]/=factor[i]**3
           parent.set(i,(parent.get(i)||0)+a[1])
         }
       }
     }
     if(!active.length)throw Error(o.name+' 的加密开口被遮挡，请移动喷口或检查水位')
     port.active=Array.from(parent)
   }else{
     // Preserve the original footprint for ports without refinement.
     for(const [i,w,v] of port.active)for(let j=0;j<factor[i]**3;j++)
       active.push([start[i]+j,w/factor[i]**3,v||dir])
   }
   const sum=active.reduce((s,a)=>s+a[1],0)
   const flow=Q/3.6/sum
   if(o.type==='inlet')port.inflow=flow/vol
   if(o.type!=='pump')for(const [i,w] of port.active)
     src[i]+=(o.type==='inlet'?1:-1)*flow*w/vol
   for(const [i,w,v] of active){
     const q=flow*w
     if(o.type==='outlet'){sink[i]-=q;boundary[i]-=q}
     else{
       if(o.type==='inlet')boundary[i]+=q
       force.push([i,q,v.map(x=>x*speed),o.type==='pump'])
     }
   }
 }
 const solver=advance(graph,{cross,boundary,sink,drag,tolerance:.001,inject(du,u,rate){
   for(const [i,q,v,pump] of force){
     if(pump)rate[i]+=q
     for(const k of axes)du[k][i]+=q*(v[k]-(pump?u[k][i]:0))
   }
 }})
 function restrict(){
   faces.fill(0)
   for(const [f,i,w] of graph.bridges)faces[i]+=solver.q[f]*w
 }
 restrict()
 function read(){
   for(const i of cells){
     const count=factor[i]**3
     for(const k of axes){
       const field=solver.u[k]
       let sum=0
       for(let j=0;j<count;j++){
         const v=field[start[i]+j]
         sum+=v
         if(count>1)data[3*(g.refinement.offset[i]+j)+k]=v
       }
       data[3*i+k]=sum/count
     }
   }
   return solver.stats.rms
 }
 function step(limit){
   const {dt}=solver.step(Math.min(limit,.04))
   if(!Number.isFinite(dt)||dt<1e-10)throw Error('局部网格时间步过小，请减小流量或倍率')
   restrict()
   return dt
 }
 return {faces,data,summary,step,read}
}
