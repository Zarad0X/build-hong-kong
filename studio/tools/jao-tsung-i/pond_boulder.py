"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/pond_boulder.py -- src/landmarks/jao-tsung-i/close/pond-boulder.js
Sculptural natural ochre-tan weathered garden boulder for the Lower Zone "Light and Shadow"
Lotus Reflecting Pond courtyard (天光雲影三石).
Origin at flat-grounded resting base (0, 0, 0), approx 1.52 x 0.86 x 1.10 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
mesh = bpy.data.meshes.new("JtiaBoulder")
bm = bmesh.new()
bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.0)

for v in bm.verts:
    x, y, z = v.co.x, v.co.y, v.co.z
    # Stratified angular Hong Kong granite/sandstone boulder displacement
    n1 = 0.14 * sin(3.1 * x + 1.7 * y) * cos(2.6 * z - 0.8 * x)
    n2 = 0.09 * cos(5.3 * x - 4.1 * z + 2.2 * y)
    n3 = 0.05 * sin(8.2 * y + 6.4 * x)
    # Angular bevelled ridge along upper shoulder
    ridge = 0.10 * max(0.0, z * 0.6 + x * 0.4)
    scale = 1.0 + n1 + n2 + n3 + ridge
    # Stretch into organic low resting rock (u=x, d=-y, height=z in Blender Z-up!)
    bx = x * 0.76 * scale
    by = y * 0.56 * scale
    bz = (z * 0.48 + 0.36) * scale
    # Ground flat cleanly onto courtyard paving (z >= 0) with natural slight undercut skirt
    if bz < 0.0:
        bz = 0.0
    elif bz < 0.12:
        bx *= 0.94 + 0.5 * bz
        by *= 0.94 + 0.5 * bz
    v.co = (bx, by, bz)

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("JtiaBoulder", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.72

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "jtiaBoulder",
    out_path,
    "Jao Tsung-I Academy. Generated from studio/tools/jao-tsung-i/pond_boulder.py",
)
