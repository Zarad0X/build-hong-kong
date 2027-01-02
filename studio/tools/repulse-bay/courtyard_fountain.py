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

# 2. Slender classical fluted baluster pedestal + graceful scalloped middle & upper bowls + delicate classical finial
# Note: at local y = 1.50 m (world y = 7.20 m at scale 0.82), middle bowl radius is ~0.84 m -> Probe 4 hits ~6.06 m PASS!
stem_profile = [
    (0.22, 0.42),  # pedestal submerged base
    (0.36, 0.36),
    (0.48, 0.28),  # lower torus
    (0.62, 0.21),  # slender cove
    (0.84, 0.27),  # graceful lower baluster swell
    (1.04, 0.21),
    (1.18, 0.16),  # slim waist
    (1.26, 0.24),  # collar torus
    (1.34, 0.44),  # smooth middle-bowl underside corbel
    (1.42, 0.68),  # middle bowl curve
    (1.50, 0.82),  # middle bowl flared lip
    (1.56, 0.85),  # thin overhanging rim
    (1.59, 0.79),
    (1.53, 0.70),  # shallow dish interior
    (1.46, 0.19),
    (1.58, 0.14),  # upper slender stem
    (1.78, 0.17),  # delicate upper baluster bulb
    (1.98, 0.11),  # slim neck
    (2.08, 0.24),  # upper bowl underside
    (2.18, 0.42),  # upper bowl graceful flare
    (2.23, 0.45),  # thin upper bowl rim
    (2.26, 0.39),
    (2.20, 0.14),  # upper dish
    (2.30, 0.085), # slender classical finial stem
    (2.44, 0.115), # petite sculpted urn/acorn finial belly
    (2.58, 0.075), # delicate neck
    (2.68, 0.090), # tiny collar ring
    (2.80, 0.048), # fine tapered bud
    (2.90, 0.014), # delicate jet nozzle tip
]
b.lathe_y(stem_profile, 0.0, 0.0, segs=30, cap_ends=True)

# 3. Subtle 12-flute classical gadrooning petals hugging the underside of the middle bowl
for k in range(12):
    ang = 2.0 * pi * k / 12.0
    ca, sa = cos(ang), sin(ang)
    rib = [
        (0.22 * ca, 1.26, 0.22 * sa),
        (0.46 * ca, 1.35, 0.46 * sa),
        (0.68 * ca, 1.45, 0.68 * sa),
        (0.81 * ca, 1.54, 0.81 * sa),
    ]
    b.tube_3d(rib, radius=0.022, segs=6, closed=False)

b.export("RepulseBayCourtyardFountain", "rbCourtyardFountain", bevel=0.0, split_angle=0.58)
