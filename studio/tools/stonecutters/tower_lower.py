"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/tower_lower.py -- src/landmarks/stonecutters/close/tower-lower.js
Sculpted lower concrete monopole shaft of Stonecutters Bridge (0 to +175 m).
High-segment smooth stadium/circular loft (96 radial steps) eliminating polygonal
faceting on the conical base plinth collar at 3 m eye distance.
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


def stadium_ring(rx, ry, n=96):
    """Smooth stadium/racetrack cross-section with X radius rx and Y half-span ry >= rx."""
    straight = max(0.0, ry - rx)
    if straight <= 1e-4:
        return [(rx * math.cos(2.0 * math.pi * i / n), rx * math.sin(2.0 * math.pi * i / n)) for i in range(n)]
    perim_arc = math.pi * rx
    perim_line = 2.0 * straight
    total = 2.0 * (perim_arc + perim_line)
    pts = []
    for i in range(n):
        d = (i / n) * total
        if d < perim_line * 0.5:
            pts.append((rx, d))
        elif d < perim_line * 0.5 + perim_arc:
            a = (d - perim_line * 0.5) / rx
            pts.append((rx * math.cos(a), straight + rx * math.sin(a)))
        elif d < perim_line * 1.5 + perim_arc:
            u = d - (perim_line * 0.5 + perim_arc)
            pts.append((-rx, straight - u))
        elif d < perim_line * 1.5 + 2.0 * perim_arc:
            a = math.pi + (d - (perim_line * 1.5 + perim_arc)) / rx
            pts.append((rx * math.cos(a), -straight + rx * math.sin(a)))
        else:
            u = d - (perim_line * 1.5 + 2.0 * perim_arc)
            pts.append((rx, -straight + u))
    return pts


def add_loft(bm, sections, n=96, cap_bottom=True, cap_top=True):
    rings = []
    for z, rx, ry in sections:
        ring = [bm.verts.new((x, y, z)) for (x, y) in stadium_ring(rx, ry, n)]
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    if cap_bottom:
        bm.faces.new(list(reversed(rings[0])))
    if cap_top:
        bm.faces.new(rings[-1])


bm = bmesh.new()

# 1. Smoothly contoured concrete seawall plinth collar (Z = 0.0 to 3.8 m) with 96-segment curve
plinth = [
    (0.00, 10.60, 13.60),
    (2.55, 10.52, 13.52),
    (2.85, 10.34, 13.34),
    (3.15, 9.96, 12.96),
    (3.48, 9.48, 12.48),
    (3.80, 9.00, 12.00),
]
add_loft(bm, plinth, n=96, cap_bottom=True, cap_top=False)


# 2. Main tapered lower concrete monopole shaft (Z = 3.8 to 175.0 m)
# Morphs from 18 m (X) x 24 m (Y) stadium base to 14.0 m circle at deck (+70 m),
# then tapers linearly to 11.0 m circle at +175 m concrete-to-stainless transition.
def shaft_dims(z):
    if z <= 70.0:
        t = max(0.0, min(1.0, (z - 3.8) / (70.0 - 3.8)))
        s = t * t * (3.0 - 2.0 * t)
        u = 0.65 * t + 0.35 * s
        rx = 9.0 + (7.0 - 9.0) * u
        ry = 12.0 + (7.0 - 12.0) * (t ** 0.88)
        return rx, max(rx, ry)
    t = (z - 70.0) / (175.0 - 70.0)
    r = 7.0 + (5.5 - 7.0) * t
    return r, r


zs = [
    3.80, 7.80, 12.0, 22.0, 34.0, 46.0, 58.0,
    66.6, 66.9, 67.2,   # Deck-level architectural reveal shadow
    70.0, 72.5,
    88.0, 105.0, 122.0, 140.0, 158.0,
    174.45, 174.70, 175.0,  # Concrete-to-stainless transition rebate
]

shaft_sections = []
for z in zs:
    rx, ry = shaft_dims(z)
    if abs(z - 66.9) < 0.05:
        rx -= 0.09
        ry -= 0.09
    elif abs(z - 174.70) < 0.05:
        rx -= 0.09
        ry -= 0.09
    shaft_sections.append((z, rx, ry))

add_loft(bm, shaft_sections, n=96, cap_bottom=False, cap_top=True)

# 3. Deck-level lateral bearing corbel pads (+/-Y facing twin box girders at Z = 67.4..70.9 m)
for side in (-1.0, 1.0):
    corbel_z = [
        (67.4, 2.2, 6.70),
        (68.0, 2.5, 7.22),
        (70.4, 2.5, 7.22),
        (70.9, 2.1, 6.80),
    ]
    c_rings = []
    for cz, hx, y_out in corbel_z:
        y_in = side * 6.20
        y_o = side * y_out
        if side > 0:
            ring = [
                bm.verts.new((-hx, y_in, cz)),
                bm.verts.new((hx, y_in, cz)),
                bm.verts.new((hx * 0.84, y_o, cz)),
                bm.verts.new((-hx * 0.84, y_o, cz)),
            ]
        else:
            ring = [
                bm.verts.new((hx, y_in, cz)),
                bm.verts.new((-hx, y_in, cz)),
                bm.verts.new((-hx * 0.84, y_o, cz)),
                bm.verts.new((hx * 0.84, y_o, cz)),
            ]
        c_rings.append(ring)
    for k in range(len(c_rings) - 1):
        r0, r1 = c_rings[k], c_rings[k + 1]
        for i in range(4):
            j = (i + 1) % 4
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(c_rings[0])))
    bm.faces.new(c_rings[-1])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("StonecuttersTowerLower")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("StonecuttersTowerLower", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispReveals", "EDGE_SPLIT")
edge_split.split_angle = math.radians(42.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeStonecuttersTowerLower",
    sys.argv[sys.argv.index("--") + 1],
    "Stonecutters Bridge sculpted concrete lower monopole (0..175 m, 96-seg), Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True,
)
