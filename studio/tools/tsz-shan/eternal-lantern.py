"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tsz-shan/eternal-lantern.py -- src/landmarks/tsz-shan/close/eternal-lantern.js
Grand Courtyard dark-bronze Tang Eternal Lantern (長明燈) standing on the octagonal granite plinth.
Reference: Wikimedia Commons upper_33.jpg, tingkok.jpg, upper_01.jpg.
Height = 3.35 m above octagonal stone plinth top; hexagonal shaft, hexagonal openwork lantern chamber,
sweeping hexagonal concave roof with 6 curled corner scrolls (翹角), topped by pierced flame-jewel finial (火焰寶珠).
Metres, origin at plinth top centre, Z up.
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


def poly_ring(z, r, n=6, phase=0.0):
    return [Vector((r * math.cos(phase + 2 * math.pi * k / n), r * math.sin(phase + 2 * math.pi * k / n), z)) for k in range(n)]


# 1. Stepped octagonal bronze base plate + carved lotus pedestal (z = 0.0 .. 0.56 m)
add_loft([
    poly_ring(0.00, 0.72, 8, math.pi / 8),
    poly_ring(0.08, 0.70, 8, math.pi / 8),
    poly_ring(0.14, 0.56, 8, math.pi / 8),
    poly_ring(0.20, 0.50, 8, math.pi / 8),
])
# Sculpted 12-petal inverted bronze lotus cushion base
lotus_rings = []
n_l = 24
for z, r, amp in [
    (0.18, 0.48, 0.04),
    (0.28, 0.44, 0.05),
    (0.38, 0.36, 0.04),
    (0.48, 0.28, 0.02),
    (0.56, 0.24, 0.00),
]:
    lotus_rings.append([
        Vector(((r + amp * abs(math.cos(6 * (2 * math.pi * k / n_l)))) * math.cos(2 * math.pi * k / n_l),
                (r + amp * abs(math.cos(6 * (2 * math.pi * k / n_l)))) * math.sin(2 * math.pi * k / n_l), z))
        for k in range(n_l)
    ])
add_loft(lotus_rings)

# 2. Slender hexagonal bronze shaft & moulded capital tray (z = 0.54 .. 1.56 m)
add_loft([
    poly_ring(0.54, 0.22, 6),
    poly_ring(0.62, 0.19, 6),
    poly_ring(1.30, 0.175, 6),
    poly_ring(1.38, 0.23, 6),
    poly_ring(1.44, 0.36, 6),
    poly_ring(1.50, 0.44, 6),
    poly_ring(1.56, 0.42, 6),
])

# 3. Hexagonal Lantern Chamber (燈室, z = 1.56 .. 2.24 m): 6 corner pilasters + recessed lattice mullions + upper frieze
for i in range(6):
    a = 2 * math.pi * i / 6
    cx, cy = 0.36 * math.cos(a), 0.36 * math.sin(a)
    pr = []
    for z in (1.56, 2.24):
        pr.append([Vector((cx + 0.042 * math.cos(2 * math.pi * k / 6), cy + 0.042 * math.sin(2 * math.pi * k / 6), z)) for k in range(6)])
    add_loft(pr)

# Recessed inner openwork chamber core (subtle stepped frame so chamber reads with depth)
add_loft([
    poly_ring(1.56, 0.33, 6),
    poly_ring(1.66, 0.33, 6),
    poly_ring(1.66, 0.29, 6),
    poly_ring(2.14, 0.29, 6),
    poly_ring(2.14, 0.35, 6),
    poly_ring(2.24, 0.38, 6),
])

# 4. Dramatic Hexagonal Sweeping Concave Upturned Canopy Roof (z = 2.22 .. 2.74 m)
roof_n = 24
roof_rings = []
for t, z, r_base, corner_boost in [
    (0.00, 2.24, 0.64, 0.12),
    (0.18, 2.30, 0.58, 0.10),
    (0.45, 2.42, 0.44, 0.06),
    (0.75, 2.58, 0.26, 0.03),
    (1.00, 2.74, 0.14, 0.00),
]:
    ring = []
    for k in range(roof_n):
        a = 2 * math.pi * k / roof_n
        # Hexagonal ridge peaks every 60 deg
        hex_f = abs(math.cos(3.0 * a)) ** 2.4
        rr = r_base + corner_boost * hex_f
        zz = z + (0.08 * (1.0 - t) ** 2.0) * hex_f
        ring.append(Vector((rr * math.cos(a), rr * math.sin(a), zz)))
    roof_rings.append(ring)
# Close underside of canopy cleanly
roof_rings.insert(0, [Vector((0.36 * math.cos(2 * math.pi * k / roof_n), 0.36 * math.sin(2 * math.pi * k / roof_n), 2.22)) for k in range(roof_n)])
add_loft(roof_rings)

# 6 Sculpted Upward-Curled Corner Scrolls (翹角卷草) at each hexagonal eave corner (upper_33.jpg!)
for i in range(6):
    a = 2 * math.pi * i / 6
    ca, sa = math.cos(a), math.sin(a)
    tx, ty = -sa, ca
    s_rings = []
    for s in range(7):
        u = s / 6.0
        # Sweeps outward from corner eave then curls cleanly upward & back inward!
        rr = 0.72 + 0.15 * math.sin(u * math.pi * 0.82) - 0.05 * (u ** 2.4)
        zz = 2.30 + 0.16 * (u ** 1.35) + 0.04 * math.sin(u * math.pi)
        rad = 0.034 * (1.0 - 0.45 * u)
        ring = []
        for k in range(6):
            b = 2 * math.pi * k / 6
            ring.append(Vector((ca * rr + tx * rad * math.cos(b) + ca * rad * 0.6 * math.sin(b),
                                sa * rr + ty * rad * math.cos(b) + sa * rad * 0.6 * math.sin(b),
                                zz + rad * math.sin(b))))
        s_rings.append(ring)
    add_loft(s_rings)

# 5. Lotus Collar, Sacred Jewel & Pointed Flame Mandorla Finial (火焰寶珠, z = 2.72 .. 3.35 m)
add_loft([
    poly_ring(2.72, 0.16, 12),
    poly_ring(2.80, 0.18, 12),
    poly_ring(2.88, 0.11, 12),
    poly_ring(2.96, 0.15, 12),
    poly_ring(3.04, 0.13, 12),
    poly_ring(3.12, 0.05, 12),
])
# Pointed openwork flame mandorla leaf surrounding the top jewel (flat along X-Z, visible from all sides via crossed leaves)
for rot_ang in (0.0, math.pi * 0.5):
    cr, sr = math.cos(rot_ang), math.sin(rot_ang)
    f_rings = []
    for s in range(9):
        t = s / 8.0
        zz = 2.84 + 0.52 * t
        hw = 0.21 * math.sin(t * math.pi) * (1.0 - 0.25 * t)
        th = 0.026 * (1.0 - 0.5 * t)
        hw = max(0.012, hw)
        pts = [
            Vector((cr * hw - sr * 0, sr * hw + cr * 0, zz)),
            Vector((cr * 0 - sr * th, sr * 0 + cr * th, zz)),
            Vector((-cr * hw - sr * 0, -sr * hw + cr * 0, zz)),
            Vector((cr * 0 + sr * th, sr * 0 - cr * th, zz)),
        ]
        f_rings.append(pts)
    add_loft(f_rings)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.78]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("TszShanEternalLantern")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "tszShanEternalLantern", sys.argv[sys.argv.index("--") + 1],
           "Tsz Shan Monastery Grand Courtyard bronze Tang eternal lantern, Blender 5.2.6 LTS, 0.1 mm units.")
