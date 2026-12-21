"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/old-wc-post/fire_hydrant.py -- src/landmarks/old-wc-post/close/fire-hydrant.js
Hong Kong British-pattern cast-iron pillar fire hydrant standing at the Queen's Road East / Wan Chai Gap Road corner
directly below the Old Wan Chai Post Office granite entrance terrace (present in every 2005-2025 photo).
Local coords: y=0 at sidewalk paving, total height 0.88 m, +d facing Queen's Road East.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Turned cast-iron pedestal base, fluted/beaded barrel, bolted bonnet flange & domed cap
profile_yr = [
    (0.00, 0.155),
    (0.04, 0.155),
    (0.07, 0.132),
    (0.11, 0.118),
    (0.14, 0.104),
    (0.36, 0.100),
    (0.38, 0.112),
    (0.40, 0.100),
    (0.62, 0.098),
    (0.65, 0.128),
    (0.69, 0.128),
    (0.71, 0.112),
    (0.76, 0.098),
    (0.81, 0.070),
    (0.84, 0.036),
    (0.845, 0.022),
    (0.885, 0.020),
    (0.89, 0.002),
]
b.lathe_y(profile_yr, u0=0.0, d0=0.0, segs=22)

# 2. Twin side 65 mm delivery outlet nozzles + hexagonal blanking caps (±u at y=0.52 m)
for s in (-1.0, 1.0):
    nozzle_u = [
        (s * 0.085, 0.056),
        (s * 0.135, 0.054),
        (s * 0.150, 0.064),
        (s * 0.168, 0.064),
        (s * 0.172, 0.042),
        (s * 0.188, 0.036),
        (s * 0.192, 0.005),
    ]
    if s < 0:
        nozzle_u = list(reversed(nozzle_u))
    b.lathe_u(nozzle_u, y0=0.52, d0=0.0, segs=12)

# 3. Front 100 mm main suction outlet boss & cap (+d at y=0.47 m)
front_d = [
    (0.085, 0.068),
    (0.138, 0.065),
    (0.155, 0.074),
    (0.175, 0.074),
    (0.180, 0.048),
    (0.195, 0.042),
    (0.198, 0.005),
]
b.lathe_d(front_d, u0=0.0, y0=0.47, segs=14)

b.export("OWCPFireHydrant", "owcpFireHydrant", bevel=0.0, split_angle=0.62)
