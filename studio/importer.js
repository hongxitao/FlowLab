import {STLLoader} from 'three/examples/jsm/loaders/STLLoader.js'
import {OBJLoader} from 'three/examples/jsm/loaders/OBJLoader.js'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as T from 'three'
export async function triangles(bytes,ext){
 let group
 if(ext==='stl')group=new T.Mesh(new STLLoader().parse(bytes))
 else if(ext==='obj')group=new OBJLoader().parse(new TextDecoder().decode(bytes))
 else if(ext==='glb'){
   const manager=new T.LoadingManager()
   manager.setURLModifier(s=>{if(!/^(blob:|data:)/.test(s))throw Error('只支持内嵌资源的 GLB');return s})
   group=(await new GLTFLoader(manager).parseAsync(bytes,'')).scene
 }else throw Error('支持项目 JSON、STL、OBJ、GLB')
 group.updateMatrixWorld(true)
 let vertices=[],bounds=new T.Box3(),v=new T.Vector3()
 group.traverse(m=>{
   if(!m.isMesh)return
   const p=m.geometry.attributes.position,idx=m.geometry.index
   if((idx?.count||p.count)*3+vertices.length>2700000)throw Error('请先将总面数简化到 30 万以内')
   for(let i=0;i<(idx?.count||p.count);i++){
     v.fromBufferAttribute(p,idx?idx.getX(i):i).applyMatrix4(m.matrixWorld)
     vertices.push(v.x,v.y,v.z);bounds.expandByPoint(v)
   }
 })
 if(!vertices.length)throw Error('模型中没有三角面')
 return {vertices,size:bounds.getSize(v).toArray().map(n=>Math.max(.0001,n))}
}
