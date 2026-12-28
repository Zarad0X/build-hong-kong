"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/dragon_gate_arch.py -- src/landmarks/repulse-bay/close/dragon-gate-arch.js
Sculpted segmental barrel-vaulted peach-blush portal surround & 3-step recessed soffit for the
iconic giant Feng Shui "Dragon Gate" aperture (風水洞) of The Repulse Bay (109 Repulse Bay Rd).
Verified against 2006/2016/2024 close-up photography (02/03/04/15.jpg) & LandsD CSDI wave footprint:
  - Near-square aperture proportion (~1.08:1: clear span x in [22.35, 45.65] = 23.3 m, clear height ~25.5 m).
  - Gentle low segmental barrel-vault arch (rise 1.25 m, 36 segs) + subtle upward wave crest on top lintel.
  - NO bottom pink sill lip (bottom deck edge stays clean white architectural bridge slab per 04/15.jpg).
"""
import sys
sys.dont_write_bytecode = True

from math import sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder


def lerp_curve(knots, x):
    if x <= knots[0][0]:
        return knots[0][1]
    if x >= knots[-1][0]:
        return knots[-1][1]
    for i in range(len(knots) - 1):
        x0, z0 = knots[i]
        x1, z1 = knots[i + 1]
        if x0 <= x <= x1:
            t = (x - x0) / (x1 - x0)
            return z0 + (z1 - z0) * t
    return knots[-1][1]


FRONT_KNOTS = [
    (20.0, -18.28), (21.6, -18.26), (25.5, -17.16), (29.1, -15.84),
    (34.75, -13.53), (40.0, -11.38), (45.0, -9.34), (46.97, -8.53), (49.0, -8.54),
]
BACK_KNOTS = [
    (20.0, -27.68), (21.3, -27.65), (26.1, -27.41), (30.71, -26.04),
    (35.05, -23.60), (39.20, -21.21), (44.25, -19.04), (48.31, -18.17),
]

b = MeshBuilder()

# 1. Gentle low segmental peach-blush barrel-vault header with 3 stepped face reveals & subtle wave crest (04/15.jpg!)
x0, x1 = 21.30, 46.75
y_top_base = 77.55
y_spring = 73.60
arch_rise = 1.25
n_seg = 36

rows_main = []
for i in range(n_seg + 1):
    s = i / n_seg
    x = x0 + (x1 - x0) * s
    zf = lerp_curve(FRONT_KNOTS, x) + 0.44
    zb = lerp_curve(BACK_KNOTS, x) - 0.26
    u_arch = max(0.0, min(1.0, (s - 0.04) / 0.92))
    # Gentle low-rise segmental arch matching 04.jpg & 15.jpg!
    c_val = max(0.0, 1.0 - (2.0 * u_arch - 1.0) ** 2)
    y_bot = y_spring + arch_rise * (c_val ** 0.72)
    # Subtle upward wave-ripple camber along the top edge of the peach lintel
    y_top = y_top_base + 0.56 * sin(pi * u_arch)
    pts = [
        (x, y_top, zb),
        (x, y_top, zf),
        (x, y_bot + 1.28, zf),
        (x, y_bot + 1.28, zf - 0.24),
        (x, y_bot + 0.64, zf - 0.24),
        (x, y_bot + 0.64, zf - 0.48),
        (x, y_bot, zf - 0.48),
        (x, y_bot, zb + 0.36),
        (x, y_bot + 0.55, zb + 0.36),
        (x, y_bot + 0.55, zb),
    ]
    rows_main.append(b.row(pts))
b.loft(rows_main, closed=False, cap_ends=True)

# 2. Slender blush-peach portal cheek piers framing the wider near-square Dragon Gate opening (no bottom pink sill!)
y_floor = 47.30
for (px0, px1) in [(21.30, 22.35), (45.65, 46.75)]:
    zf0, zf1 = lerp_curve(FRONT_KNOTS, px0) + 0.44, lerp_curve(FRONT_KNOTS, px1) + 0.44
    zb0, zb1 = lerp_curve(BACK_KNOTS, px0) - 0.26, lerp_curve(BACK_KNOTS, px1) - 0.26
    r_bot = b.row([(px0, y_floor, zf0), (px1, y_floor, zf1), (px1, y_floor, zb1), (px0, y_floor, zb0)])
    r_top = b.row([(px0, y_top_base, zf0), (px1, y_top_base, zf1), (px1, y_top_base, zb1), (px0, y_top_base, zb0)])
    b.loft([r_bot, r_top], closed=False, cap_ends=True)

b.export("RepulseBayDragonGateArch", "rbDragonGateArch", bevel=0.02, split_angle=0.58)
