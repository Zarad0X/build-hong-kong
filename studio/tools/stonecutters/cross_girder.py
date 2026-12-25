"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/cross_girder.py -- src/landmarks/stonecutters/close/cross-girder.js
Flush trapezoidal-haunched transverse steel cross-girder connecting the twin separated box decks
across the 14.3 m central air gap (ref: 07.jpg — matte dark charcoal steel, flat soffit flush
with twin box undersides at Z = -3.90 m, crisp linear trapezoidal flared corner haunches).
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

# Stations along Y (transverse across the 14.3 m central gap, -7.85..+7.85 m embedding cleanly into inner box webs).
# Crisp straight 45-degree trapezoidal corner haunches from |y| = 4.85 m to 7.20 m (ref: 07.jpg!),
# completely flush flat soffit at Z = -3.90 m (zero downward dog-bone bulge!).
stations = [
    (-7.85, 2.05),
    (-7.18, 1.98),
    (-6.05, 1.48),
    (-4.85, 1.00),
    (0.00,  1.00),
    (4.85,  1.00),
    (6.05,  1.48),
    (7.18,  1.98),
    (7.85,  2.05),
]

# Crisp trapezoidal wind-tunnel cross-section (x_half, z) at scale 1.0:
# Flat bottom soffit strictly at Z = -3.90 m flush with twin box soffits; crisp chamfered aerodynamic flanks.
base_profile = [
    (-1.18, -0.52),
    (1.18,  -0.52),
    (1.62,  -1.48),
    (1.62,  -1.72),
    (1.24,  -3.90),
    (-1.24, -3.90),
    (-1.62, -1.72),
    (-1.62, -1.48),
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
    "Stonecutters Bridge flush trapezoidal-haunched steel cross-girder (14.3 m span, soffit -3.90 m), Blender 5.2.6 LTS.",
    stable=True,
)
