"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/front_pediment.py -- src/landmarks/ymt-theatre/close/front-pediment.js
Sculpted 1930 Yau Ma Tei Theatre Waterloo Road upper front pediment:
- Concave Dutch-gable swept wing shoulders with continuous moulded coping
- Central stepped Art Deco screen with 10 recessed frieze coffers & shallow gable apex
- True semicircular Palladian/Diocletian blind arch cutout (R=2.42 m) framed by 11 radiating stepped voussoirs
Local coords: u along facade (-8.85..+8.85 m), y up from canopy base (0..5.05 m), d forward (+Z, -0.58..+0.20 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

D_BACK = -0.56
D_FRONT = 0.0
R_ARCH = 2.42
Y_ARCH_C = 0.0  # Arch springs at canopy top (y = 0 -> world y = 5.30 m)
Y_FRIEZE_BOT = 3.42
Y_FRIEZE_TOP = 3.96
Y_CORNICE = 4.28
Y_APEX = 4.92
U_CENTRE = 5.10
U_STEP = 5.62
U_WING_END = 8.48
U_OUTER = 8.85

# 1. Central arched body built radially from the semicircular arch ring out to the rectangular border
# This guarantees a clean, watertight circular opening without boolean artifacts.
N_ARC = 28


def outer_border_point(ang):
    """Map arch angle ang in [0, pi] (0=+u right, pi=-u left) onto the outer rectangular boundary of the central block."""
    ca, sa = cos(ang), sin(ang)
    # Ray from (0, 0) in direction (ca, sa) hits |u| = U_CENTRE or y = Y_FRIEZE_BOT
    tx = (U_CENTRE / abs(ca)) if abs(ca) > 1e-6 else 1e9
    ty = (Y_FRIEZE_BOT / sa) if sa > 1e-6 else 1e9
    t = min(tx, ty)
    return (ca * t, sa * t)


# Build central arched spandrel slab as ring of radial quads extruded from D_BACK to D_FRONT
for i in range(N_ARC):
    a0 = pi * i / N_ARC
    a1 = pi * (i + 1) / N_ARC
    p0_in = (R_ARCH * cos(a0), max(0.0, R_ARCH * sin(a0)))
    p1_in = (R_ARCH * cos(a1), max(0.0, R_ARCH * sin(a1)))
    p0_out = outer_border_point(a0)
    p1_out = outer_border_point(a1)
    # Subdivide corner jump cleanly when crossing the upper-right / upper-left corner
    b.prism([p0_in, p0_out, p1_out, p1_in], D_BACK, D_FRONT)

# Fill the two upper corners precisely where rays skip past (±U_CENTRE, Y_FRIEZE_BOT)
for s in (-1, 1):
    # Find ray angles bracketing the corner
    a_corner = (pi / 2 - s * (pi / 2 - 0.59))  # rough check; exact triangle fill using closest vertices
    pts = [outer_border_point(pi * i / N_ARC) for i in range(N_ARC + 1)]
    c_u = s * U_CENTRE
    # Find the two adjacent border points straddling the corner (one on vertical wall, one on top edge)
    for i in range(N_ARC):
        x0, y0 = pts[i]
        x1, y1 = pts[i + 1]
        if (abs(x0 - c_u) < 0.02 and abs(y1 - Y_FRIEZE_BOT) < 0.02) or (
            abs(x1 - c_u) < 0.02 and abs(y0 - Y_FRIEZE_BOT) < 0.02
        ):
            b.prism([(x0, y0), (c_u, Y_FRIEZE_BOT), (x1, y1)], D_BACK, D_FRONT)

# 2. Inner recessed curved arch reveal lip + 11 radiating stepped Art Deco / Neo-Classical voussoirs
N_VOUSS = 11
R_VOUSS_OUT = 3.22
for k in range(N_VOUSS):
    a0 = pi * k / N_VOUSS + 0.014
    a1 = pi * (k + 1) / N_VOUSS - 0.014
    # Center keystone (k==5) and alternating voussoirs step prouder & taller per 14_Yau_Ma_Tei_Theatre_25-02-2024.jpg
    is_key = k == N_VOUSS // 2
    r_outer = R_VOUSS_OUT + (0.20 if is_key else (0.08 if k % 2 == 1 else 0.0))
    d_proud = 0.075 if is_key else (0.052 if k % 2 == 1 else 0.036)
    am = 0.5 * (a0 + a1)
    poly = [
        ((R_ARCH - 0.01) * cos(a0), max(0.0, (R_ARCH - 0.01) * sin(a0))),
        (r_outer * cos(a0), min(Y_FRIEZE_BOT - 0.04, r_outer * sin(a0))),
        (r_outer * cos(am), min(Y_FRIEZE_BOT - 0.04, r_outer * sin(am))),
        (r_outer * cos(a1), min(Y_FRIEZE_BOT - 0.04, r_outer * sin(a1))),
        ((R_ARCH - 0.01) * cos(a1), max(0.0, (R_ARCH - 0.01) * sin(a1))),
    ]
    b.prism(poly, D_FRONT - 0.02, D_FRONT + d_proud)

# Molded archivolts trim rim right around the semicircular opening
arch_path = [(R_ARCH * cos(pi * i / N_ARC), max(0.0, R_ARCH * sin(pi * i / N_ARC))) for i in range(N_ARC + 1)]
arch_sec = [
    (-0.02, -0.34),
    (-0.02, 0.095),
    (0.09, 0.095),
    (0.11, 0.065),
    (0.11, -0.02),
    (-0.02, -0.34),
]
b.sweep_elevation(arch_path, arch_sec, closed=False)

# 3. Upper Art Deco frieze band (with 10 crisp recessed coffers) + stepped crown cornice + shallow gable peak
# Backing wall for frieze and top crown
b.box(0.0, 0.5 * (Y_FRIEZE_BOT + Y_CORNICE), 0.5 * (D_BACK + D_FRONT - 0.06), 2 * U_CENTRE, Y_CORNICE - Y_FRIEZE_BOT, D_FRONT - 0.06 - D_BACK)

# Horizontal band below and above the 10 coffers
b.box(0.0, Y_FRIEZE_BOT + 0.055, 0.02, 2 * U_CENTRE + 0.06, 0.11, 0.14)
b.box(0.0, Y_FRIEZE_TOP + 0.055, 0.02, 2 * U_CENTRE + 0.06, 0.11, 0.14)

# 11 piers framing the 10 recessed rectangular Art Deco coffers
N_COFF = 10
span = 2 * U_CENTRE - 0.36
step_c = span / N_COFF
for i in range(N_COFF + 1):
    uc = -span / 2 + i * step_c
    b.box(uc, 0.5 * (Y_FRIEZE_BOT + Y_FRIEZE_TOP), 0.005, 0.17, Y_FRIEZE_TOP - Y_FRIEZE_BOT, 0.13)
# Outer end piers of frieze
for s in (-1, 1):
    b.box(s * (U_CENTRE - 0.09), 0.5 * (Y_FRIEZE_BOT + Y_FRIEZE_TOP), 0.005, 0.18, Y_FRIEZE_TOP - Y_FRIEZE_BOT, 0.13)

# Multi-stepped Art Deco crown cornice across central screen
b.box(0.0, Y_CORNICE - 0.14, 0.04, 2 * U_CENTRE + 0.14, 0.12, 0.20)
b.box(0.0, Y_CORNICE - 0.02, 0.08, 2 * U_CENTRE + 0.24, 0.12, 0.26)
# Coping return over top of central rectangular parapet
b.box(0.0, Y_CORNICE + 0.07, -0.24, 2 * U_CENTRE + 0.20, 0.08, 0.68)

# Shallow triangular gable apex behind/above the crown cornice (clearly visible in 05 & 14)
b.prism([
    (-U_CENTRE + 0.05, Y_CORNICE + 0.04),
    (U_CENTRE - 0.05, Y_CORNICE + 0.04),
    (U_CENTRE - 0.05, Y_CORNICE + 0.22),
    (0.0, Y_APEX),
    (-U_CENTRE + 0.05, Y_CORNICE + 0.22),
], D_BACK, D_FRONT - 0.04)
# Sloped apex coping trim
for s in (-1, 1):
    apex_path = [(0.0, Y_APEX), (s * (U_CENTRE - 0.02), Y_CORNICE + 0.22)]
    if s < 0:
        apex_path = apex_path[::-1]
    b.sweep_elevation(apex_path, [(-0.04, D_BACK - 0.03), (-0.04, 0.05), (0.09, 0.05), (0.09, D_BACK - 0.03)], closed=False)

# 4. Left & right stepped pilasters + concave Dutch-gable swept wing shoulders
N_WING = 14
for s in (-1, 1):
    # Inner vertical step pier (|u| = 5.10 .. 5.62, y = 0 .. 3.55)
    b.box(s * 0.5 * (U_CENTRE + U_STEP), 1.775, 0.5 * (D_BACK + D_FRONT), U_STEP - U_CENTRE, 3.55, D_FRONT - D_BACK)
    # Stepped pier cap
    b.box(s * 0.5 * (U_CENTRE + U_STEP), 3.60, -0.22, U_STEP - U_CENTRE + 0.10, 0.11, 0.72)

    # Concave quarter-ellipse Dutch-gable wing curve from (U_STEP, 3.32) down to (U_WING_END, 0.72)
    curve_pts = []
    for i in range(N_WING + 1):
        t = (pi / 2) * i / N_WING
        # Concave sweep: starts steep downward at U_STEP, flattens horizontally at U_WING_END
        cu = U_STEP + (U_WING_END - U_STEP) * (1.0 - cos(t))
        cy = 0.72 + (3.32 - 0.72) * (1.0 - sin(t))
        curve_pts.append((s * cu, cy))

    # Build solid wing body below the curve down to y = 0
    for i in range(N_WING):
        u0, y0 = curve_pts[i]
        u1, y1 = curve_pts[i + 1]
        poly = [(u0, 0.0), (u1, 0.0), (u1, y1), (u0, y0)] if s > 0 else [(u1, 0.0), (u0, 0.0), (u0, y0), (u1, y1)]
        b.prism(poly, D_BACK, D_FRONT)

    # Outer end step block (|u| = U_WING_END .. U_OUTER, y = 0 .. 0.72)
    b.box(s * 0.5 * (U_WING_END + U_OUTER), 0.36, 0.5 * (D_BACK + D_FRONT), U_OUTER - U_WING_END, 0.72, D_FRONT - D_BACK)
    b.box(s * 0.5 * (U_WING_END + U_OUTER), 0.76, -0.22, U_OUTER - U_WING_END + 0.08, 0.09, 0.68)

    # Moulded coping sweeping cleanly along the concave Dutch-gable shoulder curve
    sweep_pts = curve_pts if s > 0 else curve_pts[::-1]
    coping_sec = [
        (-0.04, D_BACK - 0.03),
        (-0.04, 0.075),
        (0.06, 0.115),
        (0.15, 0.115),
        (0.15, D_BACK - 0.03),
    ]
    b.sweep_elevation(sweep_pts, coping_sec, closed=False)

    # Decorative inner curved border rib inset ~0.35 m inside the Dutch-gable curve (visible in 05 & 08)
    rib_pts = []
    for i in range(N_WING + 1):
        t = (pi / 2) * i / N_WING
        cu = (U_STEP + 0.20) + (U_WING_END - U_STEP - 0.55) * (1.0 - cos(t))
        cy = 0.36 + (2.75 - 0.36) * (1.0 - sin(t))
        rib_pts.append((s * cu, cy))
    rib_sweep = rib_pts if s > 0 else rib_pts[::-1]
    b.sweep_elevation(rib_sweep, [(-0.05, -0.01), (-0.05, 0.042), (0.05, 0.042), (0.05, -0.01)], closed=False)

# 5. Crisp horizontal stucco rustication courses on the flanking wings & central piers
for y_line in (0.48, 0.96, 1.44, 1.92, 2.40, 2.88):
    for s in (-1, 1):
        # Compute how far out the Dutch gable reaches at this height
        if y_line < 3.30:
            # Horizontal relief strip proud by 0.016 m with thin shadow gap
            u_in = max(R_VOUSS_OUT + 0.12 if y_line < R_VOUSS_OUT else 0.0, 3.35)
            if y_line < 3.15:
                b.box(s * (0.5 * (u_in + U_STEP - 0.06)), y_line, 0.012, (U_STEP - 0.06 - u_in), 0.36, 0.024)

b.export("YmtFrontPediment", "ymtFrontPediment", bevel=0.0, split_angle=0.52)
