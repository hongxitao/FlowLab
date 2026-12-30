// The worker and the renderer share this addressing convention. Keep the
// uniform velocity / surface buffers at their original offsets, and append
// only refined leaves in x-fastest order.
export function indexAt(g,i,p){
 const r=g.refinement,d=r?.factor[i]
 if(!(d>1))return i
 let j=0
 for(let k=2;k>=0;k--){
   const x=p[k]/g.step[k]
   j=j*d+Math.min(d-1,Math.floor((x-Math.floor(x))*d))
 }
 return r.offset[i]+j
}
export function subCenter(g,i,center,j){
 const d=g.refinement.factor[i]
 return center.map((x,k)=>x+(((j/d**k|0)%d+.5)/d-.5)*g.step[k])
}

// Visit physical control volumes exactly once for statistics and CSV.
export function fieldCells(g,cells,center){
 if(!g.refinement)return null
 const {offset,factor}=g.refinement,ids=[],weight=[],position=[]
 for(const i of cells){
   const d=factor[i],c=center(g,i)
   for(let j=0;j<d**3;j++){
     const id=d>1?offset[i]+j:i
     ids.push(id);weight[id]=1/d**3
     position[id]=d>1?subCenter(g,i,c,j):c
   }
 }
 return {ids,weight,position}
}
export function pointSample(g,i,point,data,center){
 const index=indexAt(g,i,point)
 const c=center(g,i)
 const position=index===i?c:subCenter(g,i,c,index-g.refinement.offset[i])
 const velocity=Array.from(data.subarray(index*3,index*3+3))
 return {position,velocity,speedCms:Math.hypot(...velocity)}
}
