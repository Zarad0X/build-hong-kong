"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/stanley_wedge.py -- src/landmarks/murray-house/close/stanley-wedge.js
Bevelled irregular sub-angular granite riprap cobble/slab block for Stanley Bay revetment
(fills mid-size & small interstitial courses tightly over the rubble embankment, matching 38.jpg).
Origin at center (0, 0, 0); unit footprint ~1.80 x 1.02 x 1.18 m.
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
bmesh.ops.create_cube(bm, size=2.4)

cuts = [
    (Vector((-0.20, 0.14, 0.96)), 0.48),
    (Vector((0.36, -0.18, 0.90)), 0.52),
    (Vector((0.04, 0.02, -0.99)), 0.46),
    (Vector((0.95, 0.16, 0.16)), 0.92),
    (Vector((-0.90, -0.30, 0.20)), 0.86),
    (Vector((0.12, -0.96, 0.22)), 0.60),
    (Vector((-0.14, 0.94, 0.28)), 0.64),
    (Vector((0.68, -0.54, 0.42)), 0.68),
    (Vector((-0.64, 0.50, 0.52)), 0.72),
    (Vector((0.38, 0.70, -0.52)), 0.72),
]

for n_raw, dist in cuts:
    n = n_raw.normalized()
    geom = list(bm.verts) + list(bm.edges) + list(bm.faces)
    res = bmesh.ops.bisect_plane(
        bm,
        geom=geom,
        plane_co=n * dist,
        plane_no=n,
        clear_outer=True,
        clear_inner=False,
    )
    cut_edges = [g for g in res["geom_cut"] if isinstance(g, bmesh.types.BMEdge)]
    if cut_edges:
        bmesh.ops.contextual_create(bm, geom=cut_edges)

bmesh.ops.bevel(
    bm,
    geom=list(bm.edges),
    offset=0.13,
    offset_type="OFFSET",
    segments=1,
    profile=0.5,
    affect="EDGES",
    clamp_overlap=True,
)
bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=0.05)
bmesh.ops.triangulate(bm, faces=list(bm.faces))

for v in bm.verts:
    p = v.co
    d = 0.04 * cos(p.x * 3.4 - p.z * 2.9) * sin(p.y * 3.6 + 0.5)
    v.co = p * (1.0 + d)

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
mesh = bpy.data.meshes.new("StanleyGraniteWedge")
bm.to_mesh(mesh)
bm.free()

for poly in mesh.polygons:
    poly.use_smooth = True

obj = bpy.data.objects.new("StanleyGraniteWedge", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.80

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "mhStanleyWedge",
    out_path,
    "Murray House & Blake Pier. Generated from studio/tools/murray-house/stanley_wedge.py",
    stable=True,
)
