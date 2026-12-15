import assert from 'node:assert/strict'
import * as T from 'three'
import {cutCells,columnField,drawPlane} from './planes.js'
import {grid} from './grid.js'
import {edit} from './model.js'
import {inspectProject} from './diagnostics.js'
const check=(a,b,tol=1e-4)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b)
const box=edit(null,{template:'blank',domain:{size:[16,16,16],level:16},settings:{resolution:16}})
const meta=grid(box),{g}=meta
const base={axis:'y',yaw:45,tilt:0,at:50,length:1,density:16,heat:'none'}
function section(options){return cutCells(meta,{...base,...options})}
function area({positions:a,frame}){
 let sum=0
 const v=i=>new T.Vector3().fromArray(a,i)
 for(let i=0;i<a.length;i+=9){
   const p=v(i),q=v(i+3),r=v(i+6)
   for(const x of [p,q,r])check(frame.plane.distanceToPoint(x),0)
   sum+=q.sub(p).cross(r.sub(p)).length()/2
 }
 return sum
}
for(const axis of ['x','y','z'])for(const at of [0,50,100]){
 const c=section({axis,at})
 check(area(c),256);assert.equal(c.cells.length,256)
}
const diag=section({axis:'free'})
check(area(diag),256*Math.SQRT2,.002)
check(area(section({axis:'free',tilt:Math.asin(1/Math.sqrt(3))*180/Math.PI})),192*Math.sqrt(3),.002)
const d=new Float32Array(3*g.M)
const avg=section({axis:'average'})
for(const {ids} of avg.cells)for(let j=0;j<ids.length;j++)d.set([j<8?-.5:1.5,0,0],3*ids[j])
const col=columnField(avg,g,d)
check(col[avg.cells[0].index*4],.5)
check(col[avg.cells[0].index*4+2],1)
check(col[avg.cells[0].index*4+3],.5)
const group=new T.Group()
function arrows(layout){group.clear();return drawPlane(group,layout,meta,d,2,[],base,true)}
assert.equal(arrows(avg),256)
assert.equal(arrows(section({axis:'x'})),0)
assert.ok(arrows(diag)>0)
const p=group.children[1].geometry.attributes.position
for(let i=0;i<p.count;i++)check(diag.frame.plane.distanceToPoint(new T.Vector3().fromBufferAttribute(p,i)),0)
for(const {ids} of avg.cells)for(let j=0;j<ids.length;j++)d.set([j<8?-1:1,0,0],3*ids[j])
assert.equal(arrows(avg),0)
for(const i of avg.cells[0].ids)meta.wet[i]=0
assert.equal(section({axis:'average'}).cells.length,255)
check(area(section({axis:'y'})),255)
const project=plane=>inspectProject({...box,ui:{display:'vectors',plane}}).report.status
assert.equal(project({...base,axis:'free'}),'ok')
for(const bad of [{axis:'bad'},{tilt:92},{density:0},{at:-1},{length:100}])assert.notEqual(project(bad),'ok')
console.log('Wet-plane intersections, depth means, projected arrows, schema passed.')
