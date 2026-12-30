// All arrays use physical units (cm, s). Interior flux is positive towards +k.
// At 2:1 transitions the four fine pressures are averaged at the coarse
// face centre. The same normal correction goes to each child face. This
// reproduces a linear pressure field without a spurious tangential term.
// It deliberately resolves only ONE normal pressure slope per coarse face.
export function pressure({cells,faces},pitch=1){
 const n=cells.length, m=faces.length
 const alloc=()=>new Float64Array(n)
 const lo=new Int32Array(m),hi=new Int32Array(m),weight=new Float64Array(m)
 const groups=new Map(),diag=alloc(),invVolume=alloc()
 cells.forEach(({h,volume},i)=>invVolume[i]=1/(volume??(pitch*h)**3))
 faces.forEach(({i,j,k,weight:w},f)=>{
   lo[f]=i;hi[f]=j;weight[f]=w*pitch
   const a=cells[i].h,b=cells[j].h
   if(a!==b){
     const key=(a>b?i:j)*6+2*k+Number(a>b)
     if(!groups.has(key))groups.set(key,[])
     groups.get(key).push(f)
   }
   // Positive diagonal of the ungrouped Laplacian for preconditioning.
   diag[i]+=weight[f];diag[j]+=weight[f]
 })
 // Isolated sealed cells have no pressure unknown or net source.
 for(let i=0;i<n;i++)if(!diag[i])diag[i]=1
 const blocks=Int32Array.from([...groups.values()].flat())
 for(const g of groups.values())if(g.length!==4)throw Error('Incomplete transition')
 const work=new Float64Array(m),p=alloc(),r=alloc(),d=alloc(),ad=alloc()
 function gradient(x,out){
   for(let f=0;f<m;f++)out[f]=weight[f]*(x[lo[f]]-x[hi[f]])
   for(let g=0;g<blocks.length;g+=4){
     const a=blocks[g],b=blocks[g+1],c=blocks[g+2],e=blocks[g+3]
     out[a]=out[b]=out[c]=out[e]=.25*(out[a]+out[b]+out[c]+out[e])
   }
 }
 function divergence(q,out){
   out.fill(0)
   for(let f=0;f<m;f++){out[lo[f]]+=q[f];out[hi[f]]-=q[f]}
 }
 // Solve D W D^T p = boundary - D q, using the previous potential
 // as an initial guess. W is symmetric positive semidefinite even at joins.
 function project(q,boundary,tol=1e-4){
   function residual(){
     divergence(q,r)
     let max=0
     for(let i=0;i<n;i++){
       r[i]=boundary[i]-r[i];max=Math.max(max,Math.abs(r[i])*invVolume[i])
     }
     return max
   }
   const before=residual()
   gradient(p,work);divergence(work,ad)
   let rz=0,err=0,iterations=0
   for(let i=0;i<n;i++){
     r[i]-=ad[i];d[i]=r[i]/diag[i];rz+=r[i]*d[i]
     err=Math.max(err,Math.abs(r[i])*invVolume[i])
   }
   while(err>tol&&iterations<500){
     gradient(d,work);divergence(work,ad)
     let denom=0
     for(let i=0;i<n;i++)denom+=d[i]*ad[i]
     const alpha=rz/denom
     let next=0
     err=0
     for(let i=0;i<n;i++){
       p[i]+=alpha*d[i];r[i]-=alpha*ad[i]
       next+=r[i]*r[i]/diag[i]
       err=Math.max(err,Math.abs(r[i])*invVolume[i])
     }
     const beta=next/rz
     for(let i=0;i<n;i++)d[i]=r[i]/diag[i]+beta*d[i]
     iterations++;rz=next
   }
   gradient(p,work)
   for(let f=0;f<m;f++)q[f]+=work[f]
   const after=residual()
   if(!(after<=tol*1.01))throw Error('Pressure solve did not converge: '+after)
   let sum=0
   for(let i=0;i<n;i++)sum+=(r[i]*invVolume[i])**2
   return {before,after,iterations,rms:Math.sqrt(sum/n)}
 }
 return {lo,hi,weight,invVolume,gradient,project,correction:work}
}
