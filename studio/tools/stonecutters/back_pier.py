"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/stonecutters/back_pier.py -- src/landmarks/stonecutters/close/back-pier.js
Sculpted monolithic wide elliptical single-column concrete back-span pier head with
sweeping curved longitudinal arch haunches (ref: 01.jpg, 02.jpg, 10.jpg) and a tapered
transverse concrete cross-beam strictly recessed INSIDE the twin-box deck flat soffits
(|Y| <= 18.8 m < 20.6 m so wing tips NEVER protrude past the deck edge!).
Origin at center of pier head at deck soffit datum (Z = 0 -> deck soffit, extends down to Z = -14.0 m).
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


def ellipse_ring(hx, hy, n=32):
    """Smooth super-elliptical monolithic pier cross-section (soft flattened flanks)."""
    pts = []
    for i in range(n):
        a = 2.0 * math.pi * i / n
        c, s = math.cos(a), math.sin(a)
        # Subtle super-ellipse exponent 0.88 matches Stonecutters' clean rounded-rectangular oval piers
        x = math.copysign(hx * (abs(c) ** 0.88), c)
        y = math.copysign(hy * (abs(s) ** 0.88), s)
        pts.append((x, y))
    return pts


# 1. Monolithic upper pier neck flaring gracefully BOTH along X (sweeping curved longitudinal
# arch haunches visible in 01.jpg & 02.jpg!) AND along Y (supporting twin box decks).
neck_stations = [
    (-14.00, 3.85, 3.92),
    (-11.20, 4.02, 4.18),
    (-8.40,  4.40, 4.85),
    (-6.00,  5.05, 6.10),
    (-4.00,  5.85, 7.90),
    (-2.20,  6.70, 9.80),
    (-0.20,  7.40, 11.20),
]

n_seg = 32
rings = []
for z, hx, hy in neck_stations:
    rings.append([bm.verts.new((x, y, z)) for (x, y) in ellipse_ring(hx, hy, n_seg)])

for k in range(len(rings) - 1):
    r0, r1 = rings[k], rings[k + 1]
    for i in range(n_seg):
        j = (i + 1) % n_seg
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# 2. Recessed transverse concrete hammerhead cross-beam strictly inside |Y| <= 16.4 m (flush with box centers!)
# Curved underside haunch sweeps smoothly from deep center (-4.2 m) to tucked ends (-1.15 m at +/-16.4 m).
beam_ys = [
    (-16.4, 2.20, -1.15, 0.12),
    (-14.2, 2.60, -1.70, 0.12),
    (-11.4, 3.05, -2.48, 0.12),
    (-8.4,  3.50, -3.32, 0.12),
    (-5.2,  3.90, -3.95, 0.12),
    (0.0,   4.10, -4.25, 0.12),
    (5.2,   3.90, -3.95, 0.12),
    (8.4,   3.50, -3.32, 0.12),
    (11.4,  3.05, -2.48, 0.12),
    (14.2,  2.60, -1.70, 0.12),
    (16.4,  2.20, -1.15, 0.12),
]

beam_rings = []
for y, hx, z_bot, z_top in beam_ys:
    hx_b = hx * 0.76
    z_ch = z_bot + 0.36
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

# 3. Longitudinal curved haunch brackets directly under both box decks (Y = +/-15.6 m, flaring along X!)
for side in (-1.0, 1.0):
    yc = side * 15.6
    # Sweeping curved soffit bracket along X = -6.8..+6.8 m under each box deck (strictly inside Y = +/-12.2..19.0 m)
    arch_xs = [
        (-6.8, -0.55, 0.14),
        (-5.2, -1.25, 0.14),
        (-3.6, -2.15, 0.14),
        (-2.2, -2.65, 0.14),
        (2.2,  -2.65, 0.14),
        (3.6,  -2.15, 0.14),
        (5.2,  -1.25, 0.14),
        (6.8,  -0.55, 0.14),
    ]
    a_rings = []
    hy = 2.95
    for x, zb, zt in arch_xs:
        ring = [
            bm.verts.new((x, yc - hy, zt)),
            bm.verts.new((x, yc + hy, zt)),
            bm.verts.new((x, yc + hy * 0.84, zb)),
            bm.verts.new((x, yc - hy * 0.84, zb)),
        ]
        a_rings.append(ring)
    for k in range(len(a_rings) - 1):
        r0, r1 = a_rings[k], a_rings[k + 1]
        for i in range(4):
            j = (i + 1) % 4
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(a_rings[0])))
    bm.faces.new(a_rings[-1])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("StonecuttersBackPier")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("StonecuttersBackPier", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("CrispChamfers", "EDGE_SPLIT")
edge_split.split_angle = math.radians(38.0)
edge_split.use_edge_angle = True
bpy.ops.object.modifier_apply(modifier=edge_split.name)

write_mesh(
    obj.data,
    "makeStonecuttersBackPier",
    sys.argv[sys.argv.index("--") + 1],
    "Stonecutters Bridge wide monolithic elliptical back-span pier with curved arch haunches (recessed |Y|<=18.8 m), Blender 5.2.6 LTS.",
    stable=True,
)
