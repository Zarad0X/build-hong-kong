"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/brick_arch.py -- src/landmarks/ymt-theatre/close/brick-arch.js
Sculpted 1895 Red Brick Building Victorian double-order moulded shallow segmental verandah arch
with crisp brick hood mould & smooth curved soffit (AAB #185 & dated photos 19/42/03/07).
Local coords: u = 0 at arch center (clear span 1.76 m between piers), y = 0 at granite impost top,
d = 0 at outer brick wall face (wall thickness d = -0.46 .. 0.0, hood projects to +0.045 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, atan2
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

# Shallow segmental arch matching 19.jpg, 42.jpg, 03.jpg & 07.jpg:
# Clear opening width = 1.76 m (half-span 0.88 m), shallow rise = 0.28 m above granite impost top (y = 0).
HALF_SPAN = 0.88
RISE = 0.28
# Circle passing through (±HALF_SPAN, 0) and (0, RISE):
# R^2 = HALF_SPAN^2 + (R - RISE)^2  =>  2*R*RISE = HALF_SPAN^2 + RISE^2
R_IN = (HALF_SPAN * HALF_SPAN + RISE * RISE) / (2.0 * RISE)  # ~1.523 m
YC = RISE - R_IN                                              # ~-1.243 m
ANG_SPAN = atan2(HALF_SPAN, R_IN - RISE)                      # half-angle in rad

D_BACK = -0.46
D_FRONT = 0.0
Y_TOP = 0.56
U_OUTER = 1.08  # overlaps cleanly into brick piers & spandrel wall
N_SEG = 20

# 1. Main arched brick spandrel & deep smooth curved intrados soffit (inner ring R_IN to top Y_TOP)
for i in range(N_SEG):
    a0 = -ANG_SPAN + 2.0 * ANG_SPAN * i / N_SEG
    a1 = -ANG_SPAN + 2.0 * ANG_SPAN * (i + 1) / N_SEG
    u0_in, y0_in = R_IN * sin(a0), YC + R_IN * cos(a0)
    u1_in, y1_in = R_IN * sin(a1), YC + R_IN * cos(a1)
    u0_top = -U_OUTER + 2.0 * U_OUTER * i / N_SEG
    u1_top = -U_OUTER + 2.0 * U_OUTER * (i + 1) / N_SEG
    b.prism([(u0_in, y0_in), (u1_in, y1_in), (u1_top, Y_TOP), (u0_top, Y_TOP)], D_BACK, D_FRONT)

# Close the triangular cheeks between outer pier edges (±U_OUTER, 0..Y_TOP) and arch springing
for s in (-1, 1):
    poly = [(s * HALF_SPAN, 0.0), (s * U_OUTER, 0.0), (s * U_OUTER, Y_TOP)]
    if s < 0:
        poly = poly[::-1]
    b.prism(poly, D_BACK, D_FRONT)

# 2. Inner recessed brick arch order & outer proud brick hood ring (refined Victorian double-order voussoirs)
N_BRICKS = 15
for k in range(N_BRICKS):
    a0 = -ANG_SPAN + 2.0 * ANG_SPAN * k / N_BRICKS + 0.003
    a1 = -ANG_SPAN + 2.0 * ANG_SPAN * (k + 1) / N_BRICKS - 0.003
    r0, r1 = R_IN, R_IN + 0.112
    b.prism([
        (r0 * sin(a0), YC + r0 * cos(a0)),
        (r0 * sin(a1), YC + r0 * cos(a1)),
        (r1 * sin(a1), YC + r1 * cos(a1)),
        (r1 * sin(a0), YC + r1 * cos(a0)),
    ], -0.02, 0.022)
    r2, r3 = R_IN + 0.118, R_IN + 0.215
    b.prism([
        (r2 * sin(a0), YC + r2 * cos(a0)),
        (r2 * sin(a1), YC + r2 * cos(a1)),
        (r3 * sin(a1), YC + r3 * cos(a1)),
        (r3 * sin(a0), YC + r3 * cos(a0)),
    ], -0.01, 0.044)

# 3. Continuous subtle upper bevelled brick hood drip moulding along the outer segmental curve
hood_pts = [
    ((R_IN + 0.22) * sin(-ANG_SPAN + 2.0 * ANG_SPAN * i / N_SEG),
     YC + (R_IN + 0.22) * cos(-ANG_SPAN + 2.0 * ANG_SPAN * i / N_SEG))
    for i in range(N_SEG + 1)
]
hood_sec = [
    (-0.01, 0.0),
    (-0.01, 0.056),
    (0.032, 0.056),
    (0.045, 0.028),
    (0.045, 0.0),
]
b.sweep_elevation(hood_pts, hood_sec, closed=False)

b.export("YmtBrickArch", "ymtBrickArch", bevel=0.0, split_angle=0.52, stable=True)
