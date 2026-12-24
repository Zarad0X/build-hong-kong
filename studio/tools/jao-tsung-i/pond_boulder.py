"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/pond_boulder.py -- src/landmarks/jao-tsung-i/close/pond-boulder.js
Smooth naturally water-worn ochre-tan granite garden boulder for the Lower Zone "Light and Shadow"
Lotus Reflecting Pond courtyard (天光雲影三石, verified on 03.jpg & 11.jpg).
Origin at flat-grounded resting base (0, 0, 0), approx 1.32 x 0.72 x 0.96 m (scaled cleanly per boulder).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin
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
    # Gentle rounded natural granite boulder contours (smooth water-worn, NOT sharp polyhedral facets!)
    n1 = 0.095 * sin(2.4 * x + 1.5 * y) * cos(2.1 * z - 0.6 * x)
    n2 = 0.055 * cos(3.8 * x - 3.2 * z + 1.8 * y)
    n3 = 0.025 * sin(5.6 * y + 4.4 * x)
    scale = 1.0 + n1 + n2 + n3
    bx = x * 0.66 * scale
    by = y * 0.48 * scale
    bz = (z * 0.39 + 0.31) * scale
    # Softly ground flat onto herringbone courtyard paving (z >= 0) with natural rounded base curve
    if bz < 0.0:
        bz = 0.0
    elif bz < 0.14:
        t = bz / 0.14
        bx *= 0.88 + 0.12 * t
        by *= 0.88 + 0.12 * t
    v.co = (bx, by, bz)

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
bm.to_mesh(mesh)
bm.free()

# Smooth normals throughout so boulder reads as a rounded natural granite stone (no faceted low-poly edges!)
mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))

obj = bpy.data.objects.new("JtiaBoulder", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 2.65

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "jtiaBoulder",
    out_path,
    "Jao Tsung-I Academy. Generated from studio/tools/jao-tsung-i/pond_boulder.py",
)
