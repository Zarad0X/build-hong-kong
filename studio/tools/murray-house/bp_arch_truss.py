"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/bp_arch_truss.py -- src/landmarks/murray-house/close/bp-arch-truss.js
1909 Edwardian open-web arched mild-steel & riveted cast-iron roof truss spanning
the 9.0 m column-free interior vault of Blake Pier at Stanley (matching 2025-10-01
interior ceiling photos). Hugs directly under the concave-eaved Dutch-gable timber ceiling.
Local coords: u along 9.0 m pier width (-4.50..+4.50), y above column capital top
springing line (0.00 = y=7.07 m), d along pier length (-0.09..+0.09).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

HALF = 4.50          # half clear span between column lines (9.0 m total)
ARCH_SPRING = -0.35  # springing below capital top (y = 6.72 m)
ARCH_CROWN = 2.65    # elliptical-arch intrados crown (y = 9.72 m)
TOP_EAVE = 0.56      # upper rafter height at column line (y = 7.63 m, below 7.72 m ceiling)
TOP_KNEE = 2.32      # knee at w = 2.55 m (y = 9.39 m, below 9.54 m ceiling)
TOP_RIDGE = 3.72     # upper gable apex (y = 10.79 m, below 11.14 m ceiling)

def arch_y(u):
    t = abs(u) / HALF
    f = max(0.0, 1.0 - t * t)
    return ARCH_SPRING + (ARCH_CROWN - ARCH_SPRING) * (f ** 0.58)

def rafter_y(u):
    au = abs(u)
    if au <= 2.55:
        return TOP_RIDGE - (TOP_RIDGE - TOP_KNEE) * (au / 2.55)
    t = (au - 2.55) / (HALF - 2.55)
    return TOP_KNEE - (TOP_KNEE - TOP_EAVE) * (t ** 0.85)

# 1. Swept curved lower arch chord (I-beam web + wide bottom/top flanges matching 2025-10-01!)
n_seg = 24
arch_pts = [(-HALF + (2.0 * HALF) * i / n_seg, arch_y(-HALF + (2.0 * HALF) * i / n_seg)) for i in range(n_seg + 1)]
b.sweep_uy(arch_pts, [(-0.072, -0.026), (0.072, -0.026), (0.072, 0.026), (-0.072, 0.026)], closed=False)
b.sweep_uy(arch_pts, [(-0.088, -0.095), (-0.056, -0.095), (-0.056, 0.095), (-0.088, 0.095)], closed=False)
b.sweep_uy(arch_pts, [(0.056, -0.082), (0.084, -0.082), (0.084, 0.082), (0.056, 0.082)], closed=False)

# 2. Pitched upper rafter chords (following the 2-slope timber ceiling cleanly)
for s in (-1.0, 1.0):
    pts_top = [(0.0, TOP_RIDGE), (s * 2.55, TOP_KNEE), (s * HALF, TOP_EAVE)]
    for (u0, y0), (u1, y1) in zip(pts_top[:-1], pts_top[1:]):
        b.strut_uy(u0, y0, u1, y1, 0.130, 0.056)
        b.strut_uy(u0, y0 + 0.055, u1, y1 + 0.055, 0.042, 0.158)
        b.strut_uy(u0, y0 - 0.055, u1, y1 - 0.055, 0.036, 0.138)

# 3. Central king-post gusset & triangulated riveted open-web bracing matching 2025-10-01
b.box(0.0, (ARCH_CROWN + TOP_RIDGE) * 0.5, 0.0, 0.16, TOP_RIDGE - ARCH_CROWN + 0.08, 0.092)

stations = [0.85, 1.70, 2.55, 3.45, 4.28]
for s in (-1.0, 1.0):
    # Column-head vertical haunch plate tying arch springing cleanly to upper rafter
    b.box(s * (HALF - 0.08), (ARCH_SPRING + TOP_EAVE) * 0.5, 0.0, 0.16, TOP_EAVE - ARCH_SPRING + 0.08, 0.095)
    prev_u = 0.0
    for idx, su in enumerate(stations):
        u0, u1 = s * prev_u, s * su
        ya0, yr0 = arch_y(prev_u), rafter_y(prev_u)
        ya1, yr1 = arch_y(su), rafter_y(su)
        if idx < len(stations) - 1:
            b.strut_uy(u1, ya1, u1, yr1, 0.078, 0.068)
        if idx % 2 == 0:
            b.strut_uy(u0, yr0, u1, ya1, 0.074, 0.062)
        else:
            b.strut_uy(u0, ya0, u1, yr1, 0.074, 0.062)
        prev_u = su

b.export("BlakePierArchTruss", "bpArchTruss", bevel=0.0, split_angle=0.58)
