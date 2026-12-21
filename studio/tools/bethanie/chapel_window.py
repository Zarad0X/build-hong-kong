"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/chapel_window.py -- src/landmarks/bethanie/close/chapel-window.js
Signature George C. Tso Memorial Chapel 3-light Neo-Gothic pointed lancet window tracery:
chamfered stone sill, deeply moulded two-center pointed Gothic arch hood surround,
3 slender pointed lancet sub-arches with vertical mullions & 4 horizontal transom bars,
and 3 pierced quatrefoil stone medallions nestled inside the pointed arch head
(verified in M0103 Béthanie 16 & 22_ Chapel exterior photos).
Local coords: centered u in [-1.25, +1.25] (width 2.50 m), y in [0.0, 4.15] m, +d projects outward.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder, pointed_arch_pts

b = MeshBuilder()

W = 2.36         # clear arch width between inner jambs
HW = W / 2.0     # 1.18 m
Y_SILL = 0.14
Y_SPRING = 2.42
ARCH_RISE = 1.62  # outer arch apex at y = 4.04 m (outer mould reaches ~4.18 m)

# 1. Projecting chamfered stone sill (y = 0.00..0.14)
b.box(0.0, 0.07, 0.08, W + 0.42, 0.14, 0.34)
b.box(0.0, 0.015, 0.09, W + 0.48, 0.05, 0.38)

# 2. Stepped vertical jambs (y = Y_SILL..Y_SPRING)
for s in (-1.0, 1.0):
    b.box(s * (HW + 0.075), (Y_SILL + Y_SPRING) / 2.0, 0.04, 0.15, Y_SPRING - Y_SILL, 0.24)
    b.box(s * (HW + 0.155), (Y_SILL + Y_SPRING) / 2.0, 0.10, 0.07, Y_SPRING - Y_SILL, 0.14)

# 3. Deep two-center pointed outer Gothic arch surround & projecting hood mould
outer_path = pointed_arch_pts(0.0, Y_SPRING, HW + 0.07, ARCH_RISE + 0.07, segs=10)
outer_sec = [
    (-0.085, -0.08),
    (0.085, -0.08),
    (0.095, 0.14),
    (0.020, 0.19),
    (-0.065, 0.14),
]
b.sweep_uy(outer_path, outer_sec, closed=False)

# Projecting hood drip moulding slightly outside the arch
hood_path = pointed_arch_pts(0.0, Y_SPRING - 0.04, HW + 0.18, ARCH_RISE + 0.19, segs=10)
hood_sec = [
    (-0.038, 0.08),
    (0.038, 0.08),
    (0.032, 0.21),
    (-0.025, 0.21),
]
b.sweep_uy(hood_path, hood_sec, closed=False)

# 4. Three slender lancet lights: two main stone mullions + 4 horizontal glazing transoms
# Left light u in [-1.14, -0.39], center light u in [-0.39, +0.39], right light u in [+0.39, +1.14]
mullion_xs = [-0.39, 0.39]
for mx in mullion_xs:
    b.box(mx, (Y_SILL + 2.55) / 2.0, 0.03, 0.075, 2.55 - Y_SILL, 0.14)
# Sub-mullions splitting each lancet vertically (matching M0103 16 fine white iron/stone tracery!)
for sx in [-0.77, 0.0, 0.77]:
    h_sub = 2.66 if sx == 0.0 else 2.38
    b.box(sx, (Y_SILL + h_sub) / 2.0, 0.02, 0.034, h_sub - Y_SILL, 0.08)

# 4 horizontal transom bars across all 3 lights (M0103 16 shows 4 crisp horizontal tiers!)
for ty in [0.68, 1.24, 1.80, 2.34]:
    b.box(0.0, ty, 0.025, W, 0.042, 0.085)

# 5. Three pointed sub-arches crowning the 3 lancet lights
# Center lancet rises higher than the two flanking lancets (exact M0103 16 rhythm!)
lancet_specs = [
    (-0.77, 2.15, 0.37, 0.44),
    (0.00,  2.36, 0.39, 0.56),
    (0.77,  2.15, 0.37, 0.44),
]
sub_sec = [
    (-0.034, -0.04),
    (0.034, -0.04),
    (0.034, 0.09),
    (-0.034, 0.09),
]
for lu, l_sp, l_hw, l_rise in lancet_specs:
    l_path = pointed_arch_pts(lu, l_sp, l_hw, l_rise, segs=6)
    b.sweep_uy(l_path, sub_sec, closed=False)

# 6. Three pierced quatrefoil tracery medallions in the Gothic arch head (M0103 16 signature!)
# Top central quatrefoil + two flanking lower quatrefoils
b.quatrefoil(0.00, 3.48, 0.31, 0.062, -0.04, 0.10, cusp_r_ratio=0.38)
b.quatrefoil(-0.52, 2.98, 0.25, 0.056, -0.04, 0.10, cusp_r_ratio=0.38)
b.quatrefoil(0.52, 2.98, 0.25, 0.056, -0.04, 0.10, cusp_r_ratio=0.38)

b.export("BethanieChapelWindow", "bethanieChapelWindow", bevel=0.0, split_angle=0.58)
