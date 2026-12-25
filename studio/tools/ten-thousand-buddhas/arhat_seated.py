"""Ten Thousand Buddhas Monastery seated golden Arhat / Buddha statue (坐姿金羅漢／佛像).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/arhat_seated.py -- src/landmarks/ten-thousand-buddhas/close/arhat-seated.js
Local metres: origin at lotus-throne bottom (Z=0), total height ~1.44 m, faces -Y (Three.js +Z front).
Pure deterministic bmesh sculpting (zero voxel_remesh, zero decimate, zero bmesh.ops) with explicit outward
winding checks, Bishop parallel-transport tubes, and sculpted Buddhist facial anatomy (arched brows,
heavy-lidded almond eyes, refined nose bridge & nostrils, serene smiling lips, oval jawline, curved
teardrop earlobes, continuous V-collar kasaya robe, smooth draped shoulders & sleeves, dhyana mudra hands,
and carved 8-petal lotus throne).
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
    # Compute signed volume of closed loft to deterministically enforce outward-pointing normals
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
    """Twist-free parallel-transport (Bishop frame) tube loft along 3D polyline."""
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
    """Pure deterministic lofted ellipsoid (zero bmesh.ops)."""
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


def add_sculpted_arhat_head(cx, cy, cz, scale=1.0, tilt_x=0.05):
    """Refined noble oval Buddhist Arhat head with seamless sculptural facial relief."""
    rot_x = Matrix.Rotation(tilt_x, 4, "X")
    center = Vector((cx, cy, cz))

    def tx(p):
        return (rot_x @ (Vector(p) * scale)) + center

    az_deg = [
        -128.0, -86.0, -56.0, -34.0, -16.0,
        0.0,
        16.0, 34.0, 56.0, 86.0, 128.0, 180.0,
    ]
    az = [math.radians(d) for d in az_deg]
    ring_spec = [
        (-0.172, 0.068, 0.068,  0.015),
        (-0.130, 0.064, 0.066,  0.013),
        (-0.104, 0.066, 0.072,  0.008),
        (-0.088, 0.078, 0.098, -0.006),
        (-0.058, 0.096, 0.114, -0.008),
        (-0.026, 0.107, 0.120, -0.007),
        ( 0.004, 0.113, 0.124, -0.005),
        ( 0.030, 0.115, 0.124, -0.004),
        ( 0.060, 0.116, 0.128, -0.003),
        ( 0.102, 0.112, 0.125,  0.000),
        ( 0.144, 0.090, 0.102,  0.004),
        ( 0.170, 0.042, 0.048,  0.006),
    ]
    rings = []
    for r_idx, (zr, rx, ry, yoff) in enumerate(ring_spec):
        ring = []
        for th in az:
            ath = abs(th)
            jaw_taper = 1.0 - (0.14 * gauss(ath, 0.80, 0.42) if r_idx in (3, 4) else 0.0)
            x = rx * jaw_taper * math.sin(th)
            y = yoff - ry * math.cos(th)
            if ath < 1.2:
                fwd = 0.0
                if r_idx == 2:
                    fwd -= 0.015 * gauss(ath, 0.0, 0.45)
                elif r_idx == 3:
                    fwd += 0.014 * gauss(ath, 0.0, 0.30)
                elif r_idx == 4:
                    fwd += 0.006 * gauss(ath, 0.48, 0.28)
                elif r_idx == 5:
                    fwd += 0.008 * gauss(ath, 0.0, 0.26)
                    fwd += 0.007 * gauss(ath, 0.48, 0.26)
                elif r_idx == 6:
                    fwd += 0.012 * gauss(ath, 0.50, 0.24)
                elif r_idx == 7:
                    fwd -= 0.013 * gauss(ath, 0.35, 0.16)
                    fwd += 0.007 * gauss(ath, 0.65, 0.20)
                elif r_idx == 8:
                    fwd += 0.007 * gauss(ath, 0.32, 0.26)
                    fwd -= 0.005 * gauss(ath, 0.78, 0.18)
                y -= fwd * math.cos(th * 0.65)
            ring.append(tx((x, y, zr)))
        rings.append(ring)
    add_loft(rings, cap_bot=True, cap_top=True, sym_tri=True)

    # Refined straight nose bridge, rounded tip & tucked nostril wings
    nose_pts = [
        (0.0, -0.118,  0.048),
        (0.0, -0.130,  0.024),
        (0.0, -0.142,  0.002),
        (0.0, -0.132, -0.011),
        (0.0, -0.115, -0.012),
    ]
    add_tube([tx(p) for p in nose_pts], [r * scale for r in (0.006, 0.009, 0.0115, 0.0085, 0.005)],
             segs=5, flat_ratio=1.12, ref_hint=(1, 0, 0))
    for s in (-1.0, 1.0):
        add_ellipsoid(tx((s * 0.012, -0.128, -0.006)), (0.0085 * scale, 0.0085 * scale, 0.007 * scale), rot_x, u=4, v=2)

    # Serene heavy-lidded almond eyes & graceful arched brows
    for s in (-1.0, 1.0):
        add_ellipsoid(tx((s * 0.039, -0.114, 0.025)), (0.016 * scale, 0.010 * scale, 0.010 * scale), rot_x, u=4, v=2)
        lid_pts = [
            (s * 0.020, -0.119, 0.023),
            (s * 0.032, -0.125, 0.031),
            (s * 0.046, -0.122, 0.030),
            (s * 0.058, -0.110, 0.023),
        ]
        add_tube([tx(p) for p in lid_pts], [0.0028 * scale, 0.0056 * scale, 0.0052 * scale, 0.0026 * scale],
                 segs=4, flat_ratio=0.82, ref_hint=(0, 1, 0))
        low_pts = [
            (s * 0.022, -0.117, 0.020),
            (s * 0.039, -0.122, 0.016),
            (s * 0.056, -0.110, 0.020),
        ]
        add_tube([tx(p) for p in low_pts], [0.0022 * scale, 0.0038 * scale, 0.0022 * scale],
                 segs=3, flat_ratio=0.82, ref_hint=(0, 1, 0))
        brow_pts = [
            (s * 0.012, -0.122, 0.048),
            (s * 0.030, -0.128, 0.056),
            (s * 0.051, -0.120, 0.054),
            (s * 0.070, -0.100, 0.045),
        ]
        add_tube([tx(p) for p in brow_pts], [0.0038 * scale, 0.0060 * scale, 0.0054 * scale, 0.0028 * scale],
                 segs=4, flat_ratio=0.82, ref_hint=(0, 1, 0))

    # Serene smiling Cupid's-bow upper & lower lips
    upper_lip = [
        (-0.028, -0.116, -0.038),
        (-0.011, -0.129, -0.035),
        ( 0.000, -0.130, -0.037),
        ( 0.011, -0.129, -0.035),
        ( 0.028, -0.116, -0.038),
    ]
    add_tube([tx(p) for p in upper_lip], [0.0024 * scale, 0.0056 * scale, 0.0050 * scale, 0.0056 * scale, 0.0024 * scale],
             segs=4, flat_ratio=0.85, ref_hint=(0, 1, 0))
    lower_lip = [
        (-0.025, -0.116, -0.041),
        (-0.009, -0.127, -0.047),
        ( 0.009, -0.127, -0.047),
        ( 0.025, -0.116, -0.041),
    ]
    add_tube([tx(p) for p in lower_lip], [0.0022 * scale, 0.0062 * scale, 0.0062 * scale, 0.0022 * scale],
             segs=4, flat_ratio=0.90, ref_hint=(0, 1, 0))

    # Curved elongated Buddhist ears with rounded teardrop lobes
    for s in (-1.0, 1.0):
        ear_pts = [
            (s * 0.104,  0.002,  0.044),
            (s * 0.118,  0.015,  0.014),
            (s * 0.114,  0.008, -0.042),
            (s * 0.102,  0.002, -0.074),
        ]
        ear_r = [0.006, 0.013, 0.014, 0.006]
        add_tube([tx(p) for p in ear_pts], [r * scale for r in ear_r], segs=4, flat_ratio=1.22, ref_hint=(0, 1, 0))


# =========================================================================
# 1. LOW STEPPED LOTUS CUSHION PLINTH (Z = 0.00 .. 0.12 m — clean base, NO stacked donut!)
# =========================================================================
ped_rings = []
for z, rx, ry, lobe in (
    (0.000, 0.375, 0.295, 0.00),
    (0.115, 0.365, 0.285, 0.02),
):
    ped_rings.append([
        (rx * (1.0 + lobe * math.cos(8.0 * i * math.tau / 10.0)) * math.cos(i * math.tau / 10.0),
         0.015 + ry * (1.0 + lobe * math.cos(8.0 * i * math.tau / 10.0)) * math.sin(i * math.tau / 10.0),
         z)
        for i in range(10)
    ])
add_loft(ped_rings, cap_bot=True, cap_top=False)


# =========================================================================
# 2. UNIFIED CONTINUOUS DRAPED SEATED ROBE, SCULPTED KNEES & SMOOTH ROUNDED SHOULDERS
#    (12 circumferential segments, 9 smooth rings — ZERO stacked-donut seam, ZERO faceted chest!)
# =========================================================================
body_rings = []
N_BODY = 12
# (z, rx, ry, yoff, knee_w, fold_amp, lap_hollow, hem_dip)
body_spec = (
    (0.108, 0.355, 0.275,  0.012, 0.14, 0.044, 0.05, 0.045),
    (0.215, 0.388, 0.288, -0.012, 0.22, 0.058, 0.11, 0.022),
    (0.335, 0.348, 0.254, -0.002, 0.17, 0.044, 0.10, 0.000),
    (0.460, 0.246, 0.190,  0.032, 0.03, 0.030, 0.02, 0.000),
    (0.655, 0.232, 0.176,  0.036, 0.00, 0.026, 0.00, 0.000),
    (0.845, 0.250, 0.164,  0.026, 0.00, 0.020, 0.00, 0.000),
    (0.945, 0.215, 0.142,  0.020, 0.00, 0.010, 0.00, 0.000),
    (1.015, 0.132, 0.102,  0.016, 0.00, 0.000, 0.00, 0.000),
    (1.076, 0.066, 0.066,  0.013, 0.00, 0.000, 0.00, 0.000),
)
for k, (z, rx, ry, yoff, kw, famp, hollow, hdip) in enumerate(body_spec):
    ring = []
    for i in range(N_BODY):
        a = (i / N_BODY) * math.tau - math.pi / 2.0  # 0 = straight front (-Y)
        knee = 1.0 + kw * gauss(abs(abs(a) - 1.02), 0.0, 0.38)
        valley = 1.0 - hollow * gauss(a, 0.0, 0.42)
        phase = 5.0 * a + (k * 0.35 if k >= 4 else 0.0)
        drape = 1.0 + (famp * math.sin(phase) if abs(a) < 1.55 else 0.0)
        x = rx * knee * (1.0 + 0.015 * math.cos(phase)) * math.sin(a)
        y = yoff - ry * knee * valley * drape * math.cos(a)
        if k in (5, 6) and abs(a) < 0.72:
            y += 0.016 * gauss(a, 0.0, 0.28)
        z_loc = z - hdip * gauss(a, 0.0, 0.58)
        ring.append((x, y, z_loc))
    body_rings.append(ring)
add_loft(body_rings, cap_bot=False, cap_top=True, sym_tri=True)

# Continuous sculpted V-collar kasaya wrap curving cleanly around back of neck & crossing chest
add_tube(
    [
        ( 0.132, -0.145, 0.560),
        (-0.042, -0.158, 0.760),
        (-0.142, -0.105, 0.935),
        ( 0.000,  0.088, 1.046),
        ( 0.142, -0.105, 0.935),
        ( 0.048, -0.152, 0.785),
        (-0.040, -0.148, 0.710),
    ],
    [0.018, 0.034, 0.036, 0.026, 0.036, 0.030, 0.016],
    segs=3, flat_ratio=0.55, ref_hint=(0, -1, 0),
)


# =========================================================================
# 3. SMOOTH ROUNDED DRAPED ARMS, CASCADING SLEEVES & MEDITATION MUDRA HANDS
# =========================================================================
for s in (-1.0, 1.0):
    arm_pts = [
        (s * 0.165,  0.018, 0.918),
        (s * 0.258, -0.026, 0.775),
        (s * 0.252, -0.118, 0.612),
        (s * 0.184, -0.200, 0.535),
        (s * 0.092, -0.244, 0.518),
    ]
    add_tube(arm_pts, [0.062, 0.078, 0.078, 0.066, 0.042], segs=4, flat_ratio=0.92, ref_hint=(0, -1, 0))
    sleeve_pts = [
        (s * 0.236, -0.102, 0.602),
        (s * 0.214, -0.158, 0.495),
        (s * 0.168, -0.184, 0.405),
    ]
    add_tube(sleeve_pts, [0.048, 0.056, 0.026], segs=3, flat_ratio=0.72, ref_hint=(0, -1, 0))

hand_rings = []
for z, rx, ry, yc in (
    (0.478, 0.098, 0.044, -0.246),
    (0.520, 0.110, 0.058, -0.260),
    (0.558, 0.048, 0.028, -0.246),
):
    hand_rings.append([(rx * math.cos(i * math.tau / 6.0), yc + ry * math.sin(i * math.tau / 6.0), z) for i in range(6)])
add_loft(hand_rings, cap_bot=True, cap_top=True)


# =========================================================================
# 4. CRISP SCULPTED ARHAT / BUDDHA HEAD & TEARDROP EARS
# =========================================================================
add_sculpted_arhat_head(0.0, -0.012, 1.248, scale=1.04, tilt_x=0.05)

mesh = bpy.data.meshes.new("TTBArhatSeated")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "ttbArhatSeated",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery seated golden Arhat/Buddha statue, Blender 5.2.6 deterministic bmesh sculpt, 0.1 mm units.",
)
