import {OrthographicCamera,Vector3} from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {clamp} from './model.js'
import {Field,color,lines,moveParticles} from './field.js'

const tau=2*Math.PI, V=(...p)=>new Vector3(...p)
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k]
const origin=[0,0,0]
export class View{
  constructor(el){
    const canvas=this.canvas=document.createElement('canvas')
    el.prepend(canvas)
    this.ctx=canvas.getContext('2d')
    this.cam=new OrthographicCamera(-1,1,1,-1,.001,100)
    this.controls=new OrbitControls(this.cam,canvas)
    this.controls.minPolarAngle=.0001
    this.controls.maxPolarAngle=Math.PI*.53
    this.controls.minZoom=.35;this.controls.maxZoom=6
    this.controls.addEventListener('change',()=>this.draw())
    this.mode=0;this.dims=true;this.axis='z';this.fraction=.5
    this.pointer=null
    canvas.onpointermove=e=>{
      if(this.mode!==2)return
      const box=canvas.getBoundingClientRect()
      this.pointer=[e.clientX-box.left,e.clientY-box.top]
      this.draw()
    }
    canvas.onpointerleave=()=>{this.pointer=null;this.draw()}
    new ResizeObserver(()=>{
      this.W=el.clientWidth;this.H=el.clientHeight
      const ratio=Math.min(2,window.devicePixelRatio||1)
      canvas.width=this.W*ratio;canvas.height=this.H*ratio
      canvas.style.width=this.W+'px';canvas.style.height=this.H+'px'
      this.ctx.setTransform(ratio,0,0,ratio,0,0)
      this.draw()
    }).observe(el)
  }
  home(flat=false){
    const {l,w,h}=this.g
    const target=this.controls.target.set(l/2,h*.49,w/2)
    const dir=flat?({x:[1,0,0],y:[0,1,.0002],z:[0,0,1]})[this.axis]:[.48,.37,1]
    this.cam.position.copy(target).add(V(...dir).normalize().multiplyScalar(8))
    this.cam.zoom=1
    this.controls.update();this.draw()
  }
  reset(s,g,home){
    this.s=s;this.g=g;this.particles=[];this.flow=[];this.field=null;this.time=0;this.last=-1
    if(home)this.home(this.mode===2)
  }
  update(g,s,data,time,cap){
    this.s=s;this.g=g;this.cap=cap
    this.field=new Field(g,data)
    if(this.mode===0&&(time-this.last>.08||this.flow.length===0)){
      this.flow=lines(this.field)
      this.last=time
    }
    if(this.mode===1)moveParticles(this.field,this.particles,Math.min(.15,time-this.time))
    this.time=time
    this.draw()
  }
  change(mode){
    if(this.mode===2||mode===2)this.home(mode===2)
    this.last=-1;this.particles=[]
    this.mode=mode
    if(this.field)this.update(this.g,this.s,this.field.f,this.time,this.cap)
  }
  draw(){
    if(!this.W||!this.field)return
    const {ctx:c,cam,W,H,g,field,s,time,cap}=this
    const {l,w,h,dx,dy,dz,nx,ny,nz,level}=g
    const mobile=W<600,flat=this.mode===2
    const width=flat?(this.axis==='x'?w:l):.91*l+.44*w
    const height=flat?(this.axis==='y'?w:h):.95*h+.3*w+.144*l
    const unit=Math.min((W-(mobile?78:166))/width,(H-(mobile?148:239))/height)
    const k=Math.max(10,unit)*cam.zoom
    const cx=W/2-(mobile?9:13),cy=H*.48
    cam.updateMatrixWorld()
    const m=cam.matrixWorldInverse.elements
    const proj=([x,y,z])=>[cx+k*(m[0]*x+m[4]*y+m[8]*z+m[12]),cy-k*(m[1]*x+m[5]*y+m[9]*z+m[13])]
    const depth=([x,y,z])=>m[2]*x+m[6]*y+m[10]*z
    const path=(points,stroke,thickness=1,fill,closed=false)=>{
      c.beginPath();c.moveTo(...points[0])
      for(let i=1;i<points.length;i++)c.lineTo(...points[i])
      if(closed)c.closePath()
      if(fill){c.fillStyle=fill;c.fill()}
      if(stroke){c.lineWidth=thickness;c.strokeStyle=stroke;c.stroke()}
    }
    const polygon=(pts,fill,stroke,thickness)=>path(pts.map(proj),stroke,thickness,fill,true)
    const line=(a,b,col,t)=>path([proj(a),proj(b)],col,t)
    function dot(p,r,col){
      c.beginPath();c.arc(...p,r,0,tau);c.fillStyle=col;c.fill()
    }
    function text(p,str,col='#48637c',size=12,back=false){
      c.font='500 '+size+'px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
      if(back){
        const wid=c.measureText(str).width
        c.fillStyle='rgba(247,251,255,.92)';c.beginPath();c.roundRect(p[0]-wid/2-5,p[1]-size/2-3,wid+10,size+6,4);c.fill()
      }
      c.fillStyle=col;c.fillText(str,...p)
    }
    c.clearRect(0,0,W,H);c.lineCap='round';c.lineJoin='round'
    // Ground grid, fading away from the tank.
    const center=proj([l/2,0,w/2]),extent=Math.max(l,w,h)
    const step=extent/12
    const fade=c.createRadialGradient(...center,0,...center,Math.max(W*.67,H*.7))
    fade.addColorStop(0,'#b3c8dc99');fade.addColorStop(.58,'#b8cee255');fade.addColorStop(1,'#bdd3e500')
    c.globalAlpha=Math.min(1,Math.abs(m[6])*7)
    for(let i=-45;i<=45;i++){
      line([l/2+i*step,0,-5*extent],[l/2+i*step,0,5*extent],fade,i%5===0?1:.65)
      line([-5*extent,0,w/2+i*step],[5*extent,0,w/2+i*step],fade,i%5===0?1:.65)
    }
    c.globalAlpha=1
    const tube=s.tube,N=tube?64:4
    const base=tube?Array.from({length:N},(_,i)=>[l*(1+Math.cos(tau*i/N))*.5,0,w*(1+Math.sin(tau*i/N))*.5]):
      [origin,[l,0,0],[l,0,w],[0,0,w]]
    const roof=base.map(([x,,z])=>[x,h,z])
    const wet=(x,z)=>field.height(x,z)||field.height(.93*x+.035*l,.93*z+.035*w)||level
    const rim=base.map(([x,,z])=>[x,wet(x,z),z])
    const shadow=base.map(p=>proj(p))
    c.save();c.shadowColor='#43638855';c.shadowBlur=23;c.shadowOffsetY=12
    path(shadow,null,0,'#86a7bb44',true);c.restore()
    polygon(base,'#a5dcf55c','#638ba9',2.5)
    polygon(base,null,'#eaffff',.9)
    const wall=(front)=>{
      for(let i=0;i<N;i++){
        const j=(i+1)%N,a=base[i],b=base[j]
        if((depth([b[2]-a[2],0,a[0]-b[0]])>0)!==front)continue
        const t=proj(roof[i]),f=proj(a)
        const glass=c.createLinearGradient(...t,...f)
        glass.addColorStop(0,'#9cc7e133');glass.addColorStop(.2,'#d9f4ff13');glass.addColorStop(1,'#63b1e323')
        polygon([a,b,roof[j],roof[i]],glass)
        const water=c.createLinearGradient(...proj(rim[i]),...f)
        water.addColorStop(0,front?'#16bcfb27':'#19c5ff4f')
        water.addColorStop(.13,front?'#40cfff15':'#6be3ff44')
        water.addColorStop(1,front?'#0080ec27':'#008cea55')
        const yz=[b]
        const seg=tube?1:i%2?nz:nx
        for(let q=seg;q>=0;q--){
          const x=a[0]+(b[0]-a[0])*q/seg,z=a[2]+(b[2]-a[2])*q/seg
          yz.push([x,wet(x,z),z])
        }
        polygon([a,...yz],water)
        path(yz.slice(1).map(proj),front?'#119ddcca':'#30b8e5aa',1.6)
        if(!tube){
          line(a,roof[i],'#537fa7aa',2.4);line(a,roof[i],'#efffff',.95)
          line(b,roof[j],'#537fa7aa',2.4);line(b,roof[j],'#efffff',.95)
        }
        line(a,b,front?'#456a96':'#98b8cf',2.4)
        line(a,b,'#d8faff',.85)
      }
    }
    wall(false)
    if(tube){
      for(const sign of [-1,1]){
        const v=[l*.5*(1+sign*m[0]),0,w*.5*(1+sign*m[8])]
        line(v,[v[0],h,v[2]],'#6289aabf',1.6)
      }
    }
    // Render the simulated free surface and its local slope.
    const surfaceBoundary=tube?rim:base.flatMap(([x,,z],i)=>{
      const [x2,,z2]=base[(i+1)%4],n=i%2?nz:nx
      return Array.from({length:n},(_,j)=>{
        const X=x+(x2-x)*j/n,Z=z+(z2-z)*j/n
        return [X,wet(X,Z),Z]
      })
    })
    polygon(surfaceBoundary,'#66d6ff38','#2baade77',1)
    if(!flat){
      const surface=(i,j)=>[i*dx,wet(i*dx,j*dz),j*dz]
      for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
        if(tube&&sq((i+.5)/nx-.5)+sq((j+.5)/nz-.5)>.24)continue
        const a=surface(i,j),b=surface(i+1,j),d=surface(i,j+1)
        const slope=(b[1]-a[1])/dx+(d[1]-a[1])/dz
        const f=clamp(Math.abs(slope)*1.3,0,.32)
        if(f>.005)polygon([a,b,surface(i+1,j+1),d],slope>0?'rgba(0,121,248,'+f+')':'rgba(255,255,255,'+f+')')
      }
    }
    // Cylindrical hardware, shaded by face normal and ordered in camera space.
    function cylinder(start,axis,len,r,col,slots=false){
      const vec=V(...axis),right=vec.clone().cross(Math.abs(axis[1])>.95?V(1,0,0):V(0,1,0)).normalize()
      const up=vec.clone().cross(right),end=add(start,axis,len)
      const ring=Array.from({length:48},(_,i)=>right.clone().multiplyScalar(Math.cos(i*tau/48)).addScaledVector(up,Math.sin(i*tau/48)).toArray())
      const A=ring.map(e=>add(start,e,r)),B=ring.map(e=>add(end,e,r))
      for(let i=0;i<48;i++){
        let j=(i+1)%48
        if(depth(add(ring[i],ring[j]))<0)continue
        const f=slots&&i%2?.32:.73+.45*ring[i][1]+.26*depth(ring[i])+.25*ring[i][2]
        const tint='rgb('+col.map(v=>clamp(Math.round(v*f),0,255)).join(',')+')'
        polygon([A[i],A[j],B[j],B[i]],tint,tint,.6)
      }
      polygon(depth(axis)>0?B:A,'rgb('+col.join(',')+')','#19334f88',.9)
    }
    const pump=()=>{
      if(!s.pump)return
      const {dir,nozzle,length,r}=g,ax=[s.side,0,0],mount=[s.side>0?0:l,nozzle[1],nozzle[2]]
      const gray=[48,66,88],dark=[25,40,58]
      cylinder(mount,ax,length*.14,1.66*r,dark)
      cylinder(add(mount,ax,length*.12),ax,length*.21,1.05*r,gray)
      cylinder(add(mount,ax,length*.28),ax,length*.44,1.55*r,gray,true)
      cylinder(add(mount,ax,length*.68),ax,length*.12,1.54*r,dark)
      cylinder(add(mount,ax,length*.75),ax,length*.05,1.58*r,[9,145,244])
      cylinder(add(nozzle,dir,-length*.28),dir,length*.28,1.16*r,gray)
      cylinder(nozzle,dir,.0001,r,[10,26,40])
    }
    if(s.post)cylinder([g.obstacle[0],0,g.obstacle[1]],[0,1,0],h,g.obstacle[2],[136,165,183])
    pump()
    const ramp=Array.from({length:128},(_,i)=>color(i/127))
    const tint=q=>ramp[clamp(Math.round(Math.sqrt(q/cap)*127),0,127)]
    if(this.mode===0){
      const scale=clamp(k*extent/600,.65,1.6)
      const sorted=this.flow.slice().sort((a,b)=>a.near-b.near)
      for(const {points,offset,near} of sorted){
        const pts=points.map(proj),count=pts.length
        const head=(offset+time*(near?.65:.26))%1
        const width=(near?1.95:1.5)*scale
        // Batch adjacent segments. Fade each end to keep overlapping paths legible.
        for(let start=0;start<count-1;){
          const end=Math.min(count-1,start+(near?3:5)),mid=(start+end)/2,t=mid/count
          const dist=(head-t+1)%1
          c.globalAlpha=(near?.95:.78)*Math.min(1,t*6,(1-t)*5)*(.8+.2*(1-dist))
          path(pts.slice(start,end+1),tint(points[mid|0][3]),width*(1+.55*Math.exp(-dist*17)))
          start=end
        }
        const pos=(head*.8+.10)*(count-1),idx=Math.ceil(pos)
        const a=pts[idx-1],b=pts[idx],angle=Math.atan2(b[1]-a[1],b[0]-a[0])
        c.globalAlpha=.98
        c.save();c.translate(b[0]+(idx-pos)*(a[0]-b[0]),b[1]+(idx-pos)*(a[1]-b[1]));c.rotate(angle)
        const size=(near?4.8:4.3)*scale
        path([[size,0],[-size,-.65*size],[-size*.45,0],[-size,.65*size]],null,0,tint(points[idx][3]),true)
        c.restore()
      }
      c.globalAlpha=1
    }else if(this.mode===1){
      for(const p of this.particles)if(p.speed!==null)dot(proj(p.p),clamp(k*extent*.0028,1.2,3.4),tint(p.speed))
    }else{
      const axis=this.axis,frac=this.fraction
      const A=axis==='x'?w:l,B=axis==='y'?w:h
      const pt=(a,b)=>axis==='z'?[a,b,frac*w]:axis==='x'?[frac*l,b,a]:[a,h*frac,b]
      const M=(axis==='x'?nz:nx)*2,N=(axis==='y'?nz:ny)*2
      let hover=null
      c.globalAlpha=.88
      for(let j=0;j<N;j++)for(let i=0;i<M;i++){
        const x=i*A/M,y=j*B/N,p=pt(x+A/M*.5,y+B/N*.5),samp=field.sample(...p)
        if(!samp)continue
        const col=tint(samp[3])
        polygon([pt(x,y),pt(x+A/M,y),pt(x+A/M,y+B/N),pt(x,y+B/N)],col,col,.75)
        if(this.pointer){
          const [a,b]=proj(p),d=Math.hypot(a-this.pointer[0],b-this.pointer[1])
          if(d<k*Math.hypot(A/M,B/N)*.6&&(!hover||d<hover.d))hover={d,a,b,samp}
        }
      }
      c.globalAlpha=1
      if(hover){
        dot([hover.a,hover.b],4,'white')
        text([hover.a,hover.b-18],hover.samp[3].toFixed(4)+' m/s','#132d49',13,true)
      }
    }
    if(!flat&&s.pump&&depth(g.dir)<0)pump()
    wall(true)
    polygon(roof,null,'#6387a99c',2.8);polygon(roof,null,'#ffffff',1.1)
    if(tube)polygon(roof.map(([x,y,z])=>[x*.95+l*.025,y,z*.95+w*.025]),null,'#83a3bb',1)
    if(this.dims&&!flat){
      function ruler(a,b,value,offset){
        const A=proj(a),B=proj(b),size=Math.hypot(A[0]-B[0],A[1]-B[1])
        if(size<42)return
        const ux=(B[0]-A[0])/size,uy=(B[1]-A[1])/size
        const delta=(p,d)=>[p[0]-uy*d,p[1]+ux*d]
        const off=offset*(mobile?14:25),t=delta(A,off),u=delta(B,off)
        for(let p of [A,B])path([delta(p,off*.22),delta(p,off*1.2)],'#7792ac',.85)
        path([t,u],'#7792ac',.9)
        for(const p of [t,u])dot(p,1.65,'#6889a6')
        text([(t[0]+u[0])/2,(t[1]+u[1])/2],value+' cm','#435e79',mobile?10:12,true)
      }
      if(!tube){
        ruler(base[3],base[2],s.L,1);ruler(base[2],base[1],s.W,1)
        ruler(base[3],roof[3],s.H,-1)
      }else{
        ruler(base[32],base[0],'Ø '+s.L,1)
        ruler(base[32],roof[32],s.H,-1)
      }
    }
    if(!mobile){
      const a=[48,H-54]
      for(const [idx,col,key] of [[0,'#e35c53','X'],[1,'#0baa80','Y'],[2,'#2682eb','Z']]){
        const b=[a[0]+m[idx*4]*26,a[1]-m[idx*4+1]*26]
        path([a,b],col,1.7);dot(b,2.5,col)
        text([a[0]+(b[0]-a[0])*1.43,a[1]+(b[1]-a[1])*1.43],key,col,11)
      }
      dot(a,3,'#65768a')
    }
  }
}
function sq(x){return x*x}
