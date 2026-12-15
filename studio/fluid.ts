// cm and seconds. x + z*sx + y*sy, two ghost planes. Positive faces shared by neighbors.
type Field=StaticArray<f64>
let sx:i32=0,sy:i32=0,M:i32=0,K:i32=0,n:i32=0
let dx:f64=0,dy:f64=0,dz:f64=0,free:bool=false
let wet=new StaticArray<u8>(0),list=new StaticArray<i32>(0)
let src=new StaticArray<f64>(0),jets=new StaticArray<f64>(0),p=new StaticArray<f64>(0),diag=new StaticArray<f64>(0),rhs=new StaticArray<f64>(0)
let u=new StaticArray<f64>(0),q=new StaticArray<f64>(0),eta=new StaticArray<f64>(0),surface=new StaticArray<f64>(0)
let out=new StaticArray<f32>(0)
export function init(nx:i32,ny:i32,nz:i32,hx:f64,hy:f64,hz:f64,waves:bool):usize{
 sx=nx+2;sy=sx*(nz+2);M=sy*(ny+2);K=ny;dx=hx;dy=hy;dz=hz;free=waves
 wet=new StaticArray<u8>(M);list=new StaticArray<i32>(M)
 src=new StaticArray<f64>(M);jets=new StaticArray<f64>(4*M)
 p=new StaticArray<f64>(M);diag=new StaticArray<f64>(M);rhs=new StaticArray<f64>(M)
 u=new StaticArray<f64>(3*M);q=new StaticArray<f64>(3*M)
 eta=new StaticArray<f64>(sy);surface=new StaticArray<f64>(sy)
 out=new StaticArray<f32>(3*M+sy)
 return changetype<usize>(wet)
}
export function sourcePtr():usize{return changetype<usize>(src)}
export function jetPtr():usize{return changetype<usize>(jets)}
@inline function sq(x:f64):f64{return x*x}
// Preserve momentum on faces that remain wet; reset dry faces, pressure,
// and the porous stencil before rebuilding a moving wet-cell list.
export function remask():void{
 layers=0
 for(let i=0;i<M;i++){
   p[i]=0.
   for(let a=0;a<3;a++){
     const j=i+a*M,s=a==0?1:a==1?sy:sx
     if(!wet[i]||!wet[i-s]){u[j]=0.;q[j]=0.;out[3*i+a]=0.}
     if(porous)mob[j]=0.
   }
 }
 setup()
}
export function setup():usize{
 n=0
 for(let i=0;i<M;i++)if(wet[i]){
   list[n++]=i
   let d=f64(wet[i+1]+wet[i-1])/sq(dx)+f64(wet[i+sy]+wet[i-sy])/sq(dy)+f64(wet[i+sx]+wet[i-sx])/sq(dz)
   if(free&&i/sy==K)d+=2./sq(dy)
   diag[i]=d>0.?1./d:0.
 }
 return changetype<usize>(out)
}
@inline function mix(a:f64,b:f64,t:f64):f64{return a+t*(b-a)}
@inline function plane(j:i32,x:f64,z:f64):f64{return mix(mix(u[j],u[j+1],x),mix(u[j+sx],u[j+sx+1],x),z)}
@inline function adv(j:i32,x:f64,y:f64,z:f64):f64{
 x=max(-.99,min(.99,x));y=max(-.99,min(.99,y));z=max(-.99,min(.99,z))
 if(x<0.){x+=1;j--}
 if(y<0.){y+=1;j-=sy}
 if(z<0.){z+=1;j-=sx}
 return mix(plane(j,x,z),plane(j+sy,x,z),y)
}
// Backward Euler Darcy drag. Face mobility must also weight both pressure
// operators so incompressibility and the corrected velocities use the same flux.
let drag=new StaticArray<f64>(0),mob=new StaticArray<f64>(0),porous:bool=false
export function mediaPtr():usize{
 porous=true
 drag=new StaticArray<f64>(M);mob=new StaticArray<f64>(3*M)
 return changetype<usize>(drag)
}
function mobility(dt:f64,xx:f64,yy:f64,zz:f64):void{
 for(let t=0;t<=layers&&layers>1;t++)conduct[t]=0.
 for(let k=0;k<n;k++){
   const i=list[k]
   for(let a=0;a<3;a++){
     const j=i-(a==0?1:a==1?sy:sx)
     if(!wet[j])continue
     const w=1./(1.+.5*dt*(drag[i]+drag[j]))
     mob[i+a*M]=w
     if(layers>1&&levels[i]!=levels[j])conduct[min(levels[i],levels[j])]+=w*(a==0?xx:a==1?yy:zz)
   }
 }
 for(let k=0;k<n;k++){
   const i=list[k],y=i+M,z=y+M
   const d=xx*(mob[i]+mob[i+1])+yy*(mob[y]+mob[y+sy])+zz*(mob[z]+mob[z+sx])+(free&&i/sy==K?2.*yy:0.)
   diag[i]=d>0.?1./d:0.
 }
}
@inline function neighbors(i:i32,xx:f64,yy:f64,zz:f64):f64{
 if(!porous)return xx*(p[i+1]+p[i-1])+yy*(p[i+sy]+p[i-sy])+zz*(p[i+sx]+p[i-sx])
 const y=i+M,z=y+M
 return xx*(p[i+1]*mob[i+1]+p[i-1]*mob[i])+yy*(p[i+sy]*mob[y+sy]+p[i-sy]*mob[y])+zz*(p[i+sx]*mob[z+sx]+p[i-sx]*mob[z])
}
export function step(dt:f64,ax:f64,az:f64,alpha:f64,om:f64,radius:f64,iters:i32):f64{
 const ix=1./dx,iy=1./dy,iz=1./dz,xx=ix*ix,yy=iy*iy,zz=iz*iz
 if(porous)mobility(dt,xx,yy,zz)
 const decay=1.-.08*dt
 // Reference surface with normal-gradient-zero contact line. Uniform inertial
 // acceleration and centrifugal potential are absorbed into modified pressure.
 if(free)for(let l=0;l<sy;l++){
   const i=K*sy+l
   if(!wet[i])continue
   const x=(l%sx-.5*(sx-1))*dx,z=(l/sx-.5*(sy/sx-1))*dz
   const lap=((eta[l+1]-eta[l])*wet[i+1]+(eta[l-1]-eta[l])*wet[i-1])*xx+
     ((eta[l+sx]-eta[l])*wet[i+sx]+(eta[l-sx]-eta[l])*wet[i-sx])*zz
   surface[l]=981.*eta[l]-72.14*lap-((ax-alpha*radius)*x+az*z+.5*sq(om)*(x*x+z*z+2.*radius*z))
   q[i+sy+M]=u[i+sy+M]*decay
 }
 for(let k=0;k<n;k++){
   const i=list[k],x=i%sx,z=i%sy/sx
   for(let a=0;a<3;a++){
     const s=a==0?1:a==1?sy:sx
     if(!wet[i-s])continue
     const j=i+a*M,vx=a==0?u[j]:.25*(u[i]+u[i+1]+u[i-s]+u[i+1-s])
     const vy=a==1?u[j]:.25*(u[i+M]+u[i+M+sy]+u[i+M-s]+u[i+M+sy-s])
     const vz=a==2?u[j]:.25*(u[i+2*M]+u[i+2*M+sx]+u[i+2*M-s]+u[i+2*M+sx-s])
     let v=decay*adv(j,-vx*dt*ix,-vy*dt*iy,-vz*dt*iz)
     if(a==0)v+=dt*(-alpha*(z-.5*(sy/sx-1))*dz-2.*om*vz)
     if(a==2)v+=dt*(alpha*(x-.5*(sx-1))*dx+2.*om*vx)
     const rate=.5*(jets[4*i]+jets[4*(i-s)])
     if(rate>0.){
       const goal=.5*(jets[4*i+a+1]+jets[4*(i-s)+a+1])/rate
       v+=(goal-v)*min(.9,dt*rate)
     }
     q[j]=porous?v*mob[j]:v
   }
 }
 for(let k=0;k<n;k++){
   const i=list[k]
   rhs[i]=(src[i]-((q[i+1]-q[i])*ix+(q[i+M+sy]-q[i+M])*iy+(q[i+2*M+sx]-q[i+2*M])*iz))/dt
   if(free&&i/sy==K)rhs[i]+=2.*yy*surface[i%sy]
 }
 for(let iter=0;iter<iters;iter++){
   if(layers>1&&iter%6==0)coarseCorrect(xx,yy,zz)
   for(let k=0;k<n;k++){
     const i=list[(iter&1)?n-k-1:k]
     const value=diag[i]*(rhs[i]+neighbors(i,xx,yy,zz))
     p[i]+=1.72*(value-p[i])
   }
 }
 let vmax=0.,mean=0.,cnt=0.
 for(let k=0;k<n;k++){
   const i=list[k]
   if(wet[i-1])u[i]=q[i]-dt*(porous?mob[i]:1.)*ix*(p[i]-p[i-1])
   if(wet[i-sy])u[i+M]=q[i+M]-dt*(porous?mob[i+M]:1.)*iy*(p[i]-p[i-sy])
   if(wet[i-sx])u[i+2*M]=q[i+2*M]-dt*(porous?mob[i+2*M]:1.)*iz*(p[i]-p[i-sx])
   if(free&&i/sy==K){
     const j=i+M+sy
     u[j]=q[j]-2.*dt*iy*(surface[i%sy]-p[i])
     eta[i%sy]+=dt*u[j];mean+=eta[i%sy];cnt++
   }
   vmax=max(vmax,max(abs(u[i]),max(abs(u[i+M]),abs(u[i+2*M]))))
 }
 if(free&&cnt>0.)for(let l=0;l<sy;l++)if(wet[K*sy+l])eta[l]-=mean/cnt
 return vmax
}
export function read():f64{
 let error=0.
 for(let k=0;k<n;k++){
   const i=list[k]
   out[3*i]=f32(.5*(u[i]+u[i+1]))
   out[3*i+1]=f32(.5*(u[i+M]+u[i+M+sy]))
   out[3*i+2]=f32(.5*(u[i+2*M]+u[i+2*M+sx]))
   error+=sq((u[i+1]-u[i])/dx+(u[i+M+sy]-u[i+M])/dy+(u[i+2*M+sx]-u[i+2*M])/dz-src[i])
 }
 for(let l=0;l<sy;l++)out[3*M+l]=f32(eta[l])
 return n?Math.sqrt(error/n):0.
}
export function facePtr():usize{return changetype<usize>(u)}
// Aggregate pressure by shortest wet-path distance to a drain. Adjacent cells
// differ by at most one level, so the Galerkin coarse operator is tridiagonal.
// Solve for the low-frequency error using residuals, not prescribed face fluxes.
let levels=new StaticArray<i32>(0),conduct=new StaticArray<f64>(0),res=new StaticArray<f64>(0)
let layers:i32=0
export function coarseSetup(start:i32):void{
 layers=0
 if(start<=0||start>=M||!wet[start]||free)return
 const queue=new StaticArray<i32>(n)
 levels=new StaticArray<i32>(M)
 queue[0]=start;levels[start]=1
 let end=1
 for(let j=0;j<end;j++){
   const i=queue[j]
   for(let k=0;k<6;k++){
     const d=k<2?1:k<4?sx:sy,b=i+((k&1)?-d:d)
     if(wet[b]&&!levels[b]){levels[b]=levels[i]+1;queue[end++]=b}
   }
 }
 if(end!=n)return
 layers=levels[queue[end-1]]
 conduct=new StaticArray<f64>(layers+1);res=new StaticArray<f64>(layers+1)
 for(let j=0;j<n;j++){
   const i=list[j],t=levels[i]
   for(let k=0;k<3;k++){
     const d=k==0?1:k==1?sy:sx,b=levels[i+d]
     if(b&&b!=t)conduct[min(t,b)]+=1./sq(k==0?dx:k==1?dy:dz)
   }
 }
}
function coarseCorrect(xx:f64,yy:f64,zz:f64):void{
 for(let t=1;t<=layers;t++)res[t]=0.
 for(let j=0;j<n;j++){
   const i=list[j]
   res[levels[i]]+=rhs[i]+neighbors(i,xx,yy,zz)-p[i]/diag[i]
 }
 let sum=0.,correction=0.
 for(let t=1;t<=layers;t++){
   sum+=res[t];res[t]=correction
   if(t<layers)correction-=sum/conduct[t]
 }
 for(let j=0;j<n;j++){const i=list[j];p[i]+=res[levels[i]]}
}
