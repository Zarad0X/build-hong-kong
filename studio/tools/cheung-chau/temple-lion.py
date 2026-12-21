"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cheung-chau/temple-lion.py -- src/landmarks/cheung-chau/close/temple-lion.js
Sculpt one seated Cantonese granite guardian lion for Yuk Hui Temple (Pak Tai Temple), Cheung Chau.
Local metres: origin at base centre of lion plinth cap, -Y front (+Z in Three.js), Z up (~0.98 m tall).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def sphere(cx, cy, cz, rx, ry, rz, rot=(0.0, 0.0, 0.0), u=10, v=7):
    mat = Matrix.Translation((cx, cy, cz)) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((rx, ry, rz, 1.0))
    top = bm.verts.new(mat @ Vector((0.0, 0.0, 1.0)))
    bot = bm.verts.new(mat @ Vector((0.0, 0.0, -1.0)))
    rings = []
    for j in range(1, v):
        phi = math.pi * j / v
        sp, cp = math.sin(phi), math.cos(phi)
        ring = []
        for i in range(u):
            th = 2.0 * math.pi * i / u
            ring.append(bm.verts.new(mat @ Vector((sp * math.cos(th), sp * math.sin(th), cp))))
        rings.append(ring)
    for i in range(u):
        inext = (i + 1) % u
        bm.faces.new((top, rings[0][i], rings[0][inext]))
        bm.faces.new((bot, rings[-1][inext], rings[-1][i]))
    for r in range(len(rings) - 1):
        for i in range(u):
            inext = (i + 1) % u
            bm.faces.new((rings[r][i], rings[r + 1][i], rings[r + 1][inext], rings[r][inext]))


def add_box(cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    vs = [
        bm.verts.new((cx - hx, cy - hy, cz - hz)), bm.verts.new((cx + hx, cy - hy, cz - hz)),
        bm.verts.new((cx + hx, cy + hy, cz - hz)), bm.verts.new((cx - hx, cy + hy, cz - hz)),
        bm.verts.new((cx - hx, cy - hy, cz + hz)), bm.verts.new((cx + hx, cy - hy, cz + hz)),
        bm.verts.new((cx + hx, cy + hy, cz + hz)), bm.verts.new((cx - hx, cy + hy, cz + hz)),
    ]
    for f in [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (3, 0, 4, 7)]:
        bm.faces.new([vs[i] for i in f])


def limb(pts, radii, segs=8):
    rings = []
    n = len(pts)
    for i, (p, r) in enumerate(zip(pts, radii)):
        t = (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized()
        ref = Vector((1.0, 0.0, 0.0)) if abs(t.x) < 0.85 else Vector((0.0, 1.0, 0.0))
        side = t.cross(ref).normalized()
        up = side.cross(t).normalized()
        ring = []
        for j in range(segs):
            a = 2.0 * math.pi * j / segs
            ring.append(bm.verts.new(p + side * (math.cos(a) * r) + up * (math.sin(a) * r)))
        rings.append(ring)
    for i in range(n - 1):
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# Moulded stepped granite cap plinth beneath the lion's paws (0..0.12 m)
add_box(0.0, 0.02, 0.04, 0.62, 0.84, 0.08)
add_box(0.0, 0.02, 0.10, 0.54, 0.76, 0.05)

# Seated torso, muscular chest, and hunched rear haunches (facing -Y = +Z Three.js)
sphere(0.0, -0.04, 0.49, 0.21, 0.22, 0.24, (0.28, 0.0, 0.0), 12, 8)   # broad chest
sphere(0.0, 0.16, 0.34, 0.23, 0.24, 0.21, (-0.22, 0.0, 0.0), 12, 8)   # seated rump / haunches
sphere(0.0, 0.05, 0.43, 0.18, 0.20, 0.17, (0.0, 0.0, 0.0), 10, 7)     # mid back

# Sturdy front legs & paws planted firmly at front (-Y)
for s in (-1.0, 1.0):
    limb(
        [
            Vector((s * 0.165, -0.14, 0.50)),
            Vector((s * 0.175, -0.20, 0.32)),
            Vector((s * 0.165, -0.24, 0.15)),
        ],
        [0.095, 0.078, 0.072],
        segs=8,
    )
    # Front paw & toes
    sphere(s * 0.165, -0.27, 0.15, 0.088, 0.115, 0.058, (0, 0, 0), 8, 6)
    # Bent rear thigh & hind paw tucked beneath haunches
    sphere(s * 0.20, 0.15, 0.26, 0.11, 0.17, 0.13, (0.25, 0, s * 0.12), 9, 6)
    sphere(s * 0.185, 0.03, 0.15, 0.082, 0.11, 0.055, (0, 0, 0), 8, 6)

# Sweeping sculpted Cantonese fanned tail curving up the spine
limb(
    [
        Vector((0.0, 0.34, 0.24)),
        Vector((0.0, 0.41, 0.38)),
        Vector((0.0, 0.37, 0.54)),
        Vector((0.0, 0.29, 0.65)),
    ],
    [0.062, 0.074, 0.086, 0.052],
    segs=8,
)
# Tail plume curls flanking tail tip
for s in (-1.0, 1.0):
    sphere(s * 0.075, 0.33, 0.59, 0.055, 0.055, 0.072, (0.2, 0, s * 0.3), 7, 5)

# Bold Cantonese guardian lion head (large, expressive, proud open roaring muzzle)
hx, hy, hz = 0.0, -0.11, 0.77
sphere(hx, hy, hz, 0.195, 0.205, 0.185, (0.08, 0, 0), 12, 8)                # cranium
sphere(hx, hy - 0.16, hz + 0.015, 0.145, 0.105, 0.075, (-0.1, 0, 0), 10, 7) # upper roaring snout
sphere(hx, hy - 0.15, hz - 0.095, 0.125, 0.095, 0.058, (0.18, 0, 0), 9, 6)  # lower open jaw
sphere(hx, hy - 0.22, hz + 0.04, 0.068, 0.052, 0.048, (0, 0, 0), 8, 5)      # broad nose bridge
# Sculpted pearl inside open mouth
sphere(hx, hy - 0.18, hz - 0.04, 0.044, 0.044, 0.044, (0, 0, 0), 7, 5)

# Eyes, brow bosses, and cupped ears
for s in (-1.0, 1.0):
    sphere(s * 0.105, hy - 0.135, hz + 0.09, 0.056, 0.048, 0.046, (0, 0, 0), 7, 5)  # brow/eye
    sphere(s * 0.195, hy + 0.02, hz + 0.10, 0.062, 0.072, 0.082, (0.2, s * 0.35, 0), 7, 5)  # ear

# Iconic ring of curly spiral mane whorls (螺髻) framing crown and neck
for ring_z, ring_r, count, r_whorl in [
    (hz + 0.13, 0.145, 7, 0.054),
    (hz + 0.04, 0.195, 9, 0.056),
    (hz - 0.07, 0.205, 9, 0.058),
    (hz - 0.17, 0.185, 7, 0.054),
]:
    for i in range(count):
        # Concentrate whorls on sides and back of mane (leave face clear at -Y)
        ang = -0.35 * math.pi + (1.70 * math.pi) * i / (count - 1)
        wx = math.cos(ang) * ring_r
        wy = hy + math.sin(ang) * ring_r + 0.04
        sphere(wx, wy, ring_z, r_whorl, r_whorl, r_whorl * 0.92, (0, 0, 0), 6, 5)

# Sculpted collar bell on front chest
sphere(0.0, -0.25, 0.56, 0.058, 0.052, 0.058, (0, 0, 0), 7, 5)

mesh = bpy.data.meshes.new("YukHuiStoneLion")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("YukHuiStoneLion", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makeYukHuiStoneLion",
    sys.argv[sys.argv.index("--") + 1],
    "Yuk Hui Temple Cheung Chau carved granite guardian lion. Blender 5.2 LTS, 0.1 mm units.",
)
