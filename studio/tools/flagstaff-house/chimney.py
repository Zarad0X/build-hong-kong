"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/chimney.py -- src/landmarks/flagstaff-house/close/chimney.js
1846 Greek Revival tall neoclassical stucco chimney stack for Flagstaff House:
tall tapered rectangular flue shaft with recessed panels, stepped necking bands,
and flared overhanging cornice hood rising cleanly above the flat veranda parapet
(verified in 40.jpg South facade, 46.jpg, 1844 Royal Engineers elevation & 52.jpg May 2025 aerial).
Local coords: origin at base center (0, 0, 0), height 3.05 m (+Y), width 1.56 m (X), depth 0.98 m (Z).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Roof-saddle base apron + tall graceful tapered neoclassical stucco shaft
b.tapered_box(0.0, -0.45, 0.0, 1.72, 1.14, 0.25, 1.58, 1.00)
b.tapered_box(0.0,  0.25, 0.0, 1.56, 0.98, 2.38, 1.38, 0.86)

# 2. Recessed classical vertical panel surround on South & North wide faces
for sd in (-1.0, 1.0):
    b.box(0.0, 2.18, sd * 0.455, 1.16, 0.09, 0.05)
    b.box(0.0, 0.50, sd * 0.485, 1.24, 0.09, 0.05)
    for sx in (-1.0, 1.0):
        b.box(sx * 0.56, 1.34, sd * 0.470, 0.09, 1.70, 0.05)

# 3. Bold stepped classical necking & projecting overhanging hood cornice (40.jpg, 46.jpg)
b.tapered_box(0.0, 2.38, 0.0, 1.40, 0.88, 2.52, 1.58, 1.02)
b.tapered_box(0.0, 2.52, 0.0, 1.58, 1.02, 2.74, 1.82, 1.24)
b.box(0.0, 2.81, 0.0, 1.86, 0.14, 1.28)
b.tapered_box(0.0, 2.88, 0.0, 1.80, 1.22, 3.00, 1.52, 0.96)
# Twin low flue crown collars
b.box(-0.34, 3.04, 0.0, 0.46, 0.09, 0.48)
b.box( 0.34, 3.04, 0.0, 0.46, 0.09, 0.48)

b.export("FlagstaffChimney", "fhChimney", bevel=0.0, split_angle=0.62)
