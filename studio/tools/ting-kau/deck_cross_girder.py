"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/deck_cross_girder.py -- src/landmarks/ting-kau/close/deck-cross-girder.js
Sculpted golden-yellow steel I-section main cross-girder with deep proud bottom flange, web stiffeners,
and stay-cable inner/outer anchor gusset brackets spanning across the 5.2 m central air gap every 13.5 m.
Ref: File:Ting Kau Bridge 201811.jpg, File:Ting Kau Bridge 3.jpg & File:Bridge - panoramio (127).jpg (2013-06-20).
Origin (0,0,0) = bridge centerline at top-of-roadway deck elevation (Z = 0 down to -1.86 m).
Metres, Blender X along bridge, Y transverse (-Z in Three.js), Z up (+Y in Three.js).
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_box(bm, cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    vs = [
        bm.verts.new((cx - hx, cy - hy, cz - hz)),
        bm.verts.new((cx + hx, cy - hy, cz - hz)),
        bm.verts.new((cx + hx, cy + hy, cz - hz)),
        bm.verts.new((cx - hx, cy + hy, cz - hz)),
        bm.verts.new((cx - hx, cy - hy, cz + hz)),
        bm.verts.new((cx + hx, cy - hy, cz + hz)),
        bm.verts.new((cx + hx, cy + hy, cz + hz)),
        bm.verts.new((cx - hx, cy + hy, cz + hz)),
    ]
    for f in [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (3, 0, 4, 7)]:
        bm.faces.new([vs[i] for i in f])


bm = bmesh.new()

# 1. Prominent golden-yellow central air-gap steel I-girder connecting the two separated decks (Y = -2.85 to +2.85 m)
# Bottom flange sits cleanly proud at Z = -1.78..-1.86 m against the near-black deck underside so every girder
# pops crisply one-by-one from below (ref: 2013-06-20 Bridge - panoramio (127).jpg!).
add_box(bm, 0.0, 0.0, -0.36, 0.72, 5.70, 0.14)  # Top flange
add_box(bm, 0.0, 0.0, -1.78, 0.80, 5.70, 0.16)  # Bold wide bottom flange visible cleanly from below
add_box(bm, 0.0, 0.0, -1.07, 0.22, 5.60, 1.32)  # Central vertical steel web
for y_stiff in (-2.2, -1.1, 0.0, 1.1, 2.2):
    add_box(bm, 0.0, y_stiff, -1.07, 0.72, 0.12, 1.32)

# 2. Twin tapered haunch brackets & stay-cable anchor saddles on inner/outer yellow longitudinal girders
for sy in (-1.0, 1.0):
    pts_xz = [
        (-0.85, -0.35),
        (0.85, -0.35),
        (0.55, +0.92),
        (-0.55, +0.92),
    ]
    for (y_edge, y_in) in ((sy * 2.38, sy * 2.82), (sy * 20.18, sy * 20.66)):
        y0, y1 = (y_edge, y_in) if y_edge < y_in else (y_in, y_edge)
        v0 = [bm.verts.new((x, y0, z)) for (x, z) in pts_xz]
        v1 = [bm.verts.new((x, y1, z)) for (x, z) in pts_xz]
        for i in range(4):
            j = (i + 1) % 4
            bm.faces.new((v0[i], v1[i], v1[j], v0[j]))
        bm.faces.new(list(reversed(v0)))
        bm.faces.new(v1)
        add_box(bm, 0.0, (y0 + y1) * 0.5, -1.07, 0.44, 0.44, 1.56)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("TingKauDeckCrossGirder")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TingKauDeckCrossGirder", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispEdges", "EDGE_SPLIT")
edge_split.split_angle = math.radians(34.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeTingKauDeckCrossGirder",
    sys.argv[sys.argv.index("--") + 1],
    "Ting Kau Bridge sculpted yellow central air-gap I-cross-girder & stay anchor saddles, Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True
)
