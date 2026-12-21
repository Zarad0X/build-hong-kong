"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/pinnacle.py -- src/landmarks/bethanie/close/pinnacle.js
Signature Béthanie Neo-Gothic tapered turret pinnacle with sculpted 4-petal fleur-de-lis crocket crown
(verified in M0103 Béthanie 16, 17, 22_ Chapel buttresses/clerestory & main roof corners).
Local coords: centered at (0, 0), base at y = 0.0, tip at y = 2.25 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Stepped square pedestal base (y = 0.00..0.38)
b.box(0.0, 0.09, 0.0, 0.80, 0.18, 0.80)
b.box(0.0, 0.24, 0.0, 0.70, 0.12, 0.70)
b.box(0.0, 0.34, 0.0, 0.62, 0.08, 0.62)

# 2. Chamfered octagonal/square Gothic shaft with recessed lancet faces & cornice neck (y = 0.38..1.20)
shaft_profile = [
    (0.38, 0.37),
    (0.46, 0.33),
    (1.04, 0.31),
    (1.10, 0.37),
    (1.17, 0.39),
    (1.22, 0.34),
]
b.lathe_y(shaft_profile, segs=8, phase=pi / 8.0)

# 4 miniature gablets framing the base of the spirelet on all 4 cardinal sides (y = 1.16..1.42)
for k in range(4):
    ang = k * pi * 0.5
    ca, sa = cos(ang), sin(ang)
    if k % 2 == 0:
        b.prism_uy([(-0.22, 1.16), (0.22, 1.16), (0.0, 1.44)], ca * 0.25, ca * 0.33)
    else:
        b.prism_dy([(-0.22, 1.16), (0.22, 1.16), (0.0, 1.44)], sa * 0.25, sa * 0.33)

# 3. Steeply tapered 8-sided Gothic spirelet (y = 1.22..1.92)
spire_profile = [
    (1.22, 0.33),
    (1.52, 0.22),
    (1.78, 0.115),
    (1.90, 0.075),
]
b.lathe_y(spire_profile, segs=8, phase=pi / 8.0)

# 4. Sculpted 4-petal flared Gothic fleur-de-lis / crocket bud finial crown (y = 1.88..2.25)
# Central neck & bud tip
finial_core = [
    (1.88, 0.085),
    (1.94, 0.060),
    (2.02, 0.095),
    (2.14, 0.055),
    (2.25, 0.014),
]
b.lathe_y(finial_core, segs=8, phase=pi / 8.0)

# 4 outward-curling crocket petals around the finial neck (clearly visible in M0103 Béthanie 16 & 17!)
for k in range(4):
    ang = k * pi * 0.5
    ca, sa = cos(ang), sin(ang)
    tx, ty = -sa, ca
    # Curved flared petal lofted outward & upward
    rows = []
    for t, r_out, y_p, hw, hd in [
        (0.0, 0.05, 1.92, 0.045, 0.032),
        (0.5, 0.13, 2.02, 0.052, 0.034),
        (0.85, 0.17, 2.13, 0.042, 0.028),
        (1.0, 0.15, 2.18, 0.020, 0.018),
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
