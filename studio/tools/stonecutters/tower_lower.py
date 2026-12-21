"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/tower_lower.py -- src/landmarks/stonecutters/close/tower-lower.js
Sculpted lower concrete monopole shaft of Stonecutters Bridge (0 to +175 m).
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


def stadium_ring(rx, ry, n=48):
    """Smooth stadium/racetrack cross-section with X radius rx and Y half-span ry >= rx."""
    straight = max(0.0, ry - rx)
    pts = []
    # Distribute points smoothly around the stadium perimeter.
    # Four quadrants with extra concentration along curved ends.
    for i in range(n):
        t = 2.0 * math.pi * i / n
        c = math.cos(t)
        s = math.sin(t)
        x = rx * c
        if straight > 1e-4:
            # Map sin(t) smoothly onto semicircle ends + straight flanks
            y = rx * s + math.copysign(straight, s) * (abs(s) ** 0.45)
            # Keep true stadium geometry cleanly by exact piecewise arc-length
        else:
            y = rx * s
        pts.append((x, y))
    if straight > 1e-4:
        # Exact geometric stadium: two semicircles of radius rx separated by 2*straight along Y
        perim_arc = math.pi * rx
        perim_line = 2.0 * straight
        total = 2.0 * (perim_arc + perim_line)
        pts = []
        for i in range(n):
            d = (i / n) * total
            if d < perim_line * 0.5:
                # +X straight flank, y from 0 to +straight
                pts.append((rx, d))
            elif d < perim_line * 0.5 + perim_arc:
                # +Y semicircle, angle 0 to pi
                a = (d - perim_line * 0.5) / rx
                pts.append((rx * math.cos(a), straight + rx * math.sin(a)))
            elif d < perim_line * 1.5 + perim_arc:
                # -X straight flank, y from +straight to -straight
                u = d - (perim_line * 0.5 + perim_arc)
                pts.append((-rx, straight - u))
            elif d < perim_line * 1.5 + 2.0 * perim_arc:
                # -Y semicircle, angle pi to 2*pi
                a = math.pi + (d - (perim_line * 1.5 + perim_arc)) / rx
                pts.append((rx * math.cos(a), -straight + rx * math.sin(a)))
            else:
                # +X straight flank, y from -straight to 0
                u = d - (perim_line * 1.5 + 2.0 * perim_arc)
                pts.append((rx, -straight + u))
    return pts


def add_loft(bm, sections, cap_bottom=True, cap_top=True):
    rings = []
    for z, rx, ry in sections:
        ring = [bm.verts.new((x, y, z)) for (x, y) in stadium_ring(rx, ry, 48)]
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


bm = bmesh.new()

# 1. Stepped chamfered concrete seawall plinth collar (Z = 0.0 to 3.8 m)
plinth = [
    (0.0, 10.6, 13.6),
    (2.9, 10.5, 13.5),
    (3.4, 9.8, 12.8),
    (3.8, 9.0, 12.0),
]
add_loft(bm, plinth, cap_bottom=True, cap_top=False)

# 2. Main tapered lower concrete monopole shaft (Z = 3.8 to 175.0 m)
# Morphs from 18 m (X) x 24 m (Y) stadium base to 14.0 m pure circle at deck level (+70 m),
# then tapers linearly to 11.0 m circle at concrete-to-stainless transition (+175 m).
def shaft_dims(z):
    if z <= 70.0:
        t = max(0.0, min(1.0, (z - 3.8) / (70.0 - 3.8)))
        # Subtle architectural entasis curve
        s = t * t * (3.0 - 2.0 * t)
        u = 0.65 * t + 0.35 * s
        rx = 9.0 + (7.0 - 9.0) * u
        ry = 12.0 + (7.0 - 12.0) * (t ** 0.88)
        return rx, max(rx, ry)
    else:
        t = (z - 70.0) / (175.0 - 70.0)
        r = 7.0 + (5.5 - 7.0) * t
        return r, r


# Architectural lift elevations with subtle formwork reveal shadow lines every ~21 m
zs = [
    3.8, 12.0, 22.0, 34.0, 46.0, 58.0,
    66.8, 67.1, 67.4,  # Lower deck-level collar shadow reveal
    70.0, 72.5,
    88.0, 105.0, 122.0, 140.0, 158.0,
    174.45, 174.70, 175.0  # Crisp concrete-to-stainless transition rebate
]

shaft_sections = []
for z in zs:
    rx, ry = shaft_dims(z)
    if abs(z - 67.1) < 0.05:
        rx -= 0.09
        ry -= 0.09
    elif abs(z - 174.70) < 0.05:
        rx -= 0.08
        ry -= 0.08
    shaft_sections.append((z, rx, ry))

add_loft(bm, shaft_sections, cap_bottom=False, cap_top=True)

# 3. Deck-level lateral bearing corbel pads (+/-Y facing the twin box girders at Z = 68.3..71.2 m)
for side in (-1.0, 1.0):
    corbel_z = [
        (67.6, 2.2, 6.70),
        (68.2, 2.5, 7.22),
        (70.6, 2.5, 7.22),
        (71.1, 2.1, 6.80),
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
edge_split.split_angle = math.radians(36.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeStonecuttersTowerLower",
    sys.argv[sys.argv.index("--") + 1],
    "Stonecutters Bridge sculpted concrete lower monopole (0..175 m), Blender 5.2.6 LTS, 0.1 mm units."
)
