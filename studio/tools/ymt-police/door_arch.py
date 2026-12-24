"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-police/door_arch.py -- src/landmarks/ymt-police/close/door-arch.js
Historic semicircular arcade doorway moulded architrave with projecting triple-fluted keystone and transom bar.
Matches 12_corridor_door.jpg, 05_jan2026_05.jpg, and 26_reporting_centre.jpg.
Local coords: origin at floor center of doorway opening (clear opening 1.36 m wide, spring y=2.45 m, crown 3.13 m).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

R = 0.68
SPRING = 2.45

# Build path up left jamb, around semicircular arch, down right jamb
path = [(-R, 0.0), (-R, SPRING)]
N_ARC = 24
for i in range(1, N_ARC):
    ang = -pi / 2 + pi * i / N_ARC
    path.append((R * sin(ang), SPRING + R * cos(ang)))
path.extend([(R, SPRING), (R, 0.0)])

# Stepped classical 3-fascia architrave cross-section (t outward from opening, d projection from wall)
section = [
    (0.00, -0.04),
    (0.00, 0.042),
    (0.075, 0.042),
    (0.085, 0.068),
    (0.165, 0.068),
    (0.185, 0.092),
    (0.245, 0.095),
    (0.265, 0.072),
    (0.265, -0.04),
]
b.sweep_elevation(path, section, closed=False)

# Recessed panelled lintel / transom bar separating door from semicircular fanlight (y = 2.24..2.47)
b.box(0.0, 2.355, 0.025, 2 * R + 0.04, 0.23, 0.08)
b.box(0.0, 2.355, 0.068, 2 * R - 0.14, 0.13, 0.022)

# Sculpted projecting triple-fluted tapering keystone at arch crown (y = 3.09..3.64)
# Main trapezoidal tapered body
b.prism([(-0.125, 3.09), (0.125, 3.09), (0.175, 3.58), (-0.175, 3.58)], -0.02, 0.145)
# Central proud fluted rib on the keystone face (matches 12_corridor_door.jpg)
b.prism([(-0.068, 3.08), (0.068, 3.08), (0.095, 3.58), (-0.095, 3.58)], 0.13, 0.172)
# Moulded projecting keystone crown cap
b.box(0.0, 3.605, 0.095, 0.40, 0.05, 0.21)
b.box(0.0, 3.645, 0.11, 0.44, 0.036, 0.24)

# Classical moulded plinth blocks at left & right jamb feet
for s in (-1, 1):
    b.box(s * (R + 0.14), 0.16, 0.055, 0.30, 0.32, 0.14)

b.export("YmtDoorArch", "ymtDoorArch", bevel=0.004, split_angle=0.55)
