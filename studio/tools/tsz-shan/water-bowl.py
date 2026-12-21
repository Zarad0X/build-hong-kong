"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tsz-shan/water-bowl.py -- src/landmarks/tsz-shan/close/water-bowl.js
Sacred dark-bronze 'Thousand-Response' Water Offering Bowl (千處應供水盂) at the foot of the Guan Yin stairs.
Reference: Wikimedia Commons guanyin_01.jpg, guanyin_04.jpg.
Width 2.65 m (along X), depth 1.85 m (along Y), height 1.48 m (Z up); origin at base centre.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_loft(rings, cap_start=True, cap_end=True):
    vr = [[bm.verts.new(p) for p in ring] for ring in rings]
    n = len(rings[0])
    for i in range(len(vr) - 1):
        r0, r1 = vr[i], vr[i + 1]
        for j in range(n):
            jn = (j + 1) % n
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    if cap_start:
        bm.faces.new(list(reversed(vr[0])))
    if cap_end:
        bm.faces.new(vr[-1])


def superellipse_ring(z, rx, ry, n=28, p=3.6):
    pts = []
    for k in range(n):
        a = 2 * math.pi * k / n
        ca, sa = math.cos(a), math.sin(a)
        sx = math.copysign(abs(ca) ** (2.0 / p), ca)
        sy = math.copysign(abs(sa) ** (2.0 / p), sa)
        pts.append(Vector((rx * sx, ry * sy, z)))
    return pts


# 1. Stepped dark stone/bronze plinth base (z = 0.0 .. 0.34 m)
add_loft([
    superellipse_ring(0.00, 1.38, 0.96, 24, 6.0),
    superellipse_ring(0.14, 1.36, 0.94, 24, 6.0),
    superellipse_ring(0.18, 1.20, 0.82, 24, 5.0),
    superellipse_ring(0.32, 1.18, 0.80, 24, 5.0),
])

# 2. Four sculpted bronze support feet (z = 0.30 .. 0.56 m)
for sx in (-0.82, 0.82):
    for sy in (-0.48, 0.48):
        f_rings = []
        for z, r in [(0.30, 0.22), (0.38, 0.19), (0.48, 0.21), (0.58, 0.26)]:
            f_rings.append([Vector((sx + r * math.cos(2 * math.pi * k / 10), sy + r * math.sin(2 * math.pi * k / 10), z)) for k in range(10)])
        add_loft(f_rings)

# 3. Sculpted hollow flared oblong-oval bronze Water Bowl Basin (z = 0.48 .. 1.48 m)
#    Loft outer wall up to rolled lip, over rim, and down into shallow interior water basin!
basin_profile = [
    # (z, rx, ry, power)
    (0.48, 0.95, 0.62, 3.2),
    (0.62, 1.16, 0.78, 3.2),
    (0.84, 1.28, 0.88, 3.4),  # full rounded belly
    (1.06, 1.24, 0.85, 3.6),  # subtle waisted neck band
    (1.22, 1.27, 0.88, 3.8),  # relief collar band
    (1.34, 1.32, 0.92, 4.0),  # flared upper shoulder
    (1.44, 1.38, 0.97, 4.2),  # rolled outer rim lip
    (1.48, 1.33, 0.93, 4.2),  # top rim crest
    (1.45, 1.22, 0.84, 4.0),  # inner rim edge
    (1.22, 1.16, 0.78, 3.8),  # inner wall down to water bed
    (1.14, 0.98, 0.65, 3.4),  # inner floor
]
add_loft([superellipse_ring(z, rx, ry, 28, p) for z, rx, ry, p in basin_profile], cap_start=True, cap_end=True)

# 4. Pair of sculpted bronze ear handles on left & right flanks (z = 1.05 .. 1.42 m)
for side in (-1.0, 1.0):
    h_rings = []
    for s in range(9):
        t = s / 8.0
        ang = -0.5 * math.pi + math.pi * t
        hx = side * (1.26 + 0.22 * math.cos(ang))
        hz = 1.24 + 0.19 * math.sin(ang)
        h_rings.append([Vector((hx + 0.045 * math.cos(2 * math.pi * k / 8), 0.14 * math.sin(2 * math.pi * k / 8), hz + 0.045 * math.sin(2 * math.pi * k / 8))) for k in range(8)])
    add_loft(h_rings)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.85]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("TszShanWaterBowl")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "tszShanWaterBowl", sys.argv[sys.argv.index("--") + 1],
           "Tsz Shan Monastery Compassion Path bronze water offering bowl, Blender 5.2.6 LTS, 0.1 mm units.")
