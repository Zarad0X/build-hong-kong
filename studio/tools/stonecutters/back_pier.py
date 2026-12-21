"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/back_pier.py -- src/landmarks/stonecutters/close/back-pier.js
Sculpted monolithic single-leg concrete back-span pier hammerhead & curved cantilevered
cross-beam supporting both separated back-span box girders.
Origin at center of pier head at deck soffit datum (Z = 0 -> deck soffit, extends down to Z = -12.0 m).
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


def chamfer_rect(hx, hy, c):
    c = min(c, hx * 0.45, hy * 0.45)
    return [
        (hx - c, -hy),
        (hx, -hy + c),
        (hx, hy - c),
        (hx - c, hy),
        (-hx + c, hy),
        (-hx, hy - c),
        (-hx, -hy + c),
        (-hx + c, -hy),
    ]


# 1. Sculpted monolithic upper pier neck flaring smoothly from chamfered shaft (Z = -12.0 m)
# into the curved underside of the concrete cross-beam (Z = -2.2 m).
neck_stations = [
    (-12.00, 2.75, 3.80, 0.72),
    (-9.20,  2.82, 4.10, 0.74),
    (-6.80,  2.95, 4.85, 0.78),
    (-4.80,  3.12, 6.20, 0.80),
    (-3.20,  3.25, 8.10, 0.78),
    (-1.80,  3.32, 9.80, 0.72),
]

rings = []
for z, hx, hy, ch in neck_stations:
    rings.append([bm.verts.new((x, y, z)) for (x, y) in chamfer_rect(hx, hy, ch)])

for k in range(len(rings) - 1):
    r0, r1 = rings[k], rings[k + 1]
    for i in range(8):
        j = (i + 1) % 8
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# 2. Monolithic cantilevered concrete hammerhead cross-beam spanning Y = -22.8..+22.8 m
# Haunched curved underside soffit tapering cleanly from deep center (-4.2 m) to slender wing tips (-1.45 m).
beam_ys = [
    (-22.8, 2.15, -1.45, 0.05),
    (-19.5, 2.45, -1.85, 0.05),
    (-15.5, 2.75, -2.42, 0.05),
    (-11.5, 3.00, -3.15, 0.05),
    (-7.2,  3.20, -3.85, 0.05),
    (0.0,   3.30, -4.10, 0.05),
    (7.2,   3.20, -3.85, 0.05),
    (11.5,  3.00, -3.15, 0.05),
    (15.5,  2.75, -2.42, 0.05),
    (19.5,  2.45, -1.85, 0.05),
    (22.8,  2.15, -1.45, 0.05),
]

beam_rings = []
for y, hx, z_bot, z_top in beam_ys:
    # Chamfered trapezoidal concrete cross-beam profile in X-Z
    hx_b = hx * 0.78
    z_ch = z_bot + 0.34
    ring = [
        bm.verts.new((-hx, y, z_top)),
        bm.verts.new((hx, y, z_top)),
        bm.verts.new((hx, y, z_ch)),
        bm.verts.new((hx_b, y, z_bot)),
        bm.verts.new((-hx_b, y, z_bot)),
        bm.verts.new((-hx, y, z_ch)),
    ]
    beam_rings.append(ring)

for k in range(len(beam_rings) - 1):
    r0, r1 = beam_rings[k], beam_rings[k + 1]
    for i in range(6):
        j = (i + 1) % 6
        bm.faces.new((r0[i], r1[i], r1[j], r0[j]))
bm.faces.new(beam_rings[0])
bm.faces.new(list(reversed(beam_rings[-1])))

# 3. Sculpted monolithic bearing seat pedestals under the two concrete box decks (Y = +/-16.2 m)
for side in (-1.0, 1.0):
    ped = bmesh.ops.create_cube(bm, size=1.0)["verts"]
    for v in ped:
        v.co.x = v.co.x * 4.4
        v.co.y = side * 16.2 + v.co.y * 8.4
        v.co.z = 0.20 + v.co.z * 0.50

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("StonecuttersBackPier")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("StonecuttersBackPier", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispChamfers", "EDGE_SPLIT")
edge_split.split_angle = math.radians(32.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeStonecuttersBackPier",
    sys.argv[sys.argv.index("--") + 1],
    "Stonecutters Bridge monolithic concrete back-span hammerhead pier cap, Blender 5.2.6 LTS."
)
