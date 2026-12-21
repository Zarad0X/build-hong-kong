"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/bay_module.py -- src/landmarks/monster-bldg/close/bay-module.js
Sculpted Monster Building courtyard bay-window assembly:
  - Sloped corrugated sheet-metal rain hood (波形鐵皮簷篷) with rolled front drip lip & steel knee-brackets
  - Protruding Hong Kong security iron flower-cage window grille (鐵花籠)
  - Window-type AC condenser unit on steel angle frame with circular fan bezel & drip tray
  - Cantilevered twin-rod laundry drying rack (晾衫架)
Verified in Monster Building courtyard upward view 2024 dllu.jpg & Montane Mansion Quarry Bay.A.JPG.
Local coords: u along facade (-1.35..+1.35 m), y vertical relative to bay window header (-1.30..+0.42 m), d outward (0..+0.78 m).
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Sloped corrugated sheet-metal rain canopy (波形鐵皮簷篷) above the bay window
# Spans u = -1.36..+1.36, sloping down from (y=0.34, d=0.0) to (y=0.06, d=0.72)
b.corrugated_roof(-1.36, 1.36, 0.34, 0.00, 0.06, 0.72, waves=11, amp=0.020, thick=0.016)
# Wall flashing strip & front folded gutter drip fascia
b.box(0.0, 0.36, 0.025, 2.74, 0.06, 0.04)
b.box(0.0, 0.03, 0.725, 2.74, 0.06, 0.024)
# 3 triangular steel wall brackets supporting the corrugated canopy
for bu in (-1.22, 0.0, 1.22):
    b.strut((bu, 0.30, 0.02), (bu, 0.06, 0.66), 0.018, segs=4)
    b.strut((bu, -0.18, 0.02), (bu, 0.12, 0.52), 0.016, segs=4)

# 2. Protruding iron security flower-cage window grille (鐵窗花籠) on left-center half of bay
# Projects d = 0.0..0.34 over u = -1.16..+0.12, y = -1.18..-0.08
gu0, gu1 = -1.16, 0.12
gy0, gy1 = -1.18, -0.10
gd = 0.34
# Perimeter cage rails (front face + side returns)
for gy in (gy0, (gy0 + gy1) * 0.5, gy1):
    b.strut((gu0, gy, gd), (gu1, gy, gd), 0.012, segs=4)
    b.strut((gu0, gy, 0.01), (gu0, gy, gd), 0.012, segs=4)
    b.strut((gu1, gy, 0.01), (gu1, gy, gd), 0.012, segs=4)
# Vertical cage pickets across front face & bottom floor bars
for i in range(6):
    u_bar = gu0 + (gu1 - gu0) * (i / 5.0)
    b.strut((u_bar, gy0, gd), (u_bar, gy1, gd), 0.011, segs=4)
    if 0 < i < 5:
        b.strut((u_bar, gy0, 0.02), (u_bar, gy0, gd), 0.010, segs=4)

# 3. Protruding window-type AC unit mounted at upper-right corner of bay (u = +0.58..+1.16, y = -0.58..-0.14)
ac_u, ac_y, ac_d = 0.86, -0.36, 0.24
b.box(ac_u, ac_y, ac_d, 0.58, 0.40, 0.44)
# Bottom drip pan & diagonal support struts
b.box(ac_u, ac_y - 0.22, ac_d, 0.62, 0.03, 0.48)
for su in (ac_u - 0.24, ac_u + 0.24):
    b.strut((su, ac_y - 0.44, 0.01), (su, ac_y - 0.22, ac_d + 0.16), 0.015, segs=4)
# Circular recessed front fan shroud ring & 3 horizontal exhaust louver slats on AC front face
b.ring_tube(ac_u - 0.08, ac_y, ac_d + 0.23, 0.135, 0.105, 0.024, axis="d", segs=10)
for ly in (-0.07, 0.0, 0.07):
    b.box(ac_u + 0.15, ac_y + ly, ac_d + 0.23, 0.18, 0.022, 0.020)

# 4. Cantilevered twin-pole Hong Kong laundry drying rack protruding below AC / right bay
# (u = +0.18..+1.22, y = -1.04, projecting out to d = 0.66)
for lu in (0.24, 1.16):
    b.strut((lu, -1.06, 0.01), (lu, -1.00, 0.66), 0.013, segs=4)
    b.strut((lu, -1.26, 0.01), (lu, -1.02, 0.46), 0.011, segs=4)
b.strut((0.18, -1.01, 0.40), (1.22, -1.01, 0.40), 0.012, segs=4)
b.strut((0.18, -1.00, 0.64), (1.22, -1.00, 0.64), 0.012, segs=4)

b.export("MonsterBayCanopy", "mbBayCanopy", bevel=0.0, split_angle=0.58)
