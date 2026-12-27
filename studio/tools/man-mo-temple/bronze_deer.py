"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/bronze_deer.py -- src/landmarks/man-mo-temple/close/bronze-deer.js
Sculpted Qing Dynasty antique bronze auspicious deer (古銅鹿 · 銜靈芝如意) standing on a
stepped hexagonal bronze pedestal — iconic sculpture placed beside Man Mo Temple's central
courtyard incense cauldron and on the main hall offering table.
Ref: 12.jpg, 13.jpg, 14.jpg, 18.jpg (2026-06-13).
Local coords: origin at base of hexagonal plinth (y = 0), deer faces +u (+X) with head turned
slightly toward viewer (+d), total height ~1.22 m, plinth width ~0.58 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# 1. Stepped hexagonal bronze pedestal (y = 0.0 .. 0.36, ref 12.jpg!)
ped_profile = [
    (0.00, 0.30),
    (0.05, 0.29),
    (0.09, 0.24),
    (0.12, 0.22),
    (0.24, 0.21),
    (0.27, 0.25),
    (0.32, 0.27),
    (0.35, 0.24),
    (0.36, 0.02),
]
c.lathe(ped_profile, u0=0.0, d0=0.0, segs=6, phase=pi / 6)

# 2. Slender muscular standing deer torso (horizontal u in [-0.24..+0.20], y ≈ 0.68..0.80)
torso_pts = [
    (-0.23, 0.72, 0.0),
    (-0.15, 0.75, 0.0),
    (-0.02, 0.72, 0.0),
    (0.11, 0.73, 0.0),
    (0.19, 0.77, 0.0),
]
torso_rads = [0.095, 0.118, 0.108, 0.112, 0.098]
c.tube_path(torso_pts, torso_rads, segs=10, cap_ends=True)
# Rounded haunch & chest fullness
c.ellipsoid(-0.19, 0.72, 0.0, 0.11, 0.11, 0.105, segs=10, rings=6)
c.ellipsoid(0.17, 0.75, 0.0, 0.10, 0.105, 0.10, segs=10, rings=6)
# Short upturned deer tail at rump (-u)
c.tube_path([(-0.28, 0.73, 0.0), (-0.33, 0.77, 0.0), (-0.34, 0.81, 0.0)], [0.032, 0.024, 0.014], segs=6)

# 3. Four graceful slender legs & delicate hooves planted on the pedestal top (y = 0.35 .. 0.72)
leg_specs = [
    # Front-right slightly stepped forward
    [(0.17, 0.72, 0.062), (0.19, 0.56, 0.068), (0.20, 0.43, 0.070), (0.21, 0.355, 0.070)],
    # Front-left straight planted
    [(0.14, 0.72, -0.062), (0.14, 0.56, -0.065), (0.13, 0.43, -0.065), (0.13, 0.355, -0.065)],
    # Rear-right hock bent gracefully
    [(-0.19, 0.70, 0.066), (-0.23, 0.56, 0.068), (-0.20, 0.44, 0.068), (-0.19, 0.355, 0.068)],
    # Rear-left
    [(-0.19, 0.70, -0.066), (-0.23, 0.56, -0.068), (-0.21, 0.44, -0.068), (-0.20, 0.355, -0.068)],
]
for pts in leg_specs:
    c.tube_path(pts, [0.044, 0.025, 0.018, 0.020], segs=7, cap_ends=True)
    # Small splayed hoof pad
    hx, hy, hz = pts[-1]
    c.ellipsoid(hx + 0.008, hy + 0.012, hz, 0.026, 0.018, 0.022, segs=6, rings=3)

# 4. Graceful upright arched neck & alert deer head turned slightly outward (+d, ref 12.jpg!)
neck_pts = [
    (0.18, 0.77, 0.0),
    (0.21, 0.88, 0.01),
    (0.22, 0.99, 0.03),
    (0.21, 1.07, 0.05),
]
c.tube_path(neck_pts, [0.072, 0.056, 0.046, 0.042], segs=9, cap_ends=True)
# Cranium & tapered muzzle turning slightly toward +d/+u
c.ellipsoid(0.22, 1.09, 0.06, 0.062, 0.054, 0.058, segs=10, rings=6)
c.tube_path([(0.23, 1.08, 0.07), (0.28, 1.06, 0.13), (0.31, 1.045, 0.165)], [0.044, 0.030, 0.020], segs=8)
# Alert leaf-shaped ears
for sd in (-1, 1):
    c.ellipsoid(0.17 + sd * 0.02, 1.135, 0.04 + sd * 0.052, 0.024, 0.042, 0.018, segs=6, rings=4)

# 5. Branching multi-tine antlers rising proudly above crown (y = 1.13 .. 1.34, ref 12.jpg!)
for sd in (-1, 1):
    base_pt = (0.19 + sd * 0.018, 1.13, 0.05 + sd * 0.032)
    mid_pt = (0.16 + sd * 0.032, 1.23, 0.04 + sd * 0.078)
    tip_pt = (0.14 + sd * 0.045, 1.32, 0.02 + sd * 0.110)
    c.tube_path([base_pt, mid_pt, tip_pt], [0.014, 0.011, 0.006], segs=5, cap_ends=True)
    # Front brow tine
    c.tube_path([mid_pt, (mid_pt[0] + 0.05, mid_pt[1] + 0.06, mid_pt[2] + sd * 0.02)], [0.009, 0.005], segs=5)
    # Rear upper tine
    c.tube_path([mid_pt, (mid_pt[0] - 0.03, mid_pt[1] + 0.07, mid_pt[2] + sd * 0.015)], [0.009, 0.005], segs=5)

# 6. Auspicious lingzhi ruyi sprig held in the deer's mouth (口銜靈芝如意, ref 12.jpg!)
sprig_pts = [
    (0.30, 1.04, 0.16),
    (0.35, 1.02, 0.14),
    (0.39, 0.96, 0.11),
    (0.37, 0.90, 0.08),
    (0.33, 0.92, 0.09),
]
c.tube_path(sprig_pts, [0.010, 0.012, 0.015, 0.022, 0.014], segs=5, cap_ends=True)

c.export("BronzeDeer", "manMoBronzeDeer", bevel=0.0, split_angle=0.72)
