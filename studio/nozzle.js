// Local +X is downstream. The normal component carries the prescribed flow.
// Slopes add transverse motion without reducing the specified axial discharge.
import {Euler,Vector3} from 'three'

export const nozzleNames={round:'圆口直流',duckbill:'鸭嘴扇流',diffuser:'喇叭扩散',swirl:'叶片旋流'}
export function preset(kind,model){
 if(kind==='duckbill')return {kind,width:model?.width??2.4,height:model?.height??.4,spread:25}
 if(kind==='diffuser')return {kind,spread:36}
 if(kind==='swirl')return {kind,angle:30}
}
export function matchesMesh(o){
 const m=o.nozzleMesh,n=o.nozzle
 return m&&n?.kind==='duckbill'&&n.width===m.width&&n.height===m.height
}
export const aperture=o=>o.nozzle?.kind==='duckbill'?[o.nozzle.width,o.nozzle.height]:[o.diameter,o.diameter]
export function area(o){
 const [w,h]=aperture(o)
 return w*h*(o.nozzle?.kind==='duckbill'?1:Math.PI/4)
}
export function checkNozzle(o){
 const n=o.nozzle
 if(!['pump','inlet'].includes(o.type)||o.spray)throw Error('喷口仅用于单个进水口或造流泵')
 if(n?.refine!==undefined&&![1,2,4,8].includes(n.refine))throw Error('局部加密倍率应为 1、2、4 或 8')
 if(!n||!preset(n.kind))throw Error('未知出水形态')
 const inRange=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max
 if(n.kind==='duckbill'&&![n.width,n.height].every(v=>inRange(v,.01,1000)))throw Error('鸭嘴净宽、净高应为 0.01～1000 cm')
 if(n.kind==='swirl'){
   if(!inRange(n.angle,-70,70))throw Error('旋流角应在 ±70° 以内')
 }else if(!inRange(n.spread,0,140))throw Error('全扩散角应为 0～140°')
}
export function axes(o){
 const e=new Euler(...o.rotation.map(v=>v*Math.PI/180),'YXZ')
 return [new Vector3(0,1,0).applyEuler(e).toArray(),new Vector3(0,0,1).applyEuler(e).toArray()]
}
// y,z are fractions of the aperture half-height and half-width.
export function slopes(n,y,z){
 const swirl=n.kind==='swirl'
 const scale=Math.tan((swirl?n.angle:n.spread/2)*Math.PI/180)
 if(n.kind==='duckbill')return [0,Math.max(-1,Math.min(1,z))*scale]
 const k=scale/Math.max(1,Math.hypot(y,z))
 return swirl?[-z*k,y*k]:[y*k,z*k]
}
const dot=(a,x,y,z)=>a[0]*x+a[1]*y+a[2]*z
export function profile(o,dir,step){
 const n=o.nozzle,flat=n.kind==='duckbill',[up,side]=axes(o)
 const [w,h]=aperture(o)
 // A finite support keeps sub-cell slits continuous at arbitrary rotations.
 const a=Math.max(w/2,step*1.06),b=Math.max(h/2,step*1.06)
 const depth=Math.max(Math.min(a,b)*.82,step*1.25)
 const edge=d=>Math.min(1,Math.max(0,.5+d/step))
 return {
   depth,area:flat?4*a*b:Math.PI*a*b,
   extent:dir.map((_,i)=>flat?(Math.abs(side[i])*w+Math.abs(up[i])*h)/2:Math.hypot(side[i],up[i])*w/2),
   sample(list,i,x,y,z,t){
     const axial=1-t*t/(1.45*depth*depth)
     if(axial<=0)return
     const u=dot(up,x,y,z),v=dot(side,x,y,z)
     const weight=axial*(flat?edge(b-Math.abs(u))*edge(a-Math.abs(v)):edge(a-Math.hypot(u,v)))
     if(weight<=0)return
     const [dy,dz]=slopes(n,u/b,v/a)
     list.push([i,weight,dir.map((d,k)=>d+dy*up[k]+dz*side[k])])
   }
 }
}

// Both fixed-level and coupled tanks use the same profile and source weights.
export function drive(p,Q,jets,source){
 const {o,active,dir,wid,r,depth}=p
 const sum=p.sum??active.reduce((a,b)=>a+b[1],0)
 const speed=Q/3.6/(p.jetArea??(Math.PI*wid*(o.spray?Math.max(.05,Math.min(wid,r)):wid)))
 const out=o.type==='outlet'
 let max=Math.abs(speed)
 for(const [i,wt,vector=dir] of active){
   if(o.type!=='pump')source(i,(out?-1:1)*Q/3.6*wt/sum)
   if(vector!==dir)max=Math.max(max,Math.abs(speed)*Math.hypot(...vector))
   const rate=wt*Math.abs(speed)/depth*(o.skimmer!=null?0:out?1.2:3)
   jets[4*i]+=rate
   for(let k=0;k<3;k++)jets[4*i+1+k]+=rate*vector[k]*speed
 }
 return max
}
