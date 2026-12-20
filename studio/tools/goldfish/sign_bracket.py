"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/sign_bracket.py -- src/landmarks/goldfish/close/sign-bracket.js
Sculpted Hong Kong projecting signboard cantilevered tubular steel truss & forged scroll bracket.
Local coords: origin (0,0,0) at wall mounting center (d=0), truss projects along +Z (d = 0..2.18 m).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Wall mounting baseplates & collar gussets
for y_anc in (-0.42, 0.42, 1.12):
    b.box(0.0, y_anc, 0.02, 0.16, 0.18, 0.04)
b.tube((0.0, -0.48, 0.04), (0.0, 1.18, 0.04), 0.026, 0.026, segs=8)

# 2. Upper & lower parallel cantilevered steel rails (d = 0.04 .. 2.18 m)
b.tube((0.0,  0.42, 0.04), (0.0,  0.42, 2.18), 0.024, 0.022, segs=8)
b.tube((0.0, -0.42, 0.04), (0.0, -0.42, 2.18), 0.024, 0.022, segs=8)

# 3. Diagonal upper suspension stay rods (classic HK twin-wire / steel rod tension tie)
for su in (-0.06, 0.06):
    b.tube((su, 1.12, 0.04), (su * 0.5, 0.42, 2.02), 0.013, 0.012, segs=6)
    b.tube((su, 1.12, 0.04), (su * 0.5, 0.42, 1.18), 0.011, 0.011, segs=6)

# 4. Vertical frame struts & cross-bracing between upper & lower rails
for ds in (0.36, 1.24, 2.12):
    b.tube((0.0, -0.42, ds), (0.0, 0.42, ds), 0.018, 0.018, segs=6)
b.tube((0.0, -0.42, 0.06), (0.0, 0.42, 0.36), 0.014, 0.014, segs=6)

# 5. Curved forged-iron decorative knee scroll under lower cantilever rail (d = 0.04..0.72, y = -0.96..-0.42)
knee = []
for i in range(13):
    t = i / 12.0
    ang = pi * 0.5 * t
    dd = 0.04 + 0.68 * (1.0 - cos(ang))
    yy = -0.94 + 0.52 * sin(ang)
    knee.append((0.0, yy, dd))
b.poly_tube(knee, 0.016, segs=6)

# Inner S-curl flourish tucked inside the corner gusset
curl = []
for i in range(11):
    t = i / 10.0
    a = -0.3 + 2.15 * pi * t
    r = 0.14 * (1.0 - 0.58 * t)
    curl.append((0.0, -0.62 + r * sin(a), 0.24 + r * cos(a)))
b.poly_tube(curl, 0.011, segs=6)

# Outer tip ornamental finial scroll above top rail
tip = []
for i in range(9):
    t = i / 8.0
    a = pi + 1.45 * pi * t
    r = 0.10 * (1.0 - 0.45 * t)
    tip.append((0.0, 0.52 + r * sin(a), 2.16 + r * cos(a)))
b.poly_tube(tip, 0.011, segs=6)

b.export("GoldfishSignBracket", "gfSignBracket", bevel=0.0, split_angle=0.65)
