"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/urn_dragon.py -- src/landmarks/lui-seng-chun/close/urn-dragon.js
Gilt relief on the lower belly of the tea urn: a dragon to each side of a round boss (front), repeated behind.
After December_2020_SS2_10.jpg and December_2022_Px3_08.jpg; the dragon is simplified to body, crest, legs and head.
Local metres in the frame of the urn: base at y = 0, belly radius 0.184 at y = 0.29.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

def on(a, y, r=0.0):
    """Point on the belly at angle a (0 = front), raised by r."""
    dy = (y - 0.288) / 0.115
    rad = 0.183 - 0.026 * dy * dy + r
    return (rad * sin(a), y, rad * cos(a))


for back in (0, pi):
    b.blob(*on(back, 0.288, 0.004), 0.021, 0.021, 0.021, 12, 6)
    for s in (-1, 1):
        path, radii = [], []
        for i in range(29):
            t = i / 28
            path.append(on(back + s * (0.26 + 0.86 * t), 0.292 + 0.024 * sin(t * 11.5) * (1 - 0.35 * t) + 0.012 * (1 - t), 0.003))
            radii.append(0.0105 * (1 - t) ** 0.6 + 0.0022)
        b.tube_path(path, radii, segs=8)
        for i in range(2, 27, 2):
            t = i / 28
            p = on(back + s * (0.26 + 0.86 * t), 0.303 + 0.024 * sin(t * 11.5) * (1 - 0.35 * t) + 0.012 * (1 - t), 0.005)
            b.blob(*p, 0.004, 0.007, 0.004, 5, 3)
        for t in (0.24, 0.42, 0.62, 0.80):
            a, y = back + s * (0.26 + 0.86 * t), 0.292 + 0.024 * sin(t * 11.5) * (1 - 0.35 * t)
            b.tube_path([on(a, y, 0.004), on(a - s * 0.05, y - 0.020, 0.007), on(a - s * 0.11, y - 0.027, 0.004)], [0.0055, 0.0045, 0.003], segs=6)
            for k in (-0.018, 0.0, 0.018):
                b.tube_path([on(a - s * 0.11, y - 0.027, 0.004), on(a - s * 0.15, y - 0.029 + k * 0.6, 0.004)], [0.003, 0.001], segs=5)
        head = back + s * 0.24
        b.blob(*on(head, 0.312, 0.008), 0.014, 0.012, 0.013, 8, 5)
        b.blob(*on(head - s * 0.075, 0.306, 0.008), 0.009, 0.007, 0.009, 8, 4)
        for k in range(5):
            b.tube_path([on(head + s * 0.03, 0.316 - k * 0.004, 0.008), on(head + s * (0.12 + 0.02 * k), 0.336 - k * 0.012, 0.006)], [0.0035, 0.001], segs=5)
        b.tube_path([on(head - s * 0.10, 0.309, 0.012), on(head - s * 0.17, 0.320, 0.010), on(head - s * 0.20, 0.306, 0.008)], [0.0016, 0.0014, 0.0008], segs=5)
b.export("LuiSengChunUrnDragon", "luiSengChunUrnDragon", split_angle=0.9)
