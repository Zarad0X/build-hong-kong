"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/tower_flank.py -- src/landmarks/ting-kau/close/tower-flank.js
Sculpted Flank Concrete Monoleg Tower of Ting Kau Bridge (reference height 173.30 mPD for Ting Kau Tower;
mounted at Ting Kau Tower at 1.0 scale and Tsing Yi Tower at 163.30/173.30 vertical scale).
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


def chamfer_rect_ring(hx, hy, ch, n_arc=4):
    ch = min(ch, hx * 0.45, hy * 0.45)
    ix = hx - ch
    iy = hy - ch
    pts = []
    corners = [
        (ix, iy, 0.0, math.pi * 0.5),
        (-ix, iy, math.pi * 0.5, math.pi),
        (-ix, -iy, math.pi, math.pi * 1.5),
        (ix, -iy, math.pi * 1.5, math.pi * 2.0),
    ]
    for cx, cy, a0, a1 in corners:
        for k in range(n_arc + 1):
            a = a0 + (a1 - a0) * (k / n_arc)
            pts.append((cx + ch * math.cos(a), cy + ch * math.sin(a)))
    return pts


def add_loft(bm, sections, cap_bottom=True, cap_top=True):
    rings = []
    for z, hx, hy, ch in sections:
        ring = [bm.verts.new((x, y, z)) for (x, y) in chamfer_rect_ring(hx, hy, ch, 4)]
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

# 1. Spread-footing coastal plinth base (Z = 0.0 to 5.5 m)
plinth = [
    (0.0, 6.8, 3.6, 1.05),
    (4.5, 6.7, 3.55, 1.02),
    (5.0, 6.1, 3.12, 0.88),
    (5.5, 5.75, 2.86, 0.80),
]
add_loft(bm, plinth, cap_bottom=True, cap_top=False)

# 2. Lower shaft below +42 mPD transverse anchor setback (Z = 5.5 to 42.5 m)
# Ref: File:Ting Kau Bridge 3.jpg shows exact lower anchor ledge & setback at +42 mPD!
lower = [
    (5.5, 5.75, 2.86, 0.80),
    (18.0, 5.52, 2.76, 0.76),
    (31.0, 5.32, 2.68, 0.74),
    (40.6, 5.18, 2.62, 0.72),
    (41.8, 5.28, 2.74, 0.74),
    (42.5, 5.28, 2.74, 0.74),
    (42.9, 4.72, 2.36, 0.66),  # Clean step inward above +42 mPD anchor ledge
]
add_loft(bm, lower, cap_bottom=False, cap_top=False)

# 3. Middle & upper concrete monoleg shaft (Z = 42.9 to 172.3 m)
def upper_dims(z):
    if z <= 79.5:
        t = (z - 42.9) / (79.5 - 42.9)
        hx = 4.72 + (4.50 - 4.72) * t
        hy = 2.36 + (2.22 - 2.36) * t
        ch = 0.66 + (0.62 - 0.66) * t
    elif z <= 145.0:
        t = (z - 79.5) / (145.0 - 79.5)
        hx = 4.50 + (3.40 - 4.50) * t
        hy = 2.22 + (1.84 - 2.22) * t
        ch = 0.62 + (0.48 - 0.62) * t
    else:
        t = (z - 145.0) / (172.3 - 145.0)
        hx = 3.40 + (2.98 - 3.40) * t
        hy = 1.84 + (1.68 - 1.84) * t
        ch = 0.46 + (0.36 - 0.46) * t
    return hx, hy, ch


zs = [
    42.9, 54.0, 66.0,
    74.8, 75.1, 75.4,
    79.5, 92.0, 108.0, 125.0,
    144.2, 144.5, 144.9,
    154.0, 163.5, 171.3, 172.3
]
mid_upper = []
for z in zs:
    hx, hy, ch = upper_dims(z)
    if abs(z - 75.1) < 0.05 or abs(z - 144.5) < 0.05:
        hx -= 0.07
        hy -= 0.05
    mid_upper.append((z, hx, hy, ch))
add_loft(bm, mid_upper, cap_bottom=False, cap_top=True)

# 4. Crown cap (Z = 172.3 to 173.30 m)
crown = [
    (172.3, 3.05, 1.76, 0.38),
    (172.88, 3.05, 1.76, 0.38),
    (173.30, 2.75, 1.58, 0.34),
]
add_loft(bm, crown, cap_bottom=True, cap_top=True)

# 5. Transverse lower tie-down anchor buttresses at +42 mPD
for sy in (-1.0, 1.0):
    add_box(bm, 0.0, sy * 2.70, 42.3, 2.8, 0.68, 1.45)
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 0.92, sy * 2.88, 42.5, 0.60, 0.42, 0.90)

# 6. Under-deck cross-strut concrete bearing seat & twin rainwater pipe housings (ref: Ting Kau Bridge 3.jpg)
for sy in (-1.0, 1.0):
    add_box(bm, 0.0, sy * 2.34, 75.5, 4.0, 0.44, 2.4)
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 4.1, sy * 2.15, 67.5, 0.38, 0.38, 11.5)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("TingKauFlankTower")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TingKauFlankTower", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispEdges", "EDGE_SPLIT")
edge_split.split_angle = math.radians(36.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeTingKauFlankTower",
    sys.argv[sys.argv.index("--") + 1],
    "Ting Kau Bridge sculpted Flank Tower concrete monoleg (0..173.30 mPD ref), Blender 5.2.6 LTS, 0.1 mm units."
)
