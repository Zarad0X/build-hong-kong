"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/jao_statue.py -- src/landmarks/jao-tsung-i/close/jao-statue.js
High-definition standing bronze portrait statue of Sinologist Professor Jao Tsung-I (饒宗頤教授銅像)
in the Lower Zone courtyard facing the Lotus Reflecting Pond ("Light and Shadow", 11.jpg & 14.jpg).
Features unmistakably sculpted elder-scholar anatomy readable from BOTH front (14.jpg) and back
(view-courtyard.png): distinct layered swept-back hair crown with crisp undercut nape hairline,
projecting ears, brow ridge, aquiline nose, cheekbones, chin, bold round scholar spectacles with
bridge & temple arms, standing open-notched mandarin collar, tailored Zhongshan/Tang scholar jacket
with crisp shoulder seams, front button placket, 4 flap pockets, vertical drapery folds, separated
overhanging coat hem over straight trousers, and natural draped sleeves with hanging sculpted hands.
Origin at base of cast bronze plinth plate (0, 0, 0), facing +Z, total statue height 1.88 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Stepped cast bronze plinth plate with crisp chamfered moulding (y = 0.00..0.085 m)
b.tapered_box(0.0, 0.00, 0.0, 0.58, 0.54, 0.052, 0.54, 0.50)
b.tapered_box(0.0, 0.052, 0.0, 0.54, 0.50, 0.085, 0.45, 0.41)

# 2. Sculpted leather shoes & tailored straight trouser legs with vertical trouser-crease flutes (y = 0.085..0.78 m)
for s, fwd in ((-1.0, -0.018), (1.0, 0.028)):
    ux = s * 0.114
    # Leather dress shoe (sole, vamp & heel)
    b.tapered_box(ux, 0.085, fwd + 0.052, 0.100, 0.248, 0.135, 0.086, 0.190)
    b.tapered_box(ux, 0.135, fwd + 0.014, 0.088, 0.130, 0.172, 0.080, 0.106)
    # Tailored trouser leg (distinctly narrower than overhanging jacket hem above y=0.73!)
    leg_pts = [
        (ux, 0.160, fwd + 0.002),
        (ux * 1.01, 0.36, fwd + 0.014),
        (ux * 0.96, 0.56, fwd + 0.020),
        (ux * 0.86, 0.78, 0.004),
    ]
    b.tube_path(leg_pts, [0.062, 0.070, 0.077, 0.084], segs=12)

# 3. Structured Zhongshan / Tang Chinese scholar jacket with crisp hem overhang, cloth drapery folds & back seam (y = 0.72..1.48 m)
torso_specs = [
    # (y, rx, rz, dz, fold_amp)
    (0.715, 0.242, 0.162,  0.004, 0.055),  # crisp flared coat hem overhanging trousers
    (0.735, 0.238, 0.158,  0.005, 0.052),  # lower coat edge lip
    (0.860, 0.226, 0.150,  0.008, 0.045),  # hip drapery
    (1.020, 0.210, 0.140,  0.012, 0.042),  # tailored waist taper
    (1.200, 0.228, 0.148,  0.014, 0.036),  # broad scholar chest
    (1.365, 0.256, 0.140,  0.006, 0.028),  # crisp tailored shoulder line
    (1.425, 0.232, 0.128,  0.002, 0.020),  # upper shoulder cap
    (1.468, 0.135, 0.104, -0.002, 0.012),  # collar shoulder yoke
    (1.488, 0.096, 0.092, -0.002, 0.006),  # base of mandarin collar
]
torso_rows = []
segs = 24
for y, rx, rz, dz, famp in torso_specs:
    row_pts = []
    for i in range(segs):
        a = 2.0 * pi * i / segs
        # Bold sculptural cloth drapery folds along front, sides & vertical center-back vent/seam (clearly readable in view-courtyard.png!)
        fold = 1.0 + famp * cos(5.0 * a) + (famp * 0.55) * sin(8.0 * a + y * 4.0)
        # Subtle back center seam indentation at a = -pi/2 (sin(a) = -1)
        back_seam = -0.035 * max(0.0, -sin(a)) ** 6
        row_pts.append((rx * (fold + back_seam) * cos(a), y, dz + rz * (fold + back_seam) * sin(a)))
    torso_rows.append(b.row(row_pts))
b.loft(torso_rows, closed=False, cap_ends=True)

# Distinct standing Chinese mandarin collar with open V-notch at front (+Z) and crisp upper rim (y = 1.482..1.548 m)
col_rows = []
for y, r_in, r_out in [(1.482, 0.068, 0.095), (1.546, 0.064, 0.088)]:
    # Sweep C-collar from +14 deg around back to 346 deg (leaving crisp V-notch at front center +Z = 90 deg!)
    n_c = 18
    outer_pts = []
    inner_pts = []
    for k in range(n_c + 1):
        # Angle starting just right of front center (pi/2 + 0.20) going around back to (pi/2 - 0.20 + 2*pi)
        a = (pi * 0.5 + 0.22) + (2.0 * pi - 0.44) * k / n_c
        outer_pts.append((r_out * cos(a), y, r_out * sin(a)))
        inner_pts.append((r_in * cos(a), y, r_in * sin(a)))
    col_rows.append(b.row(outer_pts + inner_pts[::-1]))
b.loft(col_rows, closed=False, cap_ends=True)

# Front jacket central button placket, raised Chinese frog buttons, 4 crisp flap pockets & rear shoulder yoke seam
b.box(0.0, 1.10, 0.154, 0.048, 0.74, 0.026)
for py in (0.86, 0.99, 1.12, 1.25, 1.38, 1.47):
    b.box(0.0, py, 0.168, 0.036, 0.016, 0.014)
for sx in (-1.0, 1.0):
    # Chest pocket + crisp flap lid
    b.box(sx * 0.112, 1.23, 0.146, 0.092, 0.098, 0.020)
    b.box(sx * 0.112, 1.285, 0.154, 0.098, 0.026, 0.022)
    # Lower hip pocket + crisp flap lid
    b.box(sx * 0.126, 0.87, 0.148, 0.110, 0.120, 0.022)
    b.box(sx * 0.126, 0.935, 0.156, 0.116, 0.028, 0.024)
# Subtle sculpted back shoulder-blade seam & lower coat vent crease (so rear view reads like tailored bronze coat!)
b.box(0.0, 1.36, -0.136, 0.42, 0.018, 0.016)
b.box(0.0, 0.94, -0.150, 0.024, 0.44, 0.018)

# 4. Sculpted natural hanging arms, bent elbow cloth creases, crisp sleeve cuffs & fingers (matching 14.jpg!)
for s, elbow_f, hand_f in ((-1.0, 0.030, 0.068), (1.0, 0.048, 0.105)):
    arm_pts = [
        (s * 0.238, 1.390,  0.002),  # structured shoulder cap
        (s * 0.278, 1.225, -0.010),  # upper sleeve
        (s * 0.274, 1.055,  elbow_f),# bent elbow
        (s * 0.252, 0.890,  hand_f), # forearm sleeve cuff
    ]
    b.tube_path(arm_pts, [0.072, 0.064, 0.060, 0.052], segs=12)
    # Raised sleeve cuff ring
    b.lathe_y([(0.880, 0.054), (0.915, 0.058), (0.922, 0.050)], s * 0.252, hand_f, segs=12)
    # Distinct wrist, palm & gently curled fingers below cuff
    hx, hz = s * 0.244, hand_f + 0.014
    b.tapered_box(hx, 0.835, hz, 0.040, 0.064, 0.885, 0.042, 0.060)
    b.tapered_box(hx, 0.765, hz + 0.008, 0.034, 0.062, 0.835, 0.040, 0.066)
    b.tapered_box(hx - s * 0.024, 0.800, hz + 0.026, 0.018, 0.024, 0.852, 0.020, 0.024)

# 5. Distinct Slender Neck & Sculpted Portrait Head of Prof. Jao Tsung-I (y = 1.51..1.89 m)
#    Sharply defined jawline, hollow cheeks, prominent brow ridge, nose, ears, bold round glasses & layered swept hair!
b.lathe_y([(1.505, 0.058), (1.545, 0.052), (1.585, 0.054)], 0.0, 0.004, segs=14)

head_specs = [
    # (y, rx, rzf, rzb, dz, cheek, brow)
    (1.588, 0.056, 0.088, 0.054,  0.014, 0.000,  0.000),  # crisp chin point
    (1.618, 0.076, 0.104, 0.072,  0.015, 0.006, -0.005),  # defined lower jawline & mouth
    (1.656, 0.088, 0.108, 0.088,  0.012, 0.018,  0.000),  # sculpted cheekbones
    (1.698, 0.088, 0.094, 0.096,  0.009, 0.006, -0.016),  # deep recessed eye sockets
    (1.734, 0.093, 0.114, 0.102,  0.008, 0.000,  0.014),  # bold elder-scholar brow ridge
    (1.778, 0.095, 0.110, 0.104,  0.002, 0.000,  0.000),  # high scholar forehead
    (1.818, 0.088, 0.098, 0.098, -0.006, 0.000,  0.000),  # upper skull under hair
    (1.855, 0.058, 0.064, 0.068, -0.010, 0.000,  0.000),  # crown under hair
]
head_rows = []
hsegs = 22
for y, rx, rzf, rzb, dz, cheek, brow in head_specs:
    pts = []
    for i in range(hsegs):
        a = 2.0 * pi * i / hsegs
        ca, sa = cos(a), sin(a)
        rz = rzf if sa >= 0 else rzb
        ch = cheek * max(0.0, sa) * abs(ca) * 2.2
        orb = brow * max(0.0, sa) * (0.5 + 0.5 * cos(4.0 * a - pi))
        pts.append(((rx + ch) * ca, y, dz + (rz + orb) * sa))
    head_rows.append(b.row(pts))
b.loft(head_rows, closed=False, cap_ends=True)

# Clearly sculpted aquiline nose bridge & tip (+0.036m proud of face!), upper/lower lips & chin fold
b.tapered_box(0.0, 1.658, 0.126, 0.028, 0.044, 1.730, 0.018, 0.024)
b.box(0.0, 1.632, 0.118, 0.050, 0.013, 0.018)
b.box(0.0, 1.616, 0.116, 0.042, 0.011, 0.016)

# Clearly sculpted ears projecting on left & right sides (unmistakable silhouette from BOTH front & back!)
for s in (-1.0, 1.0):
    b.tapered_box(s * 0.098, 1.652, -0.004, 0.026, 0.042, 1.728, 0.024, 0.048)
    b.tapered_box(s * 0.106, 1.662, -0.008, 0.016, 0.034, 1.720, 0.014, 0.036)

# Bold, clearly readable round-framed Prof. Jao scholar spectacles (rims + nose bridge + temple arms!)
for s in (-1.0, 1.0):
    ec_u, ec_y, ec_z = s * 0.038, 1.702, 0.124
    rim_pts = [
        (ec_u + 0.026 * cos(2 * pi * k / 12), ec_y + 0.022 * sin(2 * pi * k / 12), ec_z)
        for k in range(13)
    ]
    b.tube_path(rim_pts, [0.0072] * 13, segs=6, cap_ends=False)
    b.tube_path([(s * 0.064, 1.706, 0.120), (s * 0.102, 1.708, 0.010)], [0.006, 0.0055], segs=6)
b.box(0.0, 1.708, 0.126, 0.030, 0.008, 0.008)

# Layered swept-back elder scholar hair mass with crisp undercut nape hairline & combed side-wave ridges!
# (Directly fixes the smooth bowling-pin back-of-head look in view-courtyard.png!)
hair_specs = [
    # (y, rx, rz_back, dz, a_start, a_end)
    (1.635, 0.072, 0.088, -0.006),  # crisp undercut nape hairline above neck
    (1.690, 0.092, 0.108, -0.008),  # back-of-head hair volume behind ears
    (1.752, 0.104, 0.118, -0.008),  # full temple & swept side waves
    (1.805, 0.106, 0.122, -0.006),  # combed upper side hair crown
    (1.852, 0.094, 0.110, -0.006),  # high swept-back scholar hair crest
    (1.882, 0.064, 0.076, -0.008),  # hair top crown
    (1.894, 0.022, 0.026, -0.010),  # crown apex
]
hair_rows = []
for y, rx, rzb, dz in hair_specs:
    pts = []
    for i in range(18):
        # Hair wraps from left temple (+32 deg front) around back (-90 deg) to right temple (148 deg), rising over forehead above y=1.78
        if y >= 1.79:
            a = 2.0 * pi * i / 18
            ca, sa = cos(a), sin(a)
            # Swept-back combed grooves (7 hair waves!)
            groove = 1.0 + 0.038 * cos(7.0 * a + 0.5)
            rz = (rzb * 0.90 if sa > 0 else rzb) * groove
            pts.append((rx * groove * ca, y, dz + rz * sa))
        else:
            # Back + sides horseshoe wrap leaving face open in front
            a = (pi * 0.5 + 0.88) + (2.0 * pi - 1.76) * i / 17
            ca, sa = cos(a), sin(a)
            groove = 1.0 + 0.036 * cos(9.0 * a)
            pts.append((rx * groove * ca, y, dz + rzb * groove * sa))
    hair_rows.append(b.row(pts))
# Loft lower back-hair wrap (rows 0..3) and full upper hair cap (rows 3..6) cleanly
b.loft(hair_rows[:4], closed=False, cap_ends=True)
b.loft(hair_rows[3:], closed=False, cap_ends=True)

b.export("JtiaBronzeStatue", "jtiaBronzeStatue", bevel=0.0, split_angle=0.82)
