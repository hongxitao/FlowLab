import {clamp} from './model.js'
export const palette=[[25,85,237],[0,143,248],[0,206,235],[0,203,154],[172,221,40],[255,176,0],[255,67,22]]
export function color(x,alpha=1){
  const t=clamp(x,0,.99999)*6,i=t|0
  const rgb=palette[i].map((v,j)=>Math.round(v+(t-i)*(palette[i+1][j]-v)))
  return 'rgba('+rgb.join(',')+','+alpha+')'
}
// Trilinear sampling of the cell-centered output. Holes and dry cells have no samples.
export class Field{
  constructor(g,f){this.g=g;this.f=f}
  height(x,z){
    const {nx,nz,dx,dz,sx}=this.g
    return this.f[1+clamp(x/dx|0,0,nx-1)+sx*(1+clamp(z/dz|0,0,nz-1))]
  }
  sample(x,y,z){
    const {l,w,dx,dy,dz,nx,nz,sx,sy}=this.g, f=this.f
    if(x<0||x>l||z<0||z>w||y<0||y>=this.height(x,z))return null
    x=clamp(x/dx+.5,1,nx);z=clamp(z/dz+.5,1,nz)
    const a=x|0,b=z|0
    let u=0,v=0,r=0,wt=0
    for(let j=0;j<2;j++)for(let k=0;k<2;k++){
      const c=(b+j)*sx+a+k
      if(!f[c])continue
      const yy=clamp(y/dy+.5,1,Math.max(1,Math.round(f[c]/dy))),m=yy|0
      const i=sy+3*(c+m*sy),t=(1-Math.abs(x-a-k))*(1-Math.abs(z-b-j)),q=t*(yy-m)
      wt+=t
      u+=f[i]*(t-q)+f[i+3*sy]*q
      v+=f[i+1]*(t-q)+f[i+3*sy+1]*q
      r+=f[i+2]*(t-q)+f[i+3*sy+2]*q
    }
    if(!wt)return null
    u/=wt;v/=wt;r/=wt
    return [u,v,r,Math.sqrt(u*u+v*v+r*r)]
  }
}
function rand(){
  let state=893
  return ()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
}
export function lines(field){
  const g=field.g,{l,w,h,level,jet,nozzle,r,dx,dy,dz}=g
  const paths=[],random=rand(),step=Math.min(Math.max(dx,dy,dz)*.73,Math.min(l,w,level)*.091)
  function trace(start,sign,n){
    const list=[]
    let p=start
    for(let i=0;i<n;i++){
      let q=field.sample(...p)
      if(!q||q[3]<.00004)break
      const mid=p.map((v,j)=>v+q[j]*.5*sign*step/q[3]),b=field.sample(...mid)
      if(!b||b[3]<.00004)break
      list.push([...p,q[3]])
      p=p.map((v,j)=>v+b[j]*step*sign/b[3])
      if(i>6 && Math.hypot(...p.map((v,j)=>v-start[j]))<step*1.5)break
    }
    return list
  }
  const n=jet?94:l<h*.5?54:104
  for(let i=0;i<n;i++){
    const near=jet&&i<22, angle=i*2.4, radius=Math.sqrt((i+.3)/22)*Math.max(r,dx)*1.65
    const p=near?[nozzle[0],nozzle[1]+radius*Math.sin(angle),nozzle[2]+radius*Math.cos(angle)]:
      [l*(.025+.95*random()),level*(.035+.92*random()),w*(.025+.95*random())]
    const points=trace(p,-1,near?3:12).slice(1).reverse().concat(trace(p,1,near?58:32))
    if(points.length>3)paths.push({points,offset:random(),near})
  }
  return paths
}
export function moveParticles(field,particles,elapsed){
  const {l,w,level}=field.g
  if(!particles.length)for(let i=0;i<1550;i++)particles.push({age:0})
  for(const a of particles){
    a.age-=elapsed
    if(!a.p||a.age<=0){
      a.p=[Math.random()*l,Math.random()*level,Math.random()*w]
      a.age=Math.random()*6+3
    }
    const q=field.sample(...a.p)
    if(!q){a.age=0;a.speed=null;continue}
    a.speed=q[3]
    for(let i=0;i<3;i++)a.p[i]+=q[i]*elapsed
  }
}
