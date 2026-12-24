"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-police/end_arch.py -- src/landmarks/ymt-police/close/end-arch.js
Segmental rusticated pedestrian arcade end-arch surround with stepped radial voussoirs and trapezoidal keystone.
Matches 30_public_sq_corridor.jpg and 10_corridor_01.jpg.
Local coords: origin at ground center of portal opening (u along facade, y up, d outward from wall face).
Clear opening: width 2.16 m (u in [-1.08, 1.08]), jamb height 2.56 m, crown 3.16 m.
"""
from math import cos, sin, atan2, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

HALF_W = 1.08
SPRING = 2.56
RISE = 0.60
R = (HALF_W * HALF_W + RISE * RISE) / (2 * RISE)
CY = SPRING + RISE - R  # arch circle center y
THETA_MAX = atan2(HALF_W, SPRING - CY)  # half-angle from vertical (+Y)

# 1. Smooth curved intrados reveal lining (wall thickness d = -0.68..0.0)
N_ARCH = 20
for i in range(N_ARCH):
    a0 = -THETA_MAX + 2 * THETA_MAX * i / N_ARCH
    a1 = -THETA_MAX + 2 * THETA_MAX * (i + 1) / N_ARCH
    u0, y0 = R * sin(a0), CY + R * cos(a0)
    u1, y1 = R * sin(a1), CY + R * cos(a1)
    u0o, y0o = (R + 0.14) * sin(a0), CY + (R + 0.14) * cos(a0)
    u1o, y1o = (R + 0.14) * sin(a1), CY + (R + 0.14) * cos(a1)
    b.prism([(u0, y0), (u1, y1), (u1o, y1o), (u0o, y0o)], -0.68, 0.02)

# 2. Nine distinct radial rusticated voussoirs with stepped extrados & deep V-grooves
# Matches 30_public_sq_corridor.jpg: outer top steps down horizontally at corners, flat horizontal top band at y=3.88
TOP_Y = 3.88
STEP_Y = 3.56
N_VOUSS = 9
GAP = 0.012  # crisp recessed mortar groove half-angle

for k in range(N_VOUSS):
    is_key = (k == N_VOUSS // 2)
    a0 = -THETA_MAX + 2 * THETA_MAX * k / N_VOUSS + GAP
    a1 = -THETA_MAX + 2 * THETA_MAX * (k + 1) / N_VOUSS - GAP
    am = 0.5 * (a0 + a1)
    # Inner arc points (3 samples per voussoir for smooth curve)
    inner = [
        (R * sin(a0 + (a1 - a0) * t / 2), CY + R * cos(a0 + (a1 - a0) * t / 2))
        for t in range(3)
    ]
    # Outer stepped boundary: central 5 voussoirs reach TOP_Y, outer 2 on each side step to STEP_Y/vertical
    def outer_pt(ang):
        s, c = sin(ang), cos(ang)
        if abs(k - 4) <= 2:
            # Ray hits horizontal top line y = TOP_Y
            t = (TOP_Y - CY) / c
            return (t * s, TOP_Y)
        elif abs(k - 4) == 3:
            # Steps up from STEP_Y to TOP_Y
            t = min((STEP_Y - CY) / c, 1.72 / abs(s))
            return (t * s, CY + t * c)
        else:
            # Outer haunch voussoir meets vertical rustication joint at |u| = 1.68
            t = min((STEP_Y - CY) / c, 1.68 / abs(s))
            return (t * s, CY + t * c)

    o1 = outer_pt(a1)
    o0 = outer_pt(a0)
    # Central keystone projects prouder and extends slightly above TOP_Y
    if is_key:
        o1 = (o1[0], TOP_Y + 0.04)
        o0 = (o0[0], TOP_Y + 0.04)
        d_front = 0.115
    else:
        d_front = 0.082
    poly = inner + [o1, o0]
    b.prism(poly, -0.02, d_front)

# 3. Rusticated jamb quoin blocks flanking the opening (y = 1.32..2.56, above dark plinth)
COURSE_H = 0.41
for side in (-1, 1):
    for row_i in range(3):
        y_bot = 1.33 + row_i * COURSE_H
        y_top = min(SPRING - 0.015, y_bot + COURSE_H - 0.028)
        w_blk = 0.54 if row_i % 2 == 0 else 0.46
        u_ctr = side * (HALF_W + w_blk / 2)
        b.box(u_ctr, 0.5 * (y_bot + y_top), 0.04, w_blk, y_top - y_bot, 0.085)

# 4. Moulded horizontal string-course cornice cap directly above the arch (y = 3.92..4.12)
b.box(0.0, 3.98, 0.055, 3.44, 0.10, 0.13)
b.box(0.0, 4.07, 0.085, 3.52, 0.08, 0.19)

b.export("YmtEndArch", "ymtEndArch", bevel=0.006, split_angle=0.55)
