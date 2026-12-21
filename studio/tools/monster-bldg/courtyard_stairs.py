"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/courtyard_stairs.py -- src/landmarks/monster-bldg/close/courtyard-stairs.js
Sculpted Monster Building courtyard entry staircase with central concrete spine divider and paired
curved-return stainless-steel tubular pipe handrails & vertical balusters.
Verified in Yick Cheong and Yick Fat Building. Aug. 2015.A.JPG.
Local coords: u width (-3.10..+3.10 m), y rise from street (0.0 m) to raised courtyard deck (+1.25 m),
d forward (+Z = south bottom landing at d=+2.80 m, -Z = north podium top at d=0.0 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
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

# 3. Sculpted stainless-steel tubular pipe handrails with smooth curved top & bottom returns + vertical balusters
# Mounted on left cheek (-2.96), right cheek (+2.96)
RAIL_H = 0.96
for side in (-1.0, 1.0):
    ru = side * (WIDTH * 0.5 + 0.12)
    # Top horizontal landing return rail (d = -0.55..0.0 at y = RISE + RAIL_H)
    y_hi = RISE + RAIL_H
    y_lo = 0.22 + RAIL_H
    b.strut((ru, y_hi, -0.55), (ru, y_hi, 0.12), 0.024, segs=8)
    # Smooth 4-segment bend transitioning from horizontal top rail onto stair slope
    p_bend_top = [
        (ru, y_hi, 0.12),
        (ru, y_hi - 0.03, 0.24),
        (ru, y_hi - 0.09, 0.36),
        (ru, y_lo + 0.09, RUN - 0.16),
        (ru, y_lo, RUN + 0.08),
        (ru, y_lo, RUN + 0.34),
    ]
    for p0, p1 in zip(p_bend_top, p_bend_top[1:]):
        b.strut(p0, p1, 0.024, segs=8)
    # Curved 180-deg safety return loop at bottom end (d = RUN+0.34)
    for k in range(5):
        a0 = -pi * 0.5 + pi * (k / 5.0)
        a1 = -pi * 0.5 + pi * ((k + 1) / 5.0)
        rc = 0.14
        b.strut(
            (ru, y_lo - rc + rc * sin(-a0), RUN + 0.34 + rc * cos(a0)),
            (ru, y_lo - rc + rc * sin(-a1), RUN + 0.34 + rc * cos(a1)),
            0.022,
            segs=8,
        )
    # Bottom lower rail running parallel to top handrail
    b.strut((ru, y_hi - 0.72, -0.52), (ru, y_hi - 0.72, 0.22), 0.018, segs=6)
    b.strut((ru, y_hi - 0.72, 0.22), (ru, y_lo - 0.72, RUN + 0.08), 0.018, segs=6)
    # Vertical stanchions & rhythmic vertical picket balusters (matching Aug. 2015.A.JPG!)
    for idx in range(11):
        t = idx / 10.0
        bd = -0.45 + (RUN + 0.65) * t
        if bd <= 0.22:
            y_base = RISE + 0.16
            y_top_r = y_hi
        else:
            s = min(1.0, (bd - 0.22) / (RUN - 0.10))
            y_base = (RISE + 0.16) * (1.0 - s) + 0.20 * s
            y_top_r = y_hi * (1.0 - s) + y_lo * s
        rad = 0.020 if idx in (0, 2, 6, 10) else 0.012
        b.strut((ru, y_base, bd), (ru, y_top_r, bd), rad, segs=6)

b.export("MonsterCourtyardStairs", "mbCourtyardStairs", bevel=0.0, split_angle=0.58)
