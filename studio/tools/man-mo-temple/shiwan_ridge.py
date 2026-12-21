"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/shiwan_ridge.py -- src/landmarks/man-mo-temple/close/shiwan-ridge.js
Sculpted Lingnan 1893 Shiwan pottery roof ridge crest (石灣陶塑博古花脊):
- Tiered moulded ridge beam plinth & openwork ceramic fretwork cornice panels
- Central flaming pearl / pagoda crest (寶珠) flanked by Cantonese opera relief figurines
- Dramatic upturned curving dragon-fish (鰲魚) ridge-end finials at both terminals
Ref: 02_facade_2022_01.jpg, 05_facade_2025.jpg, 21_compound_2014.jpg.
Local coords: normalized length u in [-3.0..+3.0] (6.0 m nominal span, scaled per hall),
y up from ridge saddle (0..1.42 m), d thickness (-0.28..+0.28 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

HALF_L = 3.00

# 1. Stepped ridge beam plinth & saddle sitting flush on the pitched roof apex
c.box(0.0, 0.09, 0.0, 2 * HALF_L, 0.18, 0.44)
c.box(0.0, 0.24, 0.0, 2 * HALF_L - 0.08, 0.14, 0.36)
c.box(0.0, 0.35, 0.0, 2 * HALF_L - 0.16, 0.09, 0.42)  # lower projecting cornice lip

# 2. Central ceramic frieze wall with recessed relief coffers (博古方格)
c.box(0.0, 0.62, 0.0, 2 * HALF_L - 0.40, 0.46, 0.22)
# Projecting vertical mullions & square ceramic fretwork frames along the frieze (7 bays)
N_BAYS = 7
bay_span = (2 * HALF_L - 0.64) / N_BAYS
for i in range(N_BAYS + 1):
    ux = -(HALF_L - 0.32) + i * bay_span
    c.box(ux, 0.62, 0.0, 0.09, 0.48, 0.30)

# Sculpted relief opera figure clusters / medallions inside each bay (front & back relief!)
for i in range(N_BAYS):
    cx = -(HALF_L - 0.32) + (i + 0.5) * bay_span
    # Outer square frame molding
    c.box(cx, 0.80, 0.0, bay_span - 0.10, 0.07, 0.28)
    c.box(cx, 0.44, 0.0, bay_span - 0.10, 0.07, 0.28)
    # 3 sculpted figurine relief busts per bay along top crest & panel face
    for sub in (-0.24, 0.0, 0.24):
        fx = cx + sub * bay_span
        h_fig = 0.34 if sub == 0.0 else 0.26
        # Torso & robes
        c.ellipsoid(fx, 0.96 + h_fig * 0.28, 0.0, 0.085, h_fig * 0.42, 0.105, segs=8, rings=5)
        # Head / headdress
        c.ellipsoid(fx, 0.96 + h_fig * 0.78, 0.0, 0.055, 0.065, 0.065, segs=8, rings=5)
        # Relief plaque boss on both faces of the frieze panel
        for sd in (-1, 1):
            c.ellipsoid(fx, 0.62, sd * 0.125, 0.065, 0.11, 0.045, segs=7, rings=4)

# 3. Upper moulded ridge crown rail
c.box(0.0, 0.89, 0.0, 2 * HALF_L - 0.22, 0.10, 0.38)

# 4. Central flaming pearl / miniature ceramic pavilion crest (寶珠脊心)
pearl_profile = [
    (0.92, 0.22),
    (0.98, 0.24),
    (1.05, 0.17),
    (1.13, 0.21),
    (1.22, 0.19),
    (1.30, 0.12),
    (1.37, 0.07),
    (1.44, 0.015),
]
c.lathe(pearl_profile, u0=0.0, d0=0.0, segs=14)
# Flanking scroll volutes framing the central pearl
for s in (-1, 1):
    pts = [
        (s * 0.18, 0.94, 0.0),
        (s * 0.32, 1.06, 0.0),
        (s * 0.42, 1.18, 0.0),
        (s * 0.34, 1.26, 0.0),
        (s * 0.24, 1.20, 0.0),
    ]
    c.tube_path(pts, [0.07, 0.065, 0.058, 0.045, 0.032], segs=8)

# 5. Dramatic upturned curving Dragon-Fish (鰲魚 / Chiwen) ridge-end finials at ±HALF_L
for s in (-1, 1):
    ux = s * (HALF_L - 0.18)
    # Jaw / pedestal clamped to ridge end
    c.ellipsoid(ux, 0.56, 0.0, 0.24, 0.22, 0.22, segs=10, rings=6)
    # Sweeping curved fish-dragon body & upturned tail curving inward-upward
    tail_pts = [
        (ux, 0.58, 0.0),
        (ux + s * 0.16, 0.78, 0.0),
        (ux + s * 0.24, 1.04, 0.0),
        (ux + s * 0.14, 1.28, 0.0),
        (ux - s * 0.04, 1.38, 0.0),
        (ux - s * 0.14, 1.28, 0.0),
    ]
    tail_rads = [0.16, 0.14, 0.12, 0.095, 0.075, 0.045]
    c.tube_path(tail_pts, tail_rads, segs=9, cap_ends=True)
    # Dorsal fin crest along outer back curve
    fin_pts = [
        (ux + s * 0.20, 0.80, 0.0),
        (ux + s * 0.34, 0.96, 0.0),
        (ux + s * 0.32, 1.16, 0.0),
        (ux + s * 0.20, 1.32, 0.0),
    ]
    c.tube_path(fin_pts, [0.045, 0.055, 0.048, 0.030], segs=7, cap_ends=True)

c.export("ShiwanRidge", "manMoShiwanRidge", bevel=0.0, split_angle=0.58)
