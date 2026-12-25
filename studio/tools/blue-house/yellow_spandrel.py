"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/blue-house/yellow_spandrel.py -- src/landmarks/blue-house/close/yellow-spandrel.js
Sculpted 1920s Art Deco / Shanghai-plaster X-DIAMOND-X geometric relief spandrel panel
beneath the 2/F windows of Yellow House (2-8 Hing Wan Street).
Evidence: 灣仔 Wan Chai 慶雲街 Hing Wan Street 黃屋 Yellow House, 2021.jpg
Local coords: u centered (-1.78..+1.78 m, width 3.56 m), y centered (-0.42..+0.42 m, height 0.84 m),
d=0 at facade wall projecting outward to +0.11 m.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

HW = 1.78
HH = 0.42

# 1. Moulded top window sill cornice & bottom string-course frieze band
b.box(0.0, HH - 0.035, 0.055, HW * 2.02, 0.075, 0.115)   # projecting upper window sill
b.box(0.0, -HH + 0.030, 0.045, HW * 2.02, 0.060, 0.090)  # lower horizontal string course

# 2. Recessed frieze frame & 2 vertical dividers splitting panel into 3 geometric Art Deco compartments
for u_div in (-HW + 0.04, -0.58, 0.58, HW - 0.04):
    b.box(u_div, 0.0, 0.032, 0.075, HH * 2.0 - 0.12, 0.065)

# 3. Left & Right compartments (u = ±1.16 m): bold beveled raised X saltire relief bars
for side in (-1.0, 1.0):
    uc = side * 1.16
    dx, dy = 0.44, 0.25
    # Raised diagonal saltire arms (two layers for crisp stepped plaster relief!)
    for hw, dep in ((0.052, 0.040), (0.032, 0.068)):
        b.rect_bar((uc - dx, -dy, dep / 2), (uc + dx, dy, dep / 2), hw, dep / 2)
        b.rect_bar((uc - dx, dy, dep / 2), (uc + dx, -dy, dep / 2), hw, dep / 2)
    # Central square plaster boss at X intersection
    b.box(uc, 0.0, 0.042, 0.13, 0.13, 0.084)

# 4. Central compartment (u = 0): bold raised Art Deco chamfered diamond lozenge medallion
outer_diamond = [
    (0.0, 0.27),
    (0.34, 0.0),
    (0.0, -0.27),
    (-0.34, 0.0),
]
inner_diamond = [
    (0.0, 0.18),
    (0.23, 0.0),
    (0.0, -0.18),
    (-0.23, 0.0),
]
# Lofted beveled pyramid-frustum lozenge projecting cleanly from wall
r0 = b.row([(u, y, 0.0) for u, y in outer_diamond])
r1 = b.row([(u, y, 0.052) for u, y in outer_diamond])
r2 = b.row([(u, y, 0.095) for u, y in inner_diamond])
b.loft([r0, r1, r2], closed=False, cap_ends=True)

# Subtle horizontal relief bars framing the central diamond
for side in (-1.0, 1.0):
    b.box(side * 0.44, 0.0, 0.025, 0.16, 0.045, 0.050)

b.export("BlueHouseYellowSpandrel", "blueHouseYellowSpandrel", bevel=0.005, split_angle=0.52)
