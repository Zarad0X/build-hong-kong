"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lkf/bollard.py -- src/landmarks/lkf/close/bollard.js
Lan Kwai Fong fluted heritage cast-iron pedestrian curb bollard.
Evidenced by 01_dec2023_01.jpg, 24_ct_night_street.jpg, 31_lkf_day.jpg, 34_lkf56_house.jpg.
Local coords: origin at base on kerb (0,0,0), total height 0.94 m.
"""
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

# Stepped cast-iron heritage bollard with double collar & domed finial
profile = [
    (0.00, 0.125),
    (0.05, 0.125),
    (0.09, 0.106),
    (0.13, 0.112),
    (0.17, 0.094),
    (0.42, 0.088),
    (0.66, 0.082),
    (0.70, 0.096),
    (0.73, 0.086),
    (0.77, 0.076),
    (0.81, 0.094),
    (0.84, 0.098),
    (0.87, 0.090),
    (0.90, 0.072),
    (0.925, 0.042),
    (0.94, 0.006),
]
k.lathe(profile, u0=0.0, d0=0.0, segs=18, flute_amp=0.035, flute_n=8)

k.export("LkfBollard", "lkfBollard", bevel=0.0, split_angle=0.68)
