"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/guardian_lion.py -- src/landmarks/man-mo-temple/close/guardian-lion.js
Sculpted Cantonese carved granite guardian lion (石獅子) seated on moulded stone plinth
flanking the front portico of Man Mo Temple.
Ref: 15_lion_2017.jpg, 21_compound_2014.jpg.
Local coords: origin at base of lion's own stone plinth (y = 0), facing +d (+Z), total height ~1.06 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# 1. Moulded granite plinth slab under the lion's paws (y = 0 .. 0.11)
c.box(0.0, 0.045, 0.0, 0.62, 0.09, 0.78)
c.box(0.0, 0.10, 0.0, 0.56, 0.03, 0.72)

# 2. Seated haunches & muscular torso curving upright toward chest
# Back haunches seated low at d = -0.18, sweeping forward & up to proud chest at d = +0.16
torso_pts = [
    (0.0, 0.28, -0.20),
    (0.0, 0.40, -0.12),
    (0.0, 0.54, 0.00),
    (0.0, 0.66, 0.10),
    (0.0, 0.72, 0.13),
]
torso_rads = [0.21, 0.20, 0.19, 0.21, 0.16]
c.tube_path(torso_pts, torso_rads, segs=12, cap_ends=True)

# Muscular flank & hind thighs (left & right)
for s in (-1, 1):
    c.ellipsoid(s * 0.15, 0.27, -0.16, 0.11, 0.15, 0.17, segs=10, rings=6)
    # Hind paws planted on plinth
    c.ellipsoid(s * 0.16, 0.15, -0.06, 0.085, 0.055, 0.11, segs=8, rings=5)

# 3. Stout columnar front legs & clawed paws resting firmly on front plinth + embroidered brocade ball (繡球)
for s in (-1, 1):
    leg_pts = [
        (s * 0.15, 0.60, 0.13),
        (s * 0.16, 0.42, 0.18),
        (s * 0.16, 0.22, 0.20),
        (s * 0.16, 0.14, 0.23),
    ]
    c.tube_path(leg_pts, [0.088, 0.075, 0.070, 0.080], segs=10, cap_ends=True)
    c.ellipsoid(s * 0.16, 0.15, 0.25, 0.082, 0.055, 0.095, segs=8, rings=5)

# Traditional carved brocade ball under right front paw (asymmetric authentic detail!)
c.ellipsoid(0.16, 0.20, 0.26, 0.095, 0.095, 0.095, segs=10, rings=6)

# 4. Proud chest & carved ceremonial collar / bell necklace
c.ellipsoid(0.0, 0.62, 0.17, 0.18, 0.15, 0.14, segs=12, rings=6)
c.ellipsoid(0.0, 0.52, 0.26, 0.055, 0.055, 0.045, segs=8, rings=5)  # chest bell

# 5. Fierce Cantonese lion head (wide brow, bulging round eyes, broad nose, open roaring mouth with fangs!)
# Cranium & heavy cheeks
c.ellipsoid(0.0, 0.85, 0.16, 0.20, 0.19, 0.21, segs=14, rings=8)
# Upper snout & broad nose bridge
c.ellipsoid(0.0, 0.82, 0.30, 0.14, 0.09, 0.11, segs=10, rings=6)
c.ellipsoid(0.0, 0.85, 0.37, 0.068, 0.052, 0.052, segs=8, rings=5)
# Lower jaw & chin forming open roaring mouth cavity
c.ellipsoid(0.0, 0.70, 0.27, 0.125, 0.055, 0.10, segs=10, rings=5)
# Fangs at mouth corners
for s in (-1, 1):
    c.ellipsoid(s * 0.072, 0.755, 0.33, 0.018, 0.036, 0.018, segs=6, rings=4)
# Bulging eyeballs & heavy scrolled brow ridges
for s in (-1, 1):
    c.ellipsoid(s * 0.095, 0.90, 0.32, 0.045, 0.045, 0.042, segs=8, rings=5)
    c.ellipsoid(s * 0.105, 0.96, 0.28, 0.065, 0.032, 0.052, segs=8, rings=4)
    # Alert upright ears
    c.ellipsoid(s * 0.18, 0.96, 0.14, 0.048, 0.075, 0.042, segs=8, rings=4)

# 6. Signature Cantonese spiral curly mane whorls (螺髻鬃毛) ringing crown & cheeks (ref 15_lion_2017.jpg)
for k in range(9):
    ang = -pi * 0.78 + pi * 1.56 * k / 8
    mu = 0.205 * sin(ang)
    md = 0.14 - 0.14 * cos(ang)
    my = 0.98 - 0.09 * abs(sin(ang))
    c.ellipsoid(mu, my, md, 0.052, 0.052, 0.052, segs=7, rings=4)
# Lower row of mane curls down back of neck
for k in range(7):
    ang = -pi * 0.65 + pi * 1.30 * k / 6
    mu = 0.20 * sin(ang)
    md = 0.07 - 0.14 * cos(ang)
    my = 0.84 - 0.06 * abs(sin(ang))
    c.ellipsoid(mu, my, md, 0.048, 0.048, 0.048, segs=7, rings=4)

# 7. Curled bushy tail sweeping up the lion's back with 5 tufted curl medallions (ref 15_lion_2017.jpg!)
tail_pts = [
    (0.0, 0.26, -0.34),
    (0.0, 0.36, -0.36),
    (0.0, 0.48, -0.30),
    (0.0, 0.56, -0.22),
]
c.tube_path(tail_pts, [0.065, 0.075, 0.080, 0.065], segs=8, cap_ends=True)
# Iconic triple-tuft spiral rosette on the rear haunch visible in 15_lion_2017.jpg
for tu, ty, td in [(-0.07, 0.46, -0.27), (0.07, 0.46, -0.27), (0.0, 0.54, -0.24), (-0.06, 0.37, -0.32), (0.06, 0.37, -0.32)]:
    c.ellipsoid(tu, ty, td, 0.052, 0.052, 0.048, segs=7, rings=4)

c.export("GuardianLion", "manMoGuardianLion", bevel=0.0, split_angle=0.75)
