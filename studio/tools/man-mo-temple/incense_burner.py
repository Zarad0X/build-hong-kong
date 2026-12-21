"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/incense_burner.py -- src/landmarks/man-mo-temple/close/incense-burner.js
Sculpted Qing Dynasty ceremonial brass cauldron incense burner (銅香爐) on ornate carved stand
with twin sculpted lion-head side ears & upright bronze incense bridge.
Ref: 23_inner_view_2016.jpg.
Local coords: origin at floor base (y = 0), total height ~1.58 m, cauldron diameter ~0.78 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# 1. Three curved cabriole stand legs & lower cross stretcher ring (y = 0 .. 0.62)
for k in range(3):
    ang = pi / 6 + 2 * pi * k / 3
    ca, sa = cos(ang), sin(ang)
    leg_pts = [
        (0.32 * ca, 0.02, 0.32 * sa),
        (0.28 * ca, 0.16, 0.28 * sa),
        (0.30 * ca, 0.38, 0.30 * sa),
        (0.35 * ca, 0.56, 0.35 * sa),
        (0.32 * ca, 0.66, 0.32 * sa),
    ]
    c.tube_path(leg_pts, [0.036, 0.030, 0.034, 0.044, 0.038], segs=8, cap_ends=True)
    # Claw foot pad
    c.ellipsoid(0.32 * ca, 0.025, 0.32 * sa, 0.048, 0.028, 0.048, segs=8, rings=4)
    # Cross brace bar to center hub
    c.tube_path([(0.29 * ca, 0.24, 0.29 * sa), (0.0, 0.24, 0.0)], 0.022, segs=6, cap_ends=True)

# 2. Lathe-turned bellied brass cauldron body, tiered waist pedestal & flared lip rim (y = 0.58 .. 1.24)
# Note: includes inner ash bowl depression at top so rim has authentic thickness!
cauldron_prof = [
    (0.58, 0.34),
    (0.64, 0.38),
    (0.70, 0.36),
    (0.74, 0.31),
    (0.78, 0.34),
    (0.84, 0.30),
    (0.90, 0.27),
    (0.96, 0.35),
    (1.04, 0.40),
    (1.12, 0.38),
    (1.17, 0.33),
    (1.22, 0.37),
    (1.25, 0.38),
    (1.25, 0.31),
    (1.16, 0.28),
    (1.15, 0.02),
]
c.lathe(cauldron_prof, u0=0.0, d0=0.0, segs=24)

# 3. Twin sculpted lion-head ear handles (獅耳) projecting at ±X sides of cauldron belly (ref 23_inner_view_2016.jpg)
for s in (-1, 1):
    # Main sculpted lion mask boss
    c.ellipsoid(s * 0.42, 1.07, 0.0, 0.095, 0.11, 0.11, segs=10, rings=6)
    # Curved jaw / ear ring below mask
    ear_pts = [
        (s * 0.40, 1.14, 0.0),
        (s * 0.50, 1.09, 0.0),
        (s * 0.50, 0.99, 0.0),
        (s * 0.39, 0.96, 0.0),
    ]
    c.tube_path(ear_pts, [0.036, 0.042, 0.038, 0.032], segs=8, cap_ends=True)

# 4. Upright twin dragon-pillar incense bridge rising cleanly from rim (ref 23_inner_view_2016.jpg!)
for s in (-1, 1):
    c.tube_path([(s * 0.22, 1.22, 0.0), (s * 0.22, 1.62, 0.0)], [0.026, 0.022], segs=8, cap_ends=True)
    # Finial lion / pearl atop each post
    c.ellipsoid(s * 0.22, 1.65, 0.0, 0.036, 0.042, 0.036, segs=8, rings=5)
# Horizontal bridge rails between the two upright dragon posts
c.tube_path([(-0.22, 1.46, 0.0), (0.22, 1.46, 0.0)], 0.018, segs=6, cap_ends=True)
c.tube_path([(-0.22, 1.56, 0.0), (0.22, 1.56, 0.0)], 0.020, segs=6, cap_ends=True)

c.export("IncenseBurner", "manMoIncenseBurner", bevel=0.0, split_angle=0.58)
