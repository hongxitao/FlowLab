import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'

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

// Borrow the existing WebGL canvas, keeping the editor camera and all its
// materials intact. The replay has independent controls and no CFD overlays.
export function levelView(view,host,scene,report,choose){
 const {renderer}=view,canvas=renderer.domElement
 const world=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,1e7)
 const parts=new T.Group(),objects=new T.Group(),bounds=new T.Box3()
 world.add(parts,objects,new T.HemisphereLight(0xffffff,0xc1d5ee,2))
 const sun=new T.DirectionalLight(0xfff6e9,2.1);sun.position.set(50,80,-30);world.add(sun)
 const tanks=placement(report.tanks),main=tanks.find(t=>t.id==='main')||tanks[0]
 const rear=tanks.some(t=>t.id==='rise1')
 const byId=id=>tanks.find(t=>t.id===id)
 const remote=tanks.find(t=>t!==main&&t.base+t.height<main.base&&t.schematic)
 const upper=tanks.find(t=>t!==main&&t.base>main.base+main.height)
 const plumbing=!!(remote||upper)
 const extent=Math.max(...tanks.flatMap(t=>[t.w,t.d,t.height]))
 const color=i=>waterColors[i%waterColors.length]
 const tags=[],markers=[]
 if(main.rect){
   objects.position.y=main.base
   for(const o of scene.objects){
     const item=view.map.get(o.id)
     if(plumbing&&['inlet','outlet'].includes(o.type)&&report.links.some(l=>l.intake===o.id||l.returnId===o.id))continue
     if(!item?.visible||o.disabled||o.type==='probe'||['void','water'].includes(o.role))continue
     // Clone nodes only. Geometry and textures remain owned by the editor.
     objects.add(item.clone())
   }
 }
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
   const shell=mesh(shape(t,h),soft(0x97c0d3,.052),x,y+h/2,z)
   shell.scale.set(w,1,d)
   if(!t.round){
     const e=new T.LineSegments(new T.EdgesGeometry(shell.geometry),new T.LineBasicMaterial({color:0x516e80,transparent:true,opacity:.68}))
     e.scale.copy(shell.scale);e.position.copy(shell.position);parts.add(e)
   }
   t.rim=ring(t,y+h,0x567486,.0035)
   const floor=mesh(shape(t,Math.min(h*.01,.15)),soft(0x658998,.22),x,y,z)
   floor.scale.set(w,1,d)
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
   if(q.type==='weir'&&q.limitArea&&a!==main){
     const r=Math.min(a.w*.14,Math.sqrt(q.limitArea/Math.PI))
     const y=a.base+q.crest
     if(q.crest>0)mesh(new T.CylinderGeometry(r,r,q.crest,16),new T.MeshStandardMaterial({color:0x60798b}),a.x+a.w*.28,y-q.crest/2,a.z)
   }
 }
 const center=bounds.getCenter(v()),size=bounds.getSize(v())
 const grid=new T.GridHelper(extent*4,64,0x93acbe,0xb3cad8)
 grid.material.transparent=true;grid.material.opacity=.34
 grid.position.set(center.x,bounds.min.y-extent*.003,center.z);parts.add(grid)
 // Render equivalent plumbing only where the hydraulic graph connects
 // external reservoirs. Routing is illustrative, with no added pipe loss.
 if(plumbing){
   const pipeGrey=0x465c70
   function route(points,r){
     const corners=points.map(p=>v(...p)).filter((p,i,a)=>!i||p.distanceTo(a[i-1])>.001)
     for(let j=0;j<corners.length-1;j++){
       const a=corners[j],b=corners[j+1],axis=b.clone().sub(a)
       const m=mesh(new T.CylinderGeometry(r,r,axis.length(),18),new T.MeshStandardMaterial({color:pipeGrey}),...a.clone().lerp(b,.5).toArray())
       m.quaternion.setFromUnitVectors(v(0,1,0),axis.normalize())
       if(j>0)mesh(new T.SphereGeometry(r*1.12,16,12),new T.MeshStandardMaterial({color:pipeGrey}),...a.toArray())
     }
     for(const p of corners)bounds.expandByPoint(p)
   }
   const pump=report.links.find(l=>l.type==='pump')
   if(pump){
     const a=byId(pump.from),b=byId(pump.to)
     const s=scene.objects.find(o=>o.id===pump.intake)?.position
     const p=scene.objects.find(o=>o.id===pump.returnId)?.position
     const x0=a===main&&s?s[0]:a.x-a.w*.28,z0=a===main&&s?s[2]:a.z
     const x1=b===main&&p?p[0]:b.x+b.w*.28,z1=b===main&&p?p[2]:b.z
     const bottom=a.base+(pump.cutoff??0),lip=b.base+b.height+2
     const y=b.base+(report.links.find(l=>l.type==='backflow'&&l.from===b.id)?.cutoff??(b===main&&p?p[1]:b.height*.65))
     const radius=Math.min(1,main.w*.022,a.d*.075,b.w*.07)
     const offset=main.z-main.d*.5-radius*2
     route([[x0,bottom,z0],[x0,a.base+a.height+2,z0],[x0,a.base+a.height+2,offset],[x0,lip,offset],[x1,lip,offset],[x1,lip,z1],[x1,y,z1]],radius)
     mesh(new T.BoxGeometry(radius*5,radius*4,radius*5),new T.MeshStandardMaterial({color:0x293e50}),x0,bottom,z0)
     for(const m of markers)if(m.q===pump)m.part.position.set(x0,bottom,z0)
   }
   const drop=report.links.find(l=>l.type==='weir'&&l.limitArea||l.type==='siphon'&&!l.wetBoth)
   if(drop){
     const a=byId(drop.from),b=byId(drop.to)
     const x0=a.x+a.w*.28,x1=b.x+b.w*.28,y1=b.base+b.height+2
     const r=Math.min(a.w*.14,Math.sqrt((drop.limitArea||drop.area)/Math.PI))
     if(a===main){
       const offset=main.z-main.d*.5-3*r
       const y0=main.base+(drop.cutoff??drop.crest)
       route([[x0,y0,a.z],[x0,a.base+a.height+2,a.z],[x0,a.base+a.height+2,offset],[x0,y1,offset],[x1,y1,offset],[x1,y1,b.z],[x1,b.base+b.height*.88,b.z]],r)
       for(const m of markers)if(m.q===drop)m.part.position.set(x0,y0,a.z)
     }else route([[x0,a.base,a.z],[x0,y1,a.z],[x1,y1,a.z],[x1,y1,b.z],[x1,b.base+b.height*.88,b.z]],r)
   }
 }
 const prior=[view.orbit.enabled,view.gizmo.enabled,canvas.style.touchAction]
 view.levelMode=true;view.orbit.enabled=false;view.gizmo.enabled=false
 host.prepend(canvas)
 const controls=new OrbitControls(cam,canvas)
 controls.minZoom=.22;controls.maxZoom=24;controls.maxPolarAngle=Math.PI*.77
 let selected=-1,disposed=false,showLabels=true,framing=size
 function draw(){
   if(disposed)return
   renderer.render(world,cam)
   const W=host.clientWidth,H=host.clientHeight,placed=[]
   // Keep the selected chamber visible first. Omit overlapping minor labels.
   for(const i of tanks.map((_,i)=>i).sort((a,b)=>(b===selected)-(a===selected)||(!!tanks[b].alarm-!!tanks[a].alarm)||tanks[b].area-tanks[a].area)){
     const t=tanks[i],label=tags[i]
     const p=v(t.x,t.surface.position.y,t.z).project(cam)
     const x=W*(p.x+1)/2,y=H*(1-p.y)/2
     const overlap=placed.some(([u,v])=>Math.abs(u-x)<98&&Math.abs(v-y)<34)
     label.hidden=!showLabels||x<33||x>W-33||y<28||y>H-4||overlap
     if(!label.hidden){
       label.style.left=x+'px';label.style.top=y+'px'
       placed.push([x,y])
     }
   }
 }
 function resize(){
   if(disposed||!host.clientWidth||!host.clientHeight)return
   const W=host.clientWidth,H=host.clientHeight,ratio=W/H
   renderer.setSize(W,H,false)
   // Project the bounds onto the current camera axes to fit tall sumps as
   // well as shallow filter compartments without changing physical heights.
   const span=axis=>framing.dot(v(...axis.toArray().map(Math.abs)))
   const w=span(v(1,0,0).applyQuaternion(cam.quaternion))
   const h=span(v(0,1,0).applyQuaternion(cam.quaternion))
   const full=Math.max(w*1.13,h*ratio*1.17)
   Object.assign(cam,{left:-full/2,right:full/2,top:full/ratio/2,bottom:-full/ratio/2})
   cam.updateProjectionMatrix();draw()
 }
 function angle(name){
   const dir={iso:rear?[.5,.44,-1]:[.47,.35,1],front:[0,0,1],rear:[0,.08,-1],top:[0,1,.00001],side:[1,.06,0]}[name]
   framing=size
   controls.target.copy(center);cam.zoom=1
   cam.position.copy(center).add(v(...dir).normalize().multiplyScalar(size.length()*3))
   controls.update();resize()
 }
 controls.addEventListener('change',draw)
 const watcher=new ResizeObserver(resize);watcher.observe(host)
 angle('iso')
 function detail(){
   const tank=tanks[selected]||byId('inner')||byId('end')||main
   const bridge=report.links.find(q=>q.wetBoth&&[q.from,q.to].includes(tank.id))
   const region=new T.Box3()
   for(const t of tanks)if(t===tank||bridge&&[bridge.from,bridge.to].includes(t.id)){
     region.expandByPoint(v(t.x-t.w/2,t.base,t.z-t.d/2))
     region.expandByPoint(v(t.x+t.w/2,t.base+t.height+(bridge?t.w*.55:0),t.z+t.d/2))
   }
   framing=region.getSize(v())
   region.getCenter(controls.target);cam.zoom=1
   cam.position.copy(controls.target).add(v(...(rear?[.3,.16,-1]:[.32,.23,1])).normalize().multiplyScalar(size.length()*3))
   controls.update();resize()
 }
 function update(f,focus){
   selected=focus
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
     t.rim.material.color.set(spill?danger:0x567486)
     t.line.material.depthTest=!t.alarm;t.line.renderOrder=t.alarm?7:1
     t.volume.position.y=t.base+depth/2;t.volume.scale.set(t.w,Math.max(1e-8,depth),t.d)
     t.line.position.y=t.surface.position.y=at
     t.volume.visible=t.line.visible=t.surface.visible=depth>1e-8
     t.volume.material.opacity=dim?.042:on?.26:.15
     t.surface.material.opacity=dim?.105:on?.66:.37
     t.surface.material.color.set(on?color(i):0x16cbe0)
     t.line.material.color.set(t.alarm?danger:color(i))
     const tag=tags[i]
     tag.lastChild.textContent=depth.toFixed(2)
     tag.classList.toggle('hot',t.alarm);tag.classList.toggle('chosen',on)
   }
   for(const {part,q,alarmOnly,shade} of markers){
     const alarm=alarmed.has(q.id)
     if(alarmOnly)part.visible=alarm
     else part.material.color.set(alarm?danger:shade)
   }
   draw()
 }
 return {angle,detail,update,schematic:plumbing||tanks.some(t=>t.schematic),labels(value){showLabels=value;draw()},
   dispose(){
     if(disposed)return
     disposed=true;watcher.disconnect();controls.dispose()
     tags.forEach(el=>el.remove())
     parts.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
     world.clear();objects.clear()
     canvas.style.touchAction=prior[2];view.el.prepend(canvas)
     view.levelMode=false;view.orbit.enabled=prior[0];view.gizmo.enabled=prior[1]
     if(view.el.clientWidth){renderer.setSize(view.el.clientWidth,view.el.clientHeight);view.fit();view.draw()}
   }}
}
