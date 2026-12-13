export const tank={L:60,W:30,H:36,level:27,flow:1800,diam:4,pos:20,depth:50,side:1,angle:-6,
  pump:true,shake:false,amp:1.5,freq:1,axis:'x',tube:false,quality:1,post:false,ox:65,oz:50,od:8}
export const presets=[tank,
  {...tank,tube:true,L:2,W:2,H:12,level:7,pump:false,shake:true,amp:.16,freq:3,axis:'orbit'},
  {...tank,L:80,H:30,W:25,level:16,pump:false,pos:10,shake:true,amp:2,freq:.65}]
export const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
export function geometry(s){
  const l=s.L/100,w=s.W/100,h=s.H/100,level=s.level/100
  const pitch=s.tube?Math.max(l/[10,14,20][s.quality],h/140):Math.max(l,w,h)/[28,40,60][s.quality]
  const nx=Math.max(7,Math.round(l/pitch)),ny=Math.max(7,Math.round(h/pitch)),nz=Math.max(7,Math.round(w/pitch))
  const dx=l/nx,dy=h/ny,dz=w/nz,sx=nx+2,sy=sx*(nz+2)
  const theta=s.angle*Math.PI/180,dir=[s.side*Math.cos(theta),Math.sin(theta),0]
  const r=s.diam/200, length=Math.min(.19*l,3.6*r)
  const nozzle=[s.side===1?length:l-length,s.pos/100,s.depth*w/100]
  const jet=s.pump?s.flow/3.6e6/(Math.PI*r*r):0
  const obstacle=[l*s.ox/100,w*s.oz/100,s.post?s.od/200:0]
  return {l,w,h,level,nx,ny,nz,dx,dy,dz,sx,sy,dir,r,nozzle,jet,obstacle,length}
}
export function create(module,s,tilt=0){
  const api=new WebAssembly.Instance(module,{env:{abort(){throw Error('计算中断')}}}).exports
  const g=geometry(s)
  const {nx,ny,nz,dx,dy,dz,l,h,w,level,sy,obstacle}=g
  const ptr=api.init(nx,ny,nz,l,h,w,level,s.tube,...obstacle,tilt)
  const field=new Float32Array(api.memory.buffer,ptr,sy*(1+3*(ny+3)))
  const cell=Math.min(dx,dy,dz)
  let vmax=0,phase=0,steps=0,time=0
  function configure(cfg){
    s=cfg
    Object.assign(g,geometry(s))
    api.pump(...g.nozzle,...g.dir,g.r,g.jet)
  }
  configure(s)
  function step(limit=Infinity){
    const dt=Math.min(limit,.35*Math.sqrt(cell/9.81),.62*cell/Math.max(.01,vmax,g.jet),s.shake?.04/s.freq:1)
    const omega=2*Math.PI*s.freq,amp=s.shake?s.amp*.01*omega**2:0
    const ax=s.axis==='z'?0:amp*Math.sin(phase), az=s.axis==='x'?0:amp*(s.axis==='z'?Math.sin(phase):Math.cos(phase))
    const next=api.step(dt,ax,az,[12,18,26][s.quality])
    if(next<0||!isFinite(next)||next>10)throw Error('水面达到边界或计算失稳，请降低水位、流量或振幅后重算。')
    vmax=next
    phase+=omega*dt; time+=dt; steps++
    return dt
  }
  return {g,field,step,configure,get steps(){return steps},get time(){return time},
    snapshot(){api.snapshot();return field}}
}
export function stats(g,f,visit){
  let max=0,minH=Infinity,maxH=0,vol=0,sum=0,slow=0
  for(let z=1;z<=g.nz;z++)for(let x=1;x<=g.nx;x++){
    const c=z*g.sx+x,h=f[c]
    if(!h)continue
    minH=Math.min(minH,h);maxH=Math.max(maxH,h);vol+=h
    const n=Math.max(1,Math.round(h/g.dy))
    for(let y=1;y<=n;y++){
      const i=g.sy+3*(c+y*g.sy),u=f[i],v=f[i+1],w=f[i+2]
      const speed=Math.sqrt(u*u+v*v+w*w)
      max=Math.max(max,speed)
      const wt=y===n?h-(y-1)*g.dy:g.dy
      sum+=speed*wt
      if(speed<.01)slow+=wt
      if(visit)visit((x-.5)*g.dx,(y-.5)*g.dy,(z-.5)*g.dz,u,v,w,speed,h)
    }
  }
  return {max,avg:sum/vol,slow:100*slow/vol,diff:maxH-minH,vol:vol*g.dx*g.dz*1000}
}
