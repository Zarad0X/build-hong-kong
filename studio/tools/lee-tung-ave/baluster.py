"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lee-tung-ave/baluster.py -- src/landmarks/lee-tung-ave/close/baluster.js
Lee Tung Avenue neoclassical turned vase-profile limestone baluster spindle for upper balconies & parapets.
Evidenced by 06_2023_01.jpg, 10_2026_08_3.jpg, 27_cny_2026_06.jpg, 35_HK_WC_Wan_Chai_Lee_Tung_Avenue_March.jpg.
Local coords: origin at base on plinth rail (0, 0, 0), height 0.88 m, max width 0.15 m.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

# Square classical plinth foot (0.00 .. 0.11 m)
k.box(0.0, 0.055, 0.0, 0.135, 0.110, 0.135)

# Turned neoclassical double-belly stone vase profile (0.10 .. 0.78 m)
spindle = [
    (0.105, 0.064),
    (0.145, 0.052),
    (0.185, 0.044),   # lower scotia neck
    (0.245, 0.068),
    (0.320, 0.078),   # full classical vase belly
    (0.405, 0.068),
    (0.485, 0.046),
    (0.555, 0.036),   # slender upper throat
    (0.625, 0.048),   # collar bead
    (0.680, 0.042),
    (0.735, 0.058),   # flared echinos
    (0.780, 0.066),
]
k.lathe(spindle, segs=12)

# Square moulded abacus cap (0.77 .. 0.88 m)
k.box(0.0, 0.825, 0.0, 0.140, 0.110, 0.140)

k.export("LtaBaluster", "ltaBaluster", bevel=0.0, split_angle=0.62)
