// SI units. Padded staggered Cartesian grid. Index = x + sx*z + sy*y.
// u,v,w are on the negative faces. p is p/rho + g*(y - restDepth).
type Field = StaticArray<f64>
let sx:i32=0, sy:i32=0, size:i32=0
let dx:f64=0, dy:f64=0, dz:f64=0, rest:f64=0, roof:f64=0
let u=new StaticArray<f64>(0),v=new StaticArray<f64>(0),w=new StaticArray<f64>(0)
let a=new StaticArray<f64>(0),b=new StaticArray<f64>(0),d=new StaticArray<f64>(0)
let p=new StaticArray<f64>(0),rhs=new StaticArray<f64>(0),diag=new StaticArray<f64>(0)
let h=new StaticArray<f64>(0), fluxX=new StaticArray<f64>(0), fluxZ=new StaticArray<f64>(0)
let n=new StaticArray<i32>(0), active=new StaticArray<i32>(0)
let count:i32=0
let jet=new StaticArray<f64>(0),jetY=new StaticArray<f64>(0),jetZ=new StaticArray<f64>(0)
let output=new StaticArray<f32>(0)
export function init(nx:i32,ny:i32,nz:i32,l:f64,height:f64,width:f64,level:f64,tube:bool,
  ox:f64,oz:f64,r:f64,tilt:f64):usize {
  sx=nx+2; sy=sx*(nz+2); size=sy*(ny+3)
  dx=l/nx;dy=height/ny;dz=width/nz;rest=level;roof=height
  u=new StaticArray<f64>(size);v=new StaticArray<f64>(size);w=new StaticArray<f64>(size)
  a=new StaticArray<f64>(size);b=new StaticArray<f64>(size);d=new StaticArray<f64>(size)
  p=new StaticArray<f64>(size);rhs=new StaticArray<f64>(size);diag=new StaticArray<f64>(size)
  jet=new StaticArray<f64>(size);jetY=new StaticArray<f64>(size);jetZ=new StaticArray<f64>(size)
  h=new StaticArray<f64>(sy);fluxX=new StaticArray<f64>(sy);fluxZ=new StaticArray<f64>(sy)
  n=new StaticArray<i32>(sy);active=new StaticArray<i32>(sy);count=0
  output=new StaticArray<f32>(sy+3*size)
  for(let z=1;z<=nz;z++)for(let x=1;x<=nx;x++){
    let c=x+z*sx, X=(x-.5)*dx,Z=(z-.5)*dz
    if(tube && sq(X-l*.5)+sq(Z-width*.5)>sq(l*.5))continue
    if(r>0 && sq(X-ox)+sq(Z-oz)<r*r)continue
    active[count++]=c
    h[c]=level+tilt*Math.cos(Math.PI*X/l)
  }
  return changetype<usize>(output)
}
@inline function sq(x:f64):f64{return x*x}
@inline function clamp(x:f64,m:f64,M:f64):f64{return min(M,max(m,x))}
// Smooth actuator disk. The peak target is scaled to the nominal Q / area.
let jx:f64=0,jy:f64=0,jz:f64=0,rate:f64=0
let px:f64=0,py:f64=0,pz:f64=0,rad:f64=0,thick:f64=0
@inline function weight(x:f64,y:f64,z:f64):f64 {
  x-=px;y-=py;z-=pz
  let along=x*jx+y*jy+z*jz
  let q=(x*x+y*y+z*z-along*along)/sq(rad)
  return max(0.,1.-sq(q))*max(0.,1.-sq(along/thick))
}
export function pump(x:f64,y:f64,z:f64,ux:f64,uy:f64,uz:f64,r:f64,speed:f64):void{
  jx=ux;jy=uy;jz=uz;px=x;py=y;pz=z
  rad=max(1.23*r,1.35*max(dx,max(dy,dz)));thick=max(rad*.65,1.6*max(dx,dz))
  rate=speed*sq(1.23*r/rad)
  for(let k=0;k<count;k++){
    let c=active[k], X=(c%sx-.5)*dx,Z=(c/sx-.5)*dz
    for(let i=c+sy;i<size-sy;i+=sy){
      let Y=(i/sy-.5)*dy
      jet[i]=weight(X-.5*dx,Y,Z)
      jetY[i]=weight(X,Y-.5*dy,Z)
      jetZ[i]=weight(X,Y,Z-.5*dz)
    }
  }
}
// Interpolate along the back-traced characteristic in cell coordinates.
@inline function mix(a:f64,b:f64,t:f64):f64 {return a+(b-a)*t}
@inline function bilinear(f:Field,i:i32,x:f64,z:f64):f64 {
  return mix(mix(f[i],f[i+1],x),mix(f[i+sx],f[i+sx+1],x),z)
}
@inline function advect(f:Field,i:i32,x:f64,y:f64,z:f64):f64{
  x=clamp(x,-.99,.99);y=clamp(y,-.99,.99);z=clamp(z,-.99,.99)
  if(x<0){i--;x++}
  if(y<0){i-=sy;y++}
  if(z<0){i-=sx;z++}
  return mix(bilinear(f,i,x,z),bilinear(f,i+sy,x,z),y)
}
@inline function force(q:f64,k:f64,target:f64,alpha:f64):f64{
  return q+(target*rate-q)*min(.93,k*alpha)
}
export function step(dt:f64,ax:f64,az:f64,iterations:i32):f64 {
  let ix=1./dx,iy=1./dy,iz=1./dz,X=ix*ix,Y=iy*iy,Z=iz*iz
  let damp=1.-.06*dt,alpha=rate>0?dt*(rate+.15)*4./thick:0.
  for(let k=0;k<count;k++){
    let c=active[k],m=max(1,i32(h[c]*iy+.5))
    if(m<n[c]){
      for(let j=m+1;j<=n[c];j++){
        let i=c+j*sy;p[i]=0;u[i]=0;w[i]=0;u[i+1]=0;w[i+sx]=0;v[i+sy]=0
      }
    }
    n[c]=m
  }
  for(let k=0;k<count;k++){
    let c=active[k], m=n[c]
    for(let j=1;j<=m;j++){
      let i=c+j*sy
      a[i]=j>n[c-1]?0.:force(damp*advect(u,i,-dt*ix*u[i],
        -.25*dt*iy*(v[i]+v[i-1]+v[i+sy]+v[i+sy-1]),
        -.25*dt*iz*(w[i]+w[i-1]+w[i+sx]+w[i+sx-1]))+dt*ax,jet[i],jx,alpha)
      d[i]=j>n[c-sx]?0.:force(damp*advect(w,i,
        -.25*dt*ix*(u[i]+u[i+1]+u[i-sx]+u[i-sx+1]),
        -.25*dt*iy*(v[i]+v[i+sy]+v[i-sx]+v[i-sx+sy]),-dt*iz*w[i])+dt*az,jetZ[i],jz,alpha)
      let t=i+sy
      b[t]=force(damp*advect(v,t,-.25*dt*ix*(u[i]+u[i+1]+u[t]+u[t+1]),-dt*iy*v[t],
        -.25*dt*iz*(w[t]+w[t+sx]+w[i]+w[i+sx])),jetY[t],jy,alpha)
    }
  }
  // Neumann at solids, atmospheric pressure on the moving top.
  for(let k=0;k<count;k++){
    let c=active[k],m=n[c],top=Y/max(.3,h[c]*iy-m+.5)
    for(let j=1;j<=m;j++){
      let i=c+sy*j
      // Clear stale positive face values when the neighboring column shrinks.
      if(j>n[c+1])a[i+1]=0
      if(j>n[c+sx])d[i+sx]=0
      let sum=(j<=n[c-1]?X:0.)+(j<=n[c+1]?X:0.)+(j<=n[c-sx]?Z:0.)+
        (j<=n[c+sx]?Z:0.)+(j>1?Y:0.)+(j<m?Y:top)
      diag[i]=1./sum
      rhs[i]=(j==m?top*9.81*(h[c]-rest):0.)-
        ((a[i+1]-a[i])*ix+(b[i+sy]-b[i])*iy+(d[i+sx]-d[i])*iz)/dt
    }
  }
  // Warm started SOR. Reverse alternating sweeps to reduce directional bias.
  for(let it=0;it<iterations;it++){
    let rev=(it&1)!=0
    for(let l=0;l<count;l++){
      let c=active[rev?count-1-l:l],m=n[c]
      for(let j=1;j<=m;j++){
        let i=c+(rev?m+1-j:j)*sy
        let q=(rhs[i]+(p[i-1]+p[i+1])*X+(p[i-sx]+p[i+sx])*Z+(p[i-sy]+p[i+sy])*Y)*diag[i]
        p[i]+=1.62*(q-p[i])
      }
    }
  }
  let vmax=0.
  for(let k=0;k<count;k++){
    let c=active[k],m=n[c],fu=0.,fw=0.
    for(let j=1;j<=m;j++){
      let i=c+j*sy
      u[i]=j>n[c-1]?0.:a[i]-dt*ix*(p[i]-p[i-1])
      w[i]=j>n[c-sx]?0.:d[i]-dt*iz*(p[i]-p[i-sx])
      v[i+sy]=b[i+sy]-dt*iy*(j==m?(9.81*(h[c]-rest)-p[i])/max(.3,h[c]*iy-m+.5):p[i+sy]-p[i])
      fu+=u[i];fw+=w[i]
      vmax=max(vmax,max(abs(v[i+sy]),max(abs(u[i]),abs(w[i]))))
    }
    let mx=min(n[c-1],m),mz=min(n[c-sx],m)
    fluxX[c]=fu*dy+u[c+sy*mx]*(.5*(h[c]+h[c-1])-mx*dy)
    fluxZ[c]=fw*dy+w[c+sy*mz]*(.5*(h[c]+h[c-sx])-mz*dy)
  }
  // Pairwise fluxes conserve liquid volume. Stop outside the model domain.
  for(let k=0;k<count;k++){
    let c=active[k]
    h[c]-=dt*((fluxX[c+1]-fluxX[c])*ix+(fluxZ[c+sx]-fluxZ[c])*iz)
    if(!isFinite(h[c])||h[c]<.65*dy||h[c]>=roof)return -1
  }
  return vmax
}
export function snapshot():void{
  for(let k=0;k<count;k++){
    let c=active[k];output[c]=f32(h[c])
    for(let j=1;j<=n[c];j++){
      let i=c+j*sy,o=sy+3*i
      output[o]=f32(.5*(u[i]+u[i+1]))
      output[o+1]=f32(.5*(v[i]+v[i+sy]))
      output[o+2]=f32(.5*(w[i]+w[i+sx]))
    }
  }
}
