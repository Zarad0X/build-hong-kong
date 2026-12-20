"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lkf/sign_frame.py -- src/landmarks/lkf/close/sign-frame.js
Iconic Hong Kong pointed chevron street-sign frame ("Lan Kwai Fong / 蘭桂坊") with twin galvanized posts,
chamfered perimeter bezel, rear stiffening channel rails, and bolted pole U-clamps.
Evidenced by 14_feb2023_ct03.jpg, 16_feb2023_lkf12.jpg, 26_street_sign.jpg, 27_lkf_sign2.jpg.
Local coords: origin at ground center between twin posts (0,0,0); sign centered at y=2.12 m, width 1.24 m, height 0.44 m,
pointing toward +X (right arrow chevron; flip rotation.y by pi or scale X=-1 for left chevron).
"""
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

# Twin cylindrical galvanized steel posts (x = +-0.27 m, height 0 .. 2.34 m)
post_profile = [
    (0.00, 0.052),
    (0.06, 0.052),
    (0.08, 0.038),
    (2.30, 0.038),
    (2.33, 0.042),
    (2.36, 0.028),
    (2.37, 0.005),
]
for sx in (-0.27, 0.27):
    k.lathe(post_profile, u0=sx, d0=-0.045, segs=14)
    # Bolted U-clamp collars gripping each post behind the sign rails
    for cy in (1.96, 2.26):
        k.box(sx, cy, -0.042, 0.105, 0.055, 0.095)

# Twin horizontal rear stiffening channel rails
for cy in (1.96, 2.26):
    k.box(0.0, cy, -0.014, 0.96, 0.046, 0.024)

# Pointed chevron street sign backing plate (solid aluminum body, d = -0.002 .. +0.022 m)
# Matches the exact 5-sided Hong Kong street plate geometry in 16_feb2023_lkf12.jpg!
y0, y1, ym = 1.90, 2.34, 2.12
plate = [
    (-0.60, y0),
    (0.46, y0),
    (0.62, ym),
    (0.46, y1),
    (-0.60, y1),
]
k.prism_uy(plate, -0.002, 0.022)

# Sculpted raised beveled perimeter bezel frame around the chevron sign face (+Z lip)
t = 0.026
inner = [
    (-0.60 + t, y0 + t),
    (0.45 - t * 0.4, y0 + t),
    (0.62 - t * 1.25, ym),
    (0.45 - t * 0.4, y1 - t),
    (-0.60 + t, y1 - t),
]
# Build perimeter frame as 5 chamfered bar quads
for i in range(5):
    j = (i + 1) % 5
    quad = [plate[i], plate[j], inner[j], inner[i]]
    k.prism_uy(quad, 0.020, 0.034)

k.export("LkfSignFrame", "lkfSignFrame", bevel=0.003, split_angle=0.55)
