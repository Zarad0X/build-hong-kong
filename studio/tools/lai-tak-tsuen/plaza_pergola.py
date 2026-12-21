"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/plaza_pergola.py -- src/landmarks/lai-tak-tsuen/close/plaza-pergola.js
Sculpted 5.2 m bay of Lai Tak Plaza (勵德坊) undulating wavy-slat pergola ceiling canopy
and tapered cantilevered concrete outrigger beams along the Tsuen Wing Lau retail promenade.
Verified in File:Lai_Tak_Tsuen_(Hong_Kong).jpg, Crosswalk.JPG & Oct-2014_mall_lobby.jpg.
Local coords: origin at pier centerline (x=0, z=0 = outer colonnade pier axis, y=0 = pier cap top).
Canopy extends inward (-Z, toward shops) from z=+1.05 m to z=-5.40 m, bay spans x=-2.60..+2.60 m.
"""
import sys

sys.dont_write_bytecode = True

from math import sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Tapered concrete transverse cantilever outrigger beam resting atop the colonnade pier (x=0)
# Projects outward over Lai Tak Tsuen Road to z=+1.15 m and runs back to Tsuen Wing Lau at z=-5.50 m
r_back = b.row([(-0.18, 0.00, -5.50), (0.18, 0.00, -5.50), (0.18, 0.48, -5.50), (-0.18, 0.48, -5.50)])
r_pier = b.row([(-0.20, 0.00, 0.15),  (0.20, 0.00, 0.15),  (0.20, 0.50, 0.15),  (-0.20, 0.50, 0.15)])
r_tip  = b.row([(-0.16, 0.14, 1.15),  (0.16, 0.14, 1.15),  (0.16, 0.42, 1.15),  (-0.16, 0.42, 1.15)])
b.loft([r_back, r_pier, r_tip], closed=False, cap_ends=True)

# 2. Longitudinal fascia beam & glazed roof skylight frame spanning between piers (x=-2.60..+2.60)
b.box(0.0, 0.24, 0.00, 5.22, 0.28, 0.26)
b.box(0.0, 0.36, -5.30, 5.22, 0.22, 0.20)
b.box(0.0, 0.48, -2.50, 5.22, 0.06, 5.40)  # upper weatherproof skylight cover slab

# 3. Signature undulating sinusoidal wavy-slat hanging pergola ceiling (13 slats per 5.2 m bay!)
# Sweeps organically in a double wave across z = -4.90 .. -0.35 m (visible in 20_mall_lobby.jpg & 24_crosswalk.jpg!)
N_SLATS = 13
Z_STEPS = 10
for s in range(N_SLATS):
    xs = -2.40 + 4.80 * (s / (N_SLATS - 1))
    rows = []
    for k in range(Z_STEPS + 1):
        t = k / Z_STEPS
        zz = -4.95 + 4.65 * t
        # Graceful swooping wave profile matching 20_mall_lobby.jpg
        yy = -0.38 + 0.24 * sin(t * 2.0 * pi - 0.35) + 0.08 * t
        rows.append(b.row([
            (xs - 0.045, yy - 0.09, zz),
            (xs + 0.045, yy - 0.09, zz),
            (xs + 0.045, yy + 0.09, zz),
            (xs - 0.045, yy + 0.09, zz),
        ]))
    b.loft(rows, closed=False, cap_ends=True)

# 4. Two longitudinal tie-rods suspending the wavy timber slats from the upper pergola frame
for zr in (-3.80, -1.50):
    b.box(0.0, -0.02, zr, 5.20, 0.05, 0.05)

b.export("LaiTakPlazaPergola", "lttPlazaPergola", bevel=0.0, split_angle=0.58)
