# Export only the exterior reference assembly. The tube interior is rebuilt parametrically.
import bpy, json,sys
sc=bpy.context.scene
sc.frame_set(1)
out=[]
for obj in sc.objects:
    if obj.type!='MESH' or 'contents' in obj.name or obj.name.startswith(('Vial 01','01 rim','Label ')): continue
    m=obj.data
    m.calc_loop_triangles()
    coords=[]
    for tri in m.loop_triangles:
        for i in tri.vertices:
            v=obj.matrix_world@m.vertices[i].co
            coords.extend([round((v.x-55)/10,4),round((v.z-55.5)/10,4),round(-v.y/10,4)])
    out.append(dict(name=obj.name,vertices=coords,color=list(obj.active_material.diffuse_color[:3])))
json.dump(out,open(sys.argv[-1],'w'),separators=(',',':'))
