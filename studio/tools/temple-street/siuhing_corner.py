"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/siuhing_corner.py -- src/landmarks/temple-street/close/siuhing-corner.js
Sculpted 1964 Streamline Moderne curved SW corner tier of Siu Hing Building (韶興大廈, 230-236 Temple Street,
OSM way/493956662, verified in 2017, 2021, and Feb 2025 Jordan Road photographs).
Features smooth 90-degree curved concrete spandrel parapet with lower drip molding and deep window sill,
recessed 6-bay aluminum casement frame with continuous upper transom rail, and thin projecting curved rain
eyebrow slab matching the authentic multi-pane curved bay windows visible in 04.jpg and 39.jpg.
Local coords: origin (0,0,0) at SW corner center of curvature (world x=9.08, z=-1.00);
arc sweeps from South (+Z, angle pi/2) to West (-X, angle pi), radius R = 2.42 m, storey height = 2.75 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

R = 2.42
arc_segs = 18

# Path sweeps from South (+Z, facing Jordan Rd) around SW corner to West (-X, facing Temple St)
path = [((0.48, R), (0.0, 1.0))]
for i in range(arc_segs + 1):
    a = pi * 0.5 + (pi * 0.5) * i / arc_segs
    ca, sa = cos(a), sin(a)
    path.append(((R * ca, R * sa), (ca, sa)))
path.append(((-R, -0.48), (-1.0, 0.0)))


def sweep_band(sec_rt):
    rows = []
    for (pu, pd), (nu, nd) in path:
        ring = [(pu + nu * ro, y, pd + nd * ro) for ro, y in sec_rt]
        rows.append(b.row(ring))
    b.loft(rows, closed=False, cap_ends=True)


# 1. Lower curved horizontal concrete spandrel band with drip lip & deep inward sill (y = 0.00 .. 1.08 m)
spandrel_sec = [
    (-0.26, 0.00),
    ( 0.12, 0.00),
    ( 0.17, 0.04),
    ( 0.17, 0.11),
    ( 0.08, 0.15),
    ( 0.08, 0.99),
    ( 0.15, 1.03),
    ( 0.15, 1.08),
    (-0.22, 1.08),
    (-0.22, 0.20),
    (-0.26, 0.20),
]
sweep_band(spandrel_sec)

# 2. Upper overhanging thin curved rain eyebrow slab (y = 2.58 .. 2.75 m)
eyebrow_sec = [
    (-0.24, 2.58),
    ( 0.22, 2.57),
    ( 0.30, 2.61),
    ( 0.30, 2.68),
    ( 0.20, 2.74),
    (-0.24, 2.75),
]
sweep_band(eyebrow_sec)

# 3. Horizontal curved transom bar dividing upper hopper panes from main casements (y = 2.16 m)
transom_sec = [
    (-0.14, 2.13),
    (-0.04, 2.13),
    (-0.04, 2.19),
    (-0.14, 2.19),
]
sweep_band(transom_sec)

# 4. Vertical curved-bay aluminum casement mullions dividing the 90-deg wraparound window into 6 crisp bays
for k in range(1, 6):
    a = pi * 0.5 + (pi * 0.5) * k / 6.0
    ca, sa = cos(a), sin(a)
    mu, md = (R - 0.09) * ca, (R - 0.09) * sa
    b.tube((mu, 1.07, md), (mu, 2.59, md), 0.026, 0.026, segs=6, cap=True)
    # Fine central glazing bar inside lower casement
    a2 = pi * 0.5 + (pi * 0.5) * (k - 0.5) / 6.0
    mu2, md2 = (R - 0.10) * cos(a2), (R - 0.10) * sin(a2)
    b.tube((mu2, 1.07, md2), (mu2, 2.16, md2), 0.014, 0.014, segs=4, cap=True)

b.export("SiuHingCurvedCorner", "tsSiuHingCorner", bevel=0.0, split_angle=0.58)
