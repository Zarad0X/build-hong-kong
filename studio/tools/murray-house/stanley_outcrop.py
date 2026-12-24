"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/stanley_outcrop.py -- src/landmarks/murray-house/close/stanley-outcrop.js
Massive sea-worn coastal Hong Kong monzogranite headland boulder for the rocky cape
jutting into Stanley Bay NE of Blake Pier's approach bridge (matching 2017-12-06 &
2023-12-26 photos: smooth wave-rounded shoulders, broad weathered granite domes,
and natural diagonal rock joint clefts).
Origin at center (0, 0, 0); unit footprint ~2.3 x 1.45 x 1.85 m.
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
bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.12)

# Softly flattened granite geological joint planes with natural rounded shoulder transition
fractures = [
    (Vector((0.12, -0.18, 0.97)), 0.70, 0.74),
    (Vector((0.0, 0.0, -1.0)), 0.64, 0.92),
    (Vector((0.92, 0.30, 0.24)), 0.96, 0.72),
    (Vector((-0.88, 0.40, 0.26)), 0.98, 0.72),
    (Vector((0.20, -0.94, 0.26)), 0.80, 0.74),
    (Vector((-0.24, 0.91, 0.34)), 0.82, 0.70),
    (Vector((0.68, -0.60, 0.42)), 0.78, 0.76),
    (Vector((-0.62, -0.58, 0.52)), 0.80, 0.72),
]

for v in bm.verts:
    p = Vector((v.co.x * 1.16, v.co.y * 0.90, v.co.z * 0.74))
    cleft_d = abs(p.x * 0.55 + p.y * 0.83 - 0.14)
    if p.z > -0.15 and cleft_d < 0.24:
        t = 1.0 - cleft_d / 0.24
        p.z -= 0.18 * (t * t)
    crag = (
        0.075 * sin(p.x * 3.5 - p.y * 2.3) * cos(p.z * 3.9 + p.x * 1.6)
        + 0.035 * cos(p.x * 7.2 + p.z * 5.9) * sin(p.y * 7.6)
    )
    p *= (1.0 + crag)
    for n_raw, dist, strength in fractures:
        n = n_raw.normalized()
        proj = p.dot(n)
        if proj > dist:
            p -= n * (proj - dist) * strength
    v.co = p

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
mesh = bpy.data.meshes.new("StanleyGraniteOutcrop")
bm.to_mesh(mesh)
bm.free()

for poly in mesh.polygons:
    poly.use_smooth = True

obj = bpy.data.objects.new("StanleyGraniteOutcrop", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.72

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "mhStanleyOutcrop",
    out_path,
    "Murray House & Blake Pier. Generated from studio/tools/murray-house/stanley_outcrop.py",
    stable=True,
)
