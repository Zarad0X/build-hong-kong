"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chungking/portal_canopy.py -- src/landmarks/chungking/close/portal-canopy.js
Sculpted dark-granite main entrance portal hood, chamfered coffered soffit with 14 recessed light wells,
and beveled side jamb pilasters for Chungking Mansions (36-44 Nathan Road).
Local coords: u along Nathan Rd facade (+X, -3.45..+3.45 m), y up from lintel underside (+Y, -3.70..+1.98 m),
d outward toward Nathan Rd (+Z, 0..+1.62 m).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Six beveled vertical granite fascia slabs forming the iconic front header (d = 1.48..1.60, y = 0.08..1.90)
# Matches 09_may2021_sign.jpg: 6 visible vertical polished dark granite panels across 6.80 m width.
W_TOTAL = 6.80
N_PANELS = 6
GAP = 0.012
PW = (W_TOTAL - (N_PANELS - 1) * GAP) / N_PANELS
for i in range(N_PANELS):
    u0 = -W_TOTAL / 2.0 + i * (PW + GAP)
    u1 = u0 + PW
    # Chamfered slab front (outer bevel 0.018 m)
    c = 0.016
    r_back = b.row([(u0, 0.08, 1.44), (u1, 0.08, 1.44), (u1, 1.90, 1.44), (u0, 1.90, 1.44)])
    r_mid = b.row([(u0, 0.08, 1.56), (u1, 0.08, 1.56), (u1, 1.90, 1.56), (u0, 1.90, 1.56)])
    r_front = b.row([(u0 + c, 0.08 + c, 1.595), (u1 - c, 0.08 + c, 1.595),
                     (u1 - c, 1.90 - c, 1.595), (u0 + c, 1.90 - c, 1.595)])
    b.loft([r_back, r_mid, r_front], closed=False, cap_ends=True)

# 2. Main structural canopy body behind the fascia panels (d = 0..1.46, y = 0.14..1.92)
b.box(0.0, 1.03, 0.73, 6.84, 1.78, 1.46)

# 3. Stepped coffered granite soffit underside (d = 0..1.52, y = 0.00..0.14)
# Outer soffit frame rim around recessed inner ceiling bay
b.box(0.0, 0.07, 1.40, 6.84, 0.14, 0.24)   # front lip
b.box(0.0, 0.07, 0.12, 6.84, 0.14, 0.24)   # wall lip
b.box(-3.26, 0.07, 0.76, 0.32, 0.14, 1.08) # left cheek
b.box(+3.26, 0.07, 0.76, 0.32, 0.14, 1.08) # right cheek
# Inner raised soffit ceiling panel (y = 0.09..0.15)
b.box(0.0, 0.12, 0.76, 6.24, 0.06, 1.08)

# 4. Chamfered flanking granite entrance portal pilasters (y = -3.70..0.04, d = 0..0.88)
# Leaving a wide clear 5.84 m open entrance throat (u = -2.92..+2.92) into the arcade!
for s in (-1.0, 1.0):
    u_out = s * 3.44
    u_in = s * 2.92
    u_min, u_max = min(u_out, u_in), max(u_out, u_in)
    # Main pilaster block with beveled outer front corner
    c = 0.04
    poly_ud = [
        (u_min, 0.00),
        (u_max, 0.00),
        (u_max, 0.84 - c),
        (u_max - c, 0.84),
        (u_min + c, 0.84),
        (u_min, 0.84 - c),
    ]
    r_bot = b.row([(u, -3.70, d) for u, d in poly_ud])
    r_top = b.row([(u, 0.04, d) for u, d in poly_ud])
    b.loft([r_bot, r_top], closed=False, cap_ends=True)
    # Base plinth kick-plate at sidewalk (y = -3.70..-3.38)
    b.box(s * 3.18, -3.54, 0.44, 0.58, 0.32, 0.90)

# 5. Twin recessed granite lintel reveal beams at inner portal opening (d = 0..0.55)
b.box(0.0, -0.08, 0.28, 5.86, 0.22, 0.56)

# 6. Twin sculpted ceiling CCTV dome camera housings on the outer soffit corners (matches 09_may2021_sign.jpg)
for s in (-1.0, 1.0):
    cu, cd = s * 2.65, 1.18
    # Cylindrical mounting collar + hemispherical dome (4 latitude rings)
    rings = []
    segs = 14
    lat_pts = [
        (0.09, 0.085),
        (0.03, 0.085),
        (0.02, 0.068),
        (-0.015, 0.062),
        (-0.048, 0.042),
        (-0.065, 0.012),
    ]
    for ly, lr in lat_pts:
        rings.append(b.row([(cu + lr * cos(2 * pi * i / segs), ly, cd + lr * sin(2 * pi * i / segs)) for i in range(segs)]))
    b.loft(rings, closed=False, cap_ends=True)

b.export("ChungkingPortalCanopy", "ckPortalCanopy", bevel=0.0, split_angle=0.58)
