"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-police/portico.py -- src/landmarks/ymt-police/close/portico.js
Sculpted semi-circular Edwardian entrance portico canopy with multi-stepped classical cornice and parapet.
Local coords: u along facade (+X), y up from soffit (+Y, 0..0.96 m), d forward outward (+Z, 0..2.90 m).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

# Elliptical curved front plan matching photos (08_jan2026_30.jpg, 35_jan2026_46.jpg):
# Spans 6.24 m wide across the recessed corner bay, projecting 2.75 m forward.
RU, RD, DBASE = 3.12, 2.20, 0.55
STEPS = 32

# Outer curve path: straight return from cheek wall -> curved front -> straight return
pts_2d = [(-RU, -0.15)]
for i in range(STEPS + 1):
    ang = -pi / 2 + pi * i / STEPS
    pts_2d.append((RU * sin(ang), DBASE + RD * cos(ang)))
pts_2d.append((RU, -0.15))

# Compute outward 2D normals along plan curve
norms_2d = []
for i in range(len(pts_2d)):
    if i == 0:
        norms_2d.append((-1.0, 0.0))
    elif i == len(pts_2d) - 1:
        norms_2d.append((1.0, 0.0))
    else:
        ang = -pi / 2 + pi * (i - 1) / STEPS
        # Normal to ellipse (RU sin t, RD cos t) is proportional to (RD sin t, RU cos t)
        nx, nz = RD * sin(ang), RU * cos(ang)
        mag = (nx * nx + nz * nz) ** 0.5 or 1.0
        norms_2d.append((nx / mag, nz / mag))

# Classical Edwardian cornice + parapet cross-section: (y_height, outward_offset)
# Forms a closed solid rim around the canopy perimeter with recessed soffit & roof deck.
profile = [
    (0.00, -0.42),   # inner soffit beam lip
    (0.00, 0.00),    # architrave soffit edge
    (0.32, 0.00),    # main curved fascia (where POLICE lightbox mounts)
    (0.35, 0.045),   # lower fillet
    (0.41, 0.055),   # bed moulding
    (0.45, 0.11),    # cyma transition
    (0.49, 0.25),    # bold projecting curved cornice drip underside
    (0.58, 0.27),    # cornice corona face
    (0.62, 0.23),    # top wash slope
    (0.64, 0.05),    # parapet base setback
    (0.86, 0.05),    # smooth curved parapet wall
    (0.89, 0.11),    # coping overhang
    (0.95, 0.11),    # coping face
    (0.96, 0.06),    # coping top chamfer
    (0.96, -0.22),   # parapet inner edge
    (0.74, -0.22),   # inner parapet drop to roof deck
    (0.74, -0.42),   # roof deck join
]

rows = []
for (u, d), (nu, nd) in zip(pts_2d, norms_2d):
    rows.append(b.row([(u + nu * off, y, d + nd * off) for y, off in profile]))
b.loft(rows, closed=False, cap_ends=True)

# Solid flat canopy slab (roof deck at y=0.74, soffit ceiling at y=0.14) closing the interior
slab_pts = [(-RU + 0.36, -0.15)]
for i in range(STEPS + 1):
    ang = -pi / 2 + pi * i / STEPS
    slab_pts.append(((RU - 0.36) * sin(ang), DBASE + (RD - 0.36) * cos(ang)))
slab_pts.append((RU - 0.36, -0.15))

# Fan-triangulate soffit and roof deck from center (0, 0.2)
c_bot = b.row([(0.0, 0.14, 0.20)])[0]
c_top = b.row([(0.0, 0.74, 0.20)])[0]
r_bot = b.row([(u, 0.14, d) for u, d in slab_pts])
r_top = b.row([(u, 0.74, d) for u, d in slab_pts])
n = len(slab_pts)
for i in range(n):
    j = (i + 1) % n
    b.faces.append([c_bot, r_bot[j], r_bot[i]])
    b.faces.append([c_top, r_top[i], r_top[j]])
    b.faces.append([r_bot[i], r_bot[j], r_top[j], r_top[i]])

b.export("YmtPortico", "ymtPortico", bevel=0.0, split_angle=0.55)
