"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/courtyard_fountain.py -- src/landmarks/repulse-bay/close/courtyard-fountain.js
Sculpted two-tier classical white stone courtyard fountain of The Repulse Bay Arcade
(verified against 2015 Shopping Arcade Garden courtyard photograph).
Origin: center base on courtyard paving (0, 0, 0); total height 3.02 m, basin diameter 3.90 m.
Features stepped circular plinth, hollow moulded lower catch basin with overhanging ovolo rim,
fluted baluster central column, scalloped middle bowl, upper water dish, and classical finial urn.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Stepped circular courtyard plinth + hollow moulded lower catch basin (y = 0.00..0.78 m)
# Outer wall rises to y=0.78, curls over thick ovolo lip, and drops inside to basin floor y=0.34!
basin_profile = [
    (0.00, 2.25),  # outer circular step plinth base
    (0.14, 2.25),
    (0.16, 2.02),  # inner plinth terrace
    (0.24, 1.88),  # basin base torus
    (0.32, 1.72),  # basin cove waist
    (0.46, 1.76),  # lower gadroon belly
    (0.62, 1.86),  # upper basin swell
    (0.70, 1.98),  # overhanging ovolo coping underside
    (0.76, 2.02),  # widest coping rim
    (0.80, 1.94),  # top rim flat
    (0.80, 1.72),  # inner coping edge
    (0.72, 1.68),  # inner basin wall
    (0.34, 1.56),  # hollow basin bottom outer
    (0.34, 0.56),  # hollow basin floor inward to pedestal foot
]
b.lathe_y(basin_profile, 0.0, 0.0, segs=32, cap_ends=True)

# 2. Central classical fluted baluster pedestal + two scalloped bowls + sculpted finial urn
# (y = 0.30..3.02 m)
stem_profile = [
    (0.30, 0.58),  # pedestal submerged base
    (0.42, 0.54),
    (0.54, 0.44),  # lower torus
    (0.66, 0.34),  # cove
    (0.88, 0.42),  # lower baluster bulb
    (1.10, 0.36),
    (1.26, 0.24),  # waist neck
    (1.36, 0.30),  # collar ring
    (1.42, 0.48),  # lower middle-bowl corbel
    (1.52, 0.78),  # middle bowl underside curve
    (1.62, 0.98),  # middle bowl flared rim
    (1.68, 1.02),  # middle bowl lip
    (1.70, 0.94),
    (1.64, 0.84),  # recessed middle water dish
    (1.58, 0.32),
    (1.66, 0.24),  # upper stem base
    (1.86, 0.28),  # upper baluster swell
    (2.04, 0.18),  # upper neck
    (2.14, 0.32),  # top bowl underside
    (2.24, 0.52),  # top bowl rim
    (2.29, 0.54),
    (2.30, 0.46),
    (2.24, 0.22),  # top bowl dish
    (2.36, 0.16),  # finial urn foot
    (2.54, 0.24),  # finial urn belly
    (2.70, 0.14),  # finial neck
    (2.82, 0.19),  # finial lip
    (2.94, 0.10),  # finial bud
    (3.02, 0.02),  # apex
]
b.lathe_y(stem_profile, 0.0, 0.0, segs=26, cap_ends=True)

# 3. Eight scalloped architectural scroll ribs adorning the middle bowl underside
for k in range(8):
    ang = 2.0 * pi * k / 8.0
    ca, sa = cos(ang), sin(ang)
    rib = [
        (0.28 * ca, 1.24, 0.28 * sa),
        (0.56 * ca, 1.38, 0.56 * sa),
        (0.84 * ca, 1.54, 0.84 * sa),
        (0.98 * ca, 1.65, 0.98 * sa),
    ]
    b.tube_3d(rib, radius=0.055, segs=6, closed=False)

b.export("RepulseBayCourtyardFountain", "rbCourtyardFountain", bevel=0.0, split_angle=0.58)
