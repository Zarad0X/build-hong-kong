"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/boulder.py -- src/landmarks/flagstaff-house/close/boulder.js
Organic sculpted Hong Kong Park weathered granite name boulder (verified at Flagstaff House
South lawn '茶具文物館' boulder and K.S. Lo Gallery front hedge '羅桂祥茶藝館' boulder).
Local coords: origin at ground base center (0, 0, 0), height ~1.42 m (+Y), width ~1.62 m (X),
depth ~0.92 m (Z), with a slightly flattened sloped +Z face to host the engraved gold calligraphy.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Parametric deterministic granite boulder built from 9 vertical contour rings x 20 radial azimuths
# with natural asymmetric crags and a gently planar sloped +Z inscription face (facing angle +pi/2)
rings = [
    # (y, rx, rz, shift_u, shift_d)
    (-0.08, 0.72, 0.44,  0.00,  0.00),
    ( 0.06, 0.80, 0.48,  0.02,  0.02),
    ( 0.24, 0.84, 0.50,  0.03,  0.03),
    ( 0.48, 0.82, 0.48,  0.02,  0.02),
    ( 0.72, 0.76, 0.45, -0.01,  0.00),
    ( 0.96, 0.65, 0.39, -0.03, -0.02),
    ( 1.18, 0.49, 0.31, -0.04, -0.04),
    ( 1.34, 0.28, 0.20, -0.03, -0.05),
    ( 1.43, 0.08, 0.06, -0.02, -0.05),
]
segs = 20
rows = []
for ri, (y, rx, rz, su, sd) in enumerate(rings):
    pts = []
    for i in range(segs):
        ang = 2.0 * pi * i / segs
        ca, sa = cos(ang), sin(ang)
        # Subtle deterministic mineral rock facets (suppressed on +d front face for clean lettering)
        front_weight = max(0.0, sa)
        n1 = 0.06 * sin(3.0 * ang + ri * 0.7) + 0.04 * cos(5.0 * ang - ri * 0.9)
        n2 = 0.035 * sin(2.0 * ang + ri * 1.1)
        scale = 1.0 + (n1 + n2) * (1.0 - 0.65 * front_weight)
        u = su + rx * ca * scale
        d = sd + rz * sa * scale
        # Gently flatten front face (+d) so engraved calligraphy plane fits flush
        if sa > 0.35 and 0.15 < y < 1.25:
            flat_d = 0.43 - 0.12 * ((y - 0.24) / 1.0)
            d = min(d, flat_d)
        pts.append((u, y, d))
    rows.append(b.row(pts))

b.loft(rows, closed=False, cap_ends=True)

b.export("FlagstaffBoulder", "fhBoulder", bevel=0.0, split_angle=0.85)
