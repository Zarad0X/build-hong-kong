"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/chapel_window.py -- src/landmarks/bethanie/close/chapel-window.js
Signature George C. Tso Memorial Chapel 3-light Neo-Gothic pointed lancet window tracery:
chamfered stone sill, deeply moulded two-center pointed Gothic arch hood surround,
3 slender pointed trefoil-cusped lancet sub-arches with mullions & 4 horizontal glazing transoms,
and 3 intricately cusped pierced quatrefoil medallions tightly nestled inside the Gothic arch head
(verified in M0103 Béthanie 16 & 2017 stained glass close-up photos).
Local coords: centered u in [-1.25, +1.25] (width 2.50 m), y in [0.0, 4.15] m, +d projects outward.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder, pointed_arch_pts

b = MeshBuilder()

W = 2.36         # clear arch width between inner jambs
HW = W / 2.0     # 1.18 m
Y_SILL = 0.14
Y_SPRING = 2.42
ARCH_RISE = 1.62  # outer arch apex at y = 4.04 m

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
    (-0.082, -0.08),
    (0.082, -0.08),
    (0.092, 0.14),
    (0.020, 0.19),
    (-0.062, 0.14),
]
b.sweep_uy(outer_path, outer_sec, closed=False)

hood_path = pointed_arch_pts(0.0, Y_SPRING - 0.04, HW + 0.18, ARCH_RISE + 0.19, segs=10)
hood_sec = [
    (-0.036, 0.08),
    (0.036, 0.08),
    (0.030, 0.21),
    (-0.024, 0.21),
]
b.sweep_uy(hood_path, hood_sec, closed=False)

# 4. Three slender lancet lights: two primary stone mullions + fine sub-mullions + 4 transoms
for mx in (-0.39, 0.39):
    b.box(mx, (Y_SILL + 2.58) / 2.0, 0.03, 0.068, 2.58 - Y_SILL, 0.14)
for lu, l_top, bw in [(-0.77, 2.26, 0.24), (0.0, 2.50, 0.25), (0.77, 2.26, 0.24)]:
    for s in (-1.0, 1.0):
        b.box(lu + s * bw, (Y_SILL + l_top) / 2.0, 0.02, 0.022, l_top - Y_SILL, 0.065)

for ty in (0.68, 1.24, 1.80, 2.34):
    b.box(0.0, ty, 0.025, W, 0.038, 0.085)

# 5. Three pointed trefoil-cusped sub-arches crowning the 3 lancet lights (exact M0103 16!)
lancet_specs = [
    (-0.77, 2.15, 0.37, 0.46),
    (0.00,  2.38, 0.39, 0.62),
    (0.77,  2.15, 0.37, 0.46),
]
sub_sec = [
    (-0.032, -0.04),
    (0.032, -0.04),
    (0.032, 0.10),
    (-0.032, 0.10),
]
for lu, l_sp, l_hw, l_rise in lancet_specs:
    l_path = pointed_arch_pts(lu, l_sp, l_hw, l_rise, segs=6)
    b.sweep_uy(l_path, sub_sec, closed=False)
    # Inner decorative arch ring framing the trefoil head inside each lancet
    in_path = pointed_arch_pts(lu, l_sp - 0.02, l_hw - 0.075, l_rise - 0.11, segs=5)
    b.sweep_uy(in_path, [(-0.018, -0.02), (0.018, -0.02), (0.018, 0.08), (-0.018, 0.08)], closed=False)

# 6. Three large tightly-fitted pierced quatrefoil medallions in the Gothic arch head (M0103 16!)
# Top central quatrefoil + two flanking lower quatrefoils with delicate double-ring stone tracery
b.quatrefoil(0.00, 3.50, 0.34, 0.056, -0.04, 0.11, cusp_r_ratio=0.40)
b.quatrefoil(-0.54, 3.00, 0.28, 0.052, -0.04, 0.11, cusp_r_ratio=0.40)
b.quatrefoil(0.54, 3.00, 0.28, 0.052, -0.04, 0.11, cusp_r_ratio=0.40)

# Stone tracery struts uniting the 3 quatrefoils cleanly with the outer arch & central lancet apex
for u0, y0, u1, y1 in [
    (-0.32, 3.24, -0.22, 3.36),
    (0.32, 3.24, 0.22, 3.36),
    (-0.28, 2.86, -0.14, 2.88),
    (0.28, 2.86, 0.14, 2.88),
    (0.0, 3.02, 0.0, 3.16),
]:
    b.box((u0 + u1) * 0.5, (y0 + y1) * 0.5, 0.03, max(0.06, abs(u1 - u0) + 0.05), max(0.06, abs(y1 - y0) + 0.05), 0.12)

b.export("BethanieChapelWindow", "bethanieChapelWindow", bevel=0.0, split_angle=0.58)
