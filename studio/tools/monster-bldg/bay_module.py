"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/bay_module.py -- src/landmarks/monster-bldg/close/bay-module.js
Sculpted Monster Building courtyard bay-window ironwork assembly:
  - Thin weathered corrugated sheet-metal rain eave (薄坑鐵小簷篷) with slender steel brackets (NO chunky dark slab!)
  - Protruding Hong Kong rusted iron security flower-cage window grille (鐵窗花籠) with crisp negative space
  - Sill-level window AC L-bracket frame & drip pan
  - Cantilevered twin-rod laundry drying rack (晾衫架)
Verified in Monster Building courtyard upward view 2024 dllu.jpg & Montane Mansion 2024 dllu.jpg.
Local coords: u along facade (-1.35..+1.35 m), y vertical relative to bay window header (-1.38..+0.36 m), d outward (0..+0.68 m).
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Thin sloped corrugated metal rain eave (波形薄鐵小簷篷) above the bay window
# Compact 0.56 m projection & ultra-thin profile so undersides never read as thick black bars!
b.corrugated_roof(-1.34, 1.34, 0.28, 0.00, 0.08, 0.56, waves=6, amp=0.016, thick=0.011)
b.box(0.0, 0.30, 0.02, 2.70, 0.035, 0.03)
for bu in (-1.16, 1.16):
    b.strut((bu, 0.24, 0.02), (bu, 0.08, 0.52), 0.014, segs=3)
    b.strut((bu, -0.16, 0.02), (bu, 0.12, 0.40), 0.013, segs=3)

# 2. Protruding rusted iron security flower-cage window grille (鐵窗花籠) on left-center bay
# Projects d = 0.0..0.36 over u = -1.18..+0.20, y = -1.24..-0.12
gu0, gu1 = -1.18, 0.20
gy0, gy1 = -1.24, -0.12
gd = 0.36
for gy in (gy0, gy1):
    b.strut((gu0, gy, gd), (gu1, gy, gd), 0.013, segs=3)
    b.strut((gu0, gy, 0.01), (gu0, gy, gd), 0.013, segs=3)
    b.strut((gu1, gy, 0.01), (gu1, gy, gd), 0.013, segs=3)
# 5 slender vertical front pickets + 2 bottom shelf rails (unmistakable HK flower cage filigree!)
for i in range(5):
    u_bar = gu0 + (gu1 - gu0) * (i / 4.0)
    b.strut((u_bar, gy0, gd), (u_bar, gy1, gd), 0.011, segs=3)
for u_bot in (-0.72, -0.26):
    b.strut((u_bot, gy0, 0.02), (u_bot, gy0, gd), 0.010, segs=3)

# 3. Sill-level AC metal drip pan & L-shaped diagonal wall brackets at right window sill (u = +0.58..+1.16, y = -1.16)
ac_u, ac_y, ac_d = 0.86, -1.16, 0.24
b.box(ac_u, ac_y, ac_d, 0.60, 0.028, 0.46)
for su in (ac_u - 0.24, ac_u + 0.24):
    b.strut((su, ac_y - 0.28, 0.01), (su, ac_y, ac_d + 0.16), 0.014, segs=3)
    b.strut((su, ac_y, 0.01), (su, ac_y, ac_d + 0.18), 0.013, segs=3)

# 4. Cantilevered twin-pole Hong Kong laundry drying rack protruding below sill (u = +0.16..+1.20, y = -1.26, d = 0.62)
for lu in (0.22, 1.14):
    b.strut((lu, -1.28, 0.01), (lu, -1.22, 0.62), 0.012, segs=3)
b.strut((0.16, -1.23, 0.38), (1.20, -1.23, 0.38), 0.011, segs=3)
b.strut((0.16, -1.22, 0.60), (1.20, -1.22, 0.60), 0.011, segs=3)

b.export("MonsterBayCanopy", "mbBayCanopy", bevel=0.0, split_angle=0.58)
