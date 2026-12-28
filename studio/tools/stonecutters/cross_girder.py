"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/cross_girder.py -- src/landmarks/stonecutters/close/cross-girder.js
Flush streamlined transverse steel cross-girder connecting the twin separated box decks across the
14.3 m central air gap (ref: 07.jpg — deep slate blue-grey steel, flat soffit strictly flush with
twin box undersides at Z = -3.90 m, slim mid-span width preserving clean square ventilation openings,
crisp linear 45-degree corner haunches extending into |y| = 12.6 m inside both twin box soffits so
there are zero hanging ends or protruding dog-bone lumps).
Origin at center of cross-girder at road surface datum (Z = 0 -> road level, soffit Z = -3.90 m).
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

bm = bmesh.new()

# Stations along Y (transverse across the 14.3 m gap and extending cleanly into both twin box
# soffits |y| in [11.9, 20.6] at Z = -3.90 m so zero ends hang below the sloped inner webs!).
# Crisp 45-degree trapezoidal corner haunches from |y| = 5.35 m to 7.45 m match refs/07.jpg.
stations = [
    (-12.60, 1.78),
    (-7.45,  1.72),
    (-6.35,  1.34),
    (-5.35,  1.00),
    (0.00,   1.00),
    (5.35,   1.00),
    (6.35,   1.34),
    (7.45,   1.72),
    (12.60,  1.78),
]

# Sleek streamlined wind-tunnel cross-section (x_half, z) at scale 1.0:
# Slim 1.70 m mid-span soffit (x_half = 0.85 m) keeps ventilation slots cleanly square (ref: 07.jpg),
# flat bottom strictly at Z = -3.90 m flush with twin box undersides, top strictly at Z = -1.32 m
# below the inner fairing lip (-1.26 m) so nothing pokes above the deck!
base_profile = [
    (-0.78, -1.32),
    (0.78,  -1.32),
    (1.04,  -2.20),
    (1.04,  -2.46),
    (0.85,  -3.90),
    (-0.85, -3.90),
    (-1.04, -2.46),
    (-1.04, -2.20),
]

rings = []
for y, sx in stations:
    ring = [bm.verts.new((px * sx, y, pz)) for (px, pz) in base_profile]
    rings.append(ring)

n = len(base_profile)
for k in range(len(rings) - 1):
    r0, r1 = rings[k], rings[k + 1]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r1[i], r1[j], r0[j]))
bm.faces.new(rings[0])
bm.faces.new(list(reversed(rings[-1])))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("StonecuttersCrossGirder")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("StonecuttersCrossGirder", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispHaunches", "EDGE_SPLIT")
edge_split.split_angle = math.radians(28.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeStonecuttersCrossGirder",
    sys.argv[sys.argv.index("--") + 1],
    "Stonecutters Bridge flush streamlined steel cross-girder (spans into |y|=12.6 m, soffit -3.90 m), Blender 5.2.6 LTS.",
    stable=True,
)
