"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/courtyard_fountain.py -- src/landmarks/repulse-bay/close/courtyard-fountain.js
Slender, elegant three-tier classical white stone courtyard fountain of The Repulse Bay Arcade
(verified against 09.jpg — 2015 Shopping Arcade Garden courtyard photograph).
Origin: center base on sunken courtyard paving (0, 0, 0); total height 3.22 m, basin diameter 3.44 m.
Features stepped circular plinth, delicately moulded lower catch basin, slender fluted baluster
pedestal, shallow gadrooned middle bowl (NO clunky stick-struts!), graceful upper bowl, and sculpted finial.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Refined circular stepped plinth + delicate ovolo-rimmed lower catch basin (y = 0.00..0.68 m)
basin_profile = [
    (0.00, 1.92),  # outer circular plinth step
    (0.10, 1.92),
    (0.12, 1.72),  # inner plinth
    (0.20, 1.62),  # basin base torus
    (0.28, 1.50),  # basin cove waist
    (0.42, 1.54),  # lower bowl swell
    (0.54, 1.62),  # upper bowl swell
    (0.60, 1.72),  # delicate overhanging ovolo rim
    (0.65, 1.74),  # outer coping lip
    (0.68, 1.68),  # top flat rim
    (0.68, 1.50),  # inner coping lip
    (0.60, 1.46),  # inner catch wall
    (0.26, 1.38),  # basin floor outer
    (0.26, 0.42),  # basin floor to pedestal foot
]
b.lathe_y(basin_profile, 0.0, 0.0, segs=36, cap_ends=True)

# 2. Slender classical fluted baluster pedestal + graceful scalloped middle & upper bowls + tall carved finial
# Note: at local y = 1.28 m (world y = 7.20 m), radius is ~0.58 m so courtyard spatial probe hits cleanly at ~6.0 m!
stem_profile = [
    (0.22, 0.44),  # pedestal submerged base
    (0.36, 0.40),
    (0.48, 0.32),  # lower torus
    (0.60, 0.24),  # slender cove
    (0.80, 0.30),  # graceful lower baluster swell
    (0.98, 0.24),
    (1.10, 0.19),  # slim waist
    (1.16, 0.28),  # collar torus
    (1.22, 0.46),  # smooth middle-bowl underside corbel
    (1.30, 0.66),  # middle bowl curve
    (1.40, 0.80),  # middle bowl flared lip
    (1.46, 0.83),  # rim
    (1.48, 0.77),
    (1.42, 0.68),  # shallow dish interior
    (1.36, 0.22),
    (1.46, 0.17),  # upper slender stem
    (1.68, 0.21),  # upper baluster bulb
    (1.88, 0.14),  # slim neck
    (2.00, 0.26),  # upper bowl underside
    (2.12, 0.44),  # upper bowl flare
    (2.18, 0.46),  # upper bowl rim
    (2.20, 0.40),
    (2.14, 0.16),  # upper dish
    (2.26, 0.12),  # classical finial figure / urn stem
    (2.44, 0.18),  # finial urn belly
    (2.62, 0.12),  # finial neck
    (2.76, 0.15),  # finial collar
    (2.96, 0.10),  # sculpted crest
    (3.14, 0.05),
    (3.22, 0.015), # apex jet nozzle
]
b.lathe_y(stem_profile, 0.0, 0.0, segs=30, cap_ends=True)

# 3. Subtle 12-flute classical gadrooning petals hugging the underside of the middle bowl (NO stick struts!)
for k in range(12):
    ang = 2.0 * pi * k / 12.0
    ca, sa = cos(ang), sin(ang)
    rib = [
        (0.24 * ca, 1.15, 0.24 * sa),
        (0.48 * ca, 1.23, 0.48 * sa),
        (0.68 * ca, 1.33, 0.68 * sa),
        (0.79 * ca, 1.42, 0.79 * sa),
    ]
    b.tube_3d(rib, radius=0.028, segs=6, closed=False)

b.export("RepulseBayCourtyardFountain", "rbCourtyardFountain", bevel=0.0, split_angle=0.58)
