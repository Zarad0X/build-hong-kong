"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/prow_arch_pediment.py -- src/landmarks/lui-seng-chun/close/prow-arch-pediment.js
The segmental pediment over the corner entrance: a moulded arch that springs from both cornice ends, eleven
blocks beneath it, the blank tablet with stepped corners, and the low gabled wall behind the arch.
Measured on Lui_Seng_Chun_part_2_in_April_2022.jpg with the solved camera: 4.7 m wide, crown 1.55 m above the
granite capitals. Local coords: u centred on the 3.25 m bay, y = 0 at the capitals, d = 0 on the pier centres.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, asin, hypot
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

R, CY = 3.406, -1.846
A = asin(2.36 / R)
SEG = 40


def swept(profile, a0, a1, n):
    """Closed section [(radius, d), ...] carried along the arc, with ends."""
    rows = []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n
        rows.append(b.row([(r * sin(a), CY + r * cos(a), d) for r, d in profile]))
    b.loft(rows)


# Wall under the arch, down to the soffit board between the capitals.
wall = [(1.62, -0.10), (1.62, 0.55)]
wall += [(1.62 - 3.24 * i / 24, CY + (3.12 ** 2 - (1.62 - 3.24 * i / 24) ** 2) ** 0.5) for i in range(25)]
wall += [(-1.62, 0.55), (-1.62, -0.10)]
b.prism_d(wall[::-1], -0.30, 0.16)
b.box(0, -0.06, 0.02, 2.62, 0.08, 0.66)
b.box(0, 0.02, 0.20, 2.56, 0.05, 0.12)
# Arch moulding: bed, hollow, corona, crown.
swept([(3.02, -0.10), (3.02, 0.18), (3.08, 0.22), (3.12, 0.22), (3.15, 0.30), (3.17, 0.52), (3.24, 0.55), (3.26, 0.60),
       (3.36, 0.66), (3.406, 0.66), (3.406, 0.58), (3.36, -0.10)], -A, A, SEG)
# Blocks under the corona.
for i in range(11):
    a = (i - 5) * 0.108
    swept([(2.985, 0.14), (2.985, 0.40), (3.150, 0.40), (3.150, 0.14)], a - 0.022, a + 0.022, 2)
# Blank tablet: curved head, stepped corners.
tab = [(-0.80, 0.02), (0.80, 0.02), (0.80, 0.10), (0.90, 0.10), (0.90, 0.72), (0.80, 0.78), (0.80, 0.90)]
tab += [(0.80 - 1.6 * i / 12, CY + (2.90 ** 2 - (0.80 - 1.6 * i / 12) ** 2) ** 0.5) for i in range(13)]
tab += [(-0.80, 0.90), (-0.80, 0.78), (-0.90, 0.72), (-0.90, 0.10), (-0.80, 0.10)]
b.prism_d(tab, 0.10, 0.27)
# Low wall behind the arch with a gabled middle (seen above the crown).
low = [(1.30, 0.60), (1.30, 1.56), (1.10, 1.56), (1.10, 1.66), (0.0, 1.93), (-1.10, 1.66), (-1.10, 1.56), (-1.30, 1.56), (-1.30, 0.60)]
b.prism_d(low[::-1], -0.30, 0.02)
b.export("LuiSengChunProwArch", "luiSengChunProwArch", bevel=0.0, split_angle=0.5)
