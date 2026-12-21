"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/courtyard_awning.py -- src/landmarks/monster-bldg/close/courtyard-awning.js
Sculpted sloped corrugated turquoise/teal courtyard shopfront awning canopy (中庭斜簷篷)
with rolled front valance drip edge, tubular steel rafters, diagonal knee braces, and slender front stanchions.
Verified in Yick Cheong Building Podium 201803.jpg, 怪獸大廈平台 2020.08.22.jpg & Yick Cheong and Yick Fat Building Aug 2015 C.JPG.
Local coords: u along shopfront (-3.0..+3.0 m), y above courtyard deck (0..+4.10 m), d outward from shop wall (0..+2.80 m).
"""
import sys

sys.dont_write_bytecode = True

from math import sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Sloped corrugated turquoise metal/tarpaulin canopy roof (6.0 m bay, 2.75 m outward projection)
# High edge against wall at y = 4.02 m, d = 0.0; sloping down to eave at y = 2.95 m, d = 2.72 m
b.corrugated_roof(-3.00, 3.00, 4.02, 0.00, 2.95, 2.72, waves=18, amp=0.026, thick=0.020)

# 2. Scalloped/wavy front hanging valance skirt along outer eave (d = 2.74, y = 2.66..2.96)
val_top, val_bot_b, val_bot_f, val_top_b = [], [], [], []
N_SCAL = 24
for i in range(N_SCAL + 1):
    u = -3.00 + 6.00 * (i / N_SCAL)
    drop = 0.22 + 0.07 * abs(sin(i * pi / 2.0))
    val_top.append((u, 2.96, 2.75))
    val_top_b.append((u, 2.96, 2.72))
    val_bot_f.append((u, 2.96 - drop, 2.75))
    val_bot_b.append((u, 2.96 - drop, 2.72))
r_tb = b.row(val_top + val_top_b[::-1])
r_bb = b.row(val_bot_f + val_bot_b[::-1])
b.loft([r_tb, r_bb], closed=False, cap_ends=True)

# 3. Tubular steel structural framing: wall ledger, front eave tie-beam, mid purlin, 3 rafters, diagonal knee braces & 2 front stanchions
b.strut((-3.00, 3.96, 0.04), (3.00, 3.96, 0.04), 0.026, segs=6)  # wall ledger tube
b.strut((-3.00, 3.44, 1.36), (3.00, 3.44, 1.36), 0.022, segs=6)  # mid purlin
b.strut((-3.00, 2.91, 2.64), (3.00, 2.91, 2.64), 0.028, segs=6)  # front eave beam

for ru in (-2.85, 0.0, 2.85):
    b.strut((ru, 3.96, 0.04), (ru, 2.91, 2.64), 0.024, segs=6)   # sloped rafter
    b.strut((ru, 3.15, 0.04), (ru, 3.50, 1.15), 0.020, segs=6)   # rear wall diagonal brace

# Front vertical galvanized stanchion posts with base anchor plates & top angle braces
for pu in (-2.85, 2.85):
    b.strut((pu, 0.0, 2.62), (pu, 2.92, 2.62), 0.032, segs=8)
    b.box(pu, 0.025, 2.62, 0.16, 0.05, 0.16)
    b.strut((pu, 2.38, 2.62), (pu, 3.14, 2.02), 0.018, segs=6)   # front rafter knee brace

b.export("MonsterCourtyardAwning", "mbCourtyardAwning", bevel=0.0, split_angle=0.58)
