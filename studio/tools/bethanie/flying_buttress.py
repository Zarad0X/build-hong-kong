"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/flying_buttress.py -- src/landmarks/bethanie/close/flying-buttress.js
Signature George C. Tso Memorial Chapel stepped flying-buttress arch & smooth-capped gabled outer pier:
chamfered outer pier atop ambulatory cornice, steeply gabled smooth sloped stone cap (NO fabricated finial
spike, verified in M0103 Béthanie 16 & 17!), and soaring curved flying-buttress arch with deep concave
soffit opening and overhanging sloped weather coping.
Local coords:
  u = thickness along chapel nave length (centered at 0, pier width 0.74 m),
  y = height above ambulatory cornice slab (y = 0.0 at deck),
  +d = outward from chapel wall (outer pier centered at d = 0.0, flyer leaps inward to d = -1.96 m).
"""
import sys
sys.dont_write_bytecode = True

from math import sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Outer buttress pier (centered at d = 0.0, y = 0.0..3.15 m — matches M0103 17!)
b.box(0.0, 0.13, 0.0, 0.84, 0.26, 0.86)       # moulded base plinth
b.box(0.0, 1.70, 0.0, 0.74, 2.88, 0.78)       # main outer buttress pier shaft

# Steeply gabled smooth sloped stone pier cap (NO spike atop pier, verified in M0103 16 & 17!)
cap_poly = [
    (-0.43, 3.10),
    (0.43, 3.10),
    (0.43, 3.22),
    (0.0, 3.72),
    (-0.43, 3.22),
]
b.prism_uy(cap_poly, -0.45, 0.45)
for sx in (-1.0, 1.0):
    cop = [
        (0.0, 3.72),
        (sx * 0.47, 3.18),
        (sx * 0.47, 3.27),
        (0.0, 3.81),
    ]
    b.prism_uy(cop, -0.48, 0.48)

# 2. Soaring curved flying-buttress arch leaping inward from outer pier (d = -0.34) to aisle pier (d = -1.96)
# Deep concave arch opening clearly visible beneath solid sloped weather coping (M0103 16 & 17!)
segs = 10
d_out = -0.34
d_in = -1.96
y_top_out = 2.74
y_top_in = 4.92
y_bot_out = 0.85
y_bot_in = 2.52

flyer_poly = [
    (d_out, y_top_out),
    (d_in, y_top_in),
    (d_in, y_bot_in),
]
for i in range(segs + 1):
    t = i / segs
    dd = d_in + t * (d_out - d_in)
    yy = y_bot_in + t * (y_bot_out - y_bot_in) + 0.78 * sin(pi * t)
    flyer_poly.append((dd, yy))
b.prism_dy(flyer_poly, -0.26, 0.26)

# Overhanging weathered sloped stone drip coping slab along top of flyer
coping_poly = [
    (d_out + 0.06, y_top_out - 0.06),
    (d_in - 0.06, y_top_in + 0.04),
    (d_in - 0.06, y_top_in + 0.22),
    (d_out + 0.06, y_top_out + 0.12),
]
b.prism_dy(coping_poly, -0.35, 0.35)

# Chamfered lower arch soffit rim rib
soffit_rib = []
for i in range(segs + 1):
    t = i / segs
    dd = d_in + t * (d_out - d_in)
    yy = y_bot_in + t * (y_bot_out - y_bot_in) + 0.78 * sin(pi * t)
    soffit_rib.append((dd, yy))
for i in range(segs, -1, -1):
    t = i / segs
    dd = d_in + t * (d_out - d_in)
    yy = y_bot_in + t * (y_bot_out - y_bot_in) + 0.78 * sin(pi * t) + 0.12
    soffit_rib.append((dd, yy))
b.prism_dy(soffit_rib, -0.30, 0.30)

b.export("BethanieFlyingButtress", "bethanieFlyingButtress", bevel=0.0, split_angle=0.58)
