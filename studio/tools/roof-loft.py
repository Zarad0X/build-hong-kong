"""Loft the Wing's survey profiles into four reusable 33x33 control nets.
Blender -b --factory-startup -P studio/tools/roof-loft.py -- src/landmarks/hkcec/close/hkcec-roofs.js
"""
import bpy,sys,json,subprocess,math
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
out=Path(sys.argv[-1])
source=(out.parent.parent if out.parent.name=='close' else out.parent).joinpath('hkcec.js').read_text()
profiles=source[source.index('  function spline('):source.index('  function shell(')]
# Sample the same stations used at distance. Do not maintain a second plan.
js='const vec=(x,y,z)=>[x,-z,y];\n'+profiles+"""
const nets=[(u,t)=>outer(-1,1-u,t),(u,t)=>outer(1,u,t),upper,hood].map(
  f=>Array.from({length:33*33},(_,i)=>f((i%33)/32,Math.floor(i/33)/32)));
console.log(JSON.stringify(nets));
"""
nets=json.loads(subprocess.check_output(['node','-e',js]))
faces=[(i,i+33,i+34,i+1) for i in range(1089) if i%33<32 and i//33<32]
results=[]
for num,points in enumerate(nets):
    mesh=bpy.data.meshes.new('sheet')
    mesh.from_pydata(points,[],faces)
    sheet=bpy.data.objects.new(['East','West','Rear','Forehead'][num],mesh)
    bpy.context.collection.objects.link(sheet)
    inner=sheet.vertex_groups.new(name='inside')
    for i,v in enumerate(mesh.vertices):
        u,t=(i%33)/32,(i//33)/32
        if 0<u<1 and 0<t<1: inner.add([i],.65,'REPLACE')
        # Camber along the central raised spine, rolled-down aluminium eaves.
        edge=min(u,1-u)
        if num>=2:
            v.co.z+=.36*math.exp(-((u-.5)/.058)**2)*math.sin(math.pi*t)
        v.co.z-=.168*math.exp(-edge*61)*math.sin(math.pi*t)
    sm=sheet.modifiers.new('Fair internal stations','SMOOTH')
    sm.factor=.57; sm.iterations=2; sm.vertex_group=inner.name
    sm.use_x=False;sm.use_y=False
    surface=sheet.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
    delta=[round((v.co.z-points[i][2])*1000) for i,v in enumerate(surface.vertices)]
    print(sheet.name,len(delta),min(delta),max(delta))
    results.append(delta)
out.write_text("""// Blender-faired height corrections in millimetres. See studio/tools/roof-loft.py.
window.makeWingSurface=function(index,profile){
  const dz=%s[index];
  function cubic(a,b,c,d,f){
    return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)));
  }
  return (u,t)=>{
    const p=profile(u,t),x=32*u,y=32*t,i=Math.floor(x),j=Math.floor(y);
    const bound=k=>Math.max(0,Math.min(32,k));
    const row=r=>{
      const at=k=>dz[bound(r)*33+bound(k)];
      return cubic(at(i-1),at(i),at(i+1),at(i+2),x-i);
    };
    p.y+=.001*cubic(row(j-1),row(j),row(j+1),row(j+2),y-j);
    return p;
  };
};
"""%json.dumps(results,separators=(',',':')))
