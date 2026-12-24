"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/tea_urn.py -- src/landmarks/lui-seng-chun/close/tea-urn.js
Gourd-shaped bronze urn for herbal tea on the shop counter (two of them): flared foot, round lower belly, tall bell-shaped
upper belly, plain neck for the fret band, stepped lid with a long-necked bead, ring handles in beast masks, a small tap.
Measured on December_2020_SS2_10.jpg and December_2022_Px3_08.jpg against the counter. Local metres: base at y = 0, total 0.98.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

profile = [
    (0.000, 0.166), (0.012, 0.170), (0.030, 0.168), (0.044, 0.158), (0.090, 0.141), (0.140, 0.132), (0.166, 0.134),
    (0.180, 0.142), (0.205, 0.162), (0.245, 0.179), (0.290, 0.184), (0.335, 0.178), (0.375, 0.160), (0.396, 0.144),
    (0.404, 0.147), (0.416, 0.147), (0.424, 0.142), (0.445, 0.149), (0.480, 0.155), (0.520, 0.154), (0.575, 0.145),
    (0.640, 0.132), (0.690, 0.123), (0.700, 0.123), (0.704, 0.120), (0.760, 0.119), (0.764, 0.125), (0.776, 0.126), (0.780, 0.119),
    (0.792, 0.114), (0.800, 0.100), (0.812, 0.086), (0.822, 0.066), (0.830, 0.044), (0.838, 0.026), (0.848, 0.022),
    (0.862, 0.032), (0.880, 0.037), (0.898, 0.031), (0.914, 0.018), (0.940, 0.012), (0.962, 0.013), (0.972, 0.017), (0.982, 0.012),
]
b.lathe(profile, segs=36)
for s in (-1, 1):
    # Beast mask: brow, muzzle, ears and curls; the ring hangs from its mouth.
    b.blob(s * 0.152, 0.545, 0.0, 0.022, 0.034, 0.030)
    b.blob(s * 0.172, 0.532, 0.0, 0.018, 0.016, 0.018)
    for k in (-1, 1):
        b.blob(s * 0.158, 0.575, k * 0.024, 0.012, 0.016, 0.010, 8, 4)
        b.blob(s * 0.170, 0.552, k * 0.013, 0.007, 0.007, 0.007, 6, 4)
        b.blob(s * 0.152, 0.522, k * 0.030, 0.012, 0.014, 0.010, 8, 4)
    b.tube_path([(s * (0.180 + 0.010 * cos(2 * pi * i / 18)), 0.488 + 0.044 * sin(2 * pi * i / 18), 0.036 * cos(2 * pi * i / 18)) for i in range(18)], 0.0065, segs=8, closed=True)
# Tap in the foot and its lever.
b.cylinder_d(0.0, 0.095, 0.125, 0.205, 0.012, segs=12)
b.blob(0.0, 0.095, 0.206, 0.018, 0.018, 0.012)
b.box(0.0, 0.122, 0.196, 0.044, 0.010, 0.012)
b.export("LuiSengChunTeaUrn", "luiSengChunTeaUrn", split_angle=0.62)
