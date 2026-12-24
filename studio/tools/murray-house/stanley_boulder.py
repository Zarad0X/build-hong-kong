"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/stanley_boulder.py -- src/landmarks/murray-house/close/stanley-boulder.js
Natural sea-worn sub-angular Hong Kong granite coastal riprap boulder for Stanley Bay
(matching 2023-12-26 & 2026-01-06 photos: sturdy quarried monzogranite blocks whose sharp
cleavage ridges have been softly bevelled by coastal weathering — neither smooth uniform beans
nor razor-edged crystal shards).
Origin at center (0, 0, 0); unit footprint ~1.72 x 1.18 x 1.46 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()
bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1.08)

# Quarried monzogranite fracture planes flattening sides while keeping natural bevelled shoulders
fractures = [
    (Vector((0.08, -0.14, 0.98)), 0.54, 0.80),   # pitched quarried top face
    (Vector((-0.04, 0.06, -0.99)), 0.52, 0.90),  # resting base face
    (Vector((0.94, 0.24, 0.20)), 0.78, 0.78),    # right split cheek
    (Vector((-0.90, 0.34, 0.22)), 0.76, 0.78),   # steep left cleavage wall
    (Vector((0.18, -0.94, 0.24)), 0.68, 0.80),   # seaward front fracture
    (Vector((-0.24, 0.92, 0.26)), 0.70, 0.76),   # back fracture face
    (Vector((0.62, -0.58, 0.50)), 0.72, 0.72),   # diagonal bevel shoulder
    (Vector((-0.58, -0.58, 0.54)), 0.74, 0.72),  # opposing corner bevel
]

for v in bm.verts:
    p = Vector((v.co.x * 1.10, v.co.y * 0.92, v.co.z * 0.80))
    # Subtle natural coastal granite surface irregularity
    crag = (
        0.07 * sin(p.x * 3.3 + p.y * 2.5) * cos(p.z * 3.9 - p.x * 1.4)
        + 0.03 * cos(p.x * 6.8 - p.z * 5.7)
    )
    p *= (1.0 + crag)
    for n_raw, dist, strength in fractures:
        n = n_raw.normalized()
        proj = p.dot(n)
        if proj > dist:
            p -= n * (proj - dist) * strength
    v.co = p

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
mesh = bpy.data.meshes.new("StanleyGraniteBlock")
bm.to_mesh(mesh)
bm.free()

for poly in mesh.polygons:
    poly.use_smooth = True

obj = bpy.data.objects.new("StanleyGraniteBlock", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.76

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "mhStanleyBoulder",
    out_path,
    "Murray House & Blake Pier. Generated from studio/tools/murray-house/stanley_boulder.py",
    stable=True,
)
