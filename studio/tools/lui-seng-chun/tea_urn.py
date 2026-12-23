"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/tea_urn.py -- src/landmarks/lui-seng-chun/close/tea-urn.js
Sculpted double-gourd bronze Chinese herbal tea urn (雙葫蘆涼茶銅鼎) on the G/F Lui Seng Chun counter.
Evidence: HK_MK...December_2022_Px3_08.jpg, HK_MK...December_2022_Px3_12.jpg.
Local coords: centered on urn base (0, 0), height y = 0.00..0.94 m sitting on marble shop counter.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# Turned bronze double-gourd silhouette matching Px3_08.jpg!
profile = [
    (0.000, 0.175),  # stepped cylindrical heater plinth base
    (0.065, 0.178),
    (0.075, 0.160),
    (0.105, 0.205),  # swell of lower spherical gourd belly
    (0.165, 0.242),
    (0.235, 0.246),  # widest lower gourd belly (embossed dragon band)
    (0.305, 0.224),
    (0.355, 0.184),
    (0.385, 0.162),  # pinched gourd waist collar
    (0.415, 0.172),
    (0.465, 0.205),  # upper gourd shoulder ('雷生春堂' relief band)
    (0.535, 0.202),
    (0.605, 0.175),
    (0.665, 0.152),  # upper cylindrical neck (Greek-key cartouche band)
    (0.720, 0.146),
    (0.735, 0.156),  # lid rim flange
    (0.755, 0.132),  # stepped domed lid
    (0.785, 0.095),
    (0.805, 0.055),
    (0.822, 0.032),  # lotus-bud finial stem
    (0.858, 0.048),  # finial bulb
    (0.895, 0.026),
    (0.938, 0.012),  # flared gourd spout tip
]
b.lathe(profile, u0=0.0, d0=0.0, segs=18)

# Twin sculpted bronze side ring handles at upper waist (u = ±0.205 m, y = 0.51 m)
for s in (-1.0, 1.0):
    # Lion-head mount boss
    b.box(s * 0.202, 0.515, 0.0, 0.045, 0.068, 0.056)
    # Hanging bronze ring loop
    ring = [
        (s * (0.222 + 0.012 * cos(2 * pi * i / 12)), 0.455 + 0.042 * sin(2 * pi * i / 12), 0.042 * cos(2 * pi * i / 12))
        for i in range(12)
    ]
    b.tube_path(ring, 0.009, segs=6, closed=True)

# Front brass dispensing spigot tap near lower base (+d)
b.cylinder_d(0.0, 0.095, 0.170, 0.245, 0.014, segs=8)
b.box(0.0, 0.125, 0.232, 0.052, 0.014, 0.016)

b.export("LuiSengChunTeaUrn", "luiSengChunTeaUrn", bevel=0.0, split_angle=0.72)
