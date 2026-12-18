// Dimensionless passive scalars on the same staggered grid as the flow.
// All mass bookkeeping is in concentration × cells (uniform cell volume).
import {cellAt,center} from './grid.js'

export function dyeTransport(grid,faces){
 const {g,wet,cells,src}=grid
 const {M,sx,sy,step}=g,offset=[1,sy,sx],inv=step.map(h=>1/h)
 const fields=new Map()
 let scratch=null
 function clear(){fields.clear();scratch=null}
 function channel(color){
   if(!['green','red'].includes(color))throw Error('示踪颜色应为 green 或 red')
   if(!fields.has(color))fields.set(color,{c:new Float64Array(M),added:0,removed:0,dry:0,drops:0,pulses:0,left:0})
   scratch??=new Float64Array(M)
   return fields.get(color)
 }
 function doseReturns(color='green',seconds=2,portId=null){
   if(!Number.isFinite(seconds)||seconds<=0||seconds>60)throw Error('喷口投放时间需大于 0 且不超过 60 秒')
   if(!grid.ports.some(p=>p.inflow>0&&(portId===null||p.o.id===portId)))throw Error('当前没有匹配的回水喷口在出水')
   const field=channel(color)
   if(field.left>0)throw Error('该颜色正在随回水投放')
   field.left=seconds;field.portId=portId;field.pulses++
 }
 function inject(position,color='green',radius=2*Math.max(...step)){
   if(!['green','red'].includes(color))throw Error('示踪颜色应为 green 或 red')
   if(!Array.isArray(position)||position.length!==3||!position.every(Number.isFinite))throw Error('请指定投放位置 [x,y,z]，单位 cm')
   if(!Number.isFinite(radius)||radius<=0||radius>Math.max(g.l,g.level,g.w))throw Error('投放半径超出范围')
   const seed=cellAt(g,position)
   if(!wet[seed])throw Error('请在水中投放，避开实体和空气')
   const field=channel(color)
   // Flood only through wet faces inside the dose. A nearby sealed chamber
   // must not get dye merely because it falls within the radius.
   const queue=[seed],seen=new Uint8Array(M)
   seen[seed]=1;field.drops++
   for(let k=0;k<queue.length;k++){
     const i=queue[k],p=center(g,i)
     const r=Math.hypot(p[0]-position[0],p[1]-position[1],p[2]-position[2])/radius
     if(i!==seed&&r>1)continue
     const c=i===seed?1:Math.exp(-3*r*r)
     field.c[i]+=c;field.added+=c
     for(const d of [1,-1,sx,-sx,sy,-sy])if(wet[i+d]&&!seen[i+d]){
       seen[i+d]=1;queue.push(i+d)
     }
   }
 }
 function remask(){
   for(const field of fields.values())for(let i=0;i<M;i++)if(!wet[i]){
     field.dry+=field.c[i];field.c[i]=0
   }
 }
 function advance(dt){
   if(!fields.size)return
   // Limit the sum of outgoing Courant numbers including extraction.
   // A minmod face value cannot exceed 1.5 × the donor concentration.
   let cap=0
   for(let t=0;t<cells.length;t++){
     const i=cells[t]
     let rate=Math.max(0,-src[i])
     for(let a=0;a<3;a++){
       const j=i+M*a,s=offset[a]
       rate+=inv[a]*(Math.max(0,faces[j+s])-Math.min(0,faces[j]))
     }
     cap=Math.max(cap,rate)
   }
   const count=Math.max(1,Math.ceil(cap*dt/.56)),h=dt/count
   for(const field of fields.values())for(let k=0;k<count;k++){
     const c=field.c,out=scratch
     out.set(c)
     for(let t=0;t<cells.length;t++){
       const i=cells[t]
       if(src[i]<0){
         const loss=-h*src[i]*c[i]
         field.removed+=loss;out[i]-=loss
       }
       // One equal and opposite flux per shared face.
       for(let a=0;a<3;a++){
         const u=faces[i+a*M],s=offset[a],l=i-s
         if(!u||!wet[l])continue
         const up=u>0?l:i,d=u>0?s:-s
         if(!c[up])continue
         const left=wet[up-d]?c[up]-c[up-d]:0,right=c[up+d]-c[up]
         const slope=left*right>0?(Math.abs(left)<Math.abs(right)?left:right):0
         const courant=h*inv[a]*u
         const flux=courant*(c[up]+.5*(1-Math.abs(courant))*slope)
         out[l]-=flux;out[i]+=flux
       }
     }
     // Add one unit of tracer per unit of fresh return water. Re-read
     // the port footprints after each coupled grid or pump update. Using
     // net src here would also dye free-surface storage corrections.
     if(field.left>0){
       const span=Math.min(h,field.left)
       for(const p of grid.ports){
         if(!(p.inflow>0)||(field.portId!==null&&field.portId!==p.o.id))continue
         for(const [i,weight] of p.active){
           const dose=span*p.inflow*weight
           out[i]+=dose;field.added+=dose
         }
       }
       field.left=field.left-h<1e-10?0:field.left-h
     }
     field.c=out;scratch=c
   }
 }
 function snapshot(){
   if(!fields.size)return null
   // Pack the two channels for the GPU only. Keep full precision in the solver.
   const pixels=new Uint8Array(M*2),stats={}
   for(const [color,field] of fields){
     const {added,removed,dry,drops,c}=field,channel=color==='green'?0:1
     let mass=0
     for(let k=0;k<cells.length;k++){
       const i=cells[k];mass+=c[i]
       pixels[2*i+channel]=Math.min(255,Math.round(255*Math.sqrt(c[i])))
     }
     const total=added||1
     stats[color]={drops,pulses:field.pulses,secondsLeft:field.left,added,remaining:mass/total,removed:removed/total,dry:dry/total}
   }
   return {pixels,stats}
 }
 function sample(position){
   const i=cellAt(g,position)
   if(!wet[i])return null
   return {green:fields.get('green')?.c[i]??0,red:fields.get('red')?.c[i]??0}
 }
 return {inject,doseReturns,advance,clear,remask,snapshot,sample}
}
