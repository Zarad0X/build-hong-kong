"""Sha Tin Che Kung Temple main-gate carved granite guardian lion (沙田車公廟正門石獅子).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/guardian_lion.py -- src/landmarks/che-kung-temple/close/guardian-lion.js
Local metres: origin at pedestal base (Z=0), total height ~3.90 m (pedestal 1.66 m + seated lion 2.24 m),
facing -Y in Blender (+Z in Three.js).
Matches HK_STN_CheKungTemple_FrontOutside.JPG, Sha_Tin_Che_Kung_Temple_01.jpg & 202511_Che_Kung_Temple,_Sha_Tin_01.jpg.
100% deterministic explicit lathe/sweep/ring-loft construction for byte-identical rebuilds.
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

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


def add_box(pos, half, rot=(0.0, 0.0, 0.0)):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((half[0] * 2.0, half[1] * 2.0, half[2] * 2.0, 1.0))
    )
    bmesh.ops.create_cube(bm, size=1.0, matrix=M)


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


# 1. Tall monumental carved Sumeru granite pedestal matching shatin-01.jpg & front-outside.jpg (Z = 0.00 .. 1.66 m)
#    Proportions: broad 1.94 x 2.28 m base plinth, stepped lotus mouldings, tall waisted die, carved upper cornice
add_rect_prism_stack([
    (0.97, 1.14, 0.07, 0.00),
    (0.97, 1.14, 0.07, 0.22),
    (0.87, 1.04, 0.06, 0.30),
    (0.85, 1.02, 0.06, 0.46),
    (0.77, 0.94, 0.05, 0.56),
    (0.73, 0.90, 0.05, 1.16),  # tall waisted carved relief drum
    (0.84, 1.01, 0.06, 1.28),  # flared lotus-petal upper cornice
    (0.87, 1.04, 0.07, 1.42),
    (0.76, 0.93, 0.06, 1.50),
    (0.72, 0.89, 0.06, 1.66),  # lion seat plinth top
])

#    Carved Sumeru relief panel frames, cloud scrolls & lotus-petal bands around pedestal drum (Z = 0.36 .. 1.42 m)
for s in (-1.0, 1.0):
    # Outer sunken panel frame & inner carved ruyi-cloud medallion on front/back and side die faces
    add_box((0.0, s * 0.915, 0.86), (0.56, 0.032, 0.24))
    add_box((0.0, s * 0.942, 0.86), (0.42, 0.022, 0.15))
    add_ellipsoid((0.0, s * 0.955, 0.86), (0.16, 0.045, 0.11), u=10, v=5)
    for ox in (-0.28, 0.28):
        add_ellipsoid((ox, s * 0.950, 0.86), (0.09, 0.038, 0.075), u=8, v=4)
    add_box((s * 0.745, 0.0, 0.86), (0.032, 0.70, 0.24))
    add_box((s * 0.772, 0.0, 0.86), (0.022, 0.54, 0.15))
    add_ellipsoid((s * 0.785, 0.0, 0.86), (0.045, 0.18, 0.11), u=10, v=5)
    # Continuous carved lotus-petal bead bosses along upper cornice (Z=1.33) & lower plinth (Z=0.41)
    for k in range(-3, 4):
        add_ellipsoid((k * 0.23, s * 1.00, 1.33), (0.085, 0.065, 0.068), u=7, v=4)
        add_ellipsoid((k * 0.24, s * 1.03, 0.41), (0.088, 0.065, 0.068), u=7, v=4)
    for k in range(-3, 4):
        add_ellipsoid((s * 0.84, k * 0.27, 1.33), (0.065, 0.092, 0.068), u=7, v=4)
        add_ellipsoid((s * 0.87, k * 0.28, 0.41), (0.065, 0.095, 0.068), u=7, v=4)

# Helper: scale & lift all lion coordinates cleanly atop pedestal Z = 1.66 m (lion height ~2.26 m -> top ~3.92 m!)
S = 1.15
Z0 = 1.66


def L(x, y, z):
    return (x * S, y * S, Z0 + (z - 1.38) * S)


def LS(sx, sy, sz):
    return (sx * S, sy * S, sz * S)


# 2. Seated Cantonese lion torso, muscular haunches & proud broad chest (Z = 1.66 .. 3.16 m, facing -Y)
add_sweep(
    [
        L(0.0, 0.36, 1.56),   # seated rump
        L(0.0, 0.24, 1.82),   # lower back
        L(0.0, 0.08, 2.12),   # waist
        L(0.0, -0.08, 2.40),  # broad proud chest
        L(0.0, -0.14, 2.66),  # neck base
    ],
    [r * S for r in (0.37, 0.36, 0.32, 0.42, 0.34)],
    [r * S for r in (0.37, 0.35, 0.31, 0.38, 0.32)],
    segs=14,
)

# 3. Muscular forelegs planted firmly on pedestal front & right paw gripping brocade sphere (繡球)
add_sweep(
    [L(-0.26, -0.18, 2.38), L(-0.28, -0.34, 2.02), L(-0.27, -0.44, 1.66), L(-0.26, -0.48, 1.44)],
    [r * S for r in (0.145, 0.130, 0.120, 0.155)],
    [r * S for r in (0.145, 0.130, 0.120, 0.165)],
    segs=10,
)
add_sweep(
    [L(0.26, -0.18, 2.38), L(0.30, -0.36, 2.08), L(0.28, -0.48, 1.82), L(0.24, -0.52, 1.68)],
    [r * S for r in (0.145, 0.130, 0.120, 0.140)],
    [r * S for r in (0.145, 0.130, 0.120, 0.150)],
    segs=10,
)
# Carved brocade ball (繡球) under right forepaw
add_ellipsoid(L(0.24, -0.50, 1.54), LS(0.17, 0.17, 0.165), u=12, v=8)

# Folded muscular hind haunches flanking the rump
for s in (-1.0, 1.0):
    add_ellipsoid(L(s * 0.33, 0.24, 1.68), LS(0.21, 0.29, 0.26), (0.25, 0.0, s * 0.18), u=10, v=6)
    add_ellipsoid(L(s * 0.30, -0.02, 1.46), LS(0.15, 0.23, 0.11), u=10, v=5)

# 4. Expressive monumental Cantonese lion head (Z = 3.10 .. 3.92 m, facing -Y)
add_ellipsoid(L(0.0, -0.16, 2.94), LS(0.35, 0.34, 0.34), u=14, v=8)          # cranium
add_ellipsoid(L(0.0, -0.42, 2.86), LS(0.26, 0.19, 0.15), (0.12, 0.0, 0.0))   # wide roaring muzzle
add_ellipsoid(L(0.0, -0.53, 2.91), LS(0.15, 0.105, 0.095))                   # broad flared lion nose
add_ellipsoid(L(0.0, -0.40, 2.68), LS(0.22, 0.17, 0.095), (-0.15, 0.0, 0.0)) # open roaring lower jaw
add_ellipsoid(L(0.0, -0.44, 2.76), LS(0.08, 0.08, 0.08), u=8, v=6)           # carved stone pearl in mouth

for s in (-1.0, 1.0):
    add_ellipsoid(L(s * 0.16, -0.40, 3.04), LS(0.082, 0.072, 0.072), u=8, v=6)                 # fierce bulging eyes
    add_ellipsoid(L(s * 0.16, -0.37, 3.12), LS(0.118, 0.068, 0.058), (0.0, s * 0.22, 0.0), u=8, v=5)  # overhanging brow
    add_ellipsoid(L(s * 0.32, -0.14, 3.06), LS(0.085, 0.095, 0.115), (0.0, 0.0, s * 0.3), u=8, v=5)   # sculpted ears

# 5. Dense double-tier spiral curly mane whorls (螺旋獅鬃) + sculpted jaw fangs & paw claws
for s in (-1.0, 1.0):
    add_ellipsoid(L(s * 0.13, -0.49, 2.79), LS(0.032, 0.034, 0.065), u=6, v=4)  # fangs
    for ci in (-1, 0, 1):
        add_ellipsoid(L(-0.26 + ci * 0.06, -0.60, 1.40), LS(0.038, 0.062, 0.045), u=6, v=4)
        add_ellipsoid(L(0.24 + ci * 0.055, -0.61, 1.63), LS(0.036, 0.058, 0.042), u=6, v=4)

for ring_z, rad, cnt in [(3.22, 0.24, 10), (3.04, 0.34, 13), (2.82, 0.39, 14), (2.60, 0.37, 12), (2.42, 0.33, 10)]:
    for i in range(cnt):
        ang = -math.pi * 0.24 + (math.pi * 1.48) * i / max(1, cnt - 1)
        px = rad * math.cos(ang)
        py = -0.10 + rad * math.sin(ang) * 0.95
        if py < -0.35:
            continue
        add_ellipsoid(L(px, py, ring_z), LS(0.086, 0.086, 0.074), u=7, v=5)

# 6. Ornate collar bell & carved chest ribbon
add_ellipsoid(L(0.0, -0.39, 2.46), LS(0.10, 0.09, 0.10), u=10, v=6)
add_sweep(
    [L(-0.28, -0.22, 2.54), L(-0.14, -0.36, 2.46), L(0.0, -0.40, 2.44), L(0.14, -0.36, 2.46), L(0.28, -0.22, 2.54)],
    [0.045 * S] * 5,
    [0.045 * S] * 5,
    segs=6,
)

# 7. Thick curled sweeping lion tail rising along the back (+Y)
add_sweep(
    [L(0.0, 0.42, 1.56), L(0.0, 0.54, 1.78), L(0.0, 0.50, 2.08), L(0.0, 0.38, 2.34), L(0.0, 0.30, 2.46)],
    [r * S for r in (0.09, 0.11, 0.13, 0.15, 0.115)],
    [r * S for r in (0.09, 0.105, 0.12, 0.135, 0.105)],
    segs=8,
)

# Deterministic multi-ray BVH Ambient Occlusion packed into UV (u = AO crevice..ridge, v = height)!
bm.normal_update()
bvh = BVHTree.FromBMesh(bm)
golden = math.pi * (3.0 - math.sqrt(5.0))
hemi_dirs = []
N_RAYS = 18
for i in range(N_RAYS):
    z = (i + 0.5) / N_RAYS
    r = math.sqrt(max(0.0, 1.0 - z * z))
    th = i * golden
    hemi_dirs.append((r * math.cos(th), r * math.sin(th), z))

uv_layer = bm.loops.layers.uv.new("UVMap")
vert_uv = {}
for v in bm.verts:
    n = v.normal
    if n.length < 1e-6:
        n = Vector((0.0, 0.0, 1.0))
    else:
        n = n.normalized()
    ref = Vector((1.0, 0.0, 0.0)) if abs(n.x) < 0.85 else Vector((0.0, 1.0, 0.0))
    t1 = ref.cross(n).normalized()
    t2 = n.cross(t1).normalized()
    orig = v.co + n * 0.015
    occ = 0.0
    for dx, dy, dz in hemi_dirs:
        d = (t1 * dx + t2 * dy + n * dz).normalized()
        hit = bvh.ray_cast(orig, d, 0.90)
        if hit[0] is not None:
            occ += 1.0 - 0.55 * (hit[3] / 0.90)
    ao = 1.0 - occ / N_RAYS
    u_ao = max(0.02, min(0.98, (ao - 0.12) / 0.84))
    v_h = max(0.02, min(0.98, v.co.z / 3.92))
    vert_uv[v] = (u_ao, v_h)

for f in bm.faces:
    for loop in f.loops:
        loop[uv_layer].uv = vert_uv[loop.vert]

mesh = bpy.data.meshes.new("CheKungGuardianLion")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "cheKungGuardianLion",
    out,
    "Sha Tin Che Kung Temple main-gate weathered dark granite guardian lion (Blender 5.2.6 LTS), 0.1 mm units.",
    uv=True,
)
