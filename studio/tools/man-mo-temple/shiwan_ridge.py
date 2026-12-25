"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/shiwan_ridge.py -- src/landmarks/man-mo-temple/close/shiwan-ridge.js
Sculpted Lingnan 1893 heavily weathered lime-stucco & Shiwan ceramic roof ridge crest (石灣陶塑與灰塑花脊):
- Cohesive dark charcoal-grey / slate-ash historic stucco plinth, stepped drip mouldings & continuous
  7-bay pierced Bogu coffer frieze (博古方格) with carved scroll brackets (NO bright LEGO blocks!)
- Continuous densely packed openwork ridge crest linking 3 miniature pavilions, carved cloud-scroll arches,
  and 22 tightly nestled robed relief figure silhouettes (NO sparse stick-figures or floating white balls!)
- Central carved pearl & twin arching dragons (雙龍戲珠) flanked by weathered pale-grey lime-stucco Ao-yu finials (鰲魚)
- UV-mapped into a muted century-weathered 4x2 limestone / dark-charcoal / antique-glaze atlas.
Ref: 04.jpg, 05.jpg (2026-06-13), 25.jpg, 26.jpg (2020-03-02).
Local coords: u in [-3.0..+3.0], y in [0..1.58 m], d in [-0.26..+0.26 m].
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# Century-weathered 4x2 Shiwan & lime-stucco atlas (all muted antique tones!):
# row 1 (top):    (0,1) weathered dark charcoal stucco  (1,1) dusty dark antique olive-jade
#                 (2,1) weathered slate-ash grey        (3,1) weathered antique umber-ochre
# row 0 (bottom): (0,0) weathered dark sepia-brown      (1,0) weathered pale-grey limestone (Ao-yu & highlights)
#                 (2,0) deep recessed shadow void       (3,0) weathered antique bronze-grey
Z_CHARCOAL = (0, 1)
Z_OLIVE = (1, 1)
Z_SLATE = (2, 1)
Z_UMBER = (3, 1)
Z_SEPIA = (0, 0)
Z_LIME = (1, 0)
Z_SHADOW = (2, 0)
Z_BRONZE = (3, 0)


def zone(z):
    c.set_uv_zone(z[0], z[1], cols=4, rows=2, pad=0.04)


HALF_L = 3.00

# =========================================================================
# 1. COHESIVE STEPPED CHARCOAL-GREY STUCCO RIDGE PLINTH (y = 0.0 .. 0.36)
# =========================================================================
zone(Z_CHARCOAL)
c.box(0.0, 0.08, 0.0, 2 * HALF_L, 0.16, 0.42)
zone(Z_SLATE)
c.box(0.0, 0.21, 0.0, 2 * HALF_L - 0.10, 0.12, 0.35)
zone(Z_CHARCOAL)
c.box(0.0, 0.31, 0.0, 2 * HALF_L - 0.16, 0.08, 0.40)

# =========================================================================
# 2. CONTINUOUS PIERCED DARK-GREY BOGU OPENWORK FRIEZE (y = 0.35 .. 0.84)
#    Unified weathered charcoal-slate stone frames with deep shadow recesses & fine scroll relief
# =========================================================================
N_BAYS = 7
bay_span = (2 * HALF_L - 0.84) / N_BAYS
start_u = -(HALF_L - 0.42)

# Deep dark shadow backing core
zone(Z_SHADOW)
c.box(0.0, 0.58, 0.0, 2 * HALF_L - 0.86, 0.38, 0.09)

# Continuous charcoal-grey vertical mullions & capitals
for i in range(N_BAYS + 1):
    ux = start_u + i * bay_span
    zone(Z_CHARCOAL)
    c.box(ux, 0.59, 0.0, 0.085, 0.46, 0.27)
    zone(Z_SLATE)
    c.box(ux, 0.82, 0.0, 0.11, 0.06, 0.31)

# Recessed Bogu square relief frames (unified charcoal/slate stone + subtle antique ceramic relief bosses)
medallion_zones = [Z_OLIVE, Z_UMBER, Z_SLATE, Z_BRONZE, Z_SLATE, Z_UMBER, Z_OLIVE]
for i in range(N_BAYS):
    cx = start_u + (i + 0.5) * bay_span
    fw = bay_span - 0.10
    # Unified weathered charcoal/slate frame rails (eliminates bright blue/yellow/red boxes!)
    zone(Z_SLATE)
    c.box(cx, 0.77, 0.0, fw, 0.060, 0.26)
    c.box(cx, 0.41, 0.0, fw, 0.060, 0.26)
    zone(Z_CHARCOAL)
    c.box(cx - fw * 0.44, 0.59, 0.0, 0.050, 0.34, 0.24)
    c.box(cx + fw * 0.44, 0.59, 0.0, 0.050, 0.34, 0.24)
    # Fine pierced horizontal fretwork bar + antique relief scrollwork bosses on both faces
    zone(Z_CHARCOAL)
    c.box(cx, 0.59, 0.0, fw * 0.82, 0.040, 0.18)
    zone(medallion_zones[i])
    for sd in (-1, 1):
        c.ellipsoid(cx, 0.59, sd * 0.095, 0.11, 0.085, 0.050, segs=6, rings=3)
    zone(Z_LIME)
    for sd in (-1, 1):
        c.box(cx - fw * 0.25, 0.59, sd * 0.085, 0.055, 0.15, 0.036)
        c.box(cx + fw * 0.25, 0.59, sd * 0.085, 0.055, 0.15, 0.036)

# Upper moulded charcoal stage cornice supporting the dense continuous crest frieze (y = 0.84 .. 0.91)
zone(Z_SLATE)
c.box(0.0, 0.87, 0.0, 2 * HALF_L - 0.52, 0.08, 0.34)

# =========================================================================
# 3. CONTINUOUS OPENWORK SCROLLWORK BACKDROP SCREEN (y = 0.91 .. 1.24)
#    Unifies the upper crest silhouette so figures & pavilions read as continuous historic relief!
# =========================================================================
zone(Z_SHADOW)
c.box(0.0, 1.05, 0.0, 2 * HALF_L - 1.10, 0.24, 0.07)
zone(Z_CHARCOAL)
# Continuous undulating cloud-scroll crest arch wave (single crisp sculpted frieze silhouette!)
zone(Z_CHARCOAL)
crest_poly = [(-2.52, 0.90), (2.52, 0.90)]
for k in range(24, -1, -1):
    ux = -2.50 + k * (5.00 / 24)
    h_arch = 0.25 + 0.055 * cos(k * 1.45) + 0.03 * sin(k * 2.7)
    crest_poly.append((ux, 0.90 + h_arch))
c.prism_d(crest_poly, -0.075, 0.075)
zone(Z_SLATE)
c.box(0.0, 1.07, 0.0, 4.92, 0.045, 0.19)

# =========================================================================
# 4. THREE WEATHERED ANTIQUE MINIATURE PAVILIONS (微型樓閣)
# =========================================================================
def mini_pavilion(ux, y0, w, h_col, roof_h, roof_zone):
    zone(Z_CHARCOAL)
    c.box(ux, y0 + 0.03, 0.0, w + 0.08, 0.06, 0.27)
    for sx in (-1, 1):
        for sd in (-1, 1):
            c.box(ux + sx * (w * 0.42), y0 + 0.06 + h_col * 0.5, sd * 0.085, 0.048, h_col, 0.048)
    zone(Z_SHADOW)
    c.box(ux, y0 + 0.06 + h_col * 0.5, 0.0, w * 0.64, h_col * 0.90, 0.08)
    ry = y0 + 0.06 + h_col
    zone(roof_zone)
    poly_roof = [
        (ux - w * 0.64, ry - 0.02),
        (ux - w * 0.54, ry + 0.06),
        (ux - w * 0.18, ry + roof_h),
        (ux + w * 0.18, ry + roof_h),
        (ux + w * 0.54, ry + 0.06),
        (ux + w * 0.64, ry - 0.02),
    ]
    c.prism_d(poly_roof, -0.16, 0.16)
    zone(Z_SLATE)
    c.box(ux, ry + roof_h + 0.02, 0.0, w * 0.44, 0.042, 0.11)


mini_pavilion(-1.46, 0.90, 0.46, 0.24, 0.16, Z_OLIVE)
mini_pavilion(1.46, 0.90, 0.46, 0.24, 0.16, Z_OLIVE)
mini_pavilion(0.0, 0.90, 0.56, 0.23, 0.14, Z_CHARCOAL)

# =========================================================================
# 5. DENSELY NESTLED ANTIQUE SHIWAN RELIEF FIGURES (22 TIGHTLY CLUSTERED FIGURES)
#    All sculpted in weathered muted stone/olive/umber/sepia patina — NO bright toy colours or white stick balls!
# =========================================================================
def relief_figure(ux, y0, scale, robe_z, trim_z, pose=0):
    s = scale
    # Compact carved robed figure body integrated directly against the openwork scroll crest
    zone(robe_z)
    skirt_prof = [
        (y0 + 0.01 * s, 0.084 * s),
        (y0 + 0.16 * s, 0.070 * s),
        (y0 + 0.28 * s, 0.058 * s),
        (y0 + 0.35 * s, 0.036 * s),
    ]
    c.lathe(skirt_prof, u0=ux, d0=0.0, segs=5)
    # Draped shoulders / carved sleeves & relief banners in muted antique glaze
    zone(trim_z)
    if pose == 0:
        c.box(ux, y0 + 0.25 * s, 0.02 * s, 0.16 * s, 0.09 * s, 0.08 * s)
        c.box(ux + 0.08 * s, y0 + 0.35 * s, 0.01 * s, 0.022 * s, 0.24 * s, 0.022 * s)
    elif pose == 1:
        c.box(ux, y0 + 0.26 * s, 0.01 * s, 0.18 * s, 0.08 * s, 0.08 * s)
        for sd_u in (-1, 1):
            c.box(ux + sd_u * 0.07 * s, y0 + 0.36 * s, -0.03 * s, 0.055 * s, 0.12 * s, 0.024 * s)
    else:
        c.box(ux, y0 + 0.24 * s, 0.03 * s, 0.14 * s, 0.10 * s, 0.08 * s)
    # Weathered muted stoneware head + integrated carved helmet/crown (NO stark white toy ball!)
    zone(Z_SLATE)
    c.ellipsoid(ux, y0 + 0.38 * s, 0.005 * s, 0.040 * s, 0.045 * s, 0.040 * s, segs=5, rings=2)
    zone(trim_z)
    c.box(ux, y0 + 0.435 * s, 0.0, 0.082 * s, 0.052 * s, 0.076 * s)


fig_specs = [
    (-2.40, 0.90, 0.92, Z_CHARCOAL, Z_SLATE, 0),
    (-2.22, 0.90, 1.00, Z_OLIVE, Z_UMBER, 1),
    (-2.04, 0.90, 0.95, Z_SLATE, Z_SEPIA, 2),
    (-1.86, 0.90, 0.98, Z_UMBER, Z_CHARCOAL, 0),
    (-1.46, 0.93, 0.84, Z_BRONZE, Z_OLIVE, 2),
    (-1.12, 0.90, 0.98, Z_SEPIA, Z_SLATE, 1),
    (-0.94, 0.90, 1.06, Z_CHARCOAL, Z_UMBER, 0),
    (-0.76, 0.90, 0.96, Z_OLIVE, Z_BRONZE, 2),
    (-0.56, 0.90, 1.00, Z_SLATE, Z_CHARCOAL, 1),
    (-0.36, 0.90, 0.94, Z_UMBER, Z_SEPIA, 2),
    (-0.15, 0.92, 0.86, Z_BRONZE, Z_CHARCOAL, 2),
    (0.15, 0.92, 0.86, Z_OLIVE, Z_CHARCOAL, 2),
    (0.36, 0.90, 0.94, Z_SEPIA, Z_SLATE, 2),
    (0.56, 0.90, 1.00, Z_CHARCOAL, Z_UMBER, 1),
    (0.76, 0.90, 0.96, Z_SLATE, Z_OLIVE, 2),
    (0.94, 0.90, 1.06, Z_OLIVE, Z_BRONZE, 0),
    (1.12, 0.90, 0.98, Z_UMBER, Z_CHARCOAL, 1),
    (1.46, 0.93, 0.84, Z_BRONZE, Z_SEPIA, 2),
    (1.86, 0.90, 0.98, Z_SLATE, Z_OLIVE, 0),
    (2.04, 0.90, 0.95, Z_SEPIA, Z_CHARCOAL, 2),
    (2.22, 0.90, 1.00, Z_OLIVE, Z_UMBER, 1),
    (2.40, 0.90, 0.92, Z_CHARCOAL, Z_SLATE, 0),
]
for ux, y0, sc, rz, tz, ps in fig_specs:
    relief_figure(ux, y0, sc, rz, tz, ps)

# =========================================================================
# 6. CENTRAL CARVED PEARL & TWIN ARCHING ANTIQUE DRAGONS (雙龍戲珠)
# =========================================================================
zone(Z_CHARCOAL)
c.lathe([(1.28, 0.14), (1.34, 0.17), (1.39, 0.11)], u0=0.0, d0=0.0, segs=10)
zone(Z_BRONZE)
c.ellipsoid(0.0, 1.48, 0.0, 0.115, 0.125, 0.115, segs=8, rings=5)
zone(Z_UMBER)
c.lathe([(1.58, 0.055), (1.64, 0.038), (1.70, 0.012)], u0=0.0, d0=0.0, segs=6)

for s in (-1, 1):
    zone(Z_OLIVE if s < 0 else Z_CHARCOAL)
    dragon_pts = [
        (s * 0.74, 1.24, 0.0),
        (s * 0.62, 1.38, 0.02),
        (s * 0.45, 1.49, 0.0),
        (s * 0.29, 1.45, -0.02),
        (s * 0.19, 1.49, 0.0),
    ]
    c.tube_path(dragon_pts, [0.044, 0.056, 0.060, 0.052, 0.048], segs=6, cap_ends=True)
    zone(Z_SLATE)
    c.ellipsoid(s * 0.17, 1.50, 0.0, 0.055, 0.050, 0.048, segs=6, rings=3)
    zone(Z_CHARCOAL)
    c.tube_path([
        (s * 0.50, 1.53, 0.0),
        (s * 0.37, 1.59, 0.0),
        (s * 0.23, 1.56, 0.0),
    ], [0.020, 0.024, 0.018], segs=4, cap_ends=True)

# =========================================================================
# 7. WEATHERED PALE-GREY LIME-STUCCO AO-YU DRAGON-FISH FINIALS (灰塑鰲魚) AT ±HALF_L
# =========================================================================
for s in (-1, 1):
    ux = s * (HALF_L - 0.22)
    zone(Z_CHARCOAL)
    c.ellipsoid(ux, 0.56, 0.0, 0.22, 0.21, 0.21, segs=8, rings=5)
    zone(Z_SHADOW)
    c.box(ux - s * 0.10, 0.50, 0.0, 0.14, 0.10, 0.18)
    zone(Z_LIME)
    tail_pts = [
        (ux, 0.60, 0.0),
        (ux + s * 0.16, 0.80, 0.0),
        (ux + s * 0.24, 1.06, 0.0),
        (ux + s * 0.14, 1.32, 0.0),
        (ux - s * 0.05, 1.44, 0.0),
        (ux - s * 0.16, 1.34, 0.0),
    ]
    c.tube_path(tail_pts, [0.15, 0.135, 0.115, 0.092, 0.072, 0.042], segs=8, cap_ends=True)
    zone(Z_SLATE)
    fin_pts = [
        (ux + s * 0.19, 0.82, 0.0),
        (ux + s * 0.34, 0.98, 0.0),
        (ux + s * 0.32, 1.20, 0.0),
        (ux + s * 0.19, 1.36, 0.0),
    ]
    c.tube_path(fin_pts, [0.042, 0.052, 0.045, 0.028], segs=6, cap_ends=True)
    zone(Z_CHARCOAL)
    c.ellipsoid(ux - s * 0.14, 1.34, 0.0, 0.072, 0.090, 0.052, segs=6, rings=3)

c.export("ShiwanRidge", "manMoShiwanRidge", bevel=0.0, split_angle=0.58, uv=True)
