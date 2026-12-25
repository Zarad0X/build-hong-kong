"""Ten Thousand Buddhas Monastery standing golden Arhat statue (立姿金羅漢).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/arhat_standing.py -- src/landmarks/ten-thousand-buddhas/close/arhat-standing.js
Local metres: origin at cloud/rock base bottom (Z=0), total height ~1.88 m, faces -Y (Three.js +Z front).
Pure deterministic bmesh sculpting (zero voxel_remesh, zero decimate, zero bmesh.ops) with explicit outward
winding checks, Bishop parallel-transport tubes, and sculpted Buddhist facial anatomy (arched brows,
heavy-lidded almond eyes, refined nose bridge & nostrils, warm smiling lips, oval jawline, curved
teardrop earlobes, fluted kasaya skirt, continuous V-collar wrap, draped shoulders & sleeves, anjali hands, mala).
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


def gauss(x, mu, sig):
    d = (x - mu) / sig
    return math.exp(-0.5 * d * d)


def add_loft(rings, cap_bot=True, cap_top=True, sym_tri=False):
    """Connect equal-length 3D point rings into a closed manifold with guaranteed outward winding."""
    n = len(rings[0])
    pts_rings = [[Vector(p) for p in ring] for ring in rings]
    tris = []
    for k in range(len(pts_rings) - 1):
        r0, r1 = pts_rings[k], pts_rings[k + 1]
        for i in range(n):
            j = (i + 1) % n
            tris.append((r0[i], r0[j], r1[j]))
            tris.append((r0[i], r1[j], r1[i]))
    c0 = sum(pts_rings[0], Vector()) / n
    c1 = sum(pts_rings[-1], Vector()) / n
    if cap_bot:
        for i in range(n):
            j = (i + 1) % n
            tris.append((c0, pts_rings[0][j], pts_rings[0][i]))
    if cap_top:
        for i in range(n):
            j = (i + 1) % n
            tris.append((c1, pts_rings[-1][i], pts_rings[-1][j]))
    vol = sum(a.dot(b.cross(c)) for a, b, c in tris)
    flip = vol < 0.0

    def emit(verts):
        bm.faces.new(tuple(reversed(verts)) if flip else verts)

    vrings = [[bm.verts.new(p) for p in ring] for ring in pts_rings]
    for k in range(len(vrings) - 1):
        r0, r1 = vrings[k], vrings[k + 1]
        for i in range(n):
            j = (i + 1) % n
            if sym_tri:
                mx = 0.25 * (r0[i].co.x + r0[j].co.x + r1[i].co.x + r1[j].co.x)
                if mx >= 0.0:
                    emit((r0[i], r0[j], r1[j]))
                    emit((r0[i], r1[j], r1[i]))
                else:
                    emit((r0[i], r0[j], r1[i]))
                    emit((r0[j], r1[j], r1[i]))
            else:
                emit((r0[i], r0[j], r1[j], r1[i]))
    if cap_bot:
        cb = bm.verts.new(c0)
        for i in range(n):
            j = (i + 1) % n
            emit((cb, vrings[0][j], vrings[0][i]))
    if cap_top:
        ct = bm.verts.new(c1)
        for i in range(n):
            j = (i + 1) % n
            emit((ct, vrings[-1][i], vrings[-1][j]))


def add_tube(pts, radii, segs=6, flat_ratio=1.0, ref_hint=None, cap_ends=True):
    pts = [Vector(p) for p in pts]
    n_pts = len(pts)
    tangents = []
    for k in range(n_pts):
        if k == 0:
            t = (pts[1] - pts[0]).normalized()
        elif k == n_pts - 1:
            t = (pts[-1] - pts[-2]).normalized()
        else:
            t = (pts[k + 1] - pts[k - 1]).normalized()
        tangents.append(t)

    t0 = tangents[0]
    ref = Vector(ref_hint).normalized() if ref_hint is not None else (
        Vector((0.0, 1.0, 0.0)) if abs(t0.y) < 0.85 else Vector((1.0, 0.0, 0.0))
    )
    u = ref - t0 * ref.dot(t0)
    if u.length < 1e-5:
        ref = Vector((0.0, 0.0, 1.0))
        u = ref - t0 * ref.dot(t0)
    u.normalize()
    v = t0.cross(u).normalized()

    rings = []
    for k, (p, r, t) in enumerate(zip(pts, radii, tangents)):
        if k > 0:
            u = u - t * u.dot(t)
            if u.length < 1e-5:
                u = v.cross(t)
            u.normalize()
            v = t.cross(u).normalized()
        rings.append([
            p + u * (r * math.cos(i * math.tau / segs)) + v * (r * flat_ratio * math.sin(i * math.tau / segs))
            for i in range(segs)
        ])
    add_loft(rings, cap_bot=cap_ends, cap_top=cap_ends)


def add_ellipsoid(center, radii, rot_mat=None, u=5, v=3):
    rx, ry, rz = radii
    rings = []
    for j in range(1, v + 1):
        phi = -0.5 * math.pi + (j / (v + 1)) * math.pi
        cp, sp = math.cos(phi), math.sin(phi)
        ring = []
        for i in range(u):
            a = (i / u) * math.tau
            p = Vector((rx * cp * math.cos(a), ry * cp * math.sin(a), rz * sp))
            if rot_mat is not None:
                p = rot_mat @ p
            ring.append(p + Vector(center))
        rings.append(ring)
    add_loft(rings, cap_bot=True, cap_top=True)


def add_sculpted_arhat_head(cx, cy, cz, scale=1.0, tilt_x=0.06):
    rot_x = Matrix.Rotation(tilt_x, 4, "X")
    center = Vector((cx, cy, cz))

    def tx(p):
        return (rot_x @ (Vector(p) * scale)) + center

    az_deg = [
        -132.0, -92.0, -64.0, -44.0, -26.0, -11.0,
        0.0,
        11.0, 26.0, 44.0, 64.0, 92.0, 132.0, 180.0,
    ]
    az = [math.radians(d) for d in az_deg]
    ring_spec = [
        (-0.172, 0.066, 0.066,  0.015),
        (-0.130, 0.062, 0.064,  0.013),
        (-0.104, 0.064, 0.070,  0.008),
        (-0.088, 0.076, 0.096, -0.006),
        (-0.058, 0.094, 0.112, -0.008),
        (-0.026, 0.105, 0.118, -0.007),
        ( 0.004, 0.111, 0.122, -0.005),
        ( 0.030, 0.113, 0.122, -0.004),
        ( 0.060, 0.114, 0.126, -0.003),
        ( 0.102, 0.110, 0.123,  0.000),
        ( 0.144, 0.088, 0.100,  0.004),
        ( 0.170, 0.040, 0.046,  0.006),
    ]
    rings = []
    for r_idx, (zr, rx, ry, yoff) in enumerate(ring_spec):
        ring = []
        for th in az:
            ath = abs(th)
            jaw_taper = 1.0 - (0.15 * gauss(ath, 0.80, 0.42) if r_idx in (3, 4) else 0.0)
            x = rx * jaw_taper * math.sin(th)
            y = yoff - ry * math.cos(th)
            if ath < 1.2:
                fwd = 0.0
                if r_idx == 2:
                    fwd -= 0.016 * gauss(ath, 0.0, 0.45)
                elif r_idx == 3:
                    fwd += 0.015 * gauss(ath, 0.0, 0.29)
                elif r_idx == 4:
                    fwd += 0.006 * gauss(ath, 0.48, 0.28)
                elif r_idx == 5:
                    fwd += 0.008 * gauss(ath, 0.0, 0.26)
                    fwd += 0.007 * gauss(ath, 0.48, 0.26)
                elif r_idx == 6:
                    fwd += 0.014 * gauss(ath, 0.50, 0.23)
                elif r_idx == 7:
                    fwd -= 0.014 * gauss(ath, 0.35, 0.16)
                    fwd += 0.007 * gauss(ath, 0.65, 0.20)
                elif r_idx == 8:
                    fwd += 0.008 * gauss(ath, 0.32, 0.26)
                    fwd -= 0.005 * gauss(ath, 0.78, 0.18)
                y -= fwd * math.cos(th * 0.65)
            ring.append(tx((x, y, zr)))
        rings.append(ring)
    add_loft(rings, cap_bot=True, cap_top=True, sym_tri=True)

    # Refined noble Arhat nose & tucked nostrils
    nose_pts = [
        (0.0, -0.116,  0.049),
        (0.0, -0.129,  0.024),
        (0.0, -0.141,  0.001),
        (0.0, -0.130, -0.012),
        (0.0, -0.113, -0.013),
    ]
    add_tube([tx(p) for p in nose_pts], [r * scale for r in (0.006, 0.0092, 0.012, 0.0088, 0.005)],
             segs=5, flat_ratio=1.12, ref_hint=(1, 0, 0))
    for s in (-1.0, 1.0):
        add_ellipsoid(tx((s * 0.012, -0.126, -0.007)), (0.0088 * scale, 0.0088 * scale, 0.0072 * scale), rot_x, u=4, v=2)

    # Expressive heavy-lidded almond eyes & arched wise brows
    for s in (-1.0, 1.0):
        add_ellipsoid(tx((s * 0.038, -0.112, 0.025)), (0.016 * scale, 0.010 * scale, 0.010 * scale), rot_x, u=4, v=2)
        lid_pts = [
            (s * 0.019, -0.117, 0.023),
            (s * 0.031, -0.123, 0.031),
            (s * 0.045, -0.120, 0.030),
            (s * 0.057, -0.108, 0.023),
        ]
        add_tube([tx(p) for p in lid_pts], [0.0028 * scale, 0.0058 * scale, 0.0054 * scale, 0.0026 * scale],
                 segs=4, flat_ratio=0.82, ref_hint=(0, 1, 0))
        low_pts = [
            (s * 0.021, -0.115, 0.020),
            (s * 0.038, -0.120, 0.016),
            (s * 0.055, -0.108, 0.020),
        ]
        add_tube([tx(p) for p in low_pts], [0.0022 * scale, 0.0038 * scale, 0.0022 * scale],
                 segs=3, flat_ratio=0.82, ref_hint=(0, 1, 0))
        brow_pts = [
            (s * 0.011, -0.120, 0.049),
            (s * 0.029, -0.127, 0.058),
            (s * 0.050, -0.119, 0.056),
            (s * 0.069, -0.098, 0.046),
        ]
        add_tube([tx(p) for p in brow_pts], [0.0040 * scale, 0.0064 * scale, 0.0056 * scale, 0.0030 * scale],
                 segs=4, flat_ratio=0.82, ref_hint=(0, 1, 0))

    # Warm smiling Cupid's-bow upper & lower lips
    upper_lip = [
        (-0.029, -0.114, -0.037),
        (-0.011, -0.127, -0.035),
        ( 0.000, -0.128, -0.037),
        ( 0.011, -0.127, -0.035),
        ( 0.029, -0.114, -0.037),
    ]
    add_tube([tx(p) for p in upper_lip], [0.0024 * scale, 0.0056 * scale, 0.0050 * scale, 0.0056 * scale, 0.0024 * scale],
             segs=4, flat_ratio=0.85, ref_hint=(0, 1, 0))
    lower_lip = [
        (-0.026, -0.114, -0.040),
        (-0.009, -0.125, -0.047),
        ( 0.009, -0.125, -0.047),
        ( 0.026, -0.114, -0.040),
    ]
    add_tube([tx(p) for p in lower_lip], [0.0022 * scale, 0.0062 * scale, 0.0062 * scale, 0.0022 * scale],
             segs=4, flat_ratio=0.90, ref_hint=(0, 1, 0))

    # Curved elongated Buddhist ears with rounded teardrop lobes
    for s in (-1.0, 1.0):
        ear_pts = [
            (s * 0.102,  0.002,  0.045),
            (s * 0.114,  0.012,  0.038),
            (s * 0.116,  0.016,  0.010),
            (s * 0.113,  0.012, -0.026),
            (s * 0.110,  0.005, -0.056),
            (s * 0.100,  0.002, -0.074),
        ]
        ear_r = [0.006, 0.011, 0.013, 0.012, 0.014, 0.006]
        add_tube([tx(p) for p in ear_pts], [r * scale for r in ear_r], segs=4, flat_ratio=1.22, ref_hint=(0, 1, 0))


# =========================================================================
# 1. SCULPTED CLOUD / WAVE PEDESTAL & BARE MONASTIC FEET (Z = 0.00 .. 0.22 m)
# =========================================================================
cloud_rings = []
for z, rx, ry, amp in (
    (0.000, 0.36, 0.29, 0.06),
    (0.085, 0.40, 0.32, 0.14),
    (0.195, 0.28, 0.23, 0.04),
):
    ring = []
    for i in range(10):
        a = (i / 10.0) * math.tau
        wave = 1.0 + amp * (0.65 * math.sin(3.0 * a + 0.5) + 0.45 * math.cos(5.0 * a))
        ring.append((rx * wave * math.cos(a), 0.02 + ry * wave * math.sin(a), z))
    cloud_rings.append(ring)
add_loft(cloud_rings, cap_bot=True, cap_top=True)

for s in (-1.0, 1.0):
    add_tube(
        [(s * 0.092, -0.05, 0.195), (s * 0.100, -0.145, 0.190), (s * 0.105, -0.215, 0.185)],
        [0.042, 0.040, 0.026], segs=4, flat_ratio=0.68, ref_hint=(0, 0, 1),
    )


# =========================================================================
# 2. FLOWING FLUTED KASAYA ROBE & SMOOTH SLOPING SHOULDERS (Z = 0.18 .. 1.50 m)
# =========================================================================
robe_rings = []
for k, (z, rx, ry, yoff, famp) in enumerate((
    (0.185, 0.285, 0.215,  0.015, 0.135),
    (0.500, 0.258, 0.196,  0.011, 0.110),
    (0.840, 0.226, 0.174,  0.009, 0.065),
    (1.060, 0.226, 0.168,  0.006, 0.020),
    (1.300, 0.264, 0.162,  0.004, 0.000),
    (1.415, 0.200, 0.130,  0.004, 0.000),
    (1.472, 0.104, 0.092,  0.002, 0.000),
    (1.502, 0.068, 0.068, -0.004, 0.000),
)):
    ring = []
    for i in range(12):
        a = (i / 12.0) * math.tau - math.pi / 2.0
        flute = 1.0 + famp * (0.65 * math.cos(7.0 * a) + 0.35 * math.sin(4.0 * a + 0.3))
        x = rx * flute * math.sin(a)
        y = yoff - ry * flute * math.cos(a)
        if abs(a) < 0.7 and k in (3, 4):
            y += 0.018 * gauss(a, 0.0, 0.30)
        ring.append((x, y, z))
    robe_rings.append(ring)
add_loft(robe_rings, cap_bot=True, cap_top=True)

# Continuous draped V-collar kasaya wrap curving cleanly around back of neck & crossing waist
add_tube(
    [
        ( 0.172, -0.130, 0.890),
        ( 0.072, -0.162, 1.030),
        (-0.052, -0.158, 1.190),
        (-0.134, -0.112, 1.345),
        (-0.108,  0.008, 1.442),
        ( 0.000,  0.080, 1.470),
        ( 0.108,  0.008, 1.442),
        ( 0.134, -0.112, 1.345),
        ( 0.048, -0.152, 1.215),
        (-0.036, -0.148, 1.130),
    ],
    [0.020, 0.034, 0.036, 0.036, 0.032, 0.028, 0.032, 0.036, 0.032, 0.016],
    segs=3, flat_ratio=0.58, ref_hint=(0, -1, 0),
)


# =========================================================================
# 3. SMOOTHLY BLENDED ARMS, SLEEVES, ANJALI HANDS & HANGING PRAYER BEAD MALA
# =========================================================================
for s in (-1.0, 1.0):
    arm_pts = [
        (s * 0.148,  0.008, 1.345),
        (s * 0.226, -0.010, 1.285),
        (s * 0.248, -0.052, 1.195),
        (s * 0.230, -0.118, 1.102),
        (s * 0.148, -0.198, 1.155),
        (s * 0.044, -0.255, 1.200),
    ]
    add_tube(arm_pts, [0.052, 0.074, 0.074, 0.072, 0.060, 0.038], segs=5, flat_ratio=0.92, ref_hint=(0, -1, 0))
    sleeve_pts = [
        (s * 0.210, -0.112, 1.106),
        (s * 0.186, -0.142, 0.995),
        (s * 0.155, -0.152, 0.920),
    ]
    add_tube(sleeve_pts, [0.042, 0.052, 0.026], segs=3, flat_ratio=0.68, ref_hint=(0, -1, 0))

hand_rings = []
for z, rx, ry, yc in (
    (1.148, 0.046, 0.038, -0.250),
    (1.225, 0.052, 0.050, -0.272),
    (1.305, 0.018, 0.022, -0.258),
):
    hand_rings.append([(rx * math.cos(i * math.tau / 6.0), yc + ry * math.sin(i * math.tau / 6.0), z) for i in range(6)])
add_loft(hand_rings, cap_bot=True, cap_top=True)

mala_pts = []
mala_r = []
for k in range(9):
    t = k / 8.0
    ang = (t - 0.5) * math.pi
    bx = 0.085 * math.sin(ang)
    by = -0.148 - 0.085 * math.cos(ang)
    bz = 1.420 - 0.355 * math.cos(ang)
    mala_pts.append((bx, by, bz))
    mala_r.append(0.014 if k % 2 == 0 else 0.009)
add_tube(mala_pts, mala_r, segs=3, flat_ratio=1.0, ref_hint=(0, -1, 0))


# =========================================================================
# 4. CRISP SCULPTED STANDING ARHAT HEAD & TEARDROP EARS
# =========================================================================
add_sculpted_arhat_head(0.0, -0.015, 1.678, scale=1.02, tilt_x=0.06)

mesh = bpy.data.meshes.new("TTBArhatStanding")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "ttbArhatStanding",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery standing golden Arhat statue, Blender 5.2.6 deterministic bmesh sculpt, 0.1 mm units.",
)
