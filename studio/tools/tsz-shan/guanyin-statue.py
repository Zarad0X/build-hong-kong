"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tsz-shan/guanyin-statue.py -- src/landmarks/tsz-shan/close/guanyin-statue.js
76 m Tsz Shan Monastery white bronze-cast standing Guan Yin statue (觀音聖像).
Standing figure height = 61.2 m (resting atop the 8.8 m 3-tier lotus pedestal + 6.0 m granite podium = 76.0 m total).
Calibrated directly against Wikimedia Commons guanyin_01.jpg, guanyin_02.jpg, guanyin_03.jpg & guanyin_mercy.jpg:
slender regal silhouette, 12-degree compassionate downward gaze, seated Amitabha Buddha in crown mandorla,
3-lobe undulating hood/veil, raised right hand (-X) with Wisdom Pearl, left hand (+X) tilting Pure-Water Vase,
flowing Tang shawl U-folds, beaded pendant (瓔珞), and delicate cascading scalloped robe folds above the lotus throne.
Metres, origin at base hem centre; Blender -Y faces front (+Z in Three.js), Z up.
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


def add_sphere(center, rx, ry, rz, seg_u=14, seg_v=9):
    cx, cy, cz = center
    rings = []
    for iv in range(1, seg_v):
        phi = -0.5 * math.pi + math.pi * (iv / seg_v)
        cp, sp = math.cos(phi), math.sin(phi)
        rings.append([Vector((cx + rx * cp * math.cos(2 * math.pi * iu / seg_u), cy + ry * cp * math.sin(2 * math.pi * iu / seg_u), cz + rz * sp)) for iu in range(seg_u)])
    vr = [[bm.verts.new(p) for p in r] for r in rings]
    bot, top = bm.verts.new(Vector((cx, cy, cz - rz))), bm.verts.new(Vector((cx, cy, cz + rz)))
    for iu in range(seg_u):
        inext = (iu + 1) % seg_u
        bm.faces.new((bot, vr[0][inext], vr[0][iu]))
        bm.faces.new((vr[-1][iu], vr[-1][inext], top))
    for iv in range(len(vr) - 1):
        for iu in range(seg_u):
            inext = (iu + 1) % seg_u
            bm.faces.new((vr[iv][iu], vr[iv][inext], vr[iv + 1][inext], vr[iv + 1][iu]))


def add_tube_along(pts, radii, n_seg=10, cap_start=True, cap_end=True):
    rings = []
    for i, p in enumerate(pts):
        if i == 0:
            t = (pts[1] - pts[0]).normalized()
        elif i == len(pts) - 1:
            t = (pts[-1] - pts[-2]).normalized()
        else:
            t = (pts[i + 1] - pts[i - 1]).normalized()
        ref = Vector((0.0, 0.0, 1.0)) if abs(t.z) < 0.88 else Vector((1.0, 0.0, 0.0))
        u = t.cross(ref).normalized()
        v = t.cross(u).normalized()
        r = radii[i]
        rx, ry = (r, r) if isinstance(r, (int, float)) else r
        rings.append([p + u * (rx * math.cos(2 * math.pi * k / n_seg)) + v * (ry * math.sin(2 * math.pi * k / n_seg)) for k in range(n_seg)])
    add_loft(rings, cap_start=cap_start, cap_end=cap_end)


def smoothstep(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3.0 - 2.0 * t)


# ==============================================================================
# 1. SLENDER REGAL STANDING FIGURE TORSO & LOWER ROBES (z = 0.0 .. 48.2 m)
#    Width calibrated 1:1 to guanyin_01.jpg 50/50 photo overlay (~13.8 m shoulder width,
#    ~12.6 m mid-robe width, gentle flare to ~15.2 m cascading hem above lotus petals!)
# ==============================================================================
body_specs = [
    (0.0,  6.85, 5.10,  0.15, 0.44, 0.05),
    (2.2,  7.15, 5.25,  0.10, 0.48, 0.05),
    (5.0,  7.35, 5.30,  0.00, 0.54, 0.05),
    (8.2,  6.95, 5.00, -0.04, 0.48, 0.06),
    (11.8, 6.25, 4.60, -0.04, 0.40, 0.07),
    (15.8, 5.95, 4.35,  0.00, 0.34, 0.08),
    (20.2, 5.85, 4.25,  0.04, 0.28, 0.09),
    (24.6, 6.00, 4.25,  0.04, 0.24, 0.10),
    (29.0, 6.25, 4.32,  0.00, 0.22, 0.10),
    (33.2, 6.60, 4.42, -0.06, 0.20, 0.10),
    (37.2, 7.05, 4.50, -0.08, 0.18, 0.09),
    (40.8, 7.35, 4.45, -0.04, 0.15, 0.07),
    (43.8, 6.95, 4.22,  0.05, 0.12, 0.05),
    (45.8, 5.95, 3.78,  0.14, 0.08, 0.03),
    (47.1, 4.15, 3.05,  0.20, 0.05, 0.02),
    (48.1, 2.55, 2.28,  0.22, 0.02, 0.00),
]

body_n = 36
body_rings = []
for z, rx, ry, ysh, famp, fflat in body_specs:
    ring = []
    x_sway = 0.12 * math.sin((z / 48.0) * math.pi)
    for k in range(body_n):
        a = 2.0 * math.pi * k / body_n
        ca, sa = math.cos(a), math.sin(a)
        flute = (math.sin(a * 10.0 + z * 0.04) * 0.55 + math.cos(a * 6.0 - z * 0.03) * 0.45) * famp
        front_mask = smoothstep(-0.48, -0.90, sa)
        flute *= (1.0 - 0.65 * front_mask)
        # Sculpted flowing cloak edge lapels flanking the central skirt panel (guanyin_mercy.jpg)
        panel_rib = 0.36 * math.exp(-((abs(ca) - 0.38) / 0.10) ** 2) if (12.0 < z < 43.0 and sa < -0.28) else 0.0
        px = x_sway + (rx + flute) * ca
        py = ysh + (ry + flute * 0.72 + panel_rib) * sa * (1.0 - fflat * front_mask)
        pz = z + (0.32 * math.sin(a * 8.0) * (1.0 - min(1.0, z / 8.0)))
        ring.append(Vector((px, py, max(0.0, pz))))
    body_rings.append(ring)
add_loft(body_rings, cap_start=True, cap_end=True)

# ==============================================================================
# 2. DELICATE SCALLOPED LOWER HEM OVER-FOLDS (z = 2.8 .. 15.6 m)
#    Hugs the slender lower skirt cleanly with gentle organic billowing side tips (guanyin_01.jpg!)
# ==============================================================================
for z_top, z_bot, r_top, r_bot, flare_x, waves, phase in [
    (15.2, 8.2, 6.00, 7.25, 0.85, 9, 0.3),
    (9.8,  3.2, 6.60, 7.65, 0.72, 11, 1.1),
]:
    ruff_rings = []
    n_ruff = 36
    steps = 5
    for s in range(steps + 1):
        t = s / steps
        zz = z_top * (1.0 - t) + z_bot * t
        rrx = r_top * (1.0 - t) + r_bot * t + flare_x * (t ** 2.2)
        rry = (r_top * 0.70) * (1.0 - t) + (r_bot * 0.68) * t + 0.32 * (t ** 2.0)
        ring = []
        for k in range(n_ruff):
            a = 2.0 * math.pi * k / n_ruff
            ca, sa = math.cos(a), math.sin(a)
            w = math.sin(a * waves + phase) * (0.34 * t * t)
            wing = (abs(ca) ** 2.8) * (0.62 * t * t)
            ring.append(Vector(((rrx + w + wing) * ca, (rry + w * 0.60) * sa, zz + 0.56 * math.cos(a * waves + phase) * (t ** 1.6))))
        ruff_rings.append(ring)
    inner_bot = [Vector((p.x * 0.86, p.y * 0.86, p.z + 0.25)) for p in ruff_rings[-1]]
    ruff_rings.append(inner_bot)
    add_loft(ruff_rings, cap_start=False, cap_end=False)

# ==============================================================================
# 3. GRACEFUL CLOSE-DRAPED TANG SLEEVES & SWEEPING OUTER SHAWL CASCADES
#    Follows exact slender outline of guanyin_01.jpg (soft inward drape below elbows, flaring gently at calf)
# ==============================================================================
for side in (-1.0, 1.0):
    sl_rings = []
    n_sl = 14
    specs = [
        (44.8, 5.45, -0.30, 1.20, 1.95),
        (41.2, 6.45, -0.85, 1.35, 2.35),
        (36.8, 6.95, -1.60, 1.38, 2.55),
        (31.8, 6.45, -2.15, 1.20, 2.35),
        (26.2, 6.05, -1.95, 1.08, 2.05),
        (20.6, 6.25, -1.45, 1.12, 1.85),
        (15.6, 6.85, -0.95, 1.05, 1.50),
        (11.8, 6.25, -0.60, 0.62, 0.88),
    ]
    for idx, (zz, cxm, cy, sx, sy) in enumerate(specs):
        t = idx / (len(specs) - 1)
        cx = side * cxm
        if side < 0 and 22.0 < zz < 39.0:
            cy -= 0.88 * math.sin(((zz - 22.0) / 17.0) * math.pi)
        ring = []
        for k in range(n_sl):
            a = 2.0 * math.pi * k / n_sl
            ca, sa = math.cos(a), math.sin(a)
            fl = 0.20 * math.sin(a * 4.0 + zz * 0.20)
            ring.append(Vector((cx + (sx + fl) * ca, cy + (sy + fl) * sa, zz + 0.36 * ca * t)))
        sl_rings.append(ring)
    add_loft(sl_rings, cap_start=True, cap_end=True)

# ==============================================================================
# 4. CONCENTRIC U-DRAPED CHEST SHAWL FOLDS, PECTORAL NECKLACE & CENTRAL PENDANT (瓔珞)
# ==============================================================================
for z_mid, z_ends, x_span, y_out, rad in [
    (41.4, 44.8, 3.2, -4.05, 0.34),
    (39.5, 43.4, 3.5, -4.22, 0.36),
    (37.6, 41.8, 3.6, -4.35, 0.38),
    (35.7, 40.1, 3.6, -4.40, 0.36),
    (33.9, 38.3, 3.4, -4.38, 0.30),
]:
    pts = [Vector(((-1 + 2 * j / 10.0) * x_span, y_out + 0.85 * ((-1 + 2 * j / 10.0) ** 2), z_mid + (z_ends - z_mid) * ((-1 + 2 * j / 10.0) ** 2))) for j in range(11)]
    add_tube_along(pts, [rad * (0.68 + 0.32 * (1.0 - abs(-1.0 + 2.0 * j / 10.0))) for j in range(11)], n_seg=7)

neck_pts = [Vector(((-1 + 2 * j / 10.0) * 3.05, -3.72 + 1.05 * ((-1 + 2 * j / 10.0) ** 2), 44.6 + 2.15 * ((-1 + 2 * j / 10.0) ** 2))) for j in range(11)]
add_tube_along(neck_pts, [0.24] * 11, n_seg=6)
for u in (-0.65, -0.32, 0.0, 0.32, 0.65):
    add_sphere((u * 2.85, -3.98 + 0.85 * u * u, 43.9 + 1.5 * u * u), 0.28, 0.22, 0.42, 8, 6)

for z_mid, z_ends, x_span, y_out in [(29.8, 33.4, 3.1, -4.42), (27.0, 31.6, 3.3, -4.38)]:
    fpts = [Vector(((-1 + 2 * j / 8.0) * x_span, y_out + 0.78 * ((-1 + 2 * j / 8.0) ** 2), z_mid + (z_ends - z_mid) * ((-1 + 2 * j / 8.0) ** 2))) for j in range(9)]
    add_tube_along(fpts, [0.21] * 9, n_seg=6)

add_tube_along([Vector((0.0, -4.46, 30.2)), Vector((0.0, -4.42, 24.0)), Vector((0.0, -4.42, 17.5))], [0.22, 0.19, 0.16], n_seg=6)
for mz, mrad in [(29.6, 0.64), (25.6, 0.48), (21.6, 0.54), (18.2, 0.42)]:
    add_sphere((0.0, -4.52, mz), mrad, 0.28, mrad, 10, 6)

# ==============================================================================
# 5. NECK, COMPASSIONATE DOWNWARD-GAZING HEAD & FACE (pitched 12° forward!)
#    So visitors looking up from Compassion Path meet her serene compassionate face
#    instead of the underside of her chin (guanyin_01.jpg & guanyin_02.jpg!)
# ==============================================================================
neck_rings = []
for zz, rnx, rny, yc in [(47.4, 2.45, 2.28, 0.18), (48.3, 2.16, 2.02, 0.08), (49.2, 2.12, 1.98, -0.02), (50.1, 2.22, 2.08, -0.10)]:
    neck_rings.append([Vector((rnx * math.cos(2 * math.pi * k / 20), yc + rny * math.sin(2 * math.pi * k / 20), zz)) for k in range(20)])
add_loft(neck_rings, cap_start=True, cap_end=True)

# Apply 12-degree forward pitch around neck pivot (0, -0.15, 50.8) to head, face, ears, crown & veil!
PIVOT = Vector((0.0, -0.15, 50.8))
PITCH = math.radians(-12.5)  # rotate +Z toward -Y (downward gaze!)
CP, SP = math.cos(PITCH), math.sin(PITCH)


def tilt_head(p):
    dy, dz = p.y - PIVOT.y, p.z - PIVOT.z
    # Forward pitch: +Z moves toward -Y, -Y moves toward -Z (downward!)
    return Vector((p.x, PIVOT.y + dy * CP + dz * SP, PIVOT.z - dy * SP + dz * CP))


head_v, head_u = 28, 36
head_rings = []
for iv in range(1, head_v):
    t = iv / head_v
    phi = -0.5 * math.pi + math.pi * t
    sp, cp = math.sin(phi), math.cos(phi)
    z_base = 53.35 + 3.80 * sp
    rx_base = 2.86 * cp * (1.0 - 0.13 * smoothstep(0.0, 0.22, 0.22 - t))
    ry_base = 2.98 * cp
    ring = []
    for iu in range(head_u):
        a = 2.0 * math.pi * iu / head_u
        ca, sa = math.cos(a), math.sin(a)
        px = rx_base * ca
        py = ry_base * sa
        pz = z_base
        if sa < -0.22:
            fx = px / 2.78
            fz = (z_base - 53.2) / 3.35
            cheek = 0.26 * math.exp(-(((abs(fx) - 0.44) / 0.28) ** 2 + ((fz + 0.18) / 0.34) ** 2))
            chin = 0.24 * math.exp(-((fx / 0.26) ** 2 + ((fz + 0.72) / 0.22) ** 2))
            eye_x = (abs(fx) - 0.34) / 0.19
            eye_z = (fz - 0.07) / 0.12
            socket = -0.44 * math.exp(-(eye_x * eye_x + eye_z * eye_z))
            eyelid = 0.28 * math.exp(-(((abs(fx) - 0.34) / 0.17) ** 2 + ((fz - 0.035) / 0.055) ** 2))
            eye_slit = -0.18 * math.exp(-(((abs(fx) - 0.34) / 0.16) ** 2 + ((fz - 0.005) / 0.025) ** 2))
            brow = 0.30 * math.exp(-(((abs(fx) - 0.34) / 0.24) ** 2 + ((fz - 0.24 - 0.05 * math.cos(eye_x * 1.4)) / 0.070) ** 2))
            nose_bridge = 0.60 * math.exp(-((fx / 0.10) ** 2)) * smoothstep(-0.28, -0.06, fz) * (1.0 - smoothstep(0.14, 0.32, fz))
            nose_tip = 0.65 * math.exp(-((fx / 0.14) ** 2 + ((fz + 0.19) / 0.10) ** 2))
            nose_under = -0.20 * math.exp(-((fx / 0.16) ** 2 + ((fz + 0.30) / 0.045) ** 2))
            nostrils = 0.24 * math.exp(-(((abs(fx) - 0.13) / 0.08) ** 2 + ((fz + 0.23) / 0.070) ** 2))
            lip_up = 0.32 * math.exp(-((fx / 0.22) ** 2 + ((fz + 0.41 - 0.045 * (fx * fx * 4.0)) / 0.052) ** 2))
            lip_lo = 0.34 * math.exp(-((fx / 0.19) ** 2 + ((fz + 0.51) / 0.062) ** 2))
            mouth_groove = -0.20 * math.exp(-((fx / 0.23) ** 2 + ((fz + 0.46 - 0.045 * (fx * fx * 4.0)) / 0.024) ** 2))
            hairline = 0.24 * smoothstep(0.45, 0.60, fz + 0.18 * fx * fx)
            relief = cheek + chin + socket + eyelid + eye_slit + brow + nose_bridge + nose_tip + nose_under + nostrils + lip_up + lip_lo + mouth_groove + hairline
            py -= relief * smoothstep(-0.22, -0.52, sa)
        ring.append(tilt_head(Vector((px, py, pz))))
    head_rings.append(ring)

vr_head = [[bm.verts.new(p) for p in r] for r in head_rings]
h_bot = bm.verts.new(tilt_head(Vector((0.0, 0.15, 49.55))))
h_top = bm.verts.new(tilt_head(Vector((0.0, 0.00, 57.15))))
for iu in range(head_u):
    inext = (iu + 1) % head_u
    bm.faces.new((h_bot, vr_head[0][inext], vr_head[0][iu]))
    bm.faces.new((vr_head[-1][iu], vr_head[-1][inext], h_top))
for iv in range(len(vr_head) - 1):
    for iu in range(head_u):
        inext = (iu + 1) % head_u
        bm.faces.new((vr_head[iv][iu], vr_head[iv][inext], vr_head[iv + 1][inext], vr_head[iv + 1][iu]))

# Urna, Earlobes, Crown Chignon, Oval Mandorla & Miniature Seated Amitabha Buddha (tilted with head!)
add_sphere(tilt_head(Vector((0.0, -3.05, 54.45))), 0.20, 0.18, 0.20, 8, 6)
for side in (-1.0, 1.0):
    add_tube_along([tilt_head(Vector((side * x, y, z))) for x, y, z in [
        (2.78, -0.40, 53.5), (2.94, -0.32, 52.2), (2.88, -0.28, 50.8), (2.68, -0.30, 49.8)
    ]], [(0.32, 0.52), (0.35, 0.48), (0.33, 0.42), (0.26, 0.32)], n_seg=8)

add_sphere(tilt_head(Vector((0.0, -0.25, 58.10))), 2.25, 2.02, 1.92, 16, 10)
add_sphere(tilt_head(Vector((0.0, -2.02, 58.15))), 1.35, 0.34, 1.66, 14, 8)
add_sphere(tilt_head(Vector((0.0, -2.42, 56.82))), 1.06, 0.50, 0.34, 12, 6)
add_sphere(tilt_head(Vector((0.0, -2.56, 57.32))), 0.88, 0.48, 0.36, 10, 6)
add_sphere(tilt_head(Vector((0.0, -2.52, 58.00))), 0.58, 0.42, 0.54, 10, 6)
add_sphere(tilt_head(Vector((0.0, -2.58, 58.78))), 0.38, 0.36, 0.42, 10, 6)
add_sphere(tilt_head(Vector((0.0, -2.56, 59.22))), 0.20, 0.18, 0.18, 8, 5)

# ==============================================================================
# 7. ICONIC UNDULATING FLOWING WHITE VEIL / HOOD (白衣風帽, z = 44.2 .. 61.2 m)
#    Upper hood tilts smoothly with head while lower veil drapes onto upright shoulders
# ==============================================================================
hood_levels = [
    (61.18, 1.75, 1.65, -0.25,  10.0, 0.00, 1.00),
    (60.60, 2.42, 2.25, -0.45,  32.0, 0.28, 1.00),
    (59.75, 2.90, 2.68, -0.32,  58.0, 0.58, 1.00),
    (58.50, 3.28, 2.88, -0.05,  72.0, 0.40, 0.96),
    (57.20, 4.02, 3.05,  0.12,  76.0, 0.88, 0.92),
    (55.85, 3.72, 3.12,  0.22,  80.0, 0.32, 0.86),
    (54.35, 4.48, 3.30,  0.30,  82.0, 0.96, 0.78),
    (52.70, 3.92, 3.40,  0.35,  84.0, 0.24, 0.66),
    (51.05, 4.12, 3.55,  0.40,  86.0, 0.46, 0.50),
    (49.05, 4.35, 3.68,  0.45,  88.0, 0.22, 0.30),
    (46.75, 5.85, 3.98,  0.35,  94.0, 0.14, 0.10),
    (44.20, 6.75, 4.25,  0.20, 102.0, 0.00, 0.00),
]
hood_n_arc, hood_thk = 19, 0.56
hood_rings = []
for z, rx, ry, yoff, open_deg, flare, tw in hood_levels:
    a0 = -0.5 * math.pi + math.radians(open_deg)
    a1 = 1.5 * math.pi - math.radians(open_deg)
    outer_pts, inner_pts = [], []
    for k in range(hood_n_arc):
        u = k / (hood_n_arc - 1)
        a = a0 + (a1 - a0) * u
        ca, sa = math.cos(a), math.sin(a)
        edge_w = math.exp(-((min(u, 1.0 - u)) / 0.14) ** 2)
        po = Vector(((rx + flare * edge_w) * ca, yoff + ry * sa - 0.56 * flare * edge_w, z))
        pi = Vector((max(0.4, rx - hood_thk) * ca, yoff + max(0.4, ry - hood_thk) * sa - 0.20 * flare * edge_w, z))
        if tw > 0.0:
            po = po.lerp(tilt_head(po), tw)
            pi = pi.lerp(tilt_head(pi), tw)
        outer_pts.append(po)
        inner_pts.append(pi)
    hood_rings.append(outer_pts + list(reversed(inner_pts)))
add_loft(hood_rings, cap_start=True, cap_end=True)
add_sphere(tilt_head(Vector((0.0, -0.25, 60.80))), 2.02, 1.92, 0.50, 16, 6)

# ==============================================================================
# 8. RIGHT ARM, RAISED HAND & WISDOM PEARL (摩尼寶珠) — VIEWER'S LEFT (-X)
# ==============================================================================
add_tube_along([
    Vector((-5.45, -0.45, 44.9)),
    Vector((-6.35, -1.50, 40.6)),
    Vector((-6.45, -3.10, 36.4)),
    Vector((-5.35, -4.65, 38.2)),
    Vector((-4.35, -5.45, 40.5)),
], [(1.68, 1.88), (1.58, 1.78), (1.46, 1.62), (1.18, 1.28), (0.88, 0.92)], n_seg=10)

add_sphere((-4.05, -5.70, 42.15), 1.06, 0.58, 1.48, 12, 8)
add_tube_along([Vector((-3.28, -5.85, 41.88)), Vector((-2.95, -6.28, 42.95)), Vector((-3.15, -6.38, 43.80))], [0.38, 0.30, 0.22], n_seg=7)
for fx, fz_top, bend_y in [(-3.60, 45.45, -5.95), (-4.05, 45.72, -5.80), (-4.48, 45.35, -5.75), (-4.85, 44.68, -5.72)]:
    add_tube_along([Vector((fx, -5.70, 43.15)), Vector((fx * 0.99, bend_y, 44.28)), Vector((fx * 0.98, bend_y - 0.12, fz_top))], [0.26, 0.21, 0.15], n_seg=6)
add_sphere((-3.38, -6.32, 44.18), 1.02, 1.02, 1.02, 14, 10)  # Wisdom Pearl

# ==============================================================================
# 9. LEFT ARM, HAND & TILTED PURE-WATER VASE (淨瓶) — VIEWER'S RIGHT (+X)
# ==============================================================================
add_tube_along([
    Vector((5.45, -0.45, 44.9)),
    Vector((6.40, -1.40, 40.4)),
    Vector((6.52, -3.00, 35.4)),
    Vector((5.05, -4.75, 34.4)),
    Vector((2.95, -5.65, 34.1)),
], [(1.68, 1.88), (1.58, 1.78), (1.46, 1.62), (1.18, 1.28), (0.88, 0.92)], n_seg=10)

add_sphere((2.32, -5.92, 34.05), 1.08, 0.72, 0.85, 10, 7)
for fz_off, fy_off in [(0.32, -6.38), (0.04, -6.50), (-0.22, -6.42), (-0.48, -6.26)]:
    add_tube_along([Vector((2.15, -6.10, 34.05 + fz_off)), Vector((1.42, fy_off, 33.85 + fz_off))], [0.24, 0.16], n_seg=6)

v_p0, v_p1 = Vector((3.15, -5.30, 35.95)), Vector((-0.05, -7.65, 30.85))
v_axis, v_len = (v_p1 - v_p0).normalized(), (v_p1 - v_p0).length
v_profile = [(0.00, 0.40), (0.08, 0.54), (0.24, 0.98), (0.40, 1.04), (0.56, 0.78), (0.72, 0.42), (0.86, 0.35), (0.95, 0.46), (1.00, 0.62)]
add_tube_along([v_p0 + v_axis * (t * v_len) for t, _ in v_profile], [r for _, r in v_profile], n_seg=12, cap_start=True, cap_end=True)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 1.12]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("TszShanGuanYin")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "tszShanGuanYin", sys.argv[sys.argv.index("--") + 1],
           "Tsz Shan Monastery 61.2 m standing white bronze Guan Yin statue, Blender 5.2.6 LTS, 0.1 mm units.")
