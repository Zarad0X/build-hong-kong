"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/deck_cross_girder.py -- src/landmarks/ting-kau/close/deck-cross-girder.js
Sculpted golden-yellow steel I-section main cross-girder with end haunches, web stiffeners, and
stay-cable inner/outer anchor gusset brackets spanning across the 5.2 m central air gap every 13.5 m.
Ref: File:Ting Kau Bridge 201811.jpg & File:Ting Kau Bridge 3.jpg.
Origin (0,0,0) = bridge centerline at top-of-roadway deck elevation (Z = 0 down to -1.78 m).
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

# 1. Main central air-gap steel I-girder connecting the two separated decks (Y = -2.75 to +2.75 m)
# Top flange (Z = -0.34), bottom flange (Z = -1.72), central web, and transverse vertical stiffeners!
# Clearly visible in File:Ting Kau Bridge 201811.jpg (bright yellow steel I-beam crossing the 5.2 m gap!)
add_box(bm, 0.0, 0.0, -0.36, 0.62, 5.56, 0.14)  # Top flange
add_box(bm, 0.0, 0.0, -1.70, 0.62, 5.56, 0.14)  # Bottom flange
add_box(bm, 0.0, 0.0, -1.03, 0.16, 5.48, 1.24)  # Central vertical web
for y_stiff in (-2.2, -1.1, 0.0, 1.1, 2.2):
    add_box(bm, 0.0, y_stiff, -1.03, 0.58, 0.10, 1.24)

# 2. Twin tapered haunch brackets at the inner faces of both yellow longitudinal edge girders (Y = +/-2.55 m)
for sy in (-1.0, 1.0):
    # Inner cable-anchor triangular gusset saddle sticking up slightly above the yellow edge girder
    # (Ref: File:Ting Kau Bridge 201811.jpg shows yellow trapezoidal cable anchor pedestals!)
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
        # External vertical stiffener flange on edge girder web directly beneath each stay anchor
        add_box(bm, 0.0, (y0 + y1) * 0.5, -1.03, 0.42, 0.44, 1.48)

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
    "Ting Kau Bridge sculpted yellow central air-gap I-cross-girder & stay anchor saddles, Blender 5.2.6 LTS, 0.1 mm units."
)
