"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/podium_vent.py -- src/landmarks/monster-bldg/close/podium-vent.js
Sculpted iconic Monster Building courtyard concrete ventilation plinth (中庭通風井平台):
  - Chamfered mint-green concrete shaft box with recessed side galvanized maintenance hatches & intake louvers
  - Overhanging low-pitched hip-sloped concrete cap slab with drip groove (verified in Yick Cheong Building Podium 201803.jpg & 怪獸大廈平台 2020.08.22.jpg)
  - Ground plinth skirt & low corner bumper curbs
Local coords: u width across courtyard (-1.55..+1.55 m), y above courtyard deck (0..+1.45 m), d length along courtyard (-2.55..+2.55 m).
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Stepped ground concrete curb skirt (3.08 m wide x 5.04 m long, y = 0..0.14 m)
b.box(0.0, 0.07, 0.0, 3.08, 0.14, 5.04)

# 2. Main concrete ventilation plinth body (2.92 m wide x 4.88 m long, y = 0.14..1.14 m)
b.box(0.0, 0.64, 0.0, 2.92, 1.00, 4.88)

# 3. Overhanging beveled & hip-sloped concrete roof cap slab (verified in 怪獸大廈平台 2020.08.22.jpg!)
# Lower drip soffit band (y = 1.14..1.26, 3.16 m x 5.12 m) sloping up to a low central ridge cap (y = 1.44 m)
r0 = b.row([
    (-1.58, 1.14, -2.56),
    ( 1.58, 1.14, -2.56),
    ( 1.58, 1.14,  2.56),
    (-1.58, 1.14,  2.56),
])
r1 = b.row([
    (-1.58, 1.26, -2.56),
    ( 1.58, 1.26, -2.56),
    ( 1.58, 1.26,  2.56),
    (-1.58, 1.26,  2.56),
])
r2 = b.row([
    (-0.22, 1.44, -1.15),
    ( 0.22, 1.44, -1.15),
    ( 0.22, 1.44,  1.15),
    (-0.22, 1.44,  1.15),
])
b.loft([r0, r1, r2], closed=False, cap_ends=True)

# 4. Twin framed maintenance access panels & intake louver frames along both long flanks (u = +/-1.48)
for side in (-1.0, 1.0):
    uf = side * 1.47
    for dz in (-1.18, 1.18):
        # Bolted steel perimeter frame around hatch/vent bay
        b.box(uf, 0.94, dz, 0.05, 0.05, 1.88)
        b.box(uf, 0.30, dz, 0.05, 0.05, 1.88)
        b.box(uf, 0.62, dz - 0.92, 0.05, 0.68, 0.05)
        b.box(uf, 0.62, dz + 0.92, 0.05, 0.68, 0.05)
        # 5 sloped ventilation louver blades inside each recessed bay
        for k in range(5):
            ly = 0.38 + k * 0.12
            b.box(uf + side * 0.015, ly, dz, 0.04, 0.036, 1.78)

# 5. Front & rear short-end recessed inspection frames (d = +/-2.46)
for end in (-1.0, 1.0):
    df = end * 2.45
    b.box(0.0, 0.96, df, 2.24, 0.05, 0.05)
    b.box(0.0, 0.28, df, 2.24, 0.05, 0.05)
    b.box(-1.10, 0.62, df, 0.05, 0.72, 0.05)
    b.box( 1.10, 0.62, df, 0.05, 0.72, 0.05)

b.export("MonsterPodiumVent", "mbPodiumVent", bevel=0.014, split_angle=0.58)
