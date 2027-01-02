"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/blue-house/balustrade.py -- src/landmarks/blue-house/close/balustrade.js
Sculpted Grade I heritage wrought-iron geometric balcony balustrade panel (幾何圖案熟鐵扶欄).
Evidence: A clinic run by a kung fu master 林鎮顯 - Blue House in February 2025 (cropped).jpg,
Exterior_of_Blue_House.jpg (2023), Blue_House,_Hong_Kong.jpg (2018).
Local coords: u centered (-1.01..+1.01 m, modular 2.02 m bay), y from balcony deck (0..0.96 m), d centered (0).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

W = 2.02
HW = W / 2.0
Y_BOT = 0.08
Y_TOP = 0.90
Y_MID = (Y_BOT + Y_TOP) / 2.0  # 0.49 m
H_INT = Y_TOP - Y_BOT          # 0.82 m

# 1. Outer wrought-iron horizontal rails & vertical end stiles
b.box(0.0, Y_BOT, 0.0, W, 0.032, 0.032)      # bottom iron bar
b.box(0.0, Y_BOT + 0.08, 0.0, W, 0.018, 0.022)  # lower decorative rail
b.box(0.0, Y_TOP - 0.08, 0.0, W, 0.018, 0.022)  # upper decorative rail
b.box(0.0, Y_TOP, 0.0, W, 0.034, 0.034)      # top iron rail (timber handrail sits above)
# Support feet down to balcony slab
for u_foot in (-HW + 0.05, 0.0, HW - 0.05):
    b.box(u_foot, Y_BOT / 2.0, 0.0, 0.028, Y_BOT, 0.028)
# Vertical end posts
for side in (-1.0, 1.0):
    b.box(side * (HW - 0.016), Y_MID, 0.0, 0.032, H_INT, 0.032)

# 2. Inner framing vertical stiles around the central geometric scrollwork panel (u = ±0.48 m)
FRAME_U = 0.48
for side in (-1.0, 1.0):
    b.box(side * FRAME_U, Y_MID, 0.0, 0.024, H_INT - 0.16, 0.024)

# 3. Flanking slender vertical wrought-iron pickets (4 per side)
for side in (-1.0, 1.0):
    for i in range(1, 5):
        u_p = side * (FRAME_U + (HW - 0.04 - FRAME_U) * i / 5.0)
        b.box(u_p, Y_MID, 0.0, 0.016, H_INT, 0.016)
    # Small decorative wrought-iron rings in the upper & lower frieze bands above flanking pickets
    for band_y in (Y_BOT + 0.04, Y_TOP - 0.04):
        for k in range(2):
            u_r = side * (FRAME_U + 0.14 + k * 0.22)
            ring_pts = [
                (u_r + 0.028 * cos(2 * pi * j / 10), band_y + 0.028 * sin(2 * pi * j / 10), 0.0)
                for j in range(10)
            ]
            b.tube_path(ring_pts, 0.006, segs=5, closed=True)

# 4. Central iconic Lingnan wrought-iron medallion: overlapping oval + circular rings + X-bars + 4 C-scrolls
# Outer elliptical wrought-iron ring
oval_pts = [
    (0.39 * cos(2 * pi * j / 24), Y_MID + 0.275 * sin(2 * pi * j / 24), 0.0)
    for j in range(24)
]
b.tube_path(oval_pts, 0.012, segs=6, closed=True)

# Inner concentric circular medallion ring
circ_pts = [
    (0.155 * cos(2 * pi * j / 18), Y_MID + 0.155 * sin(2 * pi * j / 18), 0.0)
    for j in range(18)
]
b.tube_path(circ_pts, 0.011, segs=6, closed=True)

# Center wrought-iron rosette boss
b.lathe([
    (Y_MID - 0.032, 0.012),
    (Y_MID, 0.038),
    (Y_MID + 0.032, 0.012),
], u0=0.0, d0=0.0, segs=10)

# Diagonal X-bracing bars & horizontal/vertical cardinal spokes inside central frame
b.rect_bar((-FRAME_U + 0.01, Y_BOT + 0.09, 0.0), (FRAME_U - 0.01, Y_TOP - 0.09, 0.0), 0.010, 0.010)
b.rect_bar((-FRAME_U + 0.01, Y_TOP - 0.09, 0.0), (FRAME_U - 0.01, Y_BOT + 0.09, 0.0), 0.010, 0.010)
b.box(0.0, Y_MID, 0.0, FRAME_U * 2.0 - 0.02, 0.018, 0.018)
b.box(0.0, Y_MID, 0.0, 0.018, H_INT - 0.16, 0.018)

# Four graceful C-scroll iron volutes nestled in the corners of the central medallion panel
for su in (-1.0, 1.0):
    for sy in (-1.0, 1.0):
        scroll_pts = []
        for k in range(10):
            t = k / 9.0
            a = pi * 0.15 + t * pi * 1.45
            r = 0.095 * (1.0 - 0.58 * t)
            u_s = su * (0.345 + r * cos(a))
            y_s = Y_MID + sy * (0.215 + r * sin(a))
            scroll_pts.append((u_s, y_s, 0.0))
        b.tube_path(scroll_pts, 0.0085, segs=5, closed=False)

b.export("BlueHouseBalustrade", "blueHouseBalustrade", bevel=0.0, split_angle=0.65)
