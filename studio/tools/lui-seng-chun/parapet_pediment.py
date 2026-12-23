"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/parapet_pediment.py -- src/landmarks/lui-seng-chun/close/parapet-pediment.js
The gabled name panel that stands on the roof parapet over the corner bay and over Lai Chi Kok Road.
Measured on Lui_Seng_Chun_part_2_in_April_2022.jpg with the solved camera: gable 3.56 m wide, shoulders 4.28 m,
0.85 / 1.30 / 1.60 m above the roof cornice; the back is flat (Lui_Seng_Chun flagpole view, 2021).
Local coords: u centred, y = 0 on top of the roof cornice, d = 0 at the parapet face (+d outward).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, asin, hypot
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

def mirror(half):
    return half + [(-u, y) for u, y in reversed(half) if u > 0]


# Body: low wings, then the shallow gable.
b.prism_d(mirror([(2.14, 0.0), (2.14, 0.80), (1.78, 0.80), (1.78, 1.26), (0.0, 1.55)]), -0.26, 0.0)
# Raised border that frames the name; its lower edge rests on the cornice.
for s in (-1, 1):
    # Slender corner posts with a small cap, standing in front of the wings.
    b.box(s * 1.93, 0.42, 0.02, 0.34, 0.84, 0.12)
    b.box(s * 1.93, 0.86, 0.02, 0.46, 0.09, 0.22)
    b.box(s * 1.93, 0.80, 0.02, 0.40, 0.04, 0.17)
    # Inner post beside the panel, up to the slope.
    b.box(s * 1.55, 0.585, 0.02, 0.38, 1.17, 0.07)
    b.box(s * 1.32, 0.56, 0.012, 0.07, 1.10, 0.05)
# Coping along both slopes, in two thin steps, with an upright end over the shoulders.
for s in (-1, 1):
    for y0, y1, over, d in ((1.17, 1.25, 1.80, 0.06), (1.25, 1.34, 1.86, 0.11)):
        poly = [(0, y0 + 0.29), (s * over, y0 - 0.01), (s * over, y1), (0, y1 + 0.30)]
        b.prism_d(poly if s > 0 else poly[::-1], -0.31, d)
b.export("LuiSengChunParapetPediment", "luiSengChunParapetPediment", bevel=0.008, split_angle=0.5)
