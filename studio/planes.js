import {indexAt as leafIndex,subCenter} from './refine.js'
// A single plane in tank coordinates drives the mesh, vectors and ray picking.
import * as T from 'three'
import {cellAt} from './grid.js'
const V=(...args)=>new T.Vector3(...args)
const rad=Math.PI/180
export function sectionPlane(g,options){
 const {axis,at,yaw,tilt}=options
 const size=V(g.l,g.level,g.w),mid=size.clone().multiplyScalar(.5)
 const a=(axis==='free'?yaw:axis==='x'?90:0)*rad
 const b=(axis==='free'?tilt:axis==='y'||axis==='average'?90:0)*rad
 const n=V(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b))
 for(const k of ['x','y','z'])if(Math.abs(n[k])<1e-10)n[k]=0
 const u=V(Math.cos(a),0,-Math.sin(a)),v=n.clone().cross(u)
 const span=d=>Math.abs(d.x)*size.x+Math.abs(d.y)*size.y+Math.abs(d.z)*size.z
 const half=span(n)/2
 // Keep the two extrema just inside the tank. A plane on a voxel boundary
 // needs a unique owner, including for opposite signs of the same normal.
 const eps=Math.min(...g.step)*1e-6
 const offset=axis==='average'?0:(half-eps)*(at/50-1)
 const origin=mid.clone().addScaledVector(n,offset+eps*.25)
 const plane=new T.Plane().setFromNormalAndCoplanarPoint(n,origin)
 return {n,u,v,offset,origin,plane,width:span(u),height:span(v),mid,half}
}
const edges=[]
for(let i=0;i<8;i++)for(const m of [1,2,4])if(!(i&m))edges.push([i,i+m])
// Clip to the actual wet voxels. A slanted plane intersects each box in a
// convex polygon (3 to 6 corners), not a staircase of complete voxels.
export function cutCells({g,wet},options){
 const frame=sectionPlane(g,options),{plane,u,v,n}=frame
 const avg=options.axis==='average'
 const {nx,ny,nz,sx,sy,step:[dx,dy,dz]}=g
 const radius=(Math.abs(n.x)*dx+Math.abs(n.y)*dy+Math.abs(n.z)*dz)/2
 const cells=[],positions=[],lines=[]
 const corners=Array.from({length:8},(_,i)=>V(((i&1) ? .5 : -.5)*dx,((i&2) ? .5 : -.5)*dy,((i&4) ? .5 : -.5)*dz))
 const center=V(),dist=corners.map(p=>n.dot(p))
 for(let z=1;z<=nz;z++)for(let x=1;x<=nx;x++){
   const col=x+z*sx,X=(x-.5)*dx,Z=(z-.5)*dz
   if(avg){
     const ids=[]
     for(let y=1;y<=ny;y++)if(wet[col+y*sy])ids.push(col+y*sy)
     if(!ids.length)continue
     const Y=frame.origin.y
     for(const i of [0,1,2,2,1,3])positions.push((x-1+(i&1))*dx,Y,(z-1+(i>>1))*dz)
     cells.push({index:col,ids,end:positions.length})
     continue
   }
   for(let y=1;y<=ny;y++){
     const index=col+y*sy
     if(!wet[index])continue
     const base=[X,(y-.5)*dy,Z],d=g.refinement?.factor[index]||1
     if(Math.abs(plane.distanceToPoint(center.fromArray(base)))>=radius)continue
     for(let j=0;j<d**3;j++){
       if(d>1)center.fromArray(subCenter(g,index,base,j))
       const distance=plane.distanceToPoint(center)*d
       if(Math.abs(distance)>=radius)continue
       const pts=[]
       for(const [a,b] of edges){
         const A=distance+dist[a],B=distance+dist[b]
         if((A<0)===(B<0))continue
         pts.push(corners[a].clone().lerp(corners[b],A/(A-B)).divideScalar(d))
       }
       if(pts.length<3)continue
       const c=V()
       for(const p of pts)c.add(p)
       c.divideScalar(pts.length)
       const angle=p=>Math.atan2(v.dot(p)-v.dot(c),u.dot(p)-u.dot(c))
       pts.sort((a,b)=>angle(a)-angle(b))
       for(let t=2;t<pts.length;t++)for(const p of [pts[0],pts[t-1],pts[t]])positions.push(p.x+center.x,p.y+center.y,p.z+center.z)
       if(g.refinement)for(let t=0;t<pts.length;t++)for(const p of [pts[t],pts[(t+1)%pts.length]])
         lines.push(p.x+center.x,p.y+center.y,p.z+center.z)
       cells.push({index:d===1?index:g.refinement.offset[index]+j,end:positions.length})
     }
   }
 }
 return {frame,cells,lines:new Float32Array(lines),positions:new Float32Array(positions),avg}
}
export function columnField(layout,g,data){
 // Average the signed horizontal components separately from |velocity|.
 const columns=new Float32Array(4*g.sy)
 for(const {index,ids} of layout.cells){
   let x=0,z=0,speed=0,slow=0
   for(const i of ids){
     const j=i*3,q=Math.hypot(data[j],data[j+1],data[j+2])
     x+=data[j];z+=data[j+2];speed+=q;if(q<1)slow++
   }
   const j=4*index,count=ids.length
   columns[j]=x/count;columns[j+1]=z/count;columns[j+2]=speed/count;columns[j+3]=slow/count
 }
 return columns
}
const slowRamp=['#009caa','#83cfd3','#edf1e7','#f6c681','#e88948'].map(x=>new T.Color(x))
const slowColors=Array.from({length:256},(_,i)=>{
 const f=3.9999*i/255,k=Math.floor(f)
 return slowRamp[k].clone().lerp(slowRamp[k+1],f-k)
})
function surface(group,points,colors,color,opacity,order){
 if(!points.length)return
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(points instanceof Float32Array?points:new Float32Array(points),3))
 if(colors)geo.setAttribute('color',new T.BufferAttribute(colors,3))
 const mat=new T.MeshBasicMaterial({vertexColors:!!colors,color,opacity,transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide})
 mat.forceSinglePass=true
 const mesh=new T.Mesh(geo,mat);mesh.renderOrder=order;group.add(mesh)
}
export function drawPlane(group,layout,meta,data,cap,lut,options,vectors){
 const {g,wet}=meta,{avg,frame,cells,positions}=layout
 const columns=avg?columnField(layout,g,data):null
 const {u,v,n,origin,width,height}=frame
 const {heat,density,length}=options
 const slow=avg&&heat==='slow'
 if(!vectors||heat!=='none'){
   const colors=new Float32Array(positions.length)
   let start=0
   for(const {index:i,end} of cells){
     const value=avg?columns[4*i+(slow?3:2)]:Math.hypot(data[3*i],data[3*i+1],data[3*i+2])
     const c=slow?slowColors[Math.round(value*255)]:lut[Math.min(255,Math.floor(255*Math.sqrt(value/cap)))]
     for(;start<end;start+=3)c.toArray(colors,start)
   }
   surface(group,positions,colors,0xffffff,slow ? .95 : .86,6)
 }
 if(options.mesh&&layout.lines?.length){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.BufferAttribute(layout.lines,3))
   const lines=new T.LineSegments(geo,new T.LineBasicMaterial({color:0x123748,transparent:true,opacity:.16,depthTest:false,depthWrite:false}))
   lines.renderOrder=6.5;group.add(lines)
 }
 if(!vectors)return 0
 const step=Math.max(width,height)/density,arrows=[],outline=[]
 const nx=Math.max(1,Math.floor(width/step)),ny=Math.max(1,Math.floor(height/step))
 const p=V(),velocity=V(),dir=V(),side=V()
 const colAt=({x,z})=>x<0||x>=g.l||z<0||z>=g.w?0:1+Math.floor(x/g.step[0])+(1+Math.floor(z/g.step[2]))*g.sx
 const indexAt=p=>avg?colAt(p):cellAt(g,p.toArray())
 const valid=i=>avg?columns[i*4+2]>0:!!wet[i]
 let count=0
 for(let a=0;a<nx;a++)for(let b=0;b<ny;b++){
   p.copy(origin).addScaledVector(u,(a-(nx-1)/2)*step).addScaledVector(v,(b-(ny-1)/2)*step)
   const index=indexAt(p)
   if(!valid(index))continue
   if(avg)velocity.set(columns[4*index],0,columns[4*index+1])
   else velocity.fromArray(data,3*leafIndex(g,index,p.toArray()))
   dir.copy(velocity).addScaledVector(n,-velocity.dot(n))
   const speed=dir.length()
   if(speed<1e-5)continue
   dir.divideScalar(speed);side.crossVectors(n,dir)
   let l=step*.81*length*Math.min(1,Math.sqrt(speed/Math.max(.1,.045*cap)))
   // Shorten arrows that would cross a solid or extend outside the water.
   for(const sign of [-1,1]){
     const end=l*.5,m=Math.max(1,Math.ceil(end/(.45*Math.min(...g.step))))
     for(let j=1;j<=m;j++)if(!valid(indexAt(velocity.copy(p).addScaledVector(dir,sign*end*j/m)))){
       l=2*end*(j-1)/m;break
     }
   }
   if(l<step*.07)continue
   count++
   const point=(arr,x,y)=>arr.push(p.x+dir.x*x+side.x*y,p.y+dir.y*x+side.y*y,p.z+dir.z*x+side.z*y)
   function arrow(arr,pad){
     const tail=-l*.5-pad,tip=l*.5+pad,h=l*.16-pad*.5,w=l*.047+pad
     point(arr,tail,w);point(arr,tail,-w);point(arr,h,w)
     point(arr,h,w);point(arr,h,-w);point(arr,tail,-w)
     point(arr,tip,0);point(arr,h,l*.158+pad);point(arr,h,-l*.158-pad)
   }
   arrow(outline,step*.021);arrow(arrows,0)
 }
 surface(group,outline,null,0xffffff,.81,7)
 surface(group,arrows,null,0x112e40,1,8)
 return count
}
