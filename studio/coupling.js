// The hydraulic graph supplies branch discharges. Their signed sums are the
// free-surface fluxes for the 3D projection, one per chamber, in cm³/s.
import {levels,waterAt,portRates,mediaSlope as resistanceSlope} from './water.js'
import {center} from './grid.js'
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export function coupling(s,grid){
 const model=levels(s,s.water,false,Math.max(.1,(s.water.seconds||180)/12000))
 const {tanks,links}=model
 const main=tanks.find(t=>t.id==='main')||tanks[0]
 const inside=t=>t===main||(!t.schematic&&t.rect&&t.base===main.base&&t.rect[0]>=0&&t.rect[1]>=0&&t.rect[0]+t.rect[2]<=g.l+.0001&&t.rect[1]+t.rect[3]<=g.w+.0001)
 const {g,wet,cells,src,jets,actual,hydraulic}=grid
 const {step:[dx,dy,dz],sx,sy,M,ny,nx,nz}=g,vol=dx*dy*dz
 const amps=jets.slice(),potential=cells.slice(),original=wet.slice()
 const areas=tanks.map((t,i)=>inside(t)?{i,t,cells:[],top:[]}:null)
 const chamber=new Map(areas.filter(Boolean).map(a=>[a.t.id,a]))
 const owner=new Int16Array(sy),objects=new Map(s.objects.map(o=>[o.id,o]))
 // Columns at an opening follow the nearer chamber. Walls remain solid.
 for(let z=1;z<=nz;z++)for(let x=1;x<=nx;x++){
   let best=Infinity
   for(const a of areas)if(a){
     const [x0,z0,w,d]=a.t.rect||[0,0,g.l,g.w]
     const X=(x-.5)*dx,Z=(z-.5)*dz
     const dist=(X-clamp(X,x0,x0+w))**2+(Z-clamp(Z,z0,z0+d))**2
     if(dist<best){owner[x+z*sx]=a.i;best=dist}
   }
 }
 const external=links.flatMap((link,j)=>(link.media||[]).filter(id=>objects.get(id).networkOnly).map(id=>{
   const o=objects.get(id),depth=o.size['xyz'.indexOf(o.axis)]
   return {id,j,link:link.id,slope:resistanceSlope(o),area:o.size.reduce((x,y)=>x*y)/depth}
 }))
 const mediaSlope=hydraulic.mediaHeadCm/(hydraulic.ratedLh||1)
 const basePorts=grid.ports.map(p=>({...p,original:p.active}))
 const bound=portRates(links,model.frames[0].flow)
 for(const p of basePorts){
   if(p.o.type!=='pump'&&!bound.has(p.o.id))throw Error('联算需将水口绑定到水路：'+p.o.name)
   p.chamber=areas[owner[clamp(Math.floor(p.o.position[0]/dx)+1,1,nx)+clamp(Math.floor(p.o.position[2]/dz)+1,1,nz)*sx]]
   if(!actual.some(v=>v.id===p.o.id))actual.push({id:p.o.id,type:p.o.type,flow:0,direction:p.dir,...(p.o.spray?{holes:p.o.spray.holes,subgrid:p.r<p.wid}:{}),...(p.o.skimmer!=null?{surfacePct:p.o.skimmer}:{})})
 }
 let key='',version=0,components=[],lastTime=-1
 const component=new Int32Array(M)
 function remesh(rows){
   version++
   cells.length=0;wet.fill(0);component.fill(0);components=[]
   for(const a of areas)if(a){a.cells=[];a.top=[]}
   for(const i of potential){
     const a=areas[owner[i%sy]],y=Math.floor(i/sy)
     if(y>rows[a.i])continue
     wet[i]=original[i];cells.push(i);a.cells.push(i)
     if(y===rows[a.i])a.top.push(i)
   }
   for(const i of cells)if(!component[i]){
     const queue=[i],id=components.length+1,top=[]
     component[i]=id
     for(let j=0;j<queue.length;j++){
       const v=queue[j]
       if(!wet[v+sy])top.push(v)
       for(const d of [1,-1,sx,-sx,sy,-sy])if(wet[v+d]&&!component[v+d]){queue.push(v+d);component[v+d]=id}
     }
     components.push({top,balance:0})
   }
   for(const a of areas)if(a&&!a.top.length&&a.cells.length)a.top=a.cells.filter(i=>!wet[i+sy])
   for(const p of basePorts){
     p.active=p.original.filter(([i])=>wet[i]&&owner[i%sy]===p.chamber.i)
     if(!p.active.length&&p.chamber.top.length){
       // A return above the surface impinges on its nearest column.
       const [x,,z]=p.o.position
       const d=i=>((i%sx-.5)*dx-x)**2+((Math.floor(i%sy/sx)-.5)*dz-z)**2
       p.active=[[p.chamber.top.reduce((a,b)=>d(a)<=d(b)?a:b),1]]
     }
     p.sum=p.active.reduce((a,b)=>a+b[1],0)
   }
   grid.volume=vol*cells.length/1000
 }
 function at(time){return waterAt(model,Math.min(time,model.seconds))}
 function update(time){
   const f=at(time)
   const rows=f.depth.map(d=>d<=1e-7?0:clamp(Math.round(d/dy),1,ny))
   const next=rows.join(','),changed=next!==key
   if(changed){key=next;remesh(rows)}
   const rates=portRates(links,f.flow)
   let max=0
   const storage=new Float64Array(tanks.length)
   for(const c of components)c.balance=0
   src.fill(0);jets.set(amps)
   const source=(i,q)=>{src[i]+=q/vol;components[component[i]-1].balance+=q}
   for(let j=0;j<links.length;j++){
     const link=links[j],a=chamber.get(link.from),b=chamber.get(link.to),q=f.flow[j]/3.6
     if(a)storage[a.i]-=q
     if(b)storage[b.i]+=q
     // If an internal overflow crosses an air gap, pressure cannot carry
     // water between the two disconnected pools. Transfer it at the lip.
     if(q&&a&&b&&a!==b&&!link.intake&&!link.returnId&&a.top.length&&b.top.length&&
        component[a.top[0]]!==component[b.top[0]]){
       for(const [from,to,rate] of [[a,b,-q],[b,a,q]]){
         const [x,z,w,d]=to.t.rect
         const dist=i=>{
           const [X,,Z]=center(g,i)
           return (X-clamp(X,x,x+w))**2+(Z-clamp(Z,z,z+d))**2
         }
         const edge=from.top.reduce((min,i)=>Math.min(min,dist(i)),Infinity),rim=from.top.filter(i=>dist(i)<=edge+.001)
         for(const i of rim)source(i,rate/rim.length)
       }
     }
   }
   for(const a of areas)if(a?.top.length&&storage[a.i]){
     for(const i of a.top)source(i,-storage[a.i]/a.top.length)
   }
   for(const port of actual)port.flow=rates.get(port.id)??objects.get(port.id).flow
   grid.ports=[]
   for(const p of basePorts){
     const {o,active,dir,wid,r,depth,sum}=p
     const Q=(rates.get(o.id)??1)*o.flow
     if(!Q||!active.length)continue
     const out=o.type==='outlet',speed=Q/3.6/(Math.PI*wid*(o.spray?Math.max(.05,Math.min(wid,r)):wid))
     max=Math.max(max,Math.abs(speed))
     p.inflow=o.type==='inlet'&&Q>0?Q/3.6/vol/sum:0
     grid.ports.push(Q<0?{...p,o:{...o,type:out?'inlet':'outlet'}}:p)
     for(const [i,wt] of active){
       if(o.type!=='pump')source(i,(out?-1:1)*Q/3.6*wt/sum)
       const rate=wt*Math.abs(speed)/depth*(o.skimmer!=null?0:out?1.2:3)
       jets[4*i]+=rate
       for(let k=0;k<3;k++)jets[4*i+1+k]+=rate*dir[k]*speed
     }
   }
   // Neumann compatibility is local to each disconnected 3D water body.
   let correction=0
   for(const {top,balance} of components)if(top.length&&Math.abs(balance)>1e-8){
     correction+=Math.abs(balance)
     for(const i of top)src[i]-=balance/(vol*top.length)
   }
   const pump=links.findIndex(q=>q.type==='pump'||q.type==='loop')
   hydraulic.flowLh=pump<0?actual.reduce((a,p)=>a+(p.type==='inlet'?p.flow:0),0):f.flow[pump]
   grid.externalMedia=external.map(({id,j,link,slope,area})=>{
     const flowLh=f.flow[j]
     return {id,link,networkOnly:true,flowLh,normalCms:flowLh/(3.6*area),headCm:slope*Math.abs(flowLh)/3.6}
   })
   hydraulic.mediaHeadCm=grid.externalMedia.reduce((sum,m)=>sum+m.headCm,mediaSlope*hydraulic.flowLh)
   hydraulic.mode='coupled'
   grid.maxSpeed=max
   lastTime=time
   return {version,changed,next:f.next,correctionLh:correction*3.6}
 }
 return {model,at,update,get lastTime(){return lastTime}}
}
