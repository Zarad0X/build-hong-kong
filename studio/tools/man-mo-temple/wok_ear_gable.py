"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/wok_ear_gable.py -- src/landmarks/man-mo-temple/close/wok-ear-gable.js
Sculpted Lingnan / Cantonese curvilinear wok-ear gable wall coping & crowning ear (鑊耳山牆)
characteristic of Man Mo Temple's front and rear main halls.
Ref: 02_facade_2022_01.jpg, 05_facade_2025.jpg, 12_roofs_2011.jpg.
Local coords: d along roof depth (-4.30..+4.30 m), y up from eave base (0..3.95 m), u wall thickness (-0.22..+0.22 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# Profile in (d, y) plane: symmetric about d = 0 (ridge axis), extruded along u (gable thickness)
# Front/rear eaves at d = ±4.35, ridge at d = 0 (y = 3.30), rising into curved rounded wok-ear crest (y = 3.92)
HALF_D = 4.35
Y_EAVE = 0.0
Y_RIDGE = 3.30
Y_EAR_TOP = 3.92


def gable_top_y(d):
    """Curvilinear Lingnan gable profile with rounded bell/wok-ear crest & flanking S-scroll shoulders."""
    ad = abs(d)
    if ad <= 1.25:
        # Sweeping bell / wok-ear central dome (镬耳)
        t = ad / 1.25
        return Y_RIDGE + 0.14 + (Y_EAR_TOP - Y_RIDGE - 0.14) * cos(t * pi * 0.5) ** 0.72
    elif ad <= 2.35:
        # Concave waist dipping then rising into secondary scroll shoulder
        t = (ad - 1.25) / 1.10
        base = Y_RIDGE * (1.0 - (ad / HALF_D) * 0.92) + 0.30
        wave = 0.28 * sin(t * pi)
        return base + wave
    else:
        # Sweeping pitched slope down to upturned front/rear eave scroll ear (墀頭捲雲)
        t = (ad - 2.35) / (HALF_D - 2.35)
        slope = (Y_RIDGE * (1.0 - (ad / HALF_D) * 0.95) + 0.30)
        curl = 0.18 * (t ** 3) if t > 0.6 else 0.0
        return max(0.32, slope + curl)


# Build gable wall body as contiguous vertical columns from y=0 up to gable_top_y(d)
N_SEGS = 34
ds = [-HALF_D + 2 * HALF_D * i / N_SEGS for i in range(N_SEGS + 1)]
top_pts = [(d, gable_top_y(d)) for d in ds]

# 1. Main plastered gable wall core (thickness u in [-0.19 .. +0.19])
poly_wall = [(-HALF_D, 0.0)] + top_pts + [(HALF_D, 0.0)]
c.prism_u(poly_wall, -0.19, 0.19)

# 2. Projecting moulded coping rim sweeping cleanly along the entire curved top silhouette
# Build as two stepped moulded coping bands projecting prouder in u (-0.27..+0.27)
for i in range(N_SEGS):
    d0, y0 = top_pts[i]
    d1, y1 = top_pts[i + 1]
    dd, dy = d1 - d0, y1 - y0
    ln = (dd * dd + dy * dy) ** 0.5 or 1.0
    # Outward normal in (d, y)
    nd, ny = -dy / ln, dd / ln
    # Ensure normal points upward
    if ny < 0:
        nd, ny = -nd, -ny
    # Lower cornice fillet
    p_lo = [
        (d0 - nd * 0.12, y0 - ny * 0.12),
        (d1 - nd * 0.12, y1 - ny * 0.12),
        (d1 + nd * 0.02, y1 + ny * 0.02),
        (d0 + nd * 0.02, y0 + ny * 0.02),
    ]
    c.prism_u(p_lo, -0.24, 0.24)
    # Upper overhanging curved coping lip
    p_hi = [
        (d0 + nd * 0.01, y0 + ny * 0.01),
        (d1 + nd * 0.01, y1 + ny * 0.01),
        (d1 + nd * 0.13, y1 + ny * 0.13),
        (d0 + nd * 0.13, y0 + ny * 0.13),
    ]
    c.prism_u(p_hi, -0.28, 0.28)

# 3. Sculpted Lingnan front & rear eave-end scroll terminals (草尾 / 捲雲墀頭)
for sd in (-1, 1):
    # Rounded scroll curl at each end of the gable wall
    c.ellipsoid(0.0, 0.54, sd * (HALF_D + 0.06), 0.26, 0.24, 0.24, segs=10, rings=6)
    c.box(0.0, 0.26, sd * (HALF_D - 0.10), 0.50, 0.52, 0.32)

# 4. Recessed relief band molding just under the wok-ear dome (both sides)
c.box(0.0, Y_RIDGE - 0.15, 0.0, 0.44, 0.12, 2.20)
c.box(0.0, Y_RIDGE - 0.48, 0.0, 0.44, 0.10, 2.50)

c.export("WokEarGable", "manMoWokEarGable", bevel=0.0, split_angle=0.58)
