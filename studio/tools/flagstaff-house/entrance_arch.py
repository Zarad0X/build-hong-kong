"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/entrance_arch.py -- src/landmarks/flagstaff-house/close/entrance-arch.js
South main entrance recessed slender semicircular radial fanlight, refined moulded dark-timber
transom cornice, and four sculpted weathered-wood S-scroll fluted acanthus-leaf corbel brackets
(verified in 2022 close-up photos 04.jpg & 07.jpg and 2026 South facade 11.jpg).
Local coords: origin at doorway threshold center (0, 0, 0), outward +d (+Z),
opening width 2.60 m (HALF_W = 1.30), transom bottom y = 3.02 m, semicircular arch radius 1.30 m.
Note: all 4 corbel brackets protrude cleanly past z > 0.155 below y < 3.01, allowing the close
wood shader to contrast weathered greyish-buff corbel carving against rich dark varnished jambs!
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

HALF_W = 1.30     # doorway opening half-width (2.60 m clear opening)
Y_TRANS = 3.02    # horizontal transom bottom height above veranda deck
ARCH_R = 1.30     # recessed semicircular fanlight radius

# 1. Sleek dark varnished outer door jamb pilasters & sidelight mullions (z <= 0.13)
for sx in (-1.0, 1.0):
    b.box(sx * (HALF_W + 0.055), Y_TRANS / 2.0, 0.03, 0.11, Y_TRANS, 0.16)
    b.box(sx * (HALF_W + 0.095), Y_TRANS / 2.0, 0.09, 0.045, Y_TRANS + 0.04, 0.055)
    b.box(sx * 0.82, Y_TRANS / 2.0, 0.035, 0.085, Y_TRANS, 0.14)

# 2. Refined multi-stepped moulded horizontal transom cornice (04.jpg, 07.jpg — sleek, z <= 0.15)
b.box(0.0, 3.00, 0.045, HALF_W * 2.0 + 0.22, 0.065, 0.16)
b.box(0.0, 3.06, 0.075, HALF_W * 2.0 + 0.26, 0.055, 0.19)
b.box(0.0, 3.115, 0.095, HALF_W * 2.0 + 0.30, 0.055, 0.21)
b.box(0.0, 3.165, 0.11, HALF_W * 2.0 + 0.34, 0.045, 0.23)

# 3. Recessed slender semicircular fanlight frame tucked flush inside the smooth white wall arch (04.jpg!)
arch_segs = 22
arch_path = [
    ((ARCH_R - 0.02) * cos(pi * i / arch_segs), 3.17 + (ARCH_R - 0.02) * sin(pi * i / arch_segs))
    for i in range(arch_segs + 1)
]
arch_sec = [
    (-0.04, -0.025),
    (0.055, -0.025),
    (0.055, 0.030),
    (-0.04, 0.030),
]
b.sweep_uy(arch_path, arch_sec, closed=False)

# 4. Delicate slender concentric fanlight glazing rings + 7 radial spokes (04.jpg, 40.jpg)
spoke_sec = [(-0.014, -0.015), (0.014, -0.015), (0.014, 0.030), (-0.014, 0.030)]
inner_path = [(0.56 * cos(pi * i / 16), 3.18 + 0.56 * sin(pi * i / 16)) for i in range(17)]
b.sweep_uy(inner_path, spoke_sec, closed=False)

for k in range(1, 8):
    ang = pi * k / 8.0
    ca, sa = cos(ang), sin(ang)
    p0 = (0.14 * ca, 3.18 + 0.14 * sa)
    p1 = ((ARCH_R - 0.03) * ca, 3.18 + (ARCH_R - 0.03) * sa)
    b.sweep_uy([p0, p1], [(-0.012, -0.012), (0.012, -0.012), (0.012, 0.028), (-0.012, 0.028)], closed=False)

hub_path = [(0.14 * cos(pi * i / 10), 3.18 + 0.14 * sin(pi * i / 10)) for i in range(11)]
b.sweep_uy(hub_path, [(-0.020, -0.015), (0.020, -0.015), (0.020, 0.038), (-0.020, 0.038)], closed=False)

# 5. FOUR carved weathered-wood S-scroll fluted acanthus-leaf corbel brackets (u = -1.23, -0.82, +0.82, +1.23)
#    Graceful sweeping S-scroll with 3 bold vertical flutes, rounded side spiral volute coils,
#    and two-tier fanned pointed acanthus-leaf pendant matching 07.jpg!
def add_volute_coil(u_side, y_c, z_c, r_coil, thick):
    segs = 12
    r_in = []
    r_out = []
    for i in range(segs):
        a = 2.0 * pi * i / segs
        dy = r_coil * sin(a)
        dz = r_coil * cos(a)
        r_in.append((u_side, y_c + dy, z_c + dz))
        r_out.append((u_side + thick, y_c + dy, z_c + dz))
    if thick < 0:
        b.loft([b.row(r_out), b.row(r_in)], closed=True, cap_ends=True)
    else:
        b.loft([b.row(r_in), b.row(r_out)], closed=True, cap_ends=True)

for u_corbel in (-1.23, -0.82, 0.82, 1.23):
    # Graceful S-scroll fluted body (10 smooth stations, smoothly rounded 3-reed cross section!)
    s_curve = [
        (3.01, 0.25, 0.148),
        (2.96, 0.295, 0.152),
        (2.87, 0.275, 0.146),
        (2.74, 0.215, 0.136),
        (2.60, 0.185, 0.132),
        (2.50, 0.235, 0.142),
        (2.42, 0.295, 0.156),
        (2.36, 0.275, 0.152),
        (2.31, 0.220, 0.138),
        (2.27, 0.165, 0.120),
    ]
    rows = []
    for y, d_front, w_c in s_curve:
        hw = w_c / 2.0
        # Smoothly rounded 3-reed front face (13 pts across front so reeds shade round & organic, 07.jpg!)
        rows.append(b.row([
            (u_corbel - hw, y, 0.08),
            (u_corbel + hw, y, 0.08),
            (u_corbel + hw, y, d_front - 0.012),
            (u_corbel + hw * 0.88, y, d_front + 0.004),
            (u_corbel + hw * 0.68, y, d_front + 0.012),
            (u_corbel + hw * 0.48, y, d_front + 0.003),
            (u_corbel + hw * 0.34, y, d_front - 0.009),
            (u_corbel + hw * 0.18, y, d_front + 0.005),
            (u_corbel, y, d_front + 0.014),
            (u_corbel - hw * 0.18, y, d_front + 0.005),
            (u_corbel - hw * 0.34, y, d_front - 0.009),
            (u_corbel - hw * 0.48, y, d_front + 0.003),
            (u_corbel - hw * 0.68, y, d_front + 0.012),
            (u_corbel - hw * 0.88, y, d_front + 0.004),
            (u_corbel - hw, y, d_front - 0.012),
        ]))
    b.loft(rows, closed=False, cap_ends=True)

    # Rounded spiral volute ears on both flanks of upper & lower scrolls (07.jpg — NOT square boxes!)
    for sx in (-1.0, 1.0):
        add_volute_coil(u_corbel + sx * 0.072, 2.93, 0.235, 0.058, sx * 0.022)
        add_volute_coil(u_corbel + sx * 0.074, 2.41, 0.240, 0.068, sx * 0.026)

    # Two-tier sculpted fanned acanthus-leaf pendant below lower scroll (rounded organic leaf lobes, 07.jpg!)
    for tier_y0, tier_y1, max_w, max_d in (
        (2.31, 2.13, 0.178, 0.268),
        (2.19, 1.94, 0.162, 0.242),
    ):
        leaf_rows = []
        for s_idx, (t, wf, df) in enumerate((
            (0.00, 0.76, 0.82),
            (0.26, 1.00, 1.00),
            (0.58, 0.88, 0.92),
            (0.84, 0.56, 0.74),
            (1.00, 0.18, 0.52),
        )):
            y = tier_y0 + (tier_y1 - tier_y0) * t
            hw = max_w * wf / 2.0
            d = 0.08 + (max_d - 0.08) * df
            lobe = 0.014 * (1.0 - 0.55 * t)
            leaf_rows.append(b.row([
                (u_corbel - hw, y, 0.08),
                (u_corbel + hw, y, 0.08),
                (u_corbel + hw * 0.96, y, d - 0.028),
                (u_corbel + hw * 0.78, y, d - 0.006 + lobe * 0.7),
                (u_corbel + hw * 0.54, y, d - 0.002 + lobe),
                (u_corbel + hw * 0.30, y, d - 0.010),
                (u_corbel + hw * 0.14, y, d + lobe * 0.85),
                (u_corbel, y, d + lobe * 1.15),
                (u_corbel - hw * 0.14, y, d + lobe * 0.85),
                (u_corbel - hw * 0.30, y, d - 0.010),
                (u_corbel - hw * 0.54, y, d - 0.002 + lobe),
                (u_corbel - hw * 0.78, y, d - 0.006 + lobe * 0.7),
                (u_corbel - hw * 0.96, y, d - 0.028),
            ]))
        b.loft(leaf_rows, closed=False, cap_ends=True)

b.export("FlagstaffEntranceArch", "fhEntranceArch", bevel=0.0, split_angle=1.22)
