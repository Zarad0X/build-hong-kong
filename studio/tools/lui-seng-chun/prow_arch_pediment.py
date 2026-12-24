"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/prow_arch_pediment.py -- src/landmarks/lui-seng-chun/close/prow-arch-pediment.js
The segmental pediment over the corner entrance: a deep moulded arch whose ends land on two short ledges, eleven
blocks beneath it, the blank tablet with notched corners that stands proud of the wall, and the low gabled wall
behind the arch. Measured on Lui_Seng_Chun_part_2_in_April_2022.jpg, flattened with the solved camera, and checked on
December_2022_Px3_01.jpg: 4.7 m wide, crown 1.6 m above the granite capitals, tablet 1.84 x 1.02 m.
Local coords: u centred on the 3.25 m bay, y = 0 at the capitals, d = 0 on the pier centres.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, asin, hypot
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

R, CY = 3.40, -1.80
A = asin(2.34 / R)
SEG = 44


def swept(profile, a0, a1, n):
    """Closed section [(radius, d), ...] carried along the arc, with ends."""
    rows = []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n
        rows.append(b.row([(r * sin(a), CY + r * cos(a), d) for r, d in profile]))
    b.loft(rows)


def disc(r, n, half):
    """Points along the arc of radius r from +half to -half."""
    return [(half - 2 * half * i / n, CY + (r ** 2 - (half - 2 * half * i / n) ** 2) ** 0.5) for i in range(n + 1)]


# Wall under the arch, a hand's breadth behind the arch, down to the soffit board between the capitals.
b.prism_d(([(1.62, -0.10)] + disc(3.10, 24, 1.62) + [(-1.62, -0.10)])[::-1], -0.30, 0.24)
b.box(0, -0.06, 0.04, 2.62, 0.08, 0.66)
# Arch: soffit, bed fillet, hollow, broad face, second fillet, corona and rounded crown.
swept([(2.98, -0.10), (2.98, 0.30), (3.02, 0.34), (3.06, 0.35), (3.08, 0.46), (3.10, 0.54), (3.15, 0.58), (3.16, 0.62),
       (3.25, 0.65), (3.26, 0.70), (3.29, 0.72), (3.31, 0.76), (3.37, 0.78), (3.40, 0.75), (3.40, 0.66), (3.36, -0.10)], -A, A, SEG)
# Blocks under the arch.
for i in range(11):
    a = (i - 5) * 0.108
    swept([(2.89, 0.20), (2.89, 0.44), (2.90, 0.46), (3.06, 0.46), (3.06, 0.20)], a - 0.024, a + 0.024, 2)
# Blank tablet: curved head, notched corners, 8 cm proud of the wall, with a fine chamfer.
def tablet(k):
    w, e = 0.92 - k, 0.80 - k
    p = [(-e, -0.04 + k), (e, -0.04 + k), (e, 0.07 + k), (w, 0.07 + k), (w, 0.80 - k), (e, 0.80 - k)]
    return p + [(u, y - k) for u, y in disc(2.80, 14, e)] + [(-e, 0.80 - k), (-w, 0.80 - k), (-w, 0.07 + k), (-e, 0.07 + k)]
rows = [b.row([(u, y, d) for u, y in tablet(k)]) for k, d in ((0, 0.20), (0, 0.305), (0.014, 0.32))]
b.loft(rows)
# Low wall behind the arch with a gabled middle (seen above the crown).
low = [(1.30, 0.60), (1.30, 1.56), (1.10, 1.56), (1.10, 1.66), (0.0, 1.93), (-1.10, 1.66), (-1.10, 1.56), (-1.30, 1.56), (-1.30, 0.60)]
b.prism_d(low[::-1], -0.30, 0.02)
b.export("LuiSengChunProwArch", "luiSengChunProwArch", bevel=0.0, split_angle=0.5)
