"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/entrance_arch.py -- src/landmarks/flagstaff-house/close/entrance-arch.js
South main entrance semicircular radial fanlight arch surround, moulded transom beam,
and four carved S-scroll acanthus-leaf wooden corbel brackets (verified in 2022 close-up
photos Px3_02 & Px3_04 and 2015 South facade).
Local coords: origin at doorway threshold center (0, 0, 0), outward +d (+Z),
total door width 2.66 m, transom at y = 3.05 m, semicircular arch radius 1.33 m (crown y = 4.38 m).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

HALF_W = 1.33     # doorway opening half-width (2.66 m wide total)
Y_TRANS = 3.04    # transom beam bottom height above terrace
ARCH_R = 1.33     # semicircular fanlight radius

# 1. Outer moulded jamb pilasters flanking the opening (y = 0..3.04)
for sx in (-1.0, 1.0):
    b.box(sx * (HALF_W + 0.08), Y_TRANS / 2.0, 0.04, 0.16, Y_TRANS, 0.22)
    b.box(sx * (HALF_W + 0.14), Y_TRANS / 2.0, 0.12, 0.07, Y_TRANS + 0.08, 0.08)
    # Two intermediate vertical mullions separating sidelights from double doors (u = +/-0.84)
    b.box(sx * 0.84, Y_TRANS / 2.0, 0.04, 0.11, Y_TRANS, 0.16)

# 2. Stepped classical horizontal transom entablature (y = 2.98..3.22)
b.box(0.0, 3.03, 0.05, HALF_W * 2.0 + 0.34, 0.10, 0.24)
b.box(0.0, 3.11, 0.10, HALF_W * 2.0 + 0.42, 0.07, 0.30)
b.box(0.0, 3.18, 0.14, HALF_W * 2.0 + 0.48, 0.07, 0.36)

# 3. Sculpted semicircular archivolt moulding (swept 3-step profile along 180 deg arch)
arch_segs = 26
arch_path = [
    (ARCH_R * cos(pi * i / arch_segs), 3.16 + ARCH_R * sin(pi * i / arch_segs))
    for i in range(arch_segs + 1)
]
arch_sec = [
    (-0.04, -0.06),
    (0.18, -0.06),
    (0.18, 0.10),
    (0.12, 0.14),
    (0.12, 0.20),
    (0.04, 0.22),
    (-0.04, 0.16),
]
b.sweep_uy(arch_path, arch_sec, closed=False)

# 4. Inner concentric fanlight semicircular glazing ring (r = 0.52 m) + 9 radial spokes
inner_r = 0.52
inner_path = [
    (inner_r * cos(pi * i / 18), 3.18 + inner_r * sin(pi * i / 18))
    for i in range(19)
]
spoke_sec = [(-0.022, -0.02), (0.022, -0.02), (0.022, 0.045), (-0.022, 0.045)]
b.sweep_uy(inner_path, spoke_sec, closed=False)

# Outer inner-rim ring of fanlight frame (r = 1.24 m)
outer_path = [
    (1.24 * cos(pi * i / 22), 3.18 + 1.24 * sin(pi * i / 22))
    for i in range(23)
]
b.sweep_uy(outer_path, spoke_sec, closed=False)

# Radial fanlight spokes (7 interior spokes across 180 deg)
for k in range(1, 8):
    ang = pi * k / 8.0
    ca, sa = cos(ang), sin(ang)
    p0 = (0.14 * ca, 3.18 + 0.14 * sa)
    p1 = (1.26 * ca, 3.18 + 1.26 * sa)
    b.sweep_uy([p0, p1], [(-0.018, -0.015), (0.018, -0.015), (0.018, 0.040), (-0.018, 0.040)], closed=False)
# Central semicircular hub rosette at base of fanlight
hub_path = [(0.14 * cos(pi * i / 10), 3.18 + 0.14 * sin(pi * i / 10)) for i in range(11)]
b.sweep_uy(hub_path, [(-0.03, -0.02), (0.03, -0.02), (0.03, 0.06), (-0.03, 0.06)], closed=False)

# 5. FOUR carved S-scroll fluted acanthus-leaf wooden corbel brackets (at u = -1.26, -0.84, +0.84, +1.26)
# Matching exact 2022 close-up photo Px3_04: top volute curl under transom, S-curve fluted shaft,
# lower outward scroll curl, and layered carved acanthus leaf drop below!
for u_corbel in (-1.25, -0.84, 0.84, 1.25):
    # S-scroll main bracket spine profile in (y, d) extruded across width 0.135 m
    # Build as a lofted ribbon from top (y=3.02) down to lower curl (y=2.32)
    s_curve = [
        (3.04, 0.24, 0.145),  # top abutment under transom
        (2.96, 0.28, 0.145),  # upper scroll outward swell
        (2.88, 0.24, 0.140),
        (2.76, 0.19, 0.132),  # graceful waist concave S-curve
        (2.64, 0.17, 0.130),
        (2.53, 0.22, 0.138),  # lower scroll outward belly
        (2.44, 0.26, 0.148),  # lower scroll curl peak
        (2.36, 0.21, 0.140),  # curl underside
        (2.29, 0.15, 0.120),
    ]
    rows = []
    for y, d_front, w_c in s_curve:
        hw = w_c / 2.0
        # 5-point fluted front face (twin flutes!) + flat back at d=0.06
        rows.append(b.row([
            (u_corbel - hw, y, 0.06),
            (u_corbel + hw, y, 0.06),
            (u_corbel + hw, y, d_front - 0.012),
            (u_corbel + hw * 0.45, y, d_front + 0.010),
            (u_corbel, y, d_front - 0.012),
            (u_corbel - hw * 0.45, y, d_front + 0.010),
            (u_corbel - hw, y, d_front - 0.012),
        ]))
    b.loft(rows, closed=False, cap_ends=True)

    # Upper & lower side volute spiral bosses on left/right cheeks of each corbel
    for sx in (-1.0, 1.0):
        # Upper side scroll boss
        b.box(u_corbel + sx * 0.072, 2.94, 0.20, 0.024, 0.11, 0.11)
        # Lower side scroll boss
        b.box(u_corbel + sx * 0.074, 2.45, 0.19, 0.028, 0.13, 0.13)

    # Carved layered acanthus leaf cluster drop below lower curl (y = 2.04..2.36)
    leaf_tiers = [
        (2.33, 0.145, 0.235),  # upper acanthus crown
        (2.27, 0.155, 0.245),  # flaring frond tips
        (2.21, 0.130, 0.210),  # mid notch
        (2.15, 0.138, 0.220),  # lower frond swell
        (2.08, 0.095, 0.175),  # tapered leaf tip
        (2.02, 0.040, 0.120),  # pointed pendant bud
    ]
    l_rows = []
    for y, w_l, d_l in leaf_tiers:
        hw = w_l / 2.0
        l_rows.append(b.row([
            (u_corbel - hw, y, 0.06),
            (u_corbel + hw, y, 0.06),
            (u_corbel + hw * 0.85, y, d_l - 0.03),
            (u_corbel + hw * 0.35, y, d_l),
            (u_corbel, y, d_l + 0.014),
            (u_corbel - hw * 0.35, y, d_l),
            (u_corbel - hw * 0.85, y, d_l - 0.03),
        ]))
    b.loft(l_rows, closed=False, cap_ends=True)

b.export("FlagstaffEntranceArch", "fhEntranceArch", bevel=0.002, split_angle=0.60)
