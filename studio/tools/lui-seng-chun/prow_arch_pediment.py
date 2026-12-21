"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/prow_arch_pediment.py -- src/landmarks/lui-seng-chun/close/prow-arch-pediment.js
Sculpted ground-floor segmental-arched pediment, soffit modillion dentils & recessed cartouche over the NNW central prow bay.
Evidence: Lui_Seng_Chun_part_2_in_April_2022.jpg, HK_MK...December_2022_Px3_01.jpg, HK_LSC_Lui_Seng_Chun_2.JPG.
Local coords: u centered (-1.80..+1.80 m), y = 0 at G/F entablature underside (~3.85 m), d = 0 at outer pier face (+d outward).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, radians
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# Segmental arch geometry: center (0, -0.94), inner radius 2.02, crown y = 1.48 m, spanning +-41 deg (u = +-1.56 m)
CX, CY = 0.0, -0.94
A_MAX = radians(40.5)

# 1. Backing tympanum / arch wall slab filling the segmental lunette behind the mouldings
tymp_poly = [(-1.58, 0.0), (1.58, 0.0), (1.58, 0.66)]
segs = 24
for i in range(segs + 1):
    a = A_MAX - 2.0 * A_MAX * i / segs
    tymp_poly.append((CX + 2.24 * sin(a), CY + 2.24 * cos(a)))
tymp_poly.append((-1.58, 0.66))
b.prism_d(tymp_poly, -0.24, 0.06)

# 2. Multi-stepped classical segmental arch cornice mouldings
b.arch_mould(CX, CY, 2.30, 2.46, -A_MAX - 0.03, A_MAX + 0.03, -0.10, 0.36, segs=26)  # outer crowning cymatium hood
b.arch_mould(CX, CY, 2.20, 2.31, -A_MAX - 0.02, A_MAX + 0.02, -0.10, 0.28, segs=24)  # corona step
b.arch_mould(CX, CY, 2.04, 2.21, -A_MAX,        A_MAX,        -0.06, 0.16, segs=22)  # recessed modillion bed
b.arch_mould(CX, CY, 1.94, 2.05, -A_MAX,        A_MAX,        -0.06, 0.19, segs=22)  # inner architrave fillet

# 3. Sculpted row of 17 projecting soffit dentil / modillion blocks under the segmental arch cornice (Px3_01!)
n_dent = 17
for i in range(n_dent):
    a = -A_MAX * 0.90 + 2.0 * A_MAX * 0.90 * i / (n_dent - 1)
    da = radians(1.25)
    b.arch_mould(CX, CY, 2.05, 2.21, a - da, a + da, 0.14, 0.27, segs=2)

# 4. Horizontal cornice returns / eaves shoulders flanking the segmental arch springings
for s in (-1.0, 1.0):
    b.box(s * 1.66, 0.72, 0.13, 0.44, 0.14, 0.46)
    b.box(s * 1.64, 0.59, 0.09, 0.40, 0.12, 0.36)
    b.box(s * 1.62, 0.47, 0.05, 0.36, 0.12, 0.26)
    # Lower belt return continuing into adjacent curved bays
    b.box(s * 1.62, 0.12, 0.06, 0.40, 0.22, 0.26)

# 5. Iconic recessed blank cartouche plaque frame with stepped shoulders centered beneath the arch
# Outer raised rectangular frame with eared corners (u = -1.04..+1.04, y = 0.06..0.90)
b.box(0.0, 0.09, 0.095, 2.08, 0.08, 0.09)      # bottom moulded sill bar
b.box(-1.01, 0.46, 0.095, 0.08, 0.72, 0.09)    # left vertical jamb
b.box( 1.01, 0.46, 0.095, 0.08, 0.72, 0.09)    # right vertical jamb
# Curved top rail of cartouche echoing the segmental arch
b.arch_mould(CX, CY, 1.78, 1.86, -radians(28.0), radians(28.0), 0.05, 0.14, segs=16)
# Stepped inner corner ear blocks on cartouche frame
for s in (-1.0, 1.0):
    b.box(s * 0.93, 0.78, 0.095, 0.16, 0.12, 0.09)
    b.box(s * 0.96, 0.15, 0.095, 0.14, 0.10, 0.09)
# Subtle inner bevelled plaque panel slightly recessed inside frame
b.box(0.0, 0.46, 0.075, 1.88, 0.64, 0.03)

# Lower soffit lip tying down onto the G/F entablature beam
b.box(0.0, -0.02, 0.06, 3.36, 0.10, 0.30)

b.export("LuiSengChunProwArch", "luiSengChunProwArch", bevel=0.0, split_angle=0.55)
