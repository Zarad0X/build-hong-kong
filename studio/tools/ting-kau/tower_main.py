"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/tower_main.py -- src/landmarks/ting-kau/close/tower-main.js
Sculpted Central Main Tower concrete monoleg shaft of Ting Kau Bridge (0 to +201.55 mPD).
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
    """Smooth chamfered/rounded rectangular cross-section elongated along bridge X (hx > hy).
    Ref: Ting Kau Bridge single-leg concrete pylon with rounded bevel corners for typhoon aerodynamics.
    """
    ch = min(ch, hx * 0.45, hy * 0.45)
    ix = hx - ch
    iy = hy - ch
    pts = []
    # Four rounded-bevel corners in CCW order (+X/+Y, -X/+Y, -X/-Y, +X/-Y)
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
    faces = [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (2, 3, 7, 6),
        (1, 2, 6, 5), (3, 0, 4, 7),
    ]
    for f in faces:
        bm.faces.new([vs[i] for i in f])


bm = bmesh.new()

# 1. Stepped concrete pile-cap pedestal plinth atop ship-impact island (Z = 0.0 to 5.2 m)
plinth = [
    (0.0, 7.6, 3.9, 1.15),
    (4.2, 7.5, 3.85, 1.12),
    (4.7, 6.8, 3.35, 0.95),
    (5.2, 6.35, 3.05, 0.85),
]
add_loft(bm, plinth, cap_bottom=True, cap_top=False)

# 2. Lower shaft below +42 mPD transverse anchor step (Z = 5.2 to 42.0 m)
# Clearly visible stepped concrete ledge at +42 mPD in ref-pylon-rigging.jpg!
lower_shaft = [
    (5.2, 6.35, 3.05, 0.85),
    (16.0, 6.10, 2.95, 0.82),
    (28.0, 5.85, 2.86, 0.80),
    (40.2, 5.65, 2.78, 0.78),
    (41.5, 5.75, 2.88, 0.80),  # Slight flared concrete anchor collar at +42 mPD
    (42.3, 5.75, 2.88, 0.80),
    (42.7, 5.15, 2.48, 0.72),  # Crisp setback step above +42 mPD transverse anchor ledge!
]
add_loft(bm, lower_shaft, cap_bottom=False, cap_top=False)

# 3. Middle & upper concrete monoleg shaft (Z = 42.7 to 200.5 m)
# Passes cleanly through the 5.2 m central air gap between the dual decks (hy <= 2.40 m at +73.2 m!).
def upper_dims(z):
    if z <= 73.2:
        t = (z - 42.7) / (73.2 - 42.7)
        hx = 5.15 + (4.95 - 5.15) * t
        hy = 2.48 + (2.34 - 2.48) * t
        ch = 0.72 + (0.68 - 0.72) * t
    elif z <= 169.0:
        t = (z - 73.2) / (169.0 - 73.2)
        hx = 4.95 + (3.65 - 4.95) * t
        hy = 2.34 + (1.92 - 2.34) * t
        ch = 0.68 + (0.50 - 0.68) * t
    else:
        # Upper cable-anchorage core (concrete spine flanked by yellow steel fairings)
        t = (z - 169.0) / (200.5 - 169.0)
        hx = 3.65 + (3.20 - 3.65) * t
        hy = 1.92 + (1.76 - 1.92) * t
        ch = 0.48 + (0.38 - 0.48) * t
    return hx, hy, ch


zs = [
    42.7, 52.0, 62.0,
    68.4, 68.7, 69.0,  # Under-deck cross-strut seat shadow reveal
    73.2, 86.0, 102.0, 118.0, 134.0, 150.0,
    167.8, 168.1, 168.5,  # Base reveal of cable-anchor head zone
    178.0, 189.0, 199.4, 200.5
]
mid_upper = []
for z in zs:
    hx, hy, ch = upper_dims(z)
    if abs(z - 68.7) < 0.05 or abs(z - 168.1) < 0.05:
        hx -= 0.08
        hy -= 0.06
    mid_upper.append((z, hx, hy, ch))
add_loft(bm, mid_upper, cap_bottom=False, cap_top=True)

# 4. Sculpted concrete crown cap & top equipment parapet rim (Z = 200.5 to 201.55 m)
crown = [
    (200.5, 3.28, 1.84, 0.40),
    (201.1, 3.28, 1.84, 0.40),
    (201.55, 2.95, 1.65, 0.36),
]
add_loft(bm, crown, cap_bottom=True, cap_top=True)

# 5. Transverse lower anchor socket buttresses at +42 mPD (+/-Y flanks, ref: Ting Kau Bridge 3.jpg)
for sy in (-1.0, 1.0):
    add_box(bm, 0.0, sy * 2.86, 42.1, 3.1, 0.72, 1.55)
    # Recessed anchor throat notches on +/-X sides of socket block
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 1.05, sy * 3.05, 42.3, 0.65, 0.45, 0.95)

# 6. Under-deck vertical drainage pipe housings & concrete corbel ledges at cross-strut seat
for sy in (-1.0, 1.0):
    add_box(bm, 0.0, sy * 2.48, 69.2, 4.4, 0.48, 2.6)
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 4.5, sy * 2.26, 61.5, 0.42, 0.42, 12.0)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("TingKauMainTower")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TingKauMainTower", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispEdges", "EDGE_SPLIT")
edge_split.split_angle = math.radians(36.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeTingKauMainTower",
    sys.argv[sys.argv.index("--") + 1],
    "Ting Kau Bridge sculpted Central Main Tower concrete monoleg (0..201.55 mPD), Blender 5.2.6 LTS, 0.1 mm units."
)
