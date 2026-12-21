"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/flying_buttress.py -- src/landmarks/bethanie/close/flying-buttress.js
Signature George C. Tso Memorial Chapel stepped flying-buttress arch & gabled outer pier:
chamfered outer pier atop ambulatory cornice, steeply gabled stone pier cap with miniature crocket finial,
and soaring curved flying-buttress flyer arch with concave soffit opening and overhanging sloped drip coping
(verified in M0103 Béthanie 16, 17 & 22_ Chapel exterior photos).
Local coords:
  u = thickness along chapel nave length (centered at 0, pier width 0.74 m),
  y = height above ambulatory cornice slab (y = 0.0 at deck),
  +d = outward from chapel wall (outer pier centered at d = 0.0, flyer leaps inward to d = -1.90 m).
"""
import sys
sys.dont_write_bytecode = True

from math import sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Outer buttress pier (centered at d = 0.0, y = 0.0..3.15 m — matches tall M0103 17 proportions!)
b.box(0.0, 0.14, 0.0, 0.84, 0.28, 0.86)       # moulded base plinth
b.box(0.0, 1.72, 0.0, 0.74, 2.88, 0.78)       # main outer buttress pier shaft

# Steeply gabled stone cap crowning outer pier (ridge runs along d axis, verified in M0103 17!)
cap_poly = [
    (-0.44, 3.10),
    (0.44, 3.10),
    (0.44, 3.22),
    (0.0, 3.74),
    (-0.44, 3.22),
]
b.prism_uy(cap_poly, -0.46, 0.46)
for sx in (-1.0, 1.0):
    cop = [
        (0.0, 3.74),
        (sx * 0.48, 3.18),
        (sx * 0.48, 3.28),
        (0.0, 3.84),
    ]
    b.prism_uy(cop, -0.49, 0.49)

# Miniature sculpted 4-petal crocket finial perched on outer pier gable apex (M0103 17!)
b.lathe_y([
    (3.78, 0.095),
    (3.87, 0.068),
    (3.98, 0.110),
    (4.10, 0.060),
    (4.20, 0.016),
], u0=0.0, d0=0.0, segs=8, phase=pi / 8.0)

# 2. Soaring curved flying-buttress arch leaping inward from outer pier (d = -0.34) to aisle wall pier (d = -1.96)
# Upper sloped weather edge rises dramatically alongside the stained-glass window up to aisle cornice!
segs = 10
d_out = -0.34
d_in = -1.96
y_top_out = 2.82
y_top_in = 4.92
y_bot_out = 1.08
y_bot_in = 2.75

flyer_poly = [
    (d_out, y_top_out),
    (d_in, y_top_in),
    (d_in, y_bot_in),
]
for i in range(segs + 1):
    t = i / segs  # 0 at inner wall, 1 at outer pier
    dd = d_in + t * (d_out - d_in)
    yy = y_bot_in + t * (y_bot_out - y_bot_in) + 0.62 * sin(pi * t)
    flyer_poly.append((dd, yy))
b.prism_dy(flyer_poly, -0.25, 0.25)

# Overhanging weathered sloped stone drip coping slab along top of flyer
coping_poly = [
    (d_out + 0.06, y_top_out - 0.06),
    (d_in - 0.06, y_top_in + 0.04),
    (d_in - 0.06, y_top_in + 0.20),
    (d_out + 0.06, y_top_out + 0.10),
]
b.prism_dy(coping_poly, -0.34, 0.34)

# Chamfered lower arch soffit rim rib
soffit_rib = []
for i in range(segs + 1):
    t = i / segs
    dd = d_in + t * (d_out - d_in)
    yy = y_bot_in + t * (y_bot_out - y_bot_in) + 0.62 * sin(pi * t)
    soffit_rib.append((dd, yy))
for i in range(segs, -1, -1):
    t = i / segs
    dd = d_in + t * (d_out - d_in)
    yy = y_bot_in + t * (y_bot_out - y_bot_in) + 0.62 * sin(pi * t) + 0.12
    soffit_rib.append((dd, yy))
b.prism_dy(soffit_rib, -0.29, 0.29)

b.export("BethanieFlyingButtress", "bethanieFlyingButtress", bevel=0.0, split_angle=0.58)
