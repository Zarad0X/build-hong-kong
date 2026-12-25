"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/stanley_wedge.py -- src/landmarks/murray-house/close/stanley-wedge.js
Angular split granite wedge/rubble block for the Stanley Bay seawall & inner riprap slope
(matching 2023-12-26 & 2021-02-28 photos: crisp fractured granite stones behind the larger
headland boulders — NOT smooth pebbles).
Origin at center (0, 0, 0); unit footprint ~1.88 x 1.04 x 1.22 m.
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
bmesh.ops.create_cube(bm, size=2.5)

cuts = [
    (Vector((-0.22, 0.14, 0.96)), 0.50),
    (Vector((0.38, -0.20, 0.90)), 0.54),
    (Vector((0.04, 0.02, -0.99)), 0.48),
    (Vector((0.96, 0.18, 0.16)), 0.96),
    (Vector((-0.92, -0.32, 0.20)), 0.90),
    (Vector((0.12, -0.96, 0.22)), 0.62),
    (Vector((-0.14, 0.94, 0.28)), 0.66),
    (Vector((0.70, -0.56, 0.40)), 0.70),
    (Vector((-0.66, 0.50, 0.52)), 0.74),
    (Vector((0.38, 0.72, -0.52)), 0.74),
    (Vector((-0.34, -0.78, 0.52)), 0.76),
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

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=0.07)
bmesh.ops.bevel(
    bm,
    geom=list(bm.edges),
    offset=0.038,
    offset_type="OFFSET",
    segments=1,
    profile=0.5,
    affect="EDGES",
    clamp_overlap=True,
)
bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=0.02)
bmesh.ops.triangulate(bm, faces=list(bm.faces))

for v in bm.verts:
    p = v.co
    d = 0.03 * cos(p.x * 3.8 - p.z * 3.1) * sin(p.y * 3.9 + 0.4)
    v.co = p * (1.0 + d)

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
mesh = bpy.data.meshes.new("StanleyGraniteWedge")
bm.to_mesh(mesh)
bm.free()

for poly in mesh.polygons:
    poly.use_smooth = False

obj = bpy.data.objects.new("StanleyGraniteWedge", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.24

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
