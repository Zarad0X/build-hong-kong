"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/hole_balcony.py -- src/landmarks/repulse-bay/close/hole-balcony.js
Sculpted plump curved semicircular butter-yellow balcony stacked 8 storeys high inside the
East (Nicholson) wall of The Repulse Bay Feng Shui Hole (and scaled as Juliet balconies
on the West Harston wall). Verified against 04.jpg (2016) & 15.jpg (2006) close-ups.
Origin: wall attachment center at floor slab level (0, 0, 0); projects toward -u (3.12 m).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

segs = 20
r_outer = 3.12   # bold outward projection into void along -u (04.jpg / 15.jpg!)
r_half_d = 2.90  # generous semicircular width along d (5.8 m)
wall_t = 0.30

outer_arc = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs
    outer_arc.append((-r_outer * cos(a), r_half_d * sin(a)))

# 1. Plump overhanging curved floor slab (y = -0.42..0.06) + tapered bullnose soffit (y = -0.58..-0.42)
slab_poly = [(0.18, -r_half_d)] + outer_arc + [(0.18, r_half_d)]
b.prism_ud(slab_poly, -0.42, 0.06)

soffit_poly = [(0.12, -(r_half_d - 0.16))] + [
    (-(r_outer - 0.16) * cos(-pi / 2.0 + pi * i / segs), (r_half_d - 0.16) * sin(-pi / 2.0 + pi * i / segs))
    for i in range(segs + 1)
] + [(0.12, r_half_d - 0.16)]
b.prism_ud(soffit_poly, -0.58, -0.42)

# 2. Thick solid curved butter-yellow balustrade parapet wall (y = 0.06..1.24) with rounded bullnose coping
rows_wall = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs
    ca, sa = cos(a), sin(a)
    uo, do = -r_outer * ca, r_half_d * sa
    ui, di = -(r_outer - wall_t) * ca, (r_half_d - wall_t) * sa
    uc, dc = -(r_outer + 0.08) * ca, (r_half_d + 0.08) * sa
    rows_wall.append(b.row([
        (ui, 0.06, di),
        (uo, 0.06, do),
        (uo, 1.02, do),
        (uc, 1.07, dc),
        (uc, 1.22, dc),
        (uo, 1.25, do),
        (ui, 1.22, di),
        (ui, 1.04, di),
    ]))
b.loft(rows_wall, closed=False, cap_ends=True)

# 3. Slender metal safety top handrail perched cleanly above curved coping (y = 1.40)
rail_path = [
    (-(r_outer - 0.09) * cos(-pi / 2.0 + pi * i / segs), 1.40, (r_half_d - 0.09) * sin(-pi / 2.0 + pi * i / segs))
    for i in range(segs + 1)
]
b.tube_3d(rail_path, radius=0.032, segs=6, closed=False)

for idx in range(0, segs + 1, 5):
    a = -pi / 2.0 + pi * idx / segs
    su, sd = -(r_outer - 0.09) * cos(a), (r_half_d - 0.09) * sin(a)
    b.box(su, 1.31, sd, 0.04, 0.18, 0.04)

b.export("RepulseBayHoleBalcony", "rbHoleBalcony", bevel=0.0, split_angle=0.58)
