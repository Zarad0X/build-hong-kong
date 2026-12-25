"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/pinnacle.py -- src/landmarks/bethanie/close/pinnacle.js
Signature Béthanie slender Neo-Gothic tapered turret pinnacle with sculpted 4-petal fleur-de-lis crocket crown
(slenderized & sharpened to match M0103 Béthanie 16, 17, 40.jpg & 46.jpg!).
Local coords: centered at (0, 0), base at y = 0.0, tip at y = 2.35 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Slim stepped square pedestal base (y = 0.00..0.34)
b.box(0.0, 0.08, 0.0, 0.56, 0.16, 0.56)
b.box(0.0, 0.22, 0.0, 0.48, 0.12, 0.48)
b.box(0.0, 0.31, 0.0, 0.42, 0.06, 0.42)

# 2. Slender chamfered Gothic shaft & neck moulding (y = 0.34..1.16)
shaft_profile = [
    (0.34, 0.25),
    (0.42, 0.22),
    (1.02, 0.20),
    (1.08, 0.25),
    (1.14, 0.26),
    (1.18, 0.22),
]
b.lathe_y(shaft_profile, segs=8, phase=pi / 8.0)

# 4 miniature gablets framing the base of the spirelet (y = 1.12..1.40)
for k in range(4):
    ang = k * pi * 0.5
    ca, sa = cos(ang), sin(ang)
    if k % 2 == 0:
        b.prism_uy([(-0.15, 1.12), (0.15, 1.12), (0.0, 1.40)], ca * 0.17, ca * 0.23)
    else:
        b.prism_dy([(-0.15, 1.12), (0.15, 1.12), (0.0, 1.40)], sa * 0.17, sa * 0.23)

# 3. Tall sharply tapered 8-sided Gothic spirelet (y = 1.18..1.98)
spire_profile = [
    (1.18, 0.22),
    (1.50, 0.145),
    (1.80, 0.078),
    (1.98, 0.048),
]
b.lathe_y(spire_profile, segs=8, phase=pi / 8.0)

# 4. Crisp 4-petal flared Gothic crocket bud finial crown (y = 1.96..2.36)
finial_core = [
    (1.96, 0.062),
    (2.03, 0.044),
    (2.12, 0.074),
    (2.24, 0.040),
    (2.36, 0.010),
]
b.lathe_y(finial_core, segs=8, phase=pi / 8.0)

for k in range(4):
    ang = k * pi * 0.5
    ca, sa = cos(ang), sin(ang)
    tx, ty = -sa, ca
    rows = []
    for t, r_out, y_p, hw, hd in [
        (0.0, 0.036, 2.00, 0.032, 0.024),
        (0.5, 0.095, 2.11, 0.038, 0.026),
        (0.85, 0.125, 2.22, 0.030, 0.022),
        (1.0, 0.110, 2.27, 0.015, 0.014),
    ]:
        cx, cz = r_out * ca, r_out * sa
        rows.append(b.row([
            (cx - hw * tx - hd * ca, y_p, cz - hw * ty - hd * sa),
            (cx + hw * tx - hd * ca, y_p, cz + hw * ty - hd * sa),
            (cx + hw * tx + hd * ca, y_p, cz + hw * ty + hd * sa),
            (cx - hw * tx + hd * ca, y_p, cz - hw * ty + hd * sa),
        ]))
    b.loft(rows, closed=False, cap_ends=True)

b.export("BethaniePinnacle", "bethaniePinnacle", bevel=0.0, split_angle=0.58)
