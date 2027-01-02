"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/tower_flank.py -- src/landmarks/ting-kau/close/tower-flank.js
Sculpted Flank Concrete Monoleg Tower of Ting Kau Bridge (reference height 173.30 mPD for Ting Kau Tower;
mounted at Ting Kau Tower at 1.0 scale and Tsing Yi Tower at 163.30/173.30 vertical scale).
Smooth continuous elliptical/cylindrical lower pier below deck (48-segment curve, zero flat facets
or vertical corner edges), matching 2007-04-20 Ting Kau Bridge 3.jpg & 2013-06-20 panoramio (127).jpg.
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

N_SEG = 48


def smooth_oval_ring(hx, hy, p=2.0, n_seg=N_SEG):
    pts = []
    inv_p = 2.0 / p
    for k in range(n_seg):
        a = (2.0 * math.pi * k) / n_seg
        ca, sa = math.cos(a), math.sin(a)
        x = math.copysign(hx * (abs(ca) ** inv_p), ca)
        y = math.copysign(hy * (abs(sa) ** inv_p), sa)
        pts.append((x, y))
    return pts


def add_loft(bm, sections, cap_bottom=True, cap_top=True):
    rings = []
    for z, hx, hy, p in sections:
        ring = [bm.verts.new((x, y, z)) for (x, y) in smooth_oval_ring(hx, hy, p)]
        rings.append(ring)
    n = len(rings[0])
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    if cap_bottom:
        bm.faces.new(list(reversed(rings[0])))
    if cap_top:
        bm.faces.new(rings[-1])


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

# 1. Smooth elliptical coastal foundation collar (Z = 0.0 to 5.6 m)
plinth = [
    (0.0, 6.45, 3.82, 2.0),
    (4.6, 6.40, 3.76, 2.0),
    (5.1, 6.20, 3.60, 2.0),
    (5.6, 6.12, 3.52, 2.0),
]
add_loft(bm, plinth, cap_bottom=True, cap_top=False)

# 2. Pure smooth elliptical lower pier below +42 mPD transverse anchor setback (Z = 5.6 to 42.8 m)
lower = [
    (5.6, 6.12, 3.52, 2.0),
    (18.0, 5.96, 3.42, 2.0),
    (31.0, 5.82, 3.34, 2.0),
    (40.8, 5.72, 3.26, 2.0),
    (41.8, 5.86, 3.38, 2.0),
    (42.5, 5.86, 3.38, 2.0),
    (42.56, 5.42, 2.66, 2.0),
]
add_loft(bm, lower, cap_bottom=False, cap_top=False)

# 3. Middle & upper concrete monoleg shaft (Z = 42.56 to 172.3 m)
def upper_dims(z):
    if z <= 79.5:
        t = (z - 42.56) / (79.5 - 42.56)
        hx = 5.42 + (5.15 - 5.42) * t
        hy = 2.66 + (2.36 - 2.66) * t
        p = 2.0
    elif z <= 145.0:
        t = (z - 79.5) / (145.0 - 79.5)
        hx = 5.15 + (3.85 - 5.15) * t
        hy = 2.36 + (2.26 - 2.36) * t
        p = 2.0 + 0.55 * t
    else:
        t = (z - 145.0) / (172.3 - 145.0)
        hx = 3.85 + (3.32 - 3.85) * t
        hy = 2.26 + (2.16 - 2.26) * t
        p = 2.55 + 0.15 * t
    return hx, hy, p


zs = [
    42.56, 54.0, 66.0, 79.5,
    92.0, 108.0, 125.0,
    144.2, 144.5, 144.9,
    154.0, 163.5, 171.3, 172.3
]
mid_upper = []
for z in zs:
    hx, hy, p = upper_dims(z)
    if abs(z - 144.5) < 0.05:
        hx -= 0.06
        hy -= 0.05
    mid_upper.append((z, hx, hy, p))
add_loft(bm, mid_upper, cap_bottom=False, cap_top=True)

# 4. Crown cap (Z = 172.3 to 173.30 m)
crown = [
    (172.3, 3.42, 2.24, 2.7),
    (172.88, 3.42, 2.24, 2.7),
    (173.30, 3.08, 2.02, 2.7),
]
add_loft(bm, crown, cap_bottom=True, cap_top=True)

# 5. Compact transverse lower tie-down anchor lugs at +42.3 mPD
for sy in (-1.0, 1.0):
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 0.88, sy * 3.16, 42.35, 0.58, 0.52, 1.05)

# 6. Access-door frame lintels on +/-X lower plinth & +42 mPD inspection landing
for sx in (-1.0, 1.0):
    add_box(bm, sx * 6.08, 0.0, 7.6, 0.28, 1.40, 0.24)
    add_box(bm, sx * 5.42, 0.0, 45.2, 0.26, 1.32, 0.22)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("TingKauFlankTower")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TingKauFlankTower", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispEdges", "EDGE_SPLIT")
edge_split.split_angle = math.radians(38.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeTingKauFlankTower",
    sys.argv[sys.argv.index("--") + 1],
    "Ting Kau Bridge smooth elliptical Flank Tower concrete monoleg (0..173.30 mPD ref), Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True
)
