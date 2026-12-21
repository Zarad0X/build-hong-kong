"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/spiral_incense.py -- src/landmarks/man-mo-temple/close/spiral-incense.js
Sculpted giant hanging conical spiral incense coil (大型塔香) — the globally iconic signature
feature suspended in dozens across Man Mo Temple's covered central courtyard.
Ref: 17_coils_2015.jpg, 23_inner_view_2016.jpg, 24_interior_2025.jpg.
Local coords: origin at top suspension hook (y = 0), coil hangs downward (y in [-0.74..0.0]),
base diameter ~0.64 m (radius 0.32 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# 1. True 3D conical Archimedean spiral incense coil (12 continuous helical turns)
TURNS = 12
PTS_PER_TURN = 16
N_PTS = TURNS * PTS_PER_TURN + 1
R_TOP = 0.045
R_BOT = 0.32
Y_TOP = -0.06
Y_BOT = -0.62

coil_pts = []
for i in range(N_PTS):
    t = i / (N_PTS - 1)
    ang = 2 * pi * TURNS * t
    # Gently bell-curved cone silhouette matching 24_interior_2025.jpg!
    r = R_TOP + (R_BOT - R_TOP) * (t ** 0.88)
    y = Y_TOP + (Y_BOT - Y_TOP) * (t ** 1.05)
    coil_pts.append((r * cos(ang), y, r * sin(ang)))

# Sweep crisp incense coil cross-section (11 mm radius, 6-sided tube to stay ultra-lightweight!)
c.tube_path(coil_pts, 0.0105, segs=6, cap_ends=True)

# 2. Central brass suspension rod + top hanger hook + flat circular ash catcher saucer (ref 17_coils_2015.jpg)
c.tube_path([(0.0, 0.02, 0.0), (0.0, -0.70, 0.0)], 0.008, segs=6, cap_ends=True)
# Brass ash dish near center bottom
dish_prof = [
    (-0.46, 0.015),
    (-0.45, 0.088),
    (-0.435, 0.092),
    (-0.43, 0.018),
]
c.lathe(dish_prof, u0=0.0, d0=0.0, segs=12)

# 3. Four radial thin support cords linking top apex to bottom outer coil rim
for k in range(4):
    ang = k * pi / 2
    c.tube_path(
        [(0.0, Y_TOP + 0.02, 0.0), (R_BOT * 0.96 * cos(ang), Y_BOT, R_BOT * 0.96 * sin(ang))],
        0.0045,
        segs=4,
        cap_ends=True,
    )

c.export("SpiralIncenseCoil", "manMoIncenseCoil", bevel=0.0, split_angle=0.85)
