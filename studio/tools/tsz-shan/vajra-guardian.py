"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tsz-shan/vajra-guardian.py -- src/landmarks/tsz-shan/close/vajra-guardian.js
Heroic dark-bronze Vajra Guardian statue (金剛力士 / 仁王) flanking the Main Gate (山門) bays.
Reference: Wikimedia Commons maingate_01.jpg, maingate_02.jpg.
Height = 3.85 m including carved rock plinth; Blender -Y faces front (+Z in Three.js), Z up.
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


def add_tube(pts, rads, n=10):
    rings = []
    for i, p in enumerate(pts):
        if i == 0:
            t = (pts[1] - pts[0]).normalized()
        elif i == len(pts) - 1:
            t = (pts[-1] - pts[-2]).normalized()
        else:
            t = (pts[i + 1] - pts[i - 1]).normalized()
        ref = Vector((0, 0, 1)) if abs(t.z) < 0.88 else Vector((1, 0, 0))
        u = t.cross(ref).normalized()
        v = t.cross(u).normalized()
        r = rads[i]
        rx, ry = (r, r) if isinstance(r, (int, float)) else r
        rings.append([p + u * (rx * math.cos(2 * math.pi * k / n)) + v * (ry * math.sin(2 * math.pi * k / n)) for k in range(n)])
    add_loft(rings)


def add_sphere(c, rx, ry, rz, nu=12, nv=7):
    cx, cy, cz = c
    rings = []
    for iv in range(1, nv):
        phi = -0.5 * math.pi + math.pi * iv / nv
        cp, sp = math.cos(phi), math.sin(phi)
        rings.append([Vector((cx + rx * cp * math.cos(2 * math.pi * iu / nu), cy + ry * cp * math.sin(2 * math.pi * iu / nu), cz + rz * sp)) for iu in range(nu)])
    vr = [[bm.verts.new(p) for p in r] for r in rings]
    bot, top = bm.verts.new(Vector((cx, cy, cz - rz))), bm.verts.new(Vector((cx, cy, cz + rz)))
    for iu in range(nu):
        inext = (iu + 1) % nu
        bm.faces.new((bot, vr[0][inext], vr[0][iu]))
        bm.faces.new((vr[-1][iu], vr[-1][inext], top))
    for iv in range(len(vr) - 1):
        for iu in range(nu):
            inext = (iu + 1) % nu
            bm.faces.new((vr[iv][iu], vr[iv][inext], vr[iv + 1][inext], vr[iv + 1][iu]))


# 1. Carved faceted stone plinth (z = 0.0 .. 0.36 m)
plinth_rings = []
for z, rx, ry in [(0.00, 0.84, 0.56), (0.20, 0.80, 0.52), (0.36, 0.72, 0.46)]:
    ring = []
    for k in range(12):
        a = 2 * math.pi * k / 12
        j = 1.0 + 0.08 * math.sin(k * 2.7 + z * 5.0)
        ring.append(Vector((rx * j * math.cos(a), ry * j * math.sin(a), z)))
    plinth_rings.append(ring)
add_loft(plinth_rings)

# 2. Wide-legged heroic warrior stance (feet -> calves -> knees -> draped dhoti skirt -> muscular torso)
for side, sx_foot, sx_knee in [(-1, -0.34, -0.38), (1, 0.34, 0.32)]:
    add_tube([
        Vector((sx_foot, -0.05, 0.35)),
        Vector((sx_foot * 1.04, 0.02, 0.85)),
        Vector((sx_knee, -0.08, 1.38)),
        Vector((side * 0.24, -0.02, 1.88)),
    ], [0.14, 0.16, 0.19, 0.24], n=10)
    # Foot
    add_sphere((sx_foot, -0.14, 0.40), 0.13, 0.22, 0.09, 8, 5)

# Flowing belted Tang warrior dhoti wrap & layered waist folds (z = 1.08 .. 1.98 m)
dhoti_rings = []
for z, rx, ry, wave in [
    (1.06, 0.54, 0.38, 0.06),
    (1.36, 0.58, 0.40, 0.07),
    (1.68, 0.52, 0.37, 0.05),
    (1.94, 0.44, 0.33, 0.03),
]:
    ring = []
    for k in range(18):
        a = 2 * math.pi * k / 18
        fl = wave * math.sin(a * 6.0 + z * 2.0)
        ring.append(Vector(((rx + fl) * math.cos(a), (ry + fl * 0.6) * math.sin(a), z)))
    dhoti_rings.append(ring)
add_loft(dhoti_rings)

# Muscular warrior torso, broad chest & shoulders (z = 1.90 .. 2.94 m)
torso_rings = []
for z, rx, ry, yc in [
    (1.90, 0.36, 0.27, 0.00),
    (2.18, 0.39, 0.29, -0.02),
    (2.48, 0.52, 0.34, -0.04),
    (2.74, 0.60, 0.33, -0.02),
    (2.90, 0.42, 0.25, 0.02),
]:
    ring = []
    for k in range(16):
        a = 2 * math.pi * k / 16
        ca, sa = math.cos(a), math.sin(a)
        # Sculpted pectorals on front (-Y)
        pec = 0.06 * math.exp(-((abs(ca) - 0.45) / 0.28) ** 2) if (sa < -0.4 and 2.35 < z < 2.76) else 0.0
        ring.append(Vector((rx * ca, yc + (ry + pec) * sa, z)))
    torso_rings.append(ring)
add_loft(torso_rings)

# Neck, fierce guardian head & high flaring topknot (z = 2.88 .. 3.72 m)
add_tube([Vector((0, 0, 2.86)), Vector((0, -0.03, 3.06))], [0.16, 0.15], n=10)
add_sphere((0.0, -0.05, 3.26), 0.23, 0.25, 0.26, 12, 8)
add_sphere((0.0, -0.02, 3.55), 0.14, 0.14, 0.18, 10, 6)  # topknot bun

# Right arm (-X) holding tall vertical Vajra Staff (金剛杵)
add_tube([
    Vector((-0.56, 0.00, 2.74)),
    Vector((-0.74, -0.06, 2.36)),
    Vector((-0.76, -0.24, 2.02)),
    Vector((-0.68, -0.34, 2.18)),
], [0.16, 0.14, 0.13, 0.11], n=8)
# Tall vertical bronze Vajra Staff (z = 1.95 .. 3.72 m)
add_tube([
    Vector((-0.68, -0.38, 1.95)),
    Vector((-0.68, -0.38, 2.40)),
    Vector((-0.68, -0.38, 3.00)),
    Vector((-0.68, -0.38, 3.58)),
    Vector((-0.68, -0.38, 3.76)),
], [0.07, 0.045, 0.055, 0.075, 0.025], n=8)

# Left arm (+X) raised in authoritative mudra gesture
add_tube([
    Vector((0.56, 0.00, 2.74)),
    Vector((0.76, -0.05, 2.38)),
    Vector((0.72, -0.28, 2.46)),
    Vector((0.58, -0.36, 2.66)),
], [0.16, 0.14, 0.12, 0.10], n=8)

# Dramatic billowing celestial scarf / ribbon (天衣飄帶) arching behind head & curling down flanks
scarf_pts = [
    Vector((-0.88, 0.05, 1.05)),
    Vector((-0.94, 0.14, 1.85)),
    Vector((-0.78, 0.22, 2.75)),
    Vector((-0.45, 0.28, 3.55)),
    Vector((0.00,  0.30, 3.82)),
    Vector((0.48,  0.26, 3.56)),
    Vector((0.82,  0.18, 2.72)),
    Vector((0.92,  0.10, 1.80)),
    Vector((0.82,  0.04, 1.02)),
]
add_tube(scarf_pts, [(0.09, 0.035)] * len(scarf_pts), n=6)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.85]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("TszShanVajraGuardian")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "tszShanVajraGuardian", sys.argv[sys.argv.index("--") + 1],
           "Tsz Shan Monastery Main Gate bronze Vajra Guardian statue, Blender 5.2.6 LTS, 0.1 mm units.")
