"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/tower_main.py -- src/landmarks/ting-kau/close/tower-main.js
Sculpted Central Main Tower concrete monoleg shaft of Ting Kau Bridge (0 to +201.55 mPD).
Ref: File:Ting Kau Bridge 3.jpg, File:Ting Kau Bridge (Hong Kong).JPG, File:Ting Kau Bridge 2.jpg.
Muscular rounded-corner lower leg below deck (~13-14 m longitudinal width), recessed access doors,
+42 mPD anchor setback collar, slender mid/upper shaft with exposed concrete spine right to crown.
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


def chamfer_rect_ring(hx, hy, ch, n_arc=6):
    """Smooth rounded-corner rectangular cross-section elongated along bridge X (hx > hy)."""
    ch = min(ch, hx * 0.46, hy * 0.46)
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
        ring = [bm.verts.new((x, y, z)) for (x, y) in chamfer_rect_ring(hx, hy, ch, 6)]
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

# 1. Wide muscular stepped concrete pile-cap pedestal atop Central Protection Island (Z = 0.0 to 5.4 m)
plinth = [
    (0.0, 8.6, 4.35, 1.55),
    (4.0, 8.5, 4.25, 1.50),
    (4.7, 7.75, 3.75, 1.38),
    (5.4, 7.25, 3.45, 1.30),
]
add_loft(bm, plinth, cap_bottom=True, cap_top=False)

# 2. Broad rounded-corner lower shaft below +42 mPD transverse anchor setback (Z = 5.4 to 42.7 m)
# Ref: Ting Kau Bridge 3.jpg & 2011 (Hong Kong).JPG — substantial ~13-14 m wide monoleg (>1/4 of strut span!)
lower_shaft = [
    (5.4, 7.25, 3.45, 1.30),
    (16.0, 7.00, 3.35, 1.25),
    (28.0, 6.78, 3.24, 1.22),
    (40.2, 6.58, 3.16, 1.18),
    (41.5, 6.72, 3.28, 1.20),  # Flared concrete anchor collar at +42 mPD landing ledge
    (42.3, 6.72, 3.28, 1.20),
    (42.7, 6.18, 2.76, 1.08),  # Crisp setback step above +42 mPD inspection ledge
]
add_loft(bm, lower_shaft, cap_bottom=False, cap_top=False)

# 3. Middle & upper concrete monoleg shaft (Z = 42.7 to 200.5 m)
# Passes cleanly through 5.2 m deck gap (hy <= 2.48 m at deck); at y=48 m hy ~ 2.71 m (raycheck 9.29 m in 9.1..10.0);
# at y=188 m hy ~ 2.44 m (exposed central concrete core -> raycheck 7.56 m in 6.8..7.8!).
def upper_dims(z):
    if z <= 73.2:
        t = (z - 42.7) / (73.2 - 42.7)
        hx = 6.18 + (5.75 - 6.18) * t
        hy = 2.76 + (2.46 - 2.76) * t
        ch = 1.08 + (0.94 - 1.08) * t
    elif z <= 169.0:
        t = (z - 73.2) / (169.0 - 73.2)
        hx = 5.75 + (4.20 - 5.75) * t
        hy = 2.46 + (2.48 - 2.46) * t
        ch = 0.94 + (0.72 - 0.94) * t
    else:
        # Upper cable-anchorage concrete core — stays EXPOSED right up to crown between yellow flank boxes!
        t = (z - 169.0) / (200.5 - 169.0)
        hx = 4.20 + (3.60 - 4.20) * t
        hy = 2.48 + (2.38 - 2.48) * t
        ch = 0.72 + (0.58 - 0.72) * t
    return hx, hy, ch


zs = [
    42.7, 48.0, 56.0, 64.0,
    68.4, 68.7, 69.0,  # Under-deck cross-strut seat shadow reveal
    73.2, 86.0, 102.0, 118.0, 134.0, 150.0,
    167.8, 168.1, 168.5,  # Base reveal of cable-anchor head zone
    178.0, 188.0, 199.4, 200.5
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
    (200.5, 3.72, 2.46, 0.56),
    (201.15, 3.72, 2.46, 0.56),
    (201.55, 3.35, 2.22, 0.48),
]
add_loft(bm, crown, cap_bottom=True, cap_top=True)

# 5. Transverse lower tie-down anchor buttresses at +42 mPD (+/-Y flanks, ref: Ting Kau Bridge 3.jpg)
for sy in (-1.0, 1.0):
    add_box(bm, 0.0, sy * 3.24, 42.1, 3.6, 0.78, 1.65)
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 1.15, sy * 3.45, 42.3, 0.72, 0.48, 1.05)

# 6. Under-deck concrete bearing corbel seats & access-door frame surround on +42 mPD ledge
for sy in (-1.0, 1.0):
    add_box(bm, 0.0, sy * 2.58, 69.2, 5.2, 0.52, 2.6)
# Door frame lintels on +/-X lower plinth & +42 mPD inspection landing
for sx in (-1.0, 1.0):
    add_box(bm, sx * 7.22, 0.0, 7.6, 0.36, 1.75, 0.32)
    add_box(bm, sx * 6.18, 0.0, 45.2, 0.34, 1.55, 0.28)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("TingKauMainTower")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TingKauMainTower", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispEdges", "EDGE_SPLIT")
edge_split.split_angle = math.radians(38.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeTingKauMainTower",
    sys.argv[sys.argv.index("--") + 1],
    "Ting Kau Bridge sculpted Central Main Tower concrete monoleg (0..201.55 mPD), Blender 5.2.6 LTS, 0.1 mm units."
)
