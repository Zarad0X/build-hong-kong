"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/chimney.py -- src/landmarks/flagstaff-house/close/chimney.js
1846 Greek Revival neoclassical stucco chimney stack for Flagstaff House:
rectangular base apron, tapered flue shaft with recessed side panels, stepped necking bands,
and flared overhanging cornice hood with bevelled cap (verified in 2015 South facade,
1844 Royal Engineers elevation, and LandsD Z20 orthophoto).
Local coords: origin at base center (0, 0, 0), height 2.50 m (+Y), width 1.56 m (X), depth 0.96 m (Z).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Base plinth flashing apron penetrating roof slope (y = -0.35..0.20)
b.tapered_box(0.0, -0.35, 0.0, 1.72, 1.12, 0.20, 1.60, 1.00)

# 2. Main tapered rectangular stucco chimney shaft (y = 0.20..1.90)
b.tapered_box(0.0, 0.20, 0.0, 1.56, 0.96, 1.90, 1.38, 0.84)

# 3. Recessed decorative vertical border frames on long (+/-Z) and narrow (+/-X) faces
for sd in (-1.0, 1.0):
    # Frame rails on front/back faces
    b.box(0.0, 1.72, sd * 0.445, 1.16, 0.08, 0.05)
    b.box(0.0, 0.42, sd * 0.470, 1.24, 0.08, 0.05)
    for sx in (-1.0, 1.0):
        b.box(sx * 0.56, 1.07, sd * 0.455, 0.09, 1.32, 0.05)

# 4. Classical stepped necking & flared terracotta/stucco crown cornice (y = 1.90..2.50)
b.tapered_box(0.0, 1.90, 0.0, 1.40, 0.86, 2.00, 1.54, 0.98)
b.box(0.0, 2.06, 0.0, 1.56, 0.12, 1.00)
b.tapered_box(0.0, 2.12, 0.0, 1.56, 1.00, 2.24, 1.76, 1.18)
b.box(0.0, 2.30, 0.0, 1.78, 0.12, 1.20)
b.tapered_box(0.0, 2.36, 0.0, 1.74, 1.16, 2.46, 1.48, 0.94)
# Twin shallow flue copings on top (y = 2.46..2.54)
b.box(-0.34, 2.50, 0.0, 0.46, 0.08, 0.48)
b.box(0.34, 2.50, 0.0, 0.46, 0.08, 0.48)

b.export("FlagstaffChimney", "fhChimney", bevel=0.005, split_angle=0.58)
