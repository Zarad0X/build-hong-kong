"""Sha Tin Che Kung Temple main-gate carved granite guardian lion (沙田車公廟正門石獅子).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/guardian_lion.py -- src/landmarks/che-kung-temple/close/guardian-lion.js
Local metres: origin at pedestal base (Z=0), total height ~3.35 m, facing -Y in Blender (+Z in Three.js).
100% deterministic explicit lathe/sweep/ring-loft construction for byte-identical rebuilds.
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


def cap_ring(ring, flip=False):
    pts = [v.co.copy() for v in ring]
    ctr = sum(pts, Vector((0.0, 0.0, 0.0))) / len(pts)
    cv = bm.verts.new(ctr)
    vs = [bm.verts.new(p) for p in pts]
    n = len(vs)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((cv, vs[j], vs[i]) if flip else (cv, vs[i], vs[j]))


def add_rect_prism_stack(tiers):
    """Build stepped rectangular/chamfered stone Sumeru pedestal from (hx, hy, ch, z) rings."""
    rings = []
    for hx, hy, ch, z in tiers:
        pts = [
            (hx - ch, -hy), (hx, -hy + ch),
            (hx, hy - ch), (hx - ch, hy),
            (-hx + ch, hy), (-hx, hy - ch),
            (-hx, -hy + ch), (-hx + ch, -hy),
        ]
        rings.append([bm.verts.new((x, y, z)) for x, y in pts])
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        n = len(r0)
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    cap_ring(rings[0], flip=True)
    cap_ring(rings[-1], flip=False)


def add_ellipsoid(pos, scale, rot=(0.0, 0.0, 0.0), u=12, v=7):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((*scale, 1.0))
    )
    rings = []
    for iv in range(1, v):
        phi = math.pi * iv / v
        sp, cp = math.sin(phi), math.cos(phi)
        ring = []
        for iu in range(u):
            th = 2.0 * math.pi * iu / u
            pt = M @ Vector((sp * math.cos(th), sp * math.sin(th), cp))
            ring.append(bm.verts.new(pt))
        rings.append(ring)
    top = bm.verts.new(M @ Vector((0.0, 0.0, 1.0)))
    bot = bm.verts.new(M @ Vector((0.0, 0.0, -1.0)))
    for iu in range(u):
        ju = (iu + 1) % u
        bm.faces.new((top, rings[0][iu], rings[0][ju]))
        bm.faces.new((bot, rings[-1][ju], rings[-1][iu]))
    for iv in range(len(rings) - 1):
        r0, r1 = rings[iv], rings[iv + 1]
        for iu in range(u):
            ju = (iu + 1) % u
            bm.faces.new((r0[iu], r1[iu], r1[ju], r0[ju]))


def add_sweep(path, rx_list, ry_list, segs=10):
    rings = []
    for idx, p in enumerate(path):
        p = Vector(p)
        if idx == 0:
            t = (Vector(path[1]) - p).normalized()
        elif idx == len(path) - 1:
            t = (p - Vector(path[-2])).normalized()
        else:
            t = (Vector(path[idx + 1]) - Vector(path[idx - 1])).normalized()
        ref = Vector((1.0, 0.0, 0.0)) if abs(t.x) < 0.85 else Vector((0.0, 0.0, 1.0))
        u = ref.cross(t).normalized()
        v = t.cross(u).normalized()
        rx, ry = rx_list[idx], ry_list[idx]
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            pt = p + u * (rx * math.cos(a)) + v * (ry * math.sin(a))
            ring.append(bm.verts.new(pt))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    cap_ring(rings[0], flip=True)
    cap_ring(rings[-1], flip=False)


# 1. Monumental carved Sumeru granite pedestal matching HK_STN_CheKungTemple_FrontOutside.JPG (Z = 0.0 .. 1.38 m)
add_rect_prism_stack([
    (0.86, 1.02, 0.06, 0.00),
    (0.86, 1.02, 0.06, 0.16),
    (0.76, 0.92, 0.05, 0.22),
    (0.74, 0.90, 0.05, 0.36),
    (0.68, 0.84, 0.04, 0.44),
    (0.64, 0.80, 0.04, 0.96),  # waisted carved panel drum
    (0.72, 0.88, 0.05, 1.06),  # lotus-petal upper cornice
    (0.75, 0.91, 0.06, 1.18),
    (0.66, 0.82, 0.06, 1.24),
    (0.62, 0.78, 0.06, 1.38),  # lion seat plinth
])

# 2. Seated Cantonese lion torso, haunches & proud broad chest (Z = 1.38 .. 2.75 m, facing -Y)
add_sweep(
    [
        (0.0, 0.36, 1.56),   # seated rump
        (0.0, 0.24, 1.82),   # lower back
        (0.0, 0.08, 2.12),   # waist tapering slightly
        (0.0, -0.08, 2.40),  # proud broad chest
        (0.0, -0.14, 2.66),  # neck base
    ],
    [0.36, 0.35, 0.31, 0.40, 0.32],
    [0.36, 0.34, 0.30, 0.36, 0.30],
    segs=14,
)

# 3. Muscular forelegs planted firmly on pedestal front & paw resting on brocade ball
#    Left foreleg straight planted on front corner
add_sweep(
    [(-0.26, -0.18, 2.38), (-0.28, -0.34, 2.02), (-0.27, -0.44, 1.66), (-0.26, -0.48, 1.44)],
    [0.14, 0.125, 0.115, 0.145],
    [0.14, 0.125, 0.115, 0.155],
    segs=10,
)
#    Right foreleg raised slightly to grip brocade sphere (繡球)
add_sweep(
    [(0.26, -0.18, 2.38), (0.30, -0.36, 2.08), (0.28, -0.48, 1.82), (0.24, -0.52, 1.68)],
    [0.14, 0.125, 0.115, 0.135],
    [0.14, 0.125, 0.115, 0.145],
    segs=10,
)
#    Carved brocade ball (繡球) under right forepaw
add_ellipsoid((0.24, -0.50, 1.54), (0.165, 0.165, 0.160), u=12, v=8)

#    Folded hind haunches flanking the rump
for s in (-1.0, 1.0):
    add_ellipsoid((s * 0.32, 0.24, 1.68), (0.20, 0.28, 0.25), (0.25, 0.0, s * 0.18), u=10, v=6)
    add_ellipsoid((s * 0.30, -0.02, 1.46), (0.14, 0.22, 0.10), u=10, v=5)  # hind paws

# 4. Expressive Cantonese lion head (Z = 2.66 .. 3.34 m, facing -Y)
add_ellipsoid((0.0, -0.16, 2.94), (0.34, 0.33, 0.33), u=14, v=8)          # cranium
add_ellipsoid((0.0, -0.42, 2.86), (0.25, 0.18, 0.14), (0.12, 0.0, 0.0))   # wide muzzle
add_ellipsoid((0.0, -0.52, 2.91), (0.14, 0.10, 0.09))                     # broad lion nose
add_ellipsoid((0.0, -0.40, 2.68), (0.21, 0.16, 0.09), (-0.15, 0.0, 0.0))  # open roaring lower jaw
add_ellipsoid((0.0, -0.44, 2.76), (0.075, 0.075, 0.075), u=8, v=6)        # stone pearl inside open mouth

for s in (-1.0, 1.0):
    add_ellipsoid((s * 0.16, -0.40, 3.04), (0.078, 0.068, 0.068), u=8, v=6) # bulging fierce eyes
    add_ellipsoid((s * 0.16, -0.37, 3.12), (0.11, 0.065, 0.055), (0.0, s * 0.2, 0.0), u=8, v=5) # heavy brow
    add_ellipsoid((s * 0.31, -0.14, 3.06), (0.08, 0.09, 0.11), (0.0, 0.0, s * 0.3), u=8, v=5)   # rounded ears

# 5. Signature spiral curly mane whorls (螺旋獅鬃) framing head & shoulders
for ring_z, rad, cnt in [(3.18, 0.24, 9), (2.98, 0.34, 12), (2.74, 0.38, 12), (2.54, 0.34, 10)]:
    for i in range(cnt):
        ang = -math.pi * 0.22 + (math.pi * 1.44) * i / max(1, cnt - 1)
        px = rad * math.cos(ang)
        py = -0.10 + rad * math.sin(ang) * 0.95
        if py < -0.34:
            continue
        add_ellipsoid((px, py, ring_z), (0.088, 0.088, 0.076), u=8, v=5)

# 6. Ornate collar bell & chest ribbon
add_ellipsoid((0.0, -0.38, 2.46), (0.095, 0.085, 0.095), u=10, v=6)
add_sweep(
    [(-0.28, -0.22, 2.54), (-0.14, -0.36, 2.46), (0.0, -0.40, 2.44), (0.14, -0.36, 2.46), (0.28, -0.22, 2.54)],
    [0.042] * 5,
    [0.042] * 5,
    segs=6,
)

# 7. Thick curled sweeping lion tail rising along the back (+Y)
add_sweep(
    [(0.0, 0.42, 1.56), (0.0, 0.54, 1.78), (0.0, 0.50, 2.08), (0.0, 0.38, 2.34), (0.0, 0.30, 2.46)],
    [0.085, 0.105, 0.125, 0.145, 0.110],
    [0.085, 0.100, 0.115, 0.130, 0.100],
    segs=8,
)

mesh = bpy.data.meshes.new("CheKungGuardianLion")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "cheKungGuardianLion",
    out,
    "Sha Tin Che Kung Temple main-gate granite guardian lion (Blender 5.2.6 LTS), 0.1 mm units.",
)
