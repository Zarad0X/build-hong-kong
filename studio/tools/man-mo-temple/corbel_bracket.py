"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/corbel_bracket.py -- src/landmarks/man-mo-temple/close/corbel-bracket.js
Sculpted Cantonese white-and-gold mythical-beast eaves corbel bracket (木雕獅子雀替 / 托腳)
supporting the deep front roof eaves beam of Man Mo Temple.
Ref: 02_facade_2022_01.jpg, 21_compound_2014.jpg.
Local coords: origin at rear wall/beam seat (d = 0, y = 0), projects outward to +d = 0.72 m,
height y in [-0.62..+0.06], width u in [-0.22..+0.22].
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# 1. Stepped cantilevered wooden bracket cushion block (斗) under roof purlin
c.box(0.0, 0.0, 0.32, 0.42, 0.12, 0.68)
c.box(0.0, -0.10, 0.26, 0.34, 0.10, 0.56)

# 2. Curved Lingnan S-scroll bracket body projecting outward from column face
scroll_poly = [
    (0.0, -0.60),
    (0.14, -0.60),
    (0.28, -0.46),
    (0.46, -0.34),
    (0.64, -0.18),
    (0.68, -0.06),
    (0.0, -0.06),
]
c.prism_u(scroll_poly, -0.11, 0.11)

# 3. Sculpted auspicious lion / mythical-beast figure crouched on the bracket scroll (prominent white sculpture in 02_facade_2022_01.jpg!)
# Body & curved tail
c.ellipsoid(0.0, -0.24, 0.36, 0.14, 0.13, 0.20, segs=10, rings=6)
# Proud head looking outward (+d) & slightly downward toward visitors
c.ellipsoid(0.0, -0.20, 0.56, 0.135, 0.13, 0.135, segs=10, rings=6)
c.ellipsoid(0.0, -0.23, 0.66, 0.075, 0.065, 0.065, segs=8, rings=5)
# Curled mane tufts & scroll volutes flanking the carved bracket cheeks
for s in (-1, 1):
    c.ellipsoid(s * 0.13, -0.18, 0.50, 0.055, 0.075, 0.065, segs=8, rings=4)
    # Carved cloud-scroll spiral along lower diagonal flank
    pts = [
        (s * 0.11, -0.52, 0.10),
        (s * 0.13, -0.42, 0.24),
        (s * 0.13, -0.34, 0.42),
        (s * 0.11, -0.26, 0.54),
    ]
    c.tube_path(pts, [0.036, 0.042, 0.038, 0.028], segs=7, cap_ends=True)

# 4. Lower carved lotus pendant drop at wall seat
c.ellipsoid(0.0, -0.58, 0.08, 0.11, 0.08, 0.10, segs=8, rings=5)

c.export("CorbelBracket", "manMoCorbelBracket", bevel=0.0, split_angle=0.62)
