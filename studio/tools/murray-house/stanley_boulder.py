"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/stanley_boulder.py -- src/landmarks/murray-house/close/stanley-boulder.js
Angular quarried Hong Kong granite riprap block for the Stanley Bay seawall & headland
(matching 2023-12-26 Stanley_Coast_near_Murray_House.jpg & 2021-02-28 photos: bold flat
cleavage faces and crisp angular rock ridges — NOT smooth rounded river pebbles).
Origin at center (0, 0, 0); unit footprint ~1.80 x 1.24 x 1.52 m.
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

# Deterministic granite quarry cleavage planes yielding crisp flat faces & angular ridges
cuts = [
    (Vector((0.09, -0.15, 0.98)), 0.60),     # pitched split top plane
    (Vector((-0.05, 0.06, -0.99)), 0.56),    # flat resting underside
    (Vector((0.94, 0.24, 0.22)), 0.86),      # steep right cleavage wall
    (Vector((-0.90, 0.35, 0.23)), 0.84),     # opposing left fracture cheek
    (Vector((0.18, -0.95, 0.24)), 0.74),     # broad seaward front face
    (Vector((-0.25, 0.92, 0.28)), 0.76),     # back quarry face
    (Vector((0.65, -0.58, 0.49)), 0.76),     # angular shoulder fracture
    (Vector((-0.58, -0.60, 0.54)), 0.80),    # opposing corner split
    (Vector((0.50, 0.68, 0.52)), 0.82),      # rear-right split facet
    (Vector((-0.62, 0.56, -0.50)), 0.85),    # undercut base fracture
    (Vector((0.46, -0.74, -0.48)), 0.84),    # lower front toe fracture
    (Vector((-0.78, -0.22, 0.58)), 0.82),    # secondary upper ridge fracture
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

# Clean tiny slivers, then add a very tight natural rock-edge micro-chamfer (stays unmistakably angular!)
bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=0.08)
bmesh.ops.bevel(
    bm,
    geom=list(bm.edges),
    offset=0.045,
    offset_type="OFFSET",
    segments=1,
    profile=0.5,
    affect="EDGES",
    clamp_overlap=True,
)
bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=0.02)
bmesh.ops.triangulate(bm, faces=list(bm.faces))

# Subtle rough granite fracture irregularity keeping flat polygonal rock faces crisp
for v in bm.verts:
    p = v.co
    d = 0.032 * sin(p.x * 3.7 + p.y * 2.8) * cos(p.z * 4.1 - p.x * 1.6)
    v.co = Vector((p.x * 1.06 * (1.0 + d), p.y * 0.96 * (1.0 + d), p.z * 0.94 * (1.0 + d)))

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
mesh = bpy.data.meshes.new("StanleyGraniteBlock")
bm.to_mesh(mesh)
bm.free()

# Flat-faceted angular rock normals (zero smooth pebble rounding!)
for poly in mesh.polygons:
    poly.use_smooth = False

obj = bpy.data.objects.new("StanleyGraniteBlock", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.24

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
