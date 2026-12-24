"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/screen_pendant.py -- src/landmarks/lui-seng-chun/close/screen-pendant.js
Openwork carved drop under the post where the two halves of the timber screen meet: a waisted basket of scrolls and leaves
closed by a small lotus. After December_2020_SS2_35.jpg. Local metres: y = 0 at the foot of the post, 0.34 long.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

b.lathe([(0.0, 0.070), (-0.012, 0.078), (-0.026, 0.070), (-0.034, 0.055)][::-1], segs=20)
b.lathe([(-0.335, 0.004), (-0.318, 0.020), (-0.296, 0.030), (-0.272, 0.040), (-0.258, 0.034)], segs=16)
for i in range(8):
    a = 2 * pi * i / 8
    rib = [(-0.030, 0.060), (-0.060, 0.082), (-0.100, 0.080), (-0.140, 0.052), (-0.175, 0.056), (-0.210, 0.072), (-0.245, 0.062), (-0.272, 0.036)]
    b.tube_path([(r * cos(a + 0.35 * k), y, r * sin(a + 0.35 * k)) for k, (y, r) in enumerate(rib)], [0.008, 0.009, 0.0085, 0.008, 0.008, 0.0085, 0.008, 0.007], segs=6)
    for y, r, q in ((-0.082, 0.086, 0.017), (-0.205, 0.076, 0.014)):
        c = a + 0.39
        b.blob(r * cos(c), y, r * sin(c), q, q * 1.25, q, 7, 4)
        b.tube_path([(r * cos(c), y - q, r * sin(c)), ((r + 0.016) * cos(c + 0.16), y - q * 2.0, (r + 0.016) * sin(c + 0.16)), ((r + 0.006) * cos(c + 0.28), y - q * 2.6, (r + 0.006) * sin(c + 0.28))], [0.007, 0.006, 0.002], segs=5)
b.export("LuiSengChunScreenPendant", "luiSengChunScreenPendant", split_angle=0.8)
