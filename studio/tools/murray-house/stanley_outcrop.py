"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/stanley_outcrop.py -- src/landmarks/murray-house/close/stanley-outcrop.js
Massive angular coastal Hong Kong granite headland boulder concentrated at the rocky
headland point NE of Blake Pier's approach bridge (matching 2023-12-26 & 2021-02-28
photos: bold blocky angular granite joint planes, stepped fracture ledges & diagonal cleft).
Origin at center (0, 0, 0); unit footprint ~2.35 x 1.48 x 1.90 m.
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
bmesh.ops.create_cube(bm, size=2.9)

# Bold geological joint planes sculpting a large, unmistakably angular blocky headland granite boulder
cuts = [
    (Vector((0.14, -0.18, 0.97)), 0.72),     # broad pitched upper granite ledge
    (Vector((-0.28, 0.22, 0.93)), 0.76),     # secondary stepped top facet
    (Vector((0.0, 0.0, -1.0)), 0.64),        # seated base plane
    (Vector((0.92, 0.30, 0.22)), 1.06),      # tall seaward vertical joint face
    (Vector((-0.88, 0.38, 0.24)), 1.04),     # opposing steep cleavage wall
    (Vector((0.20, -0.94, 0.25)), 0.86),     # broad front cliff face
    (Vector((-0.24, 0.92, 0.32)), 0.88),     # rear fracture face
    (Vector((0.68, -0.60, 0.42)), 0.84),     # bold diagonal shoulder plane
    (Vector((-0.62, -0.58, 0.52)), 0.86),    # opposing corner cleft face
    (Vector((0.56, 0.64, 0.52)), 0.90),      # back-right stepped ledge
    (Vector((-0.64, 0.58, -0.48)), 0.94),    # undercut base cheek
    (Vector((0.52, -0.70, -0.48)), 0.92),    # lower toe facet
    (Vector((-0.18, -0.72, 0.67)), 0.82),    # dramatic oblique upper ridge break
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

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=0.08)
bmesh.ops.bevel(
    bm,
    geom=list(bm.edges),
    offset=0.055,
    offset_type="OFFSET",
    segments=1,
    profile=0.5,
    affect="EDGES",
    clamp_overlap=True,
)
bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=0.02)
# Single clean subdivision on faces + deterministic crag relief gives rugged split-rock micro-planes!
bmesh.ops.subdivide_edges(bm, edges=list(bm.edges), cuts=1, use_grid_fill=True)
bmesh.ops.triangulate(bm, faces=list(bm.faces))

for v in bm.verts:
    p = v.co
    # Natural oblique Hong Kong monzogranite fracture groove across upper rock face
    cleft_d = abs(p.x * 0.55 + p.y * 0.83 - 0.14)
    if p.z > -0.10 and cleft_d < 0.24:
        t = 1.0 - cleft_d / 0.24
        p.z -= 0.14 * (t * t)
    crag = (
        0.045 * sin(p.x * 3.5 - p.y * 2.4) * cos(p.z * 3.9 + p.x * 1.6)
        + 0.022 * cos(p.x * 7.2 + p.z * 5.9)
    )
    v.co = p * (1.0 + crag)

bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
mesh = bpy.data.meshes.new("StanleyGraniteOutcrop")
bm.to_mesh(mesh)
bm.free()

# Crisp angular fractured granite facets (zero smooth pebble look!)
for poly in mesh.polygons:
    poly.use_smooth = False

obj = bpy.data.objects.new("StanleyGraniteOutcrop", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.26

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
