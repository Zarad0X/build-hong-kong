"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/mh_urn.py -- src/landmarks/murray-house/close/mh-urn.js
Carved fluted granite classical planter urn crowning Murray House's East grand staircase balustrade piers.
Origin at plinth base (0, 0, 0), total height 0.78 m (+Y), bowl diameter 1.08 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Square classical granite pedestal foot (0.00..0.11 m)
b.box(0.0, 0.055, 0.0, 0.50, 0.110, 0.50)

# Sculpted fluted gadrooned urn bowl (24 vertical scalloped flutes around exterior)
segs = 48
profile = [
    (0.110, 0.240, 0.000),
    (0.145, 0.228, 0.000),
    (0.185, 0.175, 0.000),  # turned waisted neck
    (0.230, 0.195, 0.000),
    (0.265, 0.260, 0.008),  # lower bowl swell
    (0.320, 0.355, 0.015),  # ribbed gadroon flutes
    (0.390, 0.435, 0.018),
    (0.470, 0.488, 0.016),
    (0.550, 0.515, 0.012),
    (0.625, 0.525, 0.006),
    (0.675, 0.510, 0.000),  # neck fillet below rim
    (0.715, 0.545, 0.000),  # rolled classical lip bulge
    (0.760, 0.542, 0.000),
    (0.780, 0.520, 0.000),  # top rim
    (0.775, 0.455, 0.000),  # inner dish lip
    (0.640, 0.420, 0.000),  # inner soil recess
]
rows = []
for y, r, amp in profile:
    ring = []
    for i in range(segs):
        a = 2.0 * pi * i / segs
        flute = amp * cos(24.0 * a)
        rr = r + flute
        ring.append((rr * cos(a), y, rr * sin(a)))
    rows.append(b.row(ring))
b.loft(rows, closed=False, cap_ends=True)

b.export("MurrayPlanterUrn", "mhUrn", bevel=0.0, split_angle=0.65)
