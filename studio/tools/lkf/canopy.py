"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lkf/canopy.py -- src/landmarks/lkf/close/canopy.js
California Tower (30-32 D'Aguilar St) sculpted arched barrel-vaulted bronze entrance canopy.
Evidenced by 12_feb2023_ct01.jpg, 14_feb2023_ct03.jpg, 15_feb2023_bldgs.jpg.
Local coords: origin at lobby landing floor center beneath canopy front edge (u=0, y=0, d=0);
canopy extends from wall back (d=-3.80 m) outward to street edge (d=+0.35 m), width 3.40 m, clear height 3.55 m, apex 4.78 m.
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

# Outer bell-ogee / arched gable profile across u in [-1.72, +1.72]
W = 3.44
HALF = W / 2.0
Y_SPRING = 3.55
Y_CROWN = 4.72

def arch_y(t):
    """Smooth ogee-flared barrel arch profile from t=-1..+1 (matching 14_feb2023_ct03.jpg)."""
    a = abs(t)
    # Central smooth parabolic/elliptic arch transitioning to gentle flared ogee shoulder
    if a <= 0.78:
        s = a / 0.78
        return Y_SPRING + 0.24 + (Y_CROWN - (Y_SPRING + 0.24)) * (1.0 - s * s) ** 0.72
    s = (a - 0.78) / 0.22
    # Concave flare down to outer eave lip
    return Y_SPRING + 0.24 * (1.0 - s) ** 1.45

N = 22
us = [-HALF + W * i / N for i in range(N + 1)]
top_pts = [(u, arch_y(u / HALF)) for u in us]
# Inner barrel-vault soffit (slightly narrower span, smooth segmental arch)
inner_span = HALF - 0.16
bot_pts = []
for i in range(N + 1):
    t = -1.0 + 2.0 * i / N
    u = t * inner_span
    y = Y_SPRING + 0.04 + 0.86 * (1.0 - t * t) ** 0.62
    bot_pts.append((u, y))

# 1. Main curved barrel-vault roof shell (d = -3.85 to +0.20 m)
shell_poly = top_pts + bot_pts[::-1]
k.prism_uy(shell_poly, -3.85, 0.20)

# 2. Front sculpted fascia pediment apron (d = +0.16 to +0.34 m) with solid arched face for "CALIFORNIA TOWER 加州大廈"
fascia_outer = [(u * 1.015, y + 0.045) for u, y in top_pts]
fascia_lower = []
for i in range(N + 1):
    t = -1.0 + 2.0 * i / N
    u = t * (HALF - 0.06)
    y = Y_SPRING - 0.06 + 0.56 * (1.0 - t * t) ** 0.65
    fascia_lower.append((u, y))
k.prism_uy(fascia_outer + fascia_lower[::-1], 0.16, 0.34)

# Front rolled bronze cornice bead along top edge of gable
cornice_pts = [(u * 1.022, y + 0.065, 0.35) for u, y in top_pts]
k.tube_path(cornice_pts, 0.038, segs=8, cap_ends=True)

# 3. Ribbed transverse barrel-vault soffit ribs (6 curved ribs underneath the canopy)
for d_rib in (-3.35, -2.70, -2.05, -1.40, -0.75, -0.15):
    rib_pts = [(u, y - 0.02, d_rib) for u, y in bot_pts[1:-1:2]]
    k.tube_path(rib_pts, 0.040, segs=6, cap_ends=True)

# 4. Longitudinal bronze eave fascia beams along both sides (u = +-1.60 m)
for side in (-1.0, 1.0):
    ux = side * (HALF - 0.12)
    k.box(ux, Y_SPRING + 0.06, -1.80, 0.18, 0.22, 4.18)
    k.box(ux + side * 0.08, Y_SPRING + 0.14, -1.80, 0.09, 0.09, 4.24)

# 5. Six slender fluted bronze support columns (3 per side from landing back to lobby)
col_profile = [
    (0.00, 0.115),
    (0.10, 0.115),
    (0.14, 0.092),
    (0.22, 0.072),
    (0.30, 0.066),
    (1.80, 0.064),
    (3.26, 0.062),
    (3.32, 0.076),
    (3.38, 0.068),
    (3.46, 0.092),
    (3.56, 0.105),
]
for side in (-1.0, 1.0):
    ux = side * (HALF - 0.22)
    for dz in (0.04, -1.65, -3.35):
        k.lathe(col_profile, u0=ux, d0=dz, segs=12, flute_amp=0.04, flute_n=6)
        k.box(ux, 0.05, dz, 0.24, 0.10, 0.24)

k.export("LkfCanopy", "lkfCanopy", bevel=0.0, split_angle=0.62)
