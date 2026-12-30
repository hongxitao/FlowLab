import {indexAt} from './refine.js'
import {aperture,slopes,matchesMesh} from './nozzle.js'
import {dyeVolume} from './dyeView.js'
import {cutCells,drawPlane} from './planes.js'
import {waves} from './water.js'
import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {TransformControls} from 'three/examples/jsm/controls/TransformControls.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {outlets,vec,rotation,direction,geometry,isPort,rnd,clamp} from './model.js'
import {cellAt,center} from './grid.js'
import machine from './machine.json'

const tau=2*Math.PI,V=(...v)=>new T.Vector3(...v)
const standard=(color,rest={})=>new T.MeshStandardMaterial({color,roughness:.72,...rest})
const flat=(color,opacity=1,rest={})=>new T.MeshBasicMaterial({color,opacity,transparent:opacity<1,depthWrite:opacity===1,...rest})
const mesh=(parent,geo,mat,p=[0,0,0])=>{let m=new T.Mesh(geo,mat);m.position.set(...p);parent.add(m);return m}
function clean(obj){
 obj.traverse(a=>{a.geometry?.dispose();if(a.material?.map)a.material.map.dispose();a.material?.dispose()});obj.clear()
}
function line(root,p,col,opacity=1){
 const a=new T.Line(new T.BufferGeometry().setFromPoints(p.map(vec)),new T.LineBasicMaterial({color:col,transparent:true,opacity,depthWrite:false}))
 root.add(a);return a
}
function cylinder(root,a,b,r,col,n=24){
 const dir=vec(b).sub(vec(a)),m=mesh(root,new T.CylinderGeometry(r,r,dir.length(),n),standard(col,{metalness:.23,roughness:.4}))
 m.position.copy(vec(a).lerp(vec(b),.5))
 m.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize())
 return m
}
function filtration(root,o,s){
 const [x,y,z]=o.position,level=s.domain.level-y,h=s.domain.size[1]-y,body=0x293940,trim=0x475c61
 const tube=(p,r)=>mesh(root,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(vec)),48,r,16),standard(body))
 function hook(a,r){
   const [i,j,k]=a
   tube([a,[i,h+.25,k],[i,h+1.25,k-1],[i,h+1.25,-z-.5],[i,h+.5,-z-1.5],[i,h-5,-z-1.5]],r)
   for(let t of [h-1,h-2])cylinder(root,[i,t,k],[i,t+.36,k],r*1.15,trim)
 }
 if(o.spray){
   const axis=V(0,0,-1).applyEuler(rotation(o)),normal=vec(direction(o)),r=o.spray.bodyRadius||.75
   const p=t=>axis.clone().multiplyScalar(t).toArray(),l=o.spray.length/2
   cylinder(root,p(-l-1),p(l+1.8),r,trim)
   cylinder(root,p(-l-1.2),p(-l-.8),r*1.06,body)
   cylinder(root,p(l+.5),p(l+1.8),r*1.1,body)
   const a=p(l+1.8)
   mesh(root,new T.SphereGeometry(r*1.09),standard(body),a)
   hook(a,r)
   for(const jet of outlets(o,s.domain.level)){
     const c=vec(jet.position).sub(vec(o.position)),at=t=>c.clone().addScaledVector(normal,t).toArray()
     cylinder(root,at(-.14),at(.02),o.diameter*.58,0x0a1217,12)
   }
 }else{
   hook([0,0,0],.78)
   cylinder(root,[0,-1,0],[0,1.7,0],.96,0x111b20)
   for(let i=0;i<8;i++)cylinder(root,[0,-1+i*.34,0],[0,-.84+i*.34,0],1,trim)
   tube([[0,4.3,0],[0,1,0],[0,0,.7],[0,1,1.55],[0,level-2,1.55]],.6)
   cylinder(root,[0,level-3,1.55],[0,level-.1,1.55],1.08,body)
   for(let i=0;i<17;i++){
     let a=i*tau/17,u=Math.sin(a)*1.02,v=1.55+Math.cos(a)*1.02
     cylinder(root,[u,level-.35,v],[u,level+.25,v],.1,trim,6)
   }
 }
}
function feather(group,o,random){
 const pos=[],rgb=[]
 for(let i=0;i<11;i++){
   const a=i*2.4,r=.33*Math.sqrt(i/10),x=r*Math.cos(a),z=r*Math.sin(a)
   const H=(1-.28*i/10)*(.84+random()*.17),c=new T.Color().setHSL(.205+random()*.05,.86,.42+random()*.09)
   for(let j=0;j<24;j++){
     const t=j/24,b=.18*(.65+.4*t)*Math.min(1,(1-t)*7),y=t*H,X=x*(.52+.5*t)+.04*Math.sin(t*4+a),Z=z*(.7+.35*t)
     for(let k=0;k<15;k++){
       const A=k*tau/15+j*.55+random()*.28,u=Math.cos(A),v=Math.sin(A),d=b*(.6+random()*.56)
       pos.push(X-v*.019,y,Z+u*.019,X+v*.019,y,Z-u*.019,X+d*u,y+(.025+.078*random())*H,Z+d*v)
       const shade=(.16+t*t*.98)*(.7+random()*.5)
       for(let f of [.34,.65,1.24])rgb.push(c.r*f*shade,c.g*f*shade,c.b*f*shade)
     }
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 mesh(group,g,flat(0xffffff,1,{vertexColors:true,side:T.DoubleSide}))
}
function tankTrim(root,l,h,w){
 for(let y of [.58,h-.64]){
   for(let x of [0,l])mesh(root,new T.BoxGeometry(.43,1.32,w),standard(0x171a20),[x,y,w/2])
   for(let z of [0,w])mesh(root,new T.BoxGeometry(l+.42,1.32,.42),standard(0x171a20),[l/2,y,z])
 }
 mesh(root,new T.PlaneGeometry(l,h),flat(0x294548,.32),[l/2,h/2,-.06])
}
function heater(group,o){
 mesh(group,new T.BoxGeometry(.97,.98,.96),standard(o.color))
 for(let j=0;j<21;j++)for(let d of [-1,1]){
   const m=mesh(group,new T.BoxGeometry(.4,.01,.04),standard(0x090d10),[d*.22,j*.032-.435,.49])
   m.rotation.z=d*.043
 }
 cylinder(group,[0,.49,0],[0,.524,0],.36,0x293641)
 cylinder(group,[0,.524,0],[0,.565,0],.17,0x00a8c4)
}
function rearPort(root,o,s){
 const p=vec(o.position),axis=vec(direction(o)),grey=0x283c50
 if(o.style==='pickup'){
   mesh(root,new T.BoxGeometry(6,5.4,5.8),standard(grey),[0,1.1,0])
   for(let i=-2;i<=2;i++)mesh(root,new T.BoxGeometry(.43,3,.22),standard(0x0a1927),[i,.7,2.94])
   cylinder(root,[0,3.7,0],[0,4.4,0],1.95,0xea9746)
 }else{
   const drain=s.objects.find(q=>q.id===o.connectTo)
   if(drain){
     const a=vec(drain.position).sub(p),b=axis.clone().multiplyScalar(-2)
     const bend=V(a.x,b.y,a.z),before=bend.clone().addScaledVector(vec([0,1,0]),-2.8)
     const curve=new T.CatmullRomCurve3([a,before,bend.clone().add(V(0,-.6,.65)),bend.clone().add(V(0,0,2.7)),b,V(0,0,0)])
     mesh(root,new T.TubeGeometry(curve,60,1.42,20),standard(grey))
   }
   const along=d=>axis.clone().multiplyScalar(d).toArray()
   cylinder(root,along(-2),along(0),o.diameter*.52,grey)
   cylinder(root,along(-.65),along(-.28),o.diameter*.54,0x00b6a4)
   cylinder(root,along(0),along(.04),o.diameter*.45,0x061721)
 }
}
// Aperture and local launch directions only. This glyph is not a solid obstacle.
function nozzleGlyph(root,o){
 const [w,h]=aperture(o),n=o.nozzle,duck=n.kind==='duckbill'
 const body=0x284454,rim=0x05b9b5,inner=0x061721
 const l=Math.max(w,h)*.56
 if(matchesMesh(o)){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(o.nozzleMesh.vertices,3))
   g.computeVertexNormals()
   mesh(root,g,standard(body,{side:T.DoubleSide}))
 }else if(duck){
   const t=Math.min(h*.2,w*.12)
   mesh(root,new T.BoxGeometry(l,h+2*t,w+2*t),standard(body),[-l/2,0,0])
   mesh(root,new T.BoxGeometry(t,h+2*t,w+2*t),standard(rim),[-t/2,0,0])
   mesh(root,new T.BoxGeometry(.01,h,w),flat(inner))
 }else{
   cylinder(root,[-l,0,0],[0,0,0],w*.57,body)
   cylinder(root,[-.08*w,0,0],[0,0,0],w*.58,rim)
   cylinder(root,[0,0,0],[.01,0,0],w*.5,inner)
 }
 const samples=duck?[[0,-.86],[0,0],[0,.86]]:[[0,.8],[0,-.8],[.8,0],[-.8,0],[0,0]]
 for(const [y,z] of samples){
   const [dy,dz]=slopes(n,y,z)
   const arrow=new T.ArrowHelper(V(1,dy,dz).normalize(),V(.015,h*y/2,w*z/2),l,rim,l*.26,l*.17)
   arrow.name='direction';root.add(arrow)
 }
}
function port(root,o,s){
 if(['return','pickup'].includes(o.style))return rearPort(root,o,s)
 if(o.spray||o.skimmer!=null)return filtration(root,o,s)
 const p=o.position,dir=vec(direction(o)),r=o.diameter/2,h=s.domain.size[1],out=o.type==='outlet',sign=out?1:-1
 const local=v=>dir.clone().multiplyScalar(sign*v*r).toArray(),accent=out?0xf78c42:0x03bfb6
 const body=0x263540
 if(o.type!=='pump'){
   const start=root.children.length
   const a=local(1.6),b=[a[0],Math.max(h-p[1]+r*1.2,a[1]+r),a[2]]
   cylinder(root,a,b,r*.7,body)
   const end=[b[0],b[1],(p[2]<s.domain.size[2]*.5?-1:s.domain.size[2]+1)-p[2]]
   const tube=new T.CatmullRomCurve3([vec([a[0],b[1]-1*r,a[2]]),vec(b),V(b[0],b[1]+.3*r,b[2]+Math.sign(end[2]-b[2])*r),vec(end),V(end[0],b[1]-.75*r,end[2]+Math.sign(end[2]-b[2])*r),V(end[0],b[1]-5*r,end[2]+Math.sign(end[2]-b[2])*r)])
   mesh(root,new T.TubeGeometry(tube,36,r*.7,16),standard(body,{metalness:.2}))
   for(let i of [.4,1.5])cylinder(root,[a[0],b[1]-i*r,a[2]],[a[0],b[1]-(i+.2)*r,a[2]],r*.75,0x4b5f6a)
   for(const obj of root.children.slice(start))obj.name="extension"
 }
 cylinder(root,local(.1),local(2.3),r*1.09,body)
 for(let i=0;i<5;i++)cylinder(root,local(.65+.3*i),local(.79+.3*i),r*1.125,0x101e25)
 cylinder(root,local(.25),local(.49),r*1.14,accent)
 cylinder(root,local(0),local(.2),r*1.16,0x192933)
 cylinder(root,local(-.04),local(.01),r*.91,0x06121c)
 if(out)for(let i=0;i<4;i++)cylinder(root,local(-i*.28),local(-i*.28-.11),r*.9,0x506572)
 const start=dir.clone().multiplyScalar(out?-r*3.7:r*.22)
 const arrow=new T.ArrowHelper(dir,start,r*2.9,accent,r*.98,r*.88)
 arrow.name='direction';root.add(arrow)
}
function plant(group,o,random){
 let v=[],colors=[]
 for(let i=0;i<52;i++){
   const a=random()*tau,k=random(),th=.027+.043*random(),reach=.1+.58*k,H=(1-.72*k)*(.56+.5*random())
   const color=new T.Color().setHSL(.21+random()*.07,.42+random()*.36,.24+random()*.23)
   let prev
   for(let j=0;j<=7;j++){
     const t=j/7,b=th*(.11+Math.sin(Math.PI*t)**.72),d=reach*(.26+.74*t**1.6)
     let x=Math.cos(a)*d+.09*t*t,y=H*t,z=Math.sin(a)*d
     const pair=[-1,1].map(s=>[x+s*b*Math.sin(a+t),y,z-s*b*Math.cos(a+t)])
     if(prev)for(const p of [prev[0],prev[1],pair[0],pair[0],prev[1],pair[1]]){
       v.push(...p);colors.push(...color.clone().multiplyScalar(.28+.91*t).toArray())
     }
     prev=pair
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
 mesh(group,g,standard(0xffffff,{side:T.DoubleSide,vertexColors:true}))
}
function rock(g,o,random){
 const p=g.attributes.position,colors=[]
 for(let i=0;i<p.count;i+=3){
   const c=new T.Color(o.color||'#6e7475').multiplyScalar((.64+random()*.5)*(.87+.52*p.getY(i)))
   for(let j=0;j<3;j++)colors.push(...c.toArray())
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 return standard(0xffffff,{flatShading:true,vertexColors:true})
}
function grain(random){
 let arr=new Uint8Array(256*256*4)
 for(let i=0;i<arr.length;i+=4){let k=random()*97+145;arr.set([k,k,k,255],i)}
 let map=new T.DataTexture(arr,256,256,T.RGBAFormat)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3,1.5);map.needsUpdate=true
 return map
}
function assemble(group,s){
 const geos=[]
 for(let m of machine){
   const g=new T.BufferGeometry(),col=new T.Color(...m.color)
   g.setAttribute('position',new T.Float32BufferAttribute(m.vertices,3))
   const cr=new Float32Array(m.vertices.length)
   for(let i=0;i<cr.length;i+=3)col.toArray(cr,i)
   g.setAttribute('color',new T.BufferAttribute(cr,3));g.computeVertexNormals();geos.push(g)
 }
 mesh(group,mergeGeometries(geos),standard(0xffffff,{vertexColors:true,side:T.DoubleSide}),[s.domain.size[0]/2,0,s.domain.size[2]/2])
}
function container(root,s,water){
 let {shape,size:[l,h,w],level}=s.domain
 if(shape==='custom')return
 if(s.ui.trim&&shape==='box')tankTrim(root,l,h,w)
 const round=shape==='cylinder'
 const body=(height,c,opacity,side,at)=>{
   const geo=round?new T.CylinderGeometry(.5,.5,1,80,1,true):new T.BoxGeometry()
   const m=mesh(root,geo,flat(c,opacity,{side}),[l/2,at,w/2])
   m.scale.set(l,height,w)
   return m
 }
 body(h,'#adcbe0',.095,T.BackSide,h/2)
 water.add(body(level,'#37badd',.24,T.BackSide,level/2))
 water.add(body(level,'#2ac0ec',.078,T.FrontSide,level/2))
 body(h,'#e0f7fc',.04,T.FrontSide,h/2)
 const rim=y=>round?Array.from({length:81},(_,i)=>[l*(.5+.5*Math.cos(i*tau/80)),y,w*(.5+.5*Math.sin(i*tau/80))]):[[0,y,0],[l,y,0],[l,y,w],[0,y,w],[0,y,0]]
 for(const [y,liquid] of [[0,false],[h,false],[level,true]]){
   const line1=line(liquid?water:root,rim(y),liquid?0x27aace:0x516c79,.8);line1.renderOrder=4
   if(!liquid)line(root,rim(y===0?h*.008:h*.992),0x90aebb,.75)
 }
 if(!round)for(const [x,,z] of rim(h).slice(0,4))line(root,[[x,0,z],[x,h,z]],0x628596,.7)
 else for(let j=0;j<10;j++)line(root,[[l*.5,h*j*.09,w],[l*.5+(j%2?.05:.1)*l,h*j*.09,w]],0x3a626c,.6)
 const base=mesh(root,round?new T.CircleGeometry(.5,80):new T.PlaneGeometry(),standard(0xc7d7dc),[l/2,-h*.001,w/2]);base.rotation.x=-Math.PI/2;base.scale.set(l,w,1)
 const top=mesh(water,round?new T.CircleGeometry(.5,80,0,tau):new T.PlaneGeometry(1,1,42,22),flat(0x32d3ee,.15,{side:T.DoubleSide}),[l/2,level,w/2])
 top.rotation.x=-Math.PI/2;top.scale.set(l,w,1)
 return top
}
const palette=['#234bd6','#0383fa','#00bbef','#00d7b3','#78df66','#ffcb21','#f97324'].map(c=>new T.Color(c))
const lut=Array.from({length:256},(_,i)=>{const x=i/255*5.999,j=x|0;return palette[j].clone().lerp(palette[j+1],x-j)})
function sample(g,wet,data,x,y,z){
 const base=cellAt(g,[x,y,z])
 if(!wet[base])return null
 const d=g.refinement?.factor[base]
 if(d>1){
   const i=3*indexAt(g,base,[x,y,z])
   return [data[i],data[i+1],data[i+2]]
 }
 const {step,sx,sy,nx,ny,nz}=g
 x=clamp(x/step[0]+.5,1,nx);y=clamp(y/step[1]+.5,1,ny);z=clamp(z/step[2]+.5,1,nz)
 const X=x|0,Y=y|0,Z=z|0
 let u=0,v=0,w=0,total=0
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){
   let l=X+i+(Y+j)*sy+(Z+k)*sx
   if(!wet[l])continue
   let f=(1-Math.abs(x-X-i))*(1-Math.abs(y-Y-j))*(1-Math.abs(z-Z-k))
   u+=data[l*3]*f;v+=data[l*3+1]*f;w+=data[l*3+2]*f;total+=f
 }
 return total?[u/total,v/total,w/total]:null
}
function traceLines(scene,meta,data,cap,group,mode,particles,dt){
 const {g,wet}=meta,{l,level,w,step}=g,rand=rnd()
 const sampleAt=p=>sample(g,wet,data,...p)
 const pos=[],col=[],phase=[]
 const h=Math.min(...step)*.57
 const ports=scene.objects.filter(o=>isPort(o)&&!o.disabled&&o.flow>0).flatMap(o=>outlets(o,level))
 const tint=q=>lut[clamp(Math.floor(Math.sqrt(q/cap)*255),0,255)]
 function trace(p,sign,n){
   const path=[]
   for(let i=0;i<n&&path.length<n*4;){
     const ratio=1/(g.refinement?.factor[cellAt(g,p)]||1)
     const delta=h*ratio
     i+=ratio
     const v=sampleAt(p)
     if(!v)break
     const q=Math.hypot(...v)
     if(q<.0005)break
     path.push({p,q})
     const mid=sampleAt(p.map((x,k)=>x+v[k]*sign*delta*.5/q))
     if(!mid)break
     const speed=Math.max(.0001,Math.hypot(...mid))
     p=p.map((x,k)=>x+mid[k]*sign*delta/speed)
   }
   return path
 }
 const geo=new T.BufferGeometry()
 const randomPoint=()=>[rand()*l,rand()*level,rand()*w]
 if(mode==='lines'){
   for(let i=0;i<154;i++){
     let port=ports.length&&i<(scene.ui.portSeeds??60)?ports[i%ports.length]:null
     const seed=port?.nozzle?.kind==='duckbill'
       ?V(h*.5,(rand()-.5)*port.nozzle.height,(rand()-.5)*port.nozzle.width).applyEuler(rotation(port)).add(vec(port.position)).toArray()
       :port?port.position.map(x=>x+(rand()-.5)*Math.max(h*2,port.diameter)*1.25):randomPoint()
     if(scene.ui.streamlineSeed&&i>=12&&i<52){
       const lip=scene.objects.find(o=>o.id===scene.ui.streamlineSeed)
       if(lip){seed[0]=lip.position[0]+(rand()-.5)*lip.size[0]*.94;seed[1]=level-rand()*(level-lip.position[1]-lip.size[1]/2);seed[2]=lip.position[2]}
     }
     const path=trace(seed,-1,port?.type==='outlet'?85:16).slice(1).reverse().concat(trace(seed,1,scene.ui.streamlineSeed&&i>=12&&i<52?395:port&&port.type!=='outlet'?85:28))
     const offset=rand()*21
     for(let j=1;j<path.length;j++){
       for(let k of [j-1,j]){
         let {p,q}=path[k]
         pos.push(...p);col.push(...tint(q).toArray())
         phase.push(offset+k/23,Math.min(1,(k+.6)/6,(path.length-k)/5)*(port?.91:.73))
       }
     }
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
   geo.setAttribute('phase',new T.Float32BufferAttribute(phase,2))
   const mat=new T.ShaderMaterial({uniforms:{time:{value:0}},transparent:true,depthWrite:false,
     vertexShader:'attribute vec3 color;attribute vec2 phase;varying vec2 f;varying vec3 c;void main(){c=color;f=phase;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
     fragmentShader:`varying vec2 f;varying vec3 c;uniform float time;void main(){float a=fract(f.x-time);gl_FragColor=vec4(c*(.93+.44*a),f.y*(.62+.38*smoothstep(.3,1.,a)));
     #include <colorspace_fragment>
     }`})
   const streams=new T.LineSegments(geo,mat);streams.renderOrder=6;group.add(streams)
   // Small tapered direction markers.
   const arrows=[]
   for(let i=0;i<pos.length-6;i+=6)if(phase[i/3*2]%1<.045){
     const a=V(...pos.slice(i,i+3)),b=V(...pos.slice(i+3,i+6)),dir=b.clone().sub(a).normalize()
     const size=h/(g.refinement?.factor[cellAt(g,a.toArray())]||1)
     const gg=new T.ConeGeometry(size*.27,size*.96,5)
     gg.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir));gg.translate(...a.toArray())
     const colors=new Float32Array(gg.attributes.position.count*3)
     for(let j=0;j<colors.length;j+=3)colors.set(col.slice(i,i+3),j)
     gg.setAttribute('color',new T.BufferAttribute(colors,3));arrows.push(gg)
   }
   if(arrows.length)mesh(group,mergeGeometries(arrows),flat(0xffffff,.9,{vertexColors:true})).renderOrder=7
   return mat
 }else if(mode==='particles'){
   for(let i=0;i<2500;i++){
     let p=particles[i]||randomPoint(),q=sampleAt(p)
     if(!q||Math.random()<dt*.12){p=particles[i]=[Math.random()*l,Math.random()*level,Math.random()*w];continue}
     particles[i]=p.map((x,k)=>x+q[k]*dt)
     pos.push(...p);col.push(...tint(Math.hypot(...q)).toArray())
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
   const pt=new T.Points(geo,new T.PointsMaterial({vertexColors:true,size:3,sizeAttenuation:false}))
   group.add(pt)
 }
}
export class View{
 constructor(el,select,commit){
   const scene=this.scene=new T.Scene(),cam=this.cam=new T.OrthographicCamera(-50,50,50,-50,.01,1e6)
   this.el=el;this.map=new Map()
   const renderer=this.renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true})
   renderer.setPixelRatio(Math.min(1.65,devicePixelRatio));el.prepend(renderer.domElement)
   let canvas=renderer.domElement
   this.orbit=new OrbitControls(cam,canvas)
   this.orbit.maxPolarAngle=Math.PI-.00001;this.orbit.minZoom=.05;this.orbit.maxZoom=100
   this.orbit.addEventListener('change',()=>this.draw())
   this.gizmo=new TransformControls(cam,canvas);this.gizmo.setSize(.8)
   scene.add(this.gizmo.getHelper());this.gizmo.addEventListener('change',()=>this.draw())
   this.gizmo.addEventListener('dragging-changed',e=>{this.orbit.enabled=!e.value;this.moved=true})
   this.gizmo.addEventListener('mouseUp',()=>{
     const a=this.gizmo.object,o=this.s.objects.find(o=>o.id===a?.name)
     if(!o)return
     const round=v=>v.slice(0,3).map(n=>+n.toFixed(5))
     let patch={position:round(a.position.toArray())}
     if(this.mode==='rotate')patch.rotation=round(a.rotation.toArray().slice(0,3).map(x=>x*180/Math.PI))
     if(this.mode==='scale')patch.size=round(a.scale.toArray().map(x=>Math.max(.001,Math.abs(x))))
     setTimeout(()=>commit(o.id,patch),0)
   })
   this.root=new T.Group();this.flow=new T.Group();this.machine=new T.Group();this.guides=new T.Group()
   scene.add(this.root,this.flow,this.machine,this.guides,new T.HemisphereLight(0xffffff,0xb4c9de,1.75))
   const sun=new T.DirectionalLight(0xfff7e1,2.32);sun.position.set(-50,80,40);scene.add(sun)
   const back=new T.DirectionalLight(0xbbeaff,.92);back.position.set(40,20,-20);scene.add(back)
   this.mode='select';this.display='lines';this.showGrid=true
   let down
   canvas.addEventListener('pointerdown',e=>{this.moved=false;down=[e.offsetX,e.offsetY]},{capture:true})
   canvas.addEventListener('pointerup',e=>{
     if(this.levelMode||this.moved||!down||Math.hypot(e.offsetX-down[0],e.offsetY-down[1])>4||e.button!==0)return
     const ray=new T.Raycaster();ray.setFromCamera({x:e.offsetX/el.clientWidth*2-1,y:1-e.offsetY/el.clientHeight*2},cam)
     if(this.dropDye){
       this.dropDye(ray.ray)
       return
     }
     if(this.pickSlice&&this.section&&!this.section.avg){
       const p=ray.ray.intersectPlane(this.section.frame.plane,V())
       if(p)this.pickSlice(p.toArray())
       return
     }
     const hits=ray.intersectObjects([...this.map.values()].filter(o=>o.visible),true)
     let o=hits[0]?.object;while(o&&o.parent!==this.root)o=o.parent
     select(o?.name||'domain')
   })
   new ResizeObserver(()=>{if(!el.clientWidth)return;renderer.setSize(el.clientWidth,el.clientHeight);this.fit();this.draw()}).observe(el)
 }
 fit(){
   if(!this.s)return
   if(this.levelLayer?.fit())return
   const [l,h,w]=this.s.domain.size,ratio=this.el.clientWidth/this.el.clientHeight
   let width=this.whole?29:Math.max(l*.95+w*.42,h*.9,Math.max(l,w)*1.07)*1.21
   const height=this.whole?34:(h+.32*w+.115*l)*1.44
   const span=Math.max(width,ratio*height)
   Object.assign(this.cam,{left:-span/2,right:span/2,top:span/ratio/2,bottom:-span/ratio/2,near:.001,far:1e7})
   this.cam.updateProjectionMatrix()
 }
 facePlane(frame){
   this.cam.zoom=1
   this.orbit.target.copy(frame.mid)
   this.cam.position.copy(frame.mid).addScaledVector(frame.n,Math.max(frame.width,frame.height,10)*4)
   this.fit();this.orbit.update();this.draw()
 }
 home(v='iso'){
   if(this.levelLayer)return this.levelLayer.angle(v)
   const [l,h,w]=this.s.domain.size
   this.orbit.target.set(...(this.whole?[-4.7,6.4,.8]:[l*.5,h*.48,w*.5]))
   this.cam.zoom=1
   this.cam.position.copy(this.orbit.target).add(vec({iso:this.s.ui.camera||[.42,.39,1],front:[0,0,1],top:[0,1,.00001],side:[1,0,0]}[v]).normalize().multiplyScalar(Math.max(40,l*4,w*4,h*4)))
   this.fit();this.orbit.update();this.draw()
 }
 toggleMachine(){
   if(!this.machine.children.length)assemble(this.machine,this.s)
   this.whole=!this.whole;this.machine.visible=this.whole;this.grid.visible=!this.whole&&this.showGrid;this.home()
 }
 rebuild(s,home){
   this.s=s;this.meta=null;this.data=null;this.particles=[];this.mat=null;this.time=0
   this.section=null;this.gizmo.detach();this.map.clear();clean(this.root);clean(this.flow);clean(this.guides)
   if(home){clean(this.machine);this.whole=false;this.machine.visible=false}
   const [l,h,w]=s.domain.size
   this.staticWater=new T.Group();this.root.add(this.staticWater)
   this.top=container(this.root,s,this.staticWater)
   const extent=Math.max(l,h,w)
   const grid=this.grid=new T.GridHelper(extent*5,90,0xa0b7c9,0xb5c7d3)
   grid.material.transparent=true;grid.material.opacity=.29;grid.position.set(l/2,-extent*.006,w/2);grid.visible=this.showGrid&&!this.whole;this.root.add(grid)
   const random=rnd(520)
   this.labels=[]
   this.el.querySelectorAll('.anchor').forEach(e=>e.remove())
   for(let o of s.objects){
     const group=new T.Group()
     group.name=o.id;this.root.add(group);this.map.set(o.id,group);group.position.set(...o.position)
     if(o.nozzle)nozzleGlyph(group,o)
     else if(isPort(o)){
       port(group,o,s)
       group.traverse(obj=>{if(obj.geometry)obj.geometry=obj.geometry.clone()})
       // Ports are built in world orientation. Cancel the object rotation in their children.
       const inner=new T.Group();inner.add(...group.children.slice());inner.quaternion.copy(new T.Quaternion().setFromEuler(rotation(o)).invert());group.add(inner)
     }else if(o.type==='probe'){
       mesh(group,new T.SphereGeometry(extent*.011),flat(0xff7942))
     }else{
       if(o.type==='plant')(o.style==='feather'?feather:plant)(group,o,random)
       else if(o.style==='heater')heater(group,o)
       else{
         let geo=geometry(o)
         const mat=o.opacity!=null&&(o.role==='solid'||o.role==='reference'||o.type==='media')?flat(o.color,o.opacity,{side:T.DoubleSide}):o.type==='rock'?rock(geo,o,random):o.role==='water'?flat(0x10c2e6,.21,{side:T.DoubleSide}):o.role==='void'?flat(0xe69231,.19,{wireframe:true}):standard(o.color||'#7394ad',{map:['sand','pink'].includes(o.id)?grain(random):null,side:T.DoubleSide})
         mesh(group,geo,mat)
         if(o.opacity!=null&&(o.type==='box'||o.type==='media'))group.add(new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({color:o.color,transparent:true,opacity:.93})))
         if(o.id==='sand'||o.id==='pink'){
           const peb=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),standard(0xffffff,{flatShading:true}),o.id==='pink'?650:1150)
           for(let i=0;i<peb.count;i++){
             let q=(random()+.35)*(s.ui.trim?.19:.31);peb.setMatrixAt(i,new T.Matrix4().makeScale(q/o.size[0],q/o.size[1]*.72,q/o.size[2]).setPosition(random()-.5,.5,random()-.5))
             peb.setColorAt(i,new T.Color(s.ui.trim?'#452f24':'#d9c099').multiplyScalar(.42+random()*.7))
           }
           group.add(peb)
         }
       }
       group.scale.set(...o.size)
     }
     group.rotation.copy(rotation(o));group.visible=!o.hidden
     if((isPort(o)||o.type==='probe')&&!o.hidden){
       const label=document.createElement('button');label.className='anchor '+o.type;label.onclick=()=>this.pick?.(o.id)
       label.append(document.createElement('i'),document.createElement('span'));label.lastChild.textContent=o.name
       this.el.append(label);this.labels.push({el:label,o})
     }
     if(o.type==='rock'&&s.objects.some(k=>k.id==='sand')){
       const canvas=document.createElement('canvas');canvas.width=canvas.height=64;const c=canvas.getContext('2d')
       const grad=c.createRadialGradient(32,32,1,32,32,32);grad.addColorStop(0,'#30261aca');grad.addColorStop(1,'#30261a00');c.fillStyle=grad;c.fillRect(0,0,64,64)
       const plane=mesh(this.root,new T.PlaneGeometry(o.size[0]*1.7,o.size[2]*1.6),flat(0xffffff,.88,{map:new T.CanvasTexture(canvas)}),[o.position[0],s.objects.find(q=>q.id==='sand').size[1]+.07,o.position[2]]);plane.rotation.x=-Math.PI/2
     }
   }
   this.el.querySelectorAll('.anchor').forEach(a=>a.style.display='none')
   if(home)this.home();else{this.fit();this.draw()}
 }
 select(id,mode=this.mode){
   this.selected=id;this.mode=mode;this.gizmo.detach();clean(this.guides)
   const obj=this.map.get(id)
   if(obj?.visible){
     if(mode!=='select'){
       this.gizmo.setMode(mode);this.gizmo.attach(obj)
     }
     const bounds=new T.BoxHelper(obj,0x059481);this.guides.add(bounds)
   }
   this.draw()
 }
 setDye(g,pixels){
   if(!pixels){
     this.dye?.dispose();this.dye=null
     return
   }
   this.dye??=dyeVolume(this.scene,g)
   this.dye.update(pixels)
 }
 frame(meta,data,r,force=false){
   if(!meta||!data)return
   this.data=data;this.meta=meta;this.report=r
   const dt=Math.max(0,r.time-this.time)
   if(!force&&!meta.g.refinement&&dt<.08&&this.time>0&&this.display==='lines'){if(this.mat)this.mat.uniforms.time.value=r.time*.82;this.draw();return}
   this.time=r.time;clean(this.flow);this.mat=null
   this.cap=Math.max(.01,Math.ceil(r.maxCms*10)/10)
   if(this.display==='vectors'||this.display==='slice'){
     const {axis,at,yaw,tilt}=this.plane
     const key=[axis,at,yaw,tilt].join('/')
     if(this.section?.meta!==meta||this.section.key!==key)this.section={...cutCells(meta,this.plane),meta,key}
     this.vectorCount=drawPlane(this.flow,this.section,meta,data,this.cap,lut,{...this.plane,mesh:this.showGrid},this.display==='vectors')
   }else this.section=null
   if((this.display==='lines'||this.display==='particles')&&r.maxCms>.0001)this.mat=traceLines(this.s,meta,data,this.cap,this.flow,this.display,this.particles,Math.min(.18,dt))
   const g=meta.g
   if(this.top&&waves(this.s)){
     const p=this.top.geometry.attributes.position
     for(let i=0;i<p.count;i++){
       const x=Math.max(1,Math.min(g.nx,1+Math.floor((.5+p.getX(i))*g.nx))),z=Math.max(1,Math.min(g.nz,1+Math.floor((.5-p.getY(i))*g.nz)))
       p.setZ(i,data[3*g.M+x+z*g.sx])
     }
     p.needsUpdate=true
   }
   this.draw()
 }
 waste(frame,index=0,follow=-1){
   if(!this.debris){this.debris=new T.Group();this.scene.add(this.debris)}
   const group=this.debris
   if(!frame){clean(group);this.draw();return}
   const {results:{count},states,paths}=frame
   if(group.children.length&&group.children[0].geometry.attributes.position.count!==count)clean(group)
   if(!group.children.length){
     const geo=new T.BufferGeometry()
     for(const key of ['position','color'])geo.setAttribute(key,new T.BufferAttribute(new Float32Array(3*count),3))
     const material=new T.PointsMaterial({size:10,vertexColors:true,transparent:true,depthTest:false,depthWrite:false,sizeAttenuation:false})
     material.onBeforeCompile=shader=>{
       shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
         float d=length(gl_PointCoord-vec2(0.5));
         if(d>0.49)discard;
         if(d>0.38)outgoingLight=vec3(1.);
         #include <opaque_fragment>`)
     }
     const points=new T.Points(geo,material)
     points.frustumCulled=false;points.renderOrder=20;group.add(points)
   }
   const geo=group.children[0].geometry
   const colors=[new T.Color('#f19711'),new T.Color('#d62d40'),new T.Color('#009068')]
   let n=0
   for(let k=index*count;k<(index+1)*count;k++){
     if(states[k]===3)continue
     geo.attributes.position.setXYZ(n,paths[k*3],paths[k*3+1],paths[k*3+2])
     colors[states[k]].toArray(geo.attributes.color.array,3*n++)
   }
   geo.setDrawRange(0,n);geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true
   if(group.children[1]){
     const old=group.children[1];old.geometry.dispose();old.material.dispose();group.remove(old)
   }
   if(Number.isInteger(follow)&&follow>=0&&follow<count){
     const line=[]
     for(let j=0;j<index;j++){
       const a=j*count+follow,b=a+count
       if(states[a]!==0||states[b]===3||frame.jumps[b])continue
       const p=new T.Vector3().fromArray(paths,a*3),q=new T.Vector3().fromArray(paths,b*3)
       line.push(p,q)
     }
     const trail=new T.LineSegments(new T.BufferGeometry().setFromPoints(line),new T.LineBasicMaterial({color:0x6e23c8,transparent:true,depthTest:false}))
     trail.renderOrder=22;group.add(trail)
   }
   this.draw()
 }
 draw(){
   if(this.deferDraw||!this.s||!this.root)return
   this.dye?.orient(this.cam,!this.levelMode&&!this.whole)
   this.renderer.render(this.scene,this.cam)
   const placed=this.levelLayer?.labelsAtCamera()
   if(this.levelMode)return
   let W=this.el.clientWidth,H=this.el.clientHeight
   const mark=document.getElementById('speedPin')
   mark.hidden=!this.pin||!!this.whole
   if(!mark.hidden){
     const p=vec(this.pin).project(this.cam)
     mark.style.left=(p.x+1)*W/2+'px';mark.style.top=(1-p.y)*H/2+'px'
   }
   for(const {el,o} of this.labels||[]){
     const p=vec(o.position).project(this.cam)
     const X=(p.x+1)*W/2,Y=(1-p.y)*H/2
     el.style.display=this.whole||this.noLabels||X<5||X>W||Y<40||Y>H-36?'none':'flex'
     el.style.left=X+'px';el.style.top=Y+'px'
     let flip=X>W*.6,low=Y<130
     if(placed&&el.style.display!=='none'){
       // Fit the port labels around the water-depth tags and each other.
       const half=el.offsetWidth/2
       let fits=false
       for(const [left,below] of [[flip,low],[!flip,low],[flip,!low],[!flip,!low]]){
         const x=X+(left?-.8:.8)*half,y=Y+(below?63:-36)
         if(x<half||x>W-half||y<80||y>H-6||placed.some(([u,v,w=52])=>Math.abs(u-x)<w+half+4&&Math.abs(v-y)<32))continue
         placed.push([x,y,half]);flip=left;low=below;fits=true;break
       }
       if(!fits)el.style.display='none'
     }
     el.classList.toggle('flip',flip);el.classList.toggle('low',low)
   }
 }
}
