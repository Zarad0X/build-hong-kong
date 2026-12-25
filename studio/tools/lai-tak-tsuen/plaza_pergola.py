"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/plaza_pergola.py -- src/landmarks/lai-tak-tsuen/close/plaza-pergola.js
Sculpted 5.2 m bay of Lai Tak Plaza (勵德坊) slim, densely arrayed suspended undulating
wooden wave ceiling slats hanging below the white steel I-beam trusses & glass skylight canopy.
Verified in File:Lai_Tak_Tsuen_(Hong_Kong).jpg, Crosswalk.JPG & Oct-2014_mall_lobby.jpg.
Local coords: origin at pier centerline (x=0, z=0 = outer colonnade pier axis, y=0 = pier cap top 9.76 m).
Slats hang cleanly at y=-0.62..-0.14 m (below the y=+0.18..+0.72 m white steel I-beams & glass skylight).
"""
import sys

sys.dont_write_bytecode = True

from math import sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# Signature slim, closely spaced undulating sinusoidal wave wooden ceiling slats (18 slats per 5.2 m bay!)
# Each slat is thin (3.6 cm wide × 10.5 cm tall) on 28 cm centers matching 13.jpg & 11.jpg!
N_SLATS = 18
Z_STEPS = 6
for s in range(N_SLATS):
    xs = -2.44 + 4.88 * (s / (N_SLATS - 1))
    rows = []
    for k in range(Z_STEPS + 1):
        t = k / Z_STEPS
        zz = -5.25 + 4.95 * t
        # Graceful swooping double-wave profile hanging beneath the steel skylight trusses (13.jpg!)
        yy = -0.44 + 0.21 * sin(t * 2.0 * pi - 0.35) + 0.08 * t
        rows.append(b.row([
            (xs - 0.018, yy - 0.052, zz),
            (xs + 0.018, yy - 0.052, zz),
            (xs + 0.018, yy + 0.052, zz),
            (xs - 0.018, yy + 0.052, zz),
        ]))
    b.loft(rows, closed=False, cap_ends=True)

b.export("LaiTakPlazaPergola", "lttPlazaPergola", bevel=0.0, split_angle=0.58)
