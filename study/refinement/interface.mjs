// Standalone finite-volume experiment. Length in cm, time in s.
// The block bounds are half-open and expressed in base-cell coordinates.
// Only leaf cells are active. No physical boundary is inserted at a block edge.
const axes=[0,1,2]
const volume=xyz=>xyz.reduce((a,b)=>a*b,1)
const inside=(b,p)=>axes.every(k=>p[k]>=b.lo[k]&&p[k]<b.hi[k])
export function plan(size,blocks){
 const counts=[volume(size)]
 blocks.forEach((b,l)=>{
   const parent=blocks[l-1]??{lo:[0,0,0],hi:size}
   const pad=l?1:0
   if(!axes.every(k=>Number.isInteger(b.lo[k])&&Number.isInteger(b.hi[k])&&
      parent.lo[k]+(b.lo[k]===0?0:pad)<=b.lo[k]&&b.lo[k]<b.hi[k]&&b.hi[k]<=parent.hi[k]-(b.hi[k]===size[k]?0:pad)))
     throw Error('Expected nested boxes with a transition layer')
   const replaced=volume(b.hi.map((x,k)=>x-b.lo[k]))*8**l
   counts[l]-=replaced
   counts.push(replaced*8)
 })
 return counts
}
export function mesh(size,blocks){
 const counts=plan(size,blocks),cells=[],lookup=new Map(),faces=[]
 const key=(a,h)=>[...a,h].join(',')
 function split(a,h,l){
   if(blocks[l]&&inside(blocks[l],a)){
     for(let i=0;i<8;i++)split(a.map((x,k)=>x+((i>>k)&1)*h/2),h/2,l+1)
   }else{
     lookup.set(key(a,h),cells.length)
     cells.push({a,h,c:a.map(x=>x+h/2)})
   }
 }
 for(let x=0;x<size[0];x++)for(let y=0;y<size[1];y++)for(let z=0;z<size[2];z++)split([x,y,z],1,0)
 // Positive faces only. At a transition, the coarse face is replaced by
 // four subfaces, each with exactly one shared signed volume flux.
 cells.forEach(({a,h},i)=>{
   for(const k of axes){
     const b=a.slice();b[k]+=h
     if(b[k]===size[k])continue
     function link(j){
       if(j===undefined)throw Error('Unmatched face')
       const d=cells[j].h,area=Math.min(h,d)**2
       const center=(h<=d?cells[i]:cells[j]).c.slice()
       center[k]=b[k]
       const weight=area/((h+d)/2)
       faces.push({i,j,k,area,center,weight})
     }
     const peer=lookup.get(key(b,h))
     if(peer!==undefined){link(peer);continue}
     const coarse=lookup.get(key(b.map(x=>Math.floor(x/(2*h))*2*h),2*h))
     if(coarse!==undefined){link(coarse);continue}
     for(let m=0;m<4;m++){
       const p=b.slice()
       p[(k+1)%3]+=(m&1)*h/2;p[(k+2)%3]+=(m>>1)*h/2
       link(lookup.get(key(p,h/2)))
     }
   }
 })
 return {size,counts,cells,faces}
}
