"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/corner_balcony.py -- src/landmarks/goldfish/close/corner-balcony.js
Sculpted 1960 Streamline Moderne rounded-corner Hong Kong Tong Lau balcony tier (49 Bute Street & 51-55 Bute Street).
Smooth quarter-circle cantilevered parapet wall with bold moulded lower drip cornice, deep Streamline shadow reveal,
curved window sill lip, overhanging bullnose sun-hood eyebrow slab, and dense 1960s narrow steel window mullions.
Local coords: origin (0,0,0) at corner center of curvature; arc sweeps from East (+X, angle 0) to South (+Z, angle pi/2),
radius R = 2.25 m, storey height = 3.15 m. Rotate -pi/2 around Y for SW corner (Ming Fat Mansion).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

R = 2.25
arc_segs = 18

# Build path points in (u, d) with outward normal (nu, nd):
path = [((R, -0.48), (1.0, 0.0))]
for i in range(arc_segs + 1):
    a = (pi / 2.0) * i / arc_segs
    ca, sa = cos(a), sin(a)
    path.append(((R * ca, R * sa), (ca, sa)))
path.append(((-0.48, R), (0.0, 1.0)))


def sweep_band(section_rt):
    """Sweep 2D cross-section [(radial_offset_from_R, y_height), ...] along the rounded corner path."""
    rows = []
    for (pu, pd), (nu, nd) in path:
        ring = [(pu + nu * ro, y, pd + nd * ro) for ro, y in section_rt]
        rows.append(b.row(ring))
    b.loft(rows, closed=False, cap_ends=True)


# 1. Lower Streamline Moderne curved balcony parapet + bold projecting drip ledge + deep shadow groove (y = 0.00 .. 1.18 m)
parapet_sec = [
    (-0.22, 0.00),  # inner floor underside
    ( 0.22, 0.00),  # cantilevered floor soffit
    ( 0.29, 0.04),  # bold bullnose drip lip lower
    ( 0.30, 0.14),  # fascia nose
    ( 0.25, 0.19),  # top bevel of drip band
    ( 0.04, 0.21),  # deep recessed Streamline horizontal shadow groove!
    ( 0.04, 0.29),  # groove upper step
    ( 0.12, 0.32),  # main curved parapet lower chamfer
    ( 0.13, 1.08),  # smooth curved parapet wall face
    ( 0.19, 1.12),  # protruding window sill lip
    ( 0.19, 1.18),  # sill top outer edge
    (-0.16, 1.18),  # inner sill ledge
    (-0.16, 0.24),  # inner parapet face
    (-0.22, 0.24),  # slab inner step
]
sweep_band(parapet_sec)

# 2. Upper overhanging curved sun-hood / rain eyebrow slab (y = 2.94 .. 3.14 m)
eyebrow_sec = [
    (-0.20, 2.94),  # soffit inner
    ( 0.30, 2.92),  # crisp downward drip slope
    ( 0.36, 2.96),  # bullnose tip lower
    ( 0.37, 3.04),  # bullnose tip outer
    ( 0.31, 3.11),  # upper bevel
    (-0.20, 3.13),  # top slab meet
]
sweep_band(eyebrow_sec)

# 3. Slender horizontal transom rail dividing curved casement band into upper vents & lower panes (matches 09.jpg & 16.jpg!)
transom_sec = [
    (-0.08, 2.38),
    ( 0.02, 2.38),
    ( 0.02, 2.44),
    (-0.08, 2.44),
]
sweep_band(transom_sec)

# 4. Dense narrow vertical casement mullions dividing the 90° curve into 10 authentic narrow panes (matches 09.jpg & 16.jpg!)
for k in range(1, 10):
    a = (pi / 2.0) * k / 10.0
    ca, sa = cos(a), sin(a)
    mu, md = (R - 0.02) * ca, (R - 0.02) * sa
    b.tube((mu, 1.17, md), (mu, 2.95, md), 0.020, 0.020, segs=6, cap=True)

b.export("GoldfishCornerBalcony", "gfCornerBalcony", bevel=0.0, split_angle=0.58)
