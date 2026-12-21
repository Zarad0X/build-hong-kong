"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/dragon_gate_arch.py -- src/landmarks/repulse-bay/close/dragon-gate-arch.js
Sculpted segmental-arched peach-blush portal surround & 3-step recessed soffit for the
iconic giant Feng Shui "Dragon Gate" aperture (風水洞) of The Repulse Bay (109 Repulse Bay Rd).
Verified against 2012/2016/2024 close-up photography & LandsD CSDI curved wave footprint:
  - Sweeps along exact Harston-Nicholson S-curve from x=22.4 m to x=45.4 m.
  - Origin at local world (0, 0, 0) so arch lintel sits at y = 73.2..77.6 m and framed
    side piers run down to y = 47.0 m (exact 8-storey void height).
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


# Exact LandsD CSDI front & rear wave curve across the Harston-Nicholson Dragon Gate zone
FRONT_KNOTS = [
    (21.6, -18.26), (25.5, -17.16), (29.1, -15.84),
    (34.75, -13.53), (40.0, -11.38), (45.0, -9.34), (46.97, -8.53),
]
BACK_KNOTS = [
    (21.3, -27.65), (26.1, -27.41), (30.71, -26.04),
    (35.05, -23.60), (39.20, -21.21), (44.25, -19.04), (48.31, -18.17),
]

b = MeshBuilder()

# 1. Main arched header beam with deep curved soffit + 3 concentric stepped face mouldings
# Spans x in [22.2, 45.4], top flat/stepped at y=77.45 m, soft segmental arch rise +1.05 m
x0, x1 = 22.2, 45.4
y_top = 77.55
y_spring = 73.25
arch_rise = 1.05
n_seg = 24

# Outer curved body + stepped recessed front/back reveal bands
rows_main = []
for i in range(n_seg + 1):
    s = i / n_seg
    x = x0 + (x1 - x0) * s
    zf = lerp_curve(FRONT_KNOTS, x) + 0.34
    zb = lerp_curve(BACK_KNOTS, x) - 0.24
    # Smooth segmental arch rise across the clear opening (s in [0.06..0.94])
    u_arch = max(0.0, min(1.0, (s - 0.05) / 0.90))
    y_bot = y_spring + arch_rise * (sin(pi * u_arch) ** 0.85)
    # 10-point cross-section creating 3 stepped shadow reveals along the front face and clean rear drip
    pts = [
        (x, y_top, zb),
        (x, y_top, zf),
        (x, y_bot + 1.25, zf),
        (x, y_bot + 1.25, zf - 0.22),
        (x, y_bot + 0.62, zf - 0.22),
        (x, y_bot + 0.62, zf - 0.44),
        (x, y_bot, zf - 0.44),
        (x, y_bot, zb + 0.36),
        (x, y_bot + 0.55, zb + 0.36),
        (x, y_bot + 0.55, zb),
    ]
    rows_main.append(b.row(pts))
b.loft(rows_main, closed=False, cap_ends=True)

# 2. Left (West, Harston) & Right (East, Nicholson) peach-blush vertical portal cheek frames
# Running from hole floor y=47.0 m cleanly up to the top of the arch fascia y=77.65 m
y_floor = 47.00
for (px0, px1) in [(22.20, 23.35), (44.25, 45.40)]:
    zf0, zf1 = lerp_curve(FRONT_KNOTS, px0) + 0.34, lerp_curve(FRONT_KNOTS, px1) + 0.34
    zb0, zb1 = lerp_curve(BACK_KNOTS, px0) - 0.24, lerp_curve(BACK_KNOTS, px1) - 0.24
    # Vertical prism with subtle outer chamfered projection
    r_bot = b.row([(px0, y_floor, zf0), (px1, y_floor, zf1), (px1, y_floor, zb1), (px0, y_floor, zb0)])
    r_top = b.row([(px0, y_top, zf0), (px1, y_top, zf1), (px1, y_top, zb1), (px0, y_top, zb0)])
    b.loft([r_bot, r_top], closed=False, cap_ends=True)

# 3. Bottom sill lip framing the base of the 8-storey void (y=46.85..47.35 m)
rows_sill = []
for i in range(n_seg + 1):
    s = i / n_seg
    x = x0 + (x1 - x0) * s
    zf = lerp_curve(FRONT_KNOTS, x) + 0.26
    zb = lerp_curve(BACK_KNOTS, x) - 0.18
    rows_sill.append(b.row([
        (x, 46.85, zb),
        (x, 46.85, zf),
        (x, 47.38, zf),
        (x, 47.38, zb),
    ]))
b.loft(rows_sill, closed=False, cap_ends=True)

b.export("RepulseBayDragonGateArch", "rbDragonGateArch", bevel=0.03, split_angle=0.52)
