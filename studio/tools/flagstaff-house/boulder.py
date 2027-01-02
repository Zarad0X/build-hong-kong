"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/boulder.py -- src/landmarks/flagstaff-house/close/boulder.js
Craggy, low, broad Hong Kong Park weathered mossy granite inscription boulder (verified in
02.jpg, 54.jpg South lawn '茶具文物館' boulder & 12.jpg K.S. Lo '羅桂祥茶藝館' boulder).
Local coords: origin at ground base center (0, 0, 0), height ~1.08 m (+Y), width ~1.84 m (X),
depth ~1.16 m (Z), broad craggy angular rock facets with a sloped flatter +Z inscription face.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Low, wide, heavy organic rock silhouette (02.jpg, 54.jpg, 12.jpg — NOT a tall smooth egg!)
rings = [
    (-0.10, 0.92, 0.58,  0.00,  0.00),
    ( 0.08, 0.96, 0.60,  0.03,  0.02),
    ( 0.28, 0.94, 0.58,  0.02,  0.02),
    ( 0.52, 0.86, 0.52, -0.02,  0.00),
    ( 0.74, 0.72, 0.45, -0.05, -0.03),
    ( 0.92, 0.50, 0.34, -0.04, -0.05),
    ( 1.03, 0.26, 0.20, -0.02, -0.06),
    ( 1.09, 0.08, 0.07, -0.01, -0.06),
]
segs = 14
rows = []
for ri, (y, rx, rz, su, sd) in enumerate(rings):
    pts = []
    for i in range(segs):
        ang = 2.0 * pi * i / segs
        ca, sa = cos(ang), sin(ang)
        front_weight = max(0.0, sa)
        # Stronger angular granite rock facets & craggy ridges on flanks/crown
        n1 = 0.11 * sin(3.0 * ang + ri * 0.85) + 0.075 * cos(5.0 * ang - ri * 1.1)
        n2 = 0.065 * sin(2.0 * ang + ri * 1.3) + 0.045 * cos(7.0 * ang + ri * 0.5)
        scale = 1.0 + (n1 + n2) * (1.0 - 0.72 * front_weight)
        u = su + rx * ca * scale
        d = sd + rz * sa * scale
        # Slightly sloped, natural split-granite front face hosting the gold calligraphy
        if sa > 0.30 and 0.06 < y < 0.98:
            flat_d = 0.50 - 0.14 * ((y - 0.12) / 0.86)
            d = min(d, flat_d)
        pts.append((u, y, d))
    rows.append(b.row(pts))

b.loft(rows, closed=False, cap_ends=True)

b.export("FlagstaffBoulder", "fhBoulder", bevel=0.0, split_angle=0.52)
