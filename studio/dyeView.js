import * as T from 'three'

// The camera is orthographic. Intersect the viewing ray with both sides of
// the domain, so the same depth slider works from the front, side and top.
export function dyePoint(ray,g,percent){
 const bounds=new T.Box3(new T.Vector3(),new T.Vector3(g.l,g.level,g.w))
 const near=ray.intersectBox(bounds,new T.Vector3())
 if(!near)return null
 const reverse=new T.Ray(near.clone().addScaledVector(ray.direction,2*bounds.max.length()),ray.direction.clone().negate())
 const far=reverse.intersectBox(bounds,new T.Vector3())
 if(!far)return null
 return near.lerp(far,T.MathUtils.clamp(percent/100,.0001,.9999)).toArray()
}

// Back-to-front slabs on the dominant viewing axis. Hardware interpolation
// smooths the concentration field, while the depth buffer clips opaque solids.
export function dyeVolume(scene,g){
 const {nx,ny,nz,sx,step}=g,counts=[nx,ny,nz]
 const tex=new T.Data3DTexture(null,sx,nz+2,ny+2)
 tex.format=T.RGFormat;tex.minFilter=tex.magFilter=T.LinearFilter
 const geo=new T.InstancedBufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,1,0,0,1,1,0,0,1,0],3))
 geo.setIndex([0,1,2,0,2,3])
 const uniforms={
   dye:{value:tex},extent:{value:new T.Vector3(g.l,g.level,g.w)},
   low:{value:new T.Vector3()},high:{value:new T.Vector3()},
   dims:{value:new T.Vector3(...counts)},axis:{value:0},forward:{value:true},
   opacityScale:{value:1}
 }
 const material=new T.ShaderMaterial({
   uniforms,transparent:true,side:T.DoubleSide,depthWrite:false,
   vertexShader:`
    uniform vec3 dims,extent,low,high;
    uniform int axis;
    uniform bool forward;
    varying vec3 uvw;
    void main(){
      float d=(float(gl_InstanceID)+0.5)/(high[axis]-low[axis]);
      if(!forward)d=1.0-d;
      vec3 q=axis==0?vec3(d,position.xy):axis==1?vec3(position.x,d,position.y):vec3(position.xy,d);
      q=mix(low,high,q)/dims;
      uvw=((q*dims+1.0)/(dims+2.0)).xzy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(q*extent,1.0);
    }`,
   fragmentShader:`
    uniform highp sampler3D dye;
    uniform float opacityScale;
    varying vec3 uvw;
    void main(){
      vec2 c=texture(dye,uvw).rg;
      float amount=c.x+c.y;
      if(amount<0.002)discard;
      vec3 color=mix(vec3(.12,.85,.13),vec3(.98,.13,.21),c.y/amount);
      gl_FragColor=vec4(color,1.0-exp(-amount*opacityScale));
    }`
 })
 material.forceSinglePass=true
 const mesh=new T.Mesh(geo,material)
 mesh.frustumCulled=false;mesh.renderOrder=3
 scene.add(mesh)
 const direction=new T.Vector3()
 return {
   update(pixels){
     tex.image.data=pixels;tex.needsUpdate=true
     // Submit only slabs within the visible plume, with a one-cell
     // interpolation margin. A fresh drop covers very little of a long tank.
     const lo=uniforms.low.value,hi=uniforms.high.value
     lo.set(...counts);hi.set(0,0,0)
     for(let i=0;i<g.M;i++){
       if(!(pixels[2*i]||pixels[2*i+1]))continue
       const x=i%sx,y=Math.floor(i/g.sy),z=Math.floor(i%g.sy/sx)
       lo.x=Math.min(lo.x,x-2);lo.y=Math.min(lo.y,y-2);lo.z=Math.min(lo.z,z-2)
       hi.x=Math.max(hi.x,x+1);hi.y=Math.max(hi.y,y+1);hi.z=Math.max(hi.z,z+1)
     }
     lo.clampScalar(0,Infinity);hi.min(uniforms.dims.value)
   },
   orient(camera,show){
     mesh.visible=show&&uniforms.high.value.x>0
     if(!mesh.visible)return
     camera.getWorldDirection(direction)
     const v=direction.toArray().map(Math.abs)
     const a=v.indexOf(Math.max(...v))
     geo.instanceCount=uniforms.high.value.getComponent(a)-uniforms.low.value.getComponent(a)
     uniforms.axis.value=a;uniforms.forward.value=direction.getComponent(a)<0
     uniforms.opacityScale.value=1.25*step[a]/(Math.max(...step)*v[a])
   },
   dispose(){scene.remove(mesh);geo.dispose();material.dispose();tex.dispose()}
 }
}
