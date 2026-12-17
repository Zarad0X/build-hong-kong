"""Blender -b --factory-startup -P studio/tools/k11-arch.py -- src/landmarks/k11/close/k11-arch.js
Produce one reusable bronze gallery rib. Metres, X along passage, Z up.
"""
import bpy, math, sys, json
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
# A rounded rectangular extrusion with rebated edges, flared at its feet.
profile=[(-.082,-.08),(.082,-.08),(.082,-.054),(.066,-.054),(.066,.052),
         (.082,.052),(.082,.08),(-.082,.08),(-.082,.052),(-.066,.052),
         (-.066,-.054),(-.082,-.054)]
arc=[(-1.335,0,0,1.29),(-1.335,.168,0,1.29),(-1.335,.204,0,1),(-1.335,2.18,0,1)]
for side in (-1,1):
    for j in range(10):
        t=(j/9+(side+1)/2)*math.pi/2
        arc.append((side*.735-.6*math.cos(t),2.36+.6*math.sin(t),t,1))
arc.extend([(1.335,y,math.pi,k) for y,k in [(2.18,1),(.204,1),(.168,1.29),(0,1.29)]])
points=[];faces=[];n=len(profile)
for y,z,t,k in arc:
    start=len(points)
    for j,(x,d) in enumerate(profile):
        points.append((x*k,y-d*math.cos(t)*k,z+d*math.sin(t)*k))
        if start:
            a=start+j;b=start+(j+1)%n
            faces.append([a-n,b-n,b,a])
faces.extend([list(range(n)),list(range(start,start+n))])
mesh=bpy.data.meshes.new('Gallery bronze profile')
mesh.from_pydata(points,[],faces)
obj=bpy.data.objects.new('Garden arch',mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active=obj
obj.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode='OBJECT')
bevel=obj.modifiers.new('Rounded reveals','BEVEL')
bevel.width=.004
bevel.segments=2
bevel.angle_limit=.45
bpy.ops.object.modifier_apply(modifier=bevel.name)
mesh=obj.data
mesh.calc_loop_triangles()
pos=[round(t*10000) for v in mesh.vertices for t in (v.co.x,v.co.z,-v.co.y)]
idx=[i for tri in mesh.loop_triangles for i in tri.vertices]
assert len(pos)%3==0 and max(idx)<len(pos)//3
text="""// LAAB gallery study. Generated from the project's Blender sweep, 0.1 mm units.
window.makeGardenRib=T=>{
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(POS,3));
  g.setIndex(IDX);
  g.scale(.0001,.0001,.0001);
  g.computeVertexNormals();return g;
};
"""
Path(sys.argv[sys.argv.index('--')+1]).write_text(text.replace("POS",str(pos).replace(" ","")).replace("IDX",str(idx).replace(" ","")))
print('vertices',len(pos)//3,'triangles',len(idx)//3)
