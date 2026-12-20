"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/siuhing_corner.py -- src/landmarks/temple-street/close/siuhing-corner.js
Sculpted 1964 Streamline Moderne curved SW corner tier of Siu Hing Building (韶興大廈, 230-236 Temple Street,
OSM way/493956662, verified in 05_2025_looking_from_jordan.jpg, 17_2017_hk122.jpg, 18_2017_hk124.jpg).
Smooth quarter-circle sweeping spandrel parapet with lower drip lip, recessed window sill, continuous curved
casement mullions dividing the corner bay into 7 vertical panes, and projecting curved upper rain eyebrow slab.
Local coords: origin (0,0,0) at SW corner center of curvature (world x=9.15, z=-0.95);
arc sweeps from South (+Z, angle pi/2) to West (-X, angle pi), radius R = 2.42 m, storey height = 2.95 m.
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
arc_segs = 16

# Path sweeps from South (+Z, facing Jordan Rd) around SW corner to West (-X, facing Temple St)
path = [((0.55, R), (0.0, 1.0))]
for i in range(arc_segs + 1):
    a = pi * 0.5 + (pi * 0.5) * i / arc_segs
    ca, sa = cos(a), sin(a)
    path.append(((R * ca, R * sa), (ca, sa)))
path.append(((-R, -0.55), (-1.0, 0.0)))


def sweep_band(sec_rt):
    rows = []
    for (pu, pd), (nu, nd) in path:
        ring = [(pu + nu * ro, y, pd + nd * ro) for ro, y in sec_rt]
        rows.append(b.row(ring))
    b.loft(rows, closed=False, cap_ends=True)


# 1. Lower curved horizontal concrete spandrel band with drip cornice & sill (y = 0.00 .. 1.18 m)
spandrel_sec = [
    (-0.22, 0.00),
    ( 0.14, 0.00),
    ( 0.20, 0.04),
    ( 0.20, 0.13),
    ( 0.10, 0.18),
    ( 0.10, 1.08),
    ( 0.16, 1.12),
    ( 0.16, 1.18),
    (-0.16, 1.18),
    (-0.16, 0.22),
    (-0.22, 0.22),
]
sweep_band(spandrel_sec)

# 2. Upper overhanging curved eyebrow slab / sun hood (y = 2.74 .. 2.95 m)
eyebrow_sec = [
    (-0.20, 2.74),
    ( 0.22, 2.73),
    ( 0.28, 2.78),
    ( 0.28, 2.86),
    ( 0.22, 2.93),
    (-0.20, 2.95),
]
sweep_band(eyebrow_sec)

# 3. Vertical curved-bay steel mullions dividing the 90° wraparound window into 7 classic HK casements
for k in range(1, 7):
    a = pi * 0.5 + (pi * 0.5) * k / 7.0
    ca, sa = cos(a), sin(a)
    mu, md = (R - 0.02) * ca, (R - 0.02) * sa
    b.tube((mu, 1.17, md), (mu, 2.75, md), 0.028, 0.028, segs=6, cap=True)

b.export("SiuHingCurvedCorner", "tsSiuHingCorner", bevel=0.0, split_angle=0.58)
