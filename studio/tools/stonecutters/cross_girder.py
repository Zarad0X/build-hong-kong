"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/cross_girder.py -- src/landmarks/stonecutters/close/cross-girder.js
Aerodynamic gusseted transverse steel cross-girder connecting the twin separated box decks
across the 14.3 m central air gap (spaced every 18 m along the 1,018 m main span).
Origin at center of cross-girder at road surface datum (Z = 0 -> road level, soffit Z = -3.88 m).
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

# Stations along Y (transverse across the 14.3 m air gap, -7.8 to +7.8 m so ends embed cleanly into inner box girder webs).
# Flared diagonal corner haunches/gussets sweep smoothly into the twin boxes as seen from underneath.
stations = [
    (-7.85, 1.72, 1.00),
    (-7.20, 1.65, 1.00),
    (-6.35, 1.32, 0.99),
    (-5.30, 1.04, 0.98),
    (-3.20, 1.00, 0.97),
    (0.00,  1.00, 0.96),
    (3.20,  1.00, 0.97),
    (5.30,  1.04, 0.98),
    (6.35,  1.32, 0.99),
    (7.20,  1.65, 1.00),
    (7.85,  1.72, 1.00),
]

# Streamlined hexagonal-trapezoidal wind-tunnel profile (x_half, z) at scale 1.0:
# Top plate slightly below road surface (-0.36 m), sharp aerodynamic side noses (-1.52 m),
# beveled under-soffit sweeping down to crisp flat bottom plate (-3.88 m).
base_profile = [
    (-1.35, -0.38),
    (1.35,  -0.38),
    (1.98,  -1.42),
    (1.98,  -1.64),
    (1.26,  -3.82),
    (1.08,  -3.88),
    (-1.08, -3.88),
    (-1.26, -3.82),
    (-1.98, -1.64),
    (-1.98, -1.42),
]

rings = []
for y, sx, sz in stations:
    ring = []
    for px, pz in base_profile:
        # Flare the width smoothly toward the box-girder junctions while keeping soffit aligned
        z_adj = -3.88 + (pz + 3.88) * sz
        ring.append(bm.verts.new((px * sx, y, z_adj)))
    rings.append(ring)

n = len(base_profile)
for k in range(len(rings) - 1):
    r0, r1 = rings[k], rings[k + 1]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r1[i], r1[j], r0[j]))
bm.faces.new(rings[0])
bm.faces.new(list(reversed(rings[-1])))

# Subtle longitudinal wind-spoiler / maintenance-rail flange ribs running underneath
for sx in (-0.92, 0.92):
    flange = bmesh.ops.create_cube(bm, size=1.0)["verts"]
    for v in flange:
        v.co.x = sx + v.co.x * 0.14
        v.co.y = v.co.y * 14.8
        v.co.z = -3.93 + v.co.z * 0.12

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("StonecuttersCrossGirder")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("StonecuttersCrossGirder", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("AerodynamicFacets", "EDGE_SPLIT")
edge_split.split_angle = math.radians(28.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeStonecuttersCrossGirder",
    sys.argv[sys.argv.index("--") + 1],
    "Stonecutters Bridge aerodynamic gusseted steel cross-girder (14.3 m span), Blender 5.2.6 LTS."
)
