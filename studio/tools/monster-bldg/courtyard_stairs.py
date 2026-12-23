"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/courtyard_stairs.py -- src/landmarks/monster-bldg/close/courtyard-stairs.js
Sculpted Monster Building courtyard entry concrete staircase with overhanging tread nosings,
central sloped concrete divider spine, and flanking cheek curbs (gleaming tubular stainless handrails
mounted separately with high-metalness hk.satin in close/details.js).
Verified in Yick Cheong and Yick Fat Building. Aug. 2015.A.JPG.
Local coords: u width (-3.10..+3.10 m), y rise from street (0.0 m) to raised courtyard deck (+1.25 m),
d forward (+Z = south bottom landing at d=+2.80 m, -Z = north podium top at d=0.0 m).
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

N_STEPS = 8
RISE = 1.25
RUN = 2.64
STEP_H = RISE / N_STEPS
STEP_D = RUN / N_STEPS
WIDTH = 5.80

# 1. Stepped concrete stair flights (left & right of central divider) with slight overhanging tread nosings
for i in range(N_STEPS):
    y_top = RISE - i * STEP_H
    d0 = i * STEP_D
    d1 = (i + 1) * STEP_D
    # Solid stepped slab block from y=0 to y_top
    b.box(0.0, y_top * 0.5, (d0 + d1) * 0.5, WIDTH, y_top, STEP_D + 0.01)
    # Crisp rounded tread nosing lip projecting 2.5 cm forward
    b.box(0.0, y_top - 0.022, d1 + 0.012, WIDTH + 0.02, 0.044, 0.032)

# 2. Central sloped concrete divider wall & flanking low cheek curbs (seen clearly in Aug. 2015.A.JPG!)
# (Gleaming 304 stainless-steel tubular picket handrails are mounted separately in details.js with high-metalness hk.satin!)
for cu, cw in ((0.0, 0.34), (-WIDTH * 0.5 - 0.12, 0.24), (WIDTH * 0.5 + 0.12, 0.24)):
    poly = [
        (0.0, 0.0),
        (RISE + 0.22, 0.0),
        (RISE + 0.22, 0.26),
        (0.24, RUN + 0.12),
        (0.0, RUN + 0.12),
    ]
    r0 = b.row([(cu - cw * 0.5, y, d) for y, d in poly])
    r1 = b.row([(cu + cw * 0.5, y, d) for y, d in poly])
    b.loft([r0, r1], closed=False, cap_ends=True)

b.export("MonsterCourtyardStairs", "mbCourtyardStairs", bevel=0.0, split_angle=0.58)
