import {portRates} from './water.js'
import * as T from 'three'

const v=(...p)=>new T.Vector3(...p)
const danger=0xf04f28
export const waterColors=['#008679','#3c6ed0','#b07a00','#8750bd','#c4466c','#087ead']

// Only tanks with a supplied footprint have a physical location. Keep unplaced
// reservoirs beside the layout instead of drawing them through the main tank.
export function placement(tanks){
 let edge=Math.max(0,...tanks.map(t=>t.rect?t.rect[0]+t.rect[2]:0))
 return tanks.map(t=>{
   const side=Math.sqrt(t.area)
   const [left,back,w,d]=t.rect||[edge+(edge?side*.12:0),0,side,side]
   if(!t.rect)edge=left+w
   return {...t,w,d,x:left+w/2,z:back+d/2,schematic:!t.rect||!!t.schematic}
 })
}

// Overlay on the existing scene, sharing the editor camera, controls, tank,
// glass and hardware. Everything is in main-tank coordinates.
export function levelView(view,scene,report,choose){
 const {cam,orbit:controls,el:host}=view
 const parts=new T.Group(),bounds=new T.Box3()
 const tanks=placement(report.tanks),main=tanks.find(t=>t.id==='main')||tanks[0]
 const rear=tanks.some(t=>t.id==='rise1')
 const byId=id=>tanks.find(t=>t.id===id)
 const remote=tanks.find(t=>t!==main&&t.base+t.height<main.base&&t.schematic)
 const upper=tanks.find(t=>t!==main&&t.base>main.base+main.height)
 const plumbing=!!(remote||upper||tanks.some(t=>t.schematic)||report.links.some(l=>l.type==='loop'||l.path))
 const routes=[],hidden=[],arrows=[]
 for(const q of report.links){
   for(const id of [q.intake,q.returnId])if(id)view.map.get(id)?.traverse(obj=>{
     if(plumbing&&obj.name==='extension'){obj.visible=false;hidden.push(obj)}
     if(obj.name==='direction')arrows.push({id,obj,base:obj.quaternion.clone(),start:obj.position.clone()})
   })
 }
 const extent=Math.max(...tanks.flatMap(t=>[t.w,t.d,t.height]))
 const color=i=>waterColors[i%waterColors.length]
 const tags=[],markers=[]
 const origin=main.base
 parts.position.y=-origin
 const shape=(t,height)=>t.round?new T.CylinderGeometry(.5,.5,height,64):new T.BoxGeometry(1,height,1)
 function mesh(geo,mat,x,y,z){
   const o=new T.Mesh(geo,mat)
   o.position.set(x,y,z);parts.add(o);return o
 }
 const soft=(col,opacity)=>new T.MeshBasicMaterial({color:col,transparent:true,opacity,depthWrite:false,side:T.DoubleSide})
 function ring(t,y,shade,thickness=.045){
   const path=t.round?Array.from({length:65},(_,j)=>v(t.w/2*Math.cos(Math.PI*j/32),0,t.d/2*Math.sin(Math.PI*j/32))):
     [[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([x,z])=>v(x*t.w/2,0,z*t.d/2))
   const curve=new T.CurvePath()
   for(let i=1;i<path.length;i++)curve.add(new T.LineCurve3(path[i-1],path[i]))
   const g=new T.TubeGeometry(curve,t.round?64:128,Math.min(t.w,t.d,t.height)*thickness,5,true)
   return mesh(g,new T.MeshBasicMaterial({color:shade}),t.x,y,t.z)
 }
 for(const [i,t] of tanks.entries()){
   const {x,z,w,d,base:y,height:h}=t
   bounds.expandByPoint(v(x-w/2,y,z-d/2));bounds.expandByPoint(v(x+w/2,y+h,z+d/2))
   // Only external or unplaced tanks need additional glass.
   const outside=!t.rect||y!==origin||x-w/2<0||z-d/2<0||x+w/2>scene.domain.size[0]||z+d/2>scene.domain.size[2]
   if(outside){
     const shell=mesh(shape(t,h),soft(0x97c0d3,.052),x,y+h/2,z)
     shell.scale.set(w,1,d)
     if(!t.round){
       const e=new T.LineSegments(new T.EdgesGeometry(shell.geometry),new T.LineBasicMaterial({color:0x516e80,transparent:true,opacity:.68}))
       e.scale.copy(shell.scale);e.position.copy(shell.position);parts.add(e)
     }
     const floor=mesh(shape(t,Math.min(h*.01,.15)),soft(0x658998,.22),x,y,z)
     floor.scale.set(w,1,d)
   }
   t.rim=ring(t,y+h,0x567486,.0035)
   t.rim.visible=outside
   t.outside=outside
   // Transparent sides, a distinct top and a narrow waterline make small
   // height differences readable with or without the glass partitions.
   t.volume=mesh(shape(t,1),soft(0x16b9de,.16),x,y,z)
   t.volume.renderOrder=1
   const topGeo=t.round?new T.CircleGeometry(.5,64):new T.PlaneGeometry()
   t.surface=mesh(topGeo,soft(0x11c8de,.42),x,y,z)
   t.surface.rotation.x=-Math.PI/2;t.surface.scale.set(w,d,1);t.surface.renderOrder=3
   t.line=ring(t,y,color(i),.007)
   const tag=document.createElement('button')
   tag.type='button';tag.className='wlTag';tag.style.setProperty('--c',color(i));tag.dataset.tank=t.id
   const label=document.createElement('span');label.textContent=t.name
   tag.append(label,document.createElement('b'))
   tag.onclick=()=>choose(i)
   tags.push(tag);host.append(tag)
 }
 function pipe(path,r,col){
   return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(path),64,r,12,false),new T.MeshStandardMaterial({color:col,roughness:.42}),0,0,0)
 }
 for(const q of report.links){
   const a=byId(q.from),b=byId(q.to)
   if(!a)continue
   if(q.type==='siphon'&&q.wetBoth&&b){
     const high=Math.max(a.base+a.height,b.base+b.height)+.3*Math.min(a.w,b.w)
     const r=Math.sqrt(q.area/Math.PI)
     const u=pipe([v(a.x,a.base+(q.cutoff??0),a.z),v(a.x,high-r,a.z),v((a.x+b.x)/2,high+r,(a.z+b.z)/2),v(b.x,high-r,b.z),v(b.x,b.base+(q.cutoff??0),b.z)],r,0x304b62)
     track(q,u.geometry.parameters.path,r)
     markers.push({q,part:u,shade:0x304b62})
     bounds.expandByPoint(v(a.x,high+2*r,a.z))
   }
   if(['pump','drain','loop','siphon'].includes(q.type)){
     const p=scene.objects.find(o=>o.id===q.intake)?.position
     const inside=p&&Math.abs(p[0]-a.x)<a.w/2&&Math.abs(p[2]-a.z)<a.d/2
     const x=inside?p[0]:a.x,z=inside?p[2]:a.z
     const r=Math.min(a.w,a.d,a.height)*.14
     const mark=mesh(new T.TorusGeometry(r,r*.115,8,36),new T.MeshBasicMaterial({color:danger,depthTest:false,transparent:true}),x,a.base+(q.cutoff??0),z)
     mark.rotation.x=Math.PI/2;mark.renderOrder=9
     markers.push({q,part:mark,alarmOnly:true})
   }
   if(!q.path&&q.type==='weir'&&q.limitArea&&a!==main){
     const r=Math.min(a.w*.14,Math.sqrt(q.limitArea/Math.PI))
     const y=a.base+q.crest
     if(q.crest>0)mesh(new T.CylinderGeometry(r,r,q.crest,16),new T.MeshStandardMaterial({color:0x60798b}),a.x+a.w*.28,y-q.crest/2,a.z)
   }
 }
 // Pipe runs are schematic. The equivalent length used by the hydraulic
 // solver comes from the project, not the automatically routed elbows.
 function track(q,path,r){
   const arrow=mesh(new T.ConeGeometry(1.65*r,4*r,12),new T.MeshBasicMaterial({color:0x00e2cd,depthTest:false,transparent:true}),0,0,0)
   arrow.renderOrder=10
   const back=report.links.find(l=>l.type==='backflow'&&l.from===q.to&&l.to===q.from&&(!l.reverseId||[q.intake,q.returnId].includes(l.reverseId)))
   routes.push({arrow,path,idx:report.links.indexOf(q),reverse:report.links.indexOf(back),q})
 }
 function route(q,points,r,open=false){
   const path=new T.CurvePath()
   const corners=points.map(p=>v(...p)).filter((p,i,a)=>!i||p.distanceTo(a[i-1])>.001)
   const mat=open?null:new T.MeshStandardMaterial({color:0x425d71})
   for(let j=0;j<corners.length-1;j++){
     const a=corners[j],b=corners[j+1],axis=b.clone().sub(a)
     path.add(new T.LineCurve3(a,b))
     if(open)continue
     const m=mesh(new T.CylinderGeometry(r,r,axis.length(),18),mat,...a.clone().lerp(b,.5).toArray())
     m.quaternion.setFromUnitVectors(v(0,1,0),axis.normalize())
     if(j>0)mesh(new T.SphereGeometry(r*1.12,16,12),mat,...a.toArray())
   }
   for(const p of corners)bounds.expandByPoint(p)
   if(corners.length>1)track(q,path,r)
 }
 for(const q of report.links){
   const a=byId(q.from),b=byId(q.to)
   if(!a||!b||q.type==='backflow'||q.wetBoth)continue
   const pos=id=>scene.objects.find(o=>o.id===id)?.position
   const p=pos(q.intake),t=pos(q.returnId)
   const r=Math.min(1,main.w*.022,a.d*.075,b.w*.07,Math.sqrt((q.limitArea||q.area||10)/Math.PI))
   // Optional route in project coordinates, with Y relative to the hydraulic datum.
   // Bound mouths follow edits. Open channels get a direction marker only.
   if(q.path){
     const points=q.path.slice()
     if(p)points.unshift([p[0],origin+p[1],p[2]])
     if(t)points.push([t[0],origin+t[1],t[2]])
     const open=q.type==='opening'||(q.type==='weir'&&!q.limitArea)
     route(q,points,open?Math.min(1,extent*.01):r,open)
     if(q.type==='pump'&&!p){
       const [x,y,z]=points[0]
       mesh(new T.BoxGeometry(r*7,r*6,r*7),new T.MeshStandardMaterial({color:0x293e50}),x,y,z)
       for(const m of markers)if(m.q===q)m.part.position.set(x,a.base+(q.cutoff??0),z)
     }
     continue
   }
   if(q.type==='pump'||q.type==='loop'){
     if(!plumbing&&!p&&!t)continue
     const start=p?[p[0],origin+p[1],p[2]]:[a.x-a.w*.28,a.base+(q.cutoff??0),a.z]
     const end=t?[t[0],origin+t[1],t[2]]:[b.x+b.w*.28,b.base+b.height*.65,b.z]
     const [x,y,z]=start,[X,Y,Z]=end,h=a.base+a.height+2,H=b.base+b.height+2
     const offset=main.z-main.d*.5-r*2
     route(q,[start,[x,h,z],[x,h,offset],[x,H,offset],[X,H,offset],[X,H,Z],end],r)
     if(!p)mesh(new T.BoxGeometry(r*5,r*4,r*5),new T.MeshStandardMaterial({color:0x293e50}),...start)
     for(const m of markers)if(m.q===q)m.part.position.set(x,a.base+(q.cutoff??0),z)
     continue
   }
   if(!plumbing||!['weir','siphon','opening'].includes(q.type))continue
   const x=p?.[0]??a.x+a.w*.28,z=p?.[2]??a.z
   const y=p?origin+p[1]:a.base+(q.cutoff??q.crest??0)
   const X=t?.[0]??b.x+b.w*.28,Z=t?.[2]??b.z,Y=t?origin+t[1]:b.base+b.height*.75
   if(b.base+b.height<a.base){
     const offset=main.z-main.d*.5-3*r,H=b.base+b.height+2,h=q.type==='siphon'?a.base+a.height+2:y
     route(q,[[x,y,z],[x,h,z],[x,h,offset],[x,H,offset],[X,H,offset],[X,H,Z],[X,Y,Z]],r)
   }else route(q,[[x,y,z],[X,y,z],[X,y,Z],[X,Y,Z]],r)
 }
 const center=bounds.getCenter(v()).add(parts.position),size=bounds.getSize(v())
 view.scene.add(parts)
 let selected=-1,disposed=false,showLabels=true,framing=null
 function labelsAtCamera(){
   if(disposed)return
   const W=host.clientWidth,H=host.clientHeight,placed=[]
   // Keep the selected chamber visible first. Omit overlapping minor labels.
   for(const i of tanks.map((_,i)=>i).sort((a,b)=>(b===selected)-(a===selected)||(!!tanks[b].alarm-!!tanks[a].alarm)||tanks[b].area-tanks[a].area)){
     const t=tanks[i],label=tags[i]
     const p=v(t.x,t.surface.position.y-origin,t.z).project(cam)
     const x=W*(p.x+1)/2,y=H*(1-p.y)/2
     const overlap=placed.some(([u,v])=>Math.abs(u-x)<98&&Math.abs(v-y)<34)
     label.hidden=!showLabels||x<33||x>W-33||y<28||y>H-4||overlap
     if(!label.hidden){
       label.style.left=x+'px';label.style.top=y+'px'
       placed.push([x,y])
     }
   }
   return placed
 }
 function resize(){
   if(disposed||!framing||!host.clientWidth||!host.clientHeight)return false
   const W=host.clientWidth,H=host.clientHeight,ratio=W/H

   // Project the bounds onto the current camera axes to fit tall sumps as
   // well as shallow filter compartments without changing physical heights.
   const span=axis=>framing.dot(v(...axis.toArray().map(Math.abs)))
   const w=span(v(1,0,0).applyQuaternion(cam.quaternion))
   const h=span(v(0,1,0).applyQuaternion(cam.quaternion))
   const full=Math.max(w*1.22,h*ratio*1.48)
   Object.assign(cam,{left:-full/2,right:full/2,top:full/ratio/2,bottom:-full/ratio/2})
   cam.updateProjectionMatrix();return true
 }
 function angle(name){
   const dir={iso:scene.ui.camera||(rear?[.5,.44,-1]:[.47,.35,1]),front:[0,0,1],rear:[0,.08,-1],top:[0,1,.00001],side:[1,.06,0]}[name]
   framing=size
   controls.target.copy(center);cam.zoom=1
   cam.position.copy(center).add(v(...dir).normalize().multiplyScalar(size.length()*3))
   controls.update();resize();view.draw()
 }
 function detail(){
   const tank=tanks[selected]||byId('inner')||byId('end')||main
   const bridge=report.links.find(q=>q.wetBoth&&[q.from,q.to].includes(tank.id))
   const region=new T.Box3()
   for(const t of tanks)if(t===tank||bridge&&[bridge.from,bridge.to].includes(t.id)){
     region.expandByPoint(v(t.x-t.w/2,t.base,t.z-t.d/2))
     region.expandByPoint(v(t.x+t.w/2,t.base+t.height+(bridge?t.w*.55:0),t.z+t.d/2))
   }
   framing=region.getSize(v())
   region.getCenter(controls.target).add(parts.position);cam.zoom=1
   cam.position.copy(controls.target).add(v(...(rear?[.3,.16,-1]:[.32,.23,1])).normalize().multiplyScalar(size.length()*3))
   controls.update();resize();view.draw()
 }
 function update(f,focus,warned){
   selected=focus
   const rates=portRates(report.links,f.flow)
   for(const {id,obj,base,start} of arrows){
     const rate=rates.get(id)
     obj.visible=!!rate;obj.quaternion.copy(base);obj.position.copy(start)
     if(rate<0){obj.rotateX(Math.PI);obj.position.negate()}
   }
   for(const {arrow,path,idx,reverse,q} of routes){
     const rate=f.flow[idx]-(f.flow[reverse]||0)
     arrow.visible=Math.abs(rate)>.01
     if(!arrow.visible)continue
     const t=(.35+f.time*.4)%1,u=rate>0?t:1-t
     arrow.position.copy(path.getPoint(u))
     arrow.quaternion.setFromUnitVectors(v(0,1,0),path.getTangent(u).multiplyScalar(Math.sign(rate)))
     arrow.material.color.set(rate<0?0xe94e32:['pump','loop'].includes(q.type)?0x00bda7:0xff992d)
   }
   const occurred=report.events.filter(e=>e.time<=f.time+1e-8)
   const alarmed=new Set()
   for(const e of occurred){
     if(e.kind==='restart')for(const link of report.links)if(link.type==='pump'||link.type==='loop')alarmed.delete(link.id)
     if(['dry','break','unprimed'].includes(e.kind))alarmed.add(e.id)
   }
   for(const [i,t] of tanks.entries()){
     const depth=f.depth[i],at=t.base+depth,on=focus===i,dim=focus>=0&&!on
     const spill=occurred.some(e=>e.kind==='spill'&&e.id===t.id)&&depth>=t.height-1e-5
     t.alarm=spill||report.links.some(l=>alarmed.has(l.id)&&(l.from===t.id||l.wetBoth&&l.to===t.id))
     t.rim.visible=t.outside||spill
     t.rim.material.color.set(spill?danger:0x567486)
     const warning=warned.has(t.id)&&!t.alarm
     t.line.material.depthTest=!t.alarm;t.line.renderOrder=t.alarm?7:1
     t.volume.position.y=t.base+depth/2;t.volume.scale.set(t.w,Math.max(1e-8,depth),t.d)
     t.line.position.y=t.surface.position.y=at
     t.volume.visible=t.line.visible=t.surface.visible=depth>1e-8
     t.volume.material.opacity=dim?.042:on?.26:.15
     t.surface.material.opacity=dim?.105:on?.66:.37
     t.surface.material.color.set(on?color(i):0x16cbe0)
     t.line.material.color.set(t.alarm?danger:warning?0xf29a16:color(i))
     const tag=tags[i]
     tag.lastChild.textContent=depth.toFixed(2)
     tag.classList.toggle('caution',warning);tag.classList.toggle('hot',t.alarm);tag.classList.toggle('chosen',on)
   }
   for(const {part,q,alarmOnly,shade} of markers){
     const alarm=alarmed.has(q.id)
     if(alarmOnly)part.visible=alarm
     else part.material.color.set(alarm?danger:shade)
   }
   view.draw()
 }
 const layer={angle,detail,update,fit:resize,labelsAtCamera,schematic:plumbing||tanks.some(t=>t.schematic),
   labels(value){showLabels=value;view.draw()},
   dispose(){
     if(disposed)return
     disposed=true
     tags.forEach(el=>el.remove())
     for(const obj of hidden)obj.visible=true
     for(const {obj,base,start} of arrows){obj.visible=true;obj.quaternion.copy(base);obj.position.copy(start)}
     parts.removeFromParent()
     parts.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
     if(view.levelLayer===layer)view.levelLayer=null
   }}
 view.levelLayer=layer
 return layer
}
