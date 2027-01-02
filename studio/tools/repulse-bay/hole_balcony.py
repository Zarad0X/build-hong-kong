"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/hole_balcony.py -- src/landmarks/repulse-bay/close/hole-balcony.js
Sculpted plump curved semicircular butter-yellow balcony stacked 8 storeys high inside the
East (Nicholson) wall of The Repulse Bay Feng Shui Hole (and scaled as Juliet balconies
on the West Harston wall). Verified against 04.jpg (2016) & 15.jpg (2006) close-ups.
Origin: wall attachment center at floor slab level (0, 0, 0); projects boldly toward -u (4.10 m).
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
r_outer = 4.10   # bold sculptural outward cantilever into Dragon Gate void along -u (04.jpg / 15.jpg!)
r_half_d = 3.25  # generous semicircular drum span along d (6.5 m)
wall_t = 0.34

outer_arc = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs
    outer_arc.append((-r_outer * cos(a), r_half_d * sin(a)))

# 1. Plump overhanging curved floor slab (y = -0.44..0.08) + tapered bullnose soffit (y = -0.62..-0.44)
slab_poly = [(0.22, -r_half_d)] + outer_arc + [(0.22, r_half_d)]
b.prism_ud(slab_poly, -0.44, 0.08)

soffit_poly = [(0.14, -(r_half_d - 0.18))] + [
    (-(r_outer - 0.18) * cos(-pi / 2.0 + pi * i / segs), (r_half_d - 0.18) * sin(-pi / 2.0 + pi * i / segs))
    for i in range(segs + 1)
] + [(0.14, r_half_d - 0.18)]
b.prism_ud(soffit_poly, -0.62, -0.44)

# 2. Thick solid curved butter-yellow balustrade parapet wall (y = 0.08..1.30) with rounded bullnose coping
rows_wall = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs
    ca, sa = cos(a), sin(a)
    uo, do = -r_outer * ca, r_half_d * sa
    ui, di = -(r_outer - wall_t) * ca, (r_half_d - wall_t) * sa
    uc, dc = -(r_outer + 0.09) * ca, (r_half_d + 0.09) * sa
    rows_wall.append(b.row([
        (ui, 0.08, di),
        (uo, 0.08, do),
        (uo, 1.06, do),
        (uc, 1.12, dc),
        (uc, 1.28, dc),
        (uo, 1.31, do),
        (ui, 1.28, di),
        (ui, 1.08, di),
    ]))
b.loft(rows_wall, closed=False, cap_ends=True)

# 3. Slender metal safety top handrail perched cleanly above curved coping (y = 1.46)
rail_path = [
    (-(r_outer - 0.10) * cos(-pi / 2.0 + pi * i / segs), 1.46, (r_half_d - 0.10) * sin(-pi / 2.0 + pi * i / segs))
    for i in range(segs + 1)
]
b.tube_3d(rail_path, radius=0.032, segs=6, closed=False)

for idx in range(0, segs + 1, 5):
    a = -pi / 2.0 + pi * idx / segs
    su, sd = -(r_outer - 0.10) * cos(a), (r_half_d - 0.10) * sin(a)
    b.box(su, 1.37, sd, 0.04, 0.18, 0.04)

b.export("RepulseBayHoleBalcony", "rbHoleBalcony", bevel=0.0, split_angle=0.58)
