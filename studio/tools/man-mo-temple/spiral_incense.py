"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/spiral_incense.py -- src/landmarks/man-mo-temple/close/spiral-incense.js
Sculpted fine, tight giant hanging conical spiral incense coil (大型塔香) suspended in dense
tiers across Man Mo Temple's dark smoky courtyard.
Refined to 16 tightly wound fine matte dark-ash-brown helical turns (6.2 mm radius, 11 pts/turn)
with gossamer 3-wire hanger frame (NO thick solid grey disc floating inside the coil!).
Thin charred dark-iron ash-catcher trays are mounted separately along the lamp-rack shelf.
Ref: 13.jpg, 14.jpg & 18.jpg (2026-06-13).
Local coords: origin at top suspension hook (y = 0), coil hangs downward (y in [-0.72..0.0]),
base diameter ~0.68 m (radius 0.34 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# 1. Ultra-fine, tightly wound 16-turn conical Archimedean spiral incense coil (ref 13.jpg, 14.jpg, 18.jpg!)
TURNS = 16
PTS_PER_TURN = 11
N_PTS = TURNS * PTS_PER_TURN + 1
R_TOP = 0.038
R_BOT = 0.34
Y_TOP = -0.05
Y_BOT = -0.65

coil_pts = []
for i in range(N_PTS):
    t = i / (N_PTS - 1)
    ang = 2 * pi * TURNS * t
    r = R_TOP + (R_BOT - R_TOP) * (t ** 0.88)
    y = Y_TOP + (Y_BOT - Y_TOP) * (t ** 1.03)
    coil_pts.append((r * cos(ang), y, r * sin(ang)))

# Fine slender matte incense strand (6.2 mm radius, 4-sided tube = crisp & lightweight ~1,440 tris!)
c.tube_path(coil_pts, 0.0062, segs=4, cap_ends=True)

# 2. Ultra-thin central hanging wire & 3 gossamer suspension struts (NO solid disc!)
c.tube_path([(0.0, 0.04, 0.0), (0.0, -0.73, 0.0)], 0.0040, segs=4, cap_ends=True)
for k in range(3):
    ang = k * 2 * pi / 3
    c.tube_path(
        [(0.0, Y_TOP + 0.02, 0.0), (R_BOT * 0.96 * cos(ang), Y_BOT, R_BOT * 0.96 * sin(ang))],
        0.0032,
        segs=4,
        cap_ends=True,
    )

c.export("SpiralIncenseCoil", "manMoIncenseCoil", bevel=0.0, split_angle=0.88)
