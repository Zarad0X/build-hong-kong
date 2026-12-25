"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/podium_vent.py -- src/landmarks/monster-bldg/close/podium-vent.js
Sculpted iconic Monster Building East Courtyard concrete ventilation shaft plinth (中庭通風井平台, 2020 state):
  - Wide stepped curb skirt & tall chamfered mint-green concrete shaft box (3.60 m x 5.60 m x 1.34 m rim)
  - Overhanging gently pitched four-slope ridged concrete cap slab rising to y = 1.56 m
  - Recessed perimeter reveals on long flanks for large bolted dark-grey cement maintenance plates
Verified in 怪獸大廈平台 2020.08.22.jpg & Yick Cheong Building Podium 201803.jpg.
Local coords: u width across courtyard (-1.88..+1.88 m), y above courtyard deck (0..+1.56 m), d length along courtyard (-2.88..+2.88 m).
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Stepped ground concrete curb skirt (3.68 m wide x 5.68 m long, y = 0..0.14 m)
b.box(0.0, 0.07, 0.0, 3.68, 0.14, 5.68)

# 2. Main concrete ventilation plinth body (3.52 m wide x 5.52 m long, y = 0.14..1.20 m)
b.box(0.0, 0.67, 0.0, 3.52, 1.06, 5.52)

# 3. Overhanging beveled & gently pitched four-slope ridged concrete cap slab (怪獸大廈平台 2020.08.22.jpg!)
r_under = b.row([
    (-1.74, 1.18, -2.74),
    ( 1.74, 1.18, -2.74),
    ( 1.74, 1.18,  2.74),
    (-1.74, 1.18,  2.74),
])
r0 = b.row([
    (-1.88, 1.20, -2.88),
    ( 1.88, 1.20, -2.88),
    ( 1.88, 1.20,  2.88),
    (-1.88, 1.20,  2.88),
])
r1 = b.row([
    (-1.88, 1.34, -2.88),
    ( 1.88, 1.34, -2.88),
    ( 1.88, 1.34,  2.88),
    (-1.88, 1.34,  2.88),
])
r2 = b.row([
    (-0.24, 1.56, -1.42),
    ( 0.24, 1.56, -1.42),
    ( 0.24, 1.56,  1.42),
    (-0.24, 1.56,  1.42),
])
b.loft([r_under, r0, r1, r2], closed=False, cap_ends=True)

# 4. Crisp concrete reveal frames around twin wide long-side maintenance panels (plates mounted in details.js)
for side in (-1.0, 1.0):
    uf = side * 1.775
    for dz in (-1.34, 1.34):
        b.box(uf, 1.04, dz, 0.04, 0.045, 2.28)
        b.box(uf, 0.24, dz, 0.04, 0.045, 2.28)
        b.box(uf, 0.64, dz - 1.12, 0.04, 0.84, 0.045)
        b.box(uf, 0.64, dz + 1.12, 0.04, 0.84, 0.045)

# 5. Short-end concrete reveal borders framing TWO separate grey cement cover plates flanking a central mint concrete pillar (04_podium_2020.jpg!)
for end in (-1.0, 1.0):
    df = end * 2.775
    for du in (-0.82, 0.82):
        b.box(du, 1.04, df, 1.38, 0.045, 0.04)
        b.box(du, 0.24, df, 1.38, 0.045, 0.04)
        b.box(du - 0.67, 0.64, df, 0.045, 0.84, 0.04)
        b.box(du + 0.67, 0.64, df, 0.045, 0.84, 0.04)

b.export("MonsterPodiumVent", "mbPodiumVent", bevel=0.0, split_angle=0.58)
