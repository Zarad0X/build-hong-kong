"""King Yin Lei Lingnan emerald-glazed ridge dragon-scroll finial (Chiwen / 捲草龍吻).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/king-yin-lei/ridge_ornament.py -- src/landmarks/king-yin-lei/close/ridge-ornament.js
Local metres: origin at ridge saddle base, +X bites inward along ridge, +Z up.
Explicit deterministic mesh construction (100% byte-for-byte reproducible).
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_ellipsoid(pos, scale, rot=(0.0, 0.0, 0.0), u=12, v=8):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((*scale, 1.0))
    )
    rings = []
    v_top = bm.verts.new(M @ Vector((0.0, 0.0, 1.0)))
    v_bot = bm.verts.new(M @ Vector((0.0, 0.0, -1.0)))
    for j in range(1, v):
        phi = math.pi * j / v
        sp, cp = math.sin(phi), math.cos(phi)
        ring = []
        for i in range(u):
            th = 2.0 * math.pi * i / u
            ring.append(bm.verts.new(M @ Vector((sp * math.cos(th), sp * math.sin(th), cp))))
        rings.append(ring)
    for i in range(u):
        i2 = (i + 1) % u
        bm.faces.new((v_top, rings[0][i], rings[0][i2]))
        bm.faces.new((v_bot, rings[-1][i2], rings[-1][i]))
    for j in range(len(rings) - 1):
        r0, r1 = rings[j], rings[j + 1]
        for i in range(u):
            i2 = (i + 1) % u
            bm.faces.new((r0[i], r1[i], r1[i2], r0[i2]))


def add_sweep(pts, rx_list, ry_list, segs=12):
    """Sweep an elliptical cross-section along a 3D spine with deterministic framing."""
    rings = []
    n = len(pts)
    for k in range(n):
        p = Vector(pts[k])
        if k == 0:
            t = (Vector(pts[1]) - p).normalized()
        elif k == n - 1:
            t = (p - Vector(pts[k - 1])).normalized()
        else:
            t = (Vector(pts[k + 1]) - Vector(pts[k - 1])).normalized()
        # Spine lies in X-Z plane, so side normal is reliably +Y
        side = Vector((0.0, 1.0, 0.0))
        norm = t.cross(side).normalized()
        rx, ry = rx_list[k], ry_list[k]
        ring = []
        for i in range(segs):
            th = 2.0 * math.pi * i / segs
            v_pos = p + norm * (rx * math.cos(th)) + side * (ry * math.sin(th))
            ring.append(bm.verts.new(v_pos))
        rings.append(ring)
    # Caps
    c0 = bm.verts.new(Vector(pts[0]))
    c1 = bm.verts.new(Vector(pts[-1]))
    for i in range(segs):
        i2 = (i + 1) % segs
        bm.faces.new((c0, rings[0][i2], rings[0][i]))
        bm.faces.new((c1, rings[-1][i], rings[-1][i2]))
    for k in range(n - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            i2 = (i + 1) % segs
            bm.faces.new((r0[i], r0[i2], r1[i2], r1[i]))


def add_box(pos, size, rot=(0.0, 0.0, 0.0)):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((size[0] * 0.5, size[1] * 0.5, size[2] * 0.5, 1.0))
    )
    coords = [
        (-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1),
        (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1),
    ]
    vs = [bm.verts.new(M @ Vector(c)) for c in coords]
    for f in [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (3, 0, 4, 7)]:
        bm.faces.new([vs[i] for i in f])


# 1. Heavy square-cut Lingnan ridge saddle & plinth gripping the ceramic roof ridge (43.jpg, 48.jpg, 03.jpg)
add_box((0.02, 0.0, 0.08), (0.64, 0.34, 0.16))
add_box((0.02, 0.0, 0.20), (0.56, 0.30, 0.11))

# 2. Chunky square-shouldered Lingnan Chiwen torso & vertical back crest (stocky architectural silhouette matching 43.jpg & 48.jpg!)
add_box((-0.02, 0.0, 0.46), (0.44, 0.26, 0.46))
add_box((-0.08, 0.0, 0.72), (0.36, 0.22, 0.26))
spine = [
    (0.20, 0.0, 0.18),
    (0.02, 0.0, 0.26),
    (-0.15, 0.0, 0.40),
    (-0.24, 0.0, 0.58),
    (-0.24, 0.0, 0.76),
    (-0.14, 0.0, 0.90),
    (0.00, 0.0, 0.93),
    (0.13, 0.0, 0.87),
    (0.18, 0.0, 0.76),
    (0.12, 0.0, 0.66),
    (0.04, 0.0, 0.63),
]
rx_l = [0.19, 0.205, 0.20, 0.19, 0.175, 0.16, 0.145, 0.125, 0.105, 0.082, 0.062]
ry_l = [0.155, 0.16, 0.15, 0.14, 0.13, 0.12, 0.11, 0.098, 0.086, 0.072, 0.058]
add_sweep(spine, rx_l, ry_l, segs=12)

# 3. Inner curling foliate crest scroll filling the dragon loop
scroll_in = [
    (-0.04, 0.0, 0.36),
    (-0.09, 0.0, 0.50),
    (-0.06, 0.0, 0.64),
    (0.02, 0.0, 0.69),
    (0.06, 0.0, 0.61),
]
add_sweep(scroll_in, [0.07, 0.075, 0.065, 0.05, 0.035], [0.06, 0.06, 0.055, 0.045, 0.035], segs=10)

# 4. Serrated ceramic flame/fin projections along the outer rear spine
for i in range(6):
    t = i / 5.0
    ang = 0.20 + t * 2.05
    px = -0.22 - 0.11 * math.sin(ang) + 0.09 * t * t
    pz = 0.28 + t * 0.60
    add_ellipsoid((px, 0.0, pz), (0.085, 0.042, 0.038), (0.0, -0.55 + t * 1.15, 0.0), u=10, v=6)

# 5. Sculpted dragon head & open jaws gripping the ridge beam toward +X
add_ellipsoid((0.25, 0.0, 0.25), (0.16, 0.115, 0.095), (0.0, -0.18, 0.0), u=12, v=8)
add_ellipsoid((0.33, 0.0, 0.29), (0.09, 0.10, 0.065), (0.0, 0.18, 0.0), u=10, v=6)
add_ellipsoid((0.23, 0.0, 0.12), (0.13, 0.095, 0.055), (0.0, 0.15, 0.0), u=10, v=6)

# Eyes, brow ridges, sweeping dragon horns & lateral cloud relief scrolls
for s in (-1.0, 1.0):
    add_ellipsoid((0.20, s * 0.105, 0.31), (0.052, 0.042, 0.042), u=8, v=6)
    add_ellipsoid((0.11, s * 0.115, 0.26), (0.075, 0.045, 0.060), (0.0, 0.35, 0.0), u=8, v=6)
    # Swept back horn
    h_pts = [
        (0.14, s * 0.08, 0.33),
        (0.05, s * 0.11, 0.43),
        (-0.05, s * 0.12, 0.51),
    ]
    for j in range(len(h_pts) - 1):
        a, b = Vector(h_pts[j]), Vector(h_pts[j + 1])
        mid = (a + b) * 0.5
        d = b - a
        add_ellipsoid(mid, (0.032 - j * 0.006, 0.026 - j * 0.005, d.length * 0.62), (0.0, -0.75, 0.0), u=8, v=6)
    # Flank scroll medallion
    add_ellipsoid((-0.05, s * 0.105, 0.44), (0.095, 0.032, 0.11), (0.0, -0.25, 0.0), u=10, v=6)

mesh = bpy.data.meshes.new("KylRidgeOrnament")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "kylRidgeOrnament",
    sys.argv[sys.argv.index("--") + 1],
    "King Yin Lei Lingnan ceramic ridge dragon-scroll finial, Blender 5.2.6 deterministic, 0.1 mm units.",
)
