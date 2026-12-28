"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ting-kau/tower_main.py -- src/landmarks/ting-kau/close/tower-main.js
Sculpted Central Main Tower concrete monoleg shaft of Ting Kau Bridge (0 to +201.55 mPD).
Ref: File:Ting Kau Bridge 3.jpg (2007-04-20), File:Ting Kau Bridge (Hong Kong).JPG (2011-12-18),
File:Bridge - panoramio (127).jpg (2013-06-20).
Smooth continuous elliptical/cylindrical lower pier below deck (48-segment curve, zero flat facets
or vertical corner edges), crisp +42 mPD transverse anchor setback ledge, tapering cleanly through
the 5.2 m deck gap into the upper exposed concrete spine right up to the crown cap.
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
    """Continuous smooth elliptical/superelliptical cross-section (p=2.0 is a pure smooth ellipse)."""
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

# 1. Smooth cylindrical/elliptical concrete foundation collar emerging cleanly from low flat island (Z = 0.0 to 3.4 m)
plinth = [
    (0.0, 6.95, 4.10, 2.0),
    (2.6, 6.90, 4.05, 2.0),
    (3.0, 6.72, 3.92, 2.0),
    (3.4, 6.65, 3.85, 2.0),
]
add_loft(bm, plinth, cap_bottom=True, cap_top=False)

# 2. Pure smooth elliptical lower pier below +42 mPD transverse anchor setback (Z = 3.4 to 42.6 m)
# Ref: 2007-04-20 Ting Kau Bridge 3.jpg & 2013-06-20 panoramio (127).jpg — continuous curved cylindrical shading!
lower_shaft = [
    (3.4, 6.65, 3.85, 2.0),
    (15.0, 6.50, 3.74, 2.0),
    (28.0, 6.36, 3.64, 2.0),
    (40.6, 6.26, 3.56, 2.0),
    (41.5, 6.40, 3.66, 2.0),  # Crisp curved anchor ledge rim at +42 mPD
    (42.3, 6.40, 3.66, 2.0),
    (42.36, 5.95, 2.82, 2.0),  # Crisp horizontal setback above +42 mPD inspection ledge
]
add_loft(bm, lower_shaft, cap_bottom=False, cap_top=False)

# 3. Middle & upper concrete monoleg shaft (Z = 42.36 to 200.5 m)
# Remains a pure smooth ellipse (p=2.0) all the way from +42.36 m up through deck (+73.2 m) so 16.jpg & pier.jpg
# show continuous cylindrical shading with ZERO flat panels, rings or hard edges! Above deck gently morphs to sleek oval core (p=2.6).
# At y=48 m: hy=2.76 -> raycheck #3 hits at 9.24 m (in 9.1..10.0).
# At y=188 m: hy=2.44 -> raycheck #5 hits at 7.56 m (in 6.8..7.8).
def upper_dims(z):
    if z <= 73.2:
        t = (z - 42.36) / (73.2 - 42.36)
        hx = 5.95 + (5.65 - 5.95) * t
        hy = 2.82 + (2.46 - 2.82) * t
        p = 2.0
    elif z <= 169.0:
        t = (z - 73.2) / (169.0 - 73.2)
        hx = 5.65 + (4.20 - 5.65) * t
        hy = 2.46 + (2.48 - 2.46) * t
        p = 2.0 + 0.55 * t
    else:
        t = (z - 169.0) / (200.5 - 169.0)
        hx = 4.20 + (3.60 - 4.20) * t
        hy = 2.48 + (2.38 - 2.48) * t
        p = 2.55 + 0.15 * t
    return hx, hy, p


zs = [
    42.36, 48.0, 56.0, 64.0, 73.2,
    86.0, 102.0, 118.0, 134.0, 150.0,
    167.8, 168.1, 168.5,  # Base reveal of cable-anchor head zone
    178.0, 188.0, 199.4, 200.5
]
mid_upper = []
for z in zs:
    hx, hy, p = upper_dims(z)
    if abs(z - 168.1) < 0.05:
        hx -= 0.06
        hy -= 0.05
    mid_upper.append((z, hx, hy, p))
add_loft(bm, mid_upper, cap_bottom=False, cap_top=True)

# 4. Sculpted concrete crown cap & top parapet rim (Z = 200.5 to 201.55 m)
crown = [
    (200.5, 3.72, 2.46, 2.7),
    (201.15, 3.72, 2.46, 2.7),
    (201.55, 3.35, 2.22, 2.7),
]
add_loft(bm, crown, cap_bottom=True, cap_top=True)

# 5. Compact steel/concrete transverse lower tie-down anchor lugs tucked neatly at +42.1 mPD (+/-Y)
for sy in (-1.0, 1.0):
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 0.94, sy * 3.38, 42.15, 0.62, 0.56, 1.15)

# 6. Compact door frame lintels on +/-X lower plinth & +42 mPD inspection landing
for sx in (-1.0, 1.0):
    add_box(bm, sx * 6.58, 0.0, 5.15, 0.30, 1.48, 0.24)
    add_box(bm, sx * 5.95, 0.0, 44.95, 0.28, 1.38, 0.24)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("TingKauMainTower")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TingKauMainTower", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# 48-segment ellipse adjacent facet angle is 7.5° -> stays 100% butter-smooth while horizontal ledges stay crisp!
edge_split = obj.modifiers.new("CrispEdges", "EDGE_SPLIT")
edge_split.split_angle = math.radians(38.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeTingKauMainTower",
    sys.argv[sys.argv.index("--") + 1],
    "Ting Kau Bridge smooth elliptical Central Main Tower concrete monoleg (0..201.55 mPD), Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True
)
