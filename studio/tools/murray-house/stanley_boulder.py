"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/stanley_boulder.py -- src/landmarks/murray-house/close/stanley-boulder.js
Angular cleft Hong Kong coastal granite riprap armor boulder for the Stanley Bay seawall
revetment fronting Murray House and wrapping the landward foot of Blake Pier.
Origin at center (0, 0, 0); unit footprint ~2.0 x 1.3 x 1.7 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()
bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1.0)

# Sculpt natural cleft granite rock facets using deterministic angular cleavage planes
planes = [
    (Vector((0.0, 0.0, 1.0)), 0.64),     # broad slightly sloped top cleavage
    (Vector((0.0, 0.0, -1.0)), 0.56),    # stable resting bottom
    (Vector((0.92, 0.32, 0.22)).normalized(), 0.92),
    (Vector((-0.88, 0.42, 0.20)).normalized(), 0.95),
    (Vector((0.25, -0.94, 0.24)).normalized(), 0.78),
    (Vector((-0.30, 0.91, 0.28)).normalized(), 0.80),
    (Vector((0.65, -0.60, 0.46)).normalized(), 0.82),
    (Vector((-0.62, -0.58, 0.52)).normalized(), 0.84),
    (Vector((0.55, 0.65, -0.52)).normalized(), 0.88),
]

for v in bm.verts:
    # Subtle natural anisotropy (wider along X and Y than vertical Z in Blender)
    p = Vector((v.co.x * 1.12, v.co.y * 0.92, v.co.z * 0.76))
    # Deterministic micro-facet irregularity
    bump = 1.0 + 0.11 * sin(p.x * 4.3 + p.y * 2.7) * cos(p.z * 5.1 - p.x * 1.9)
    p *= bump
    # Clip smoothly against granite fracture planes for crisp natural quarry edges
    for n, d in planes:
        proj = p.dot(n)
        if proj > d:
            p -= n * (proj - d) * 0.82
    v.co = p

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
mesh = bpy.data.meshes.new("StanleyGraniteBoulder")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("StanleyGraniteBoulder", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.45

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "mhStanleyBoulder",
    out_path,
    "Murray House & Blake Pier. Generated from studio/tools/murray-house/stanley_boulder.py",
)
