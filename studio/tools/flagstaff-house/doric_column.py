"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/doric_column.py -- src/landmarks/flagstaff-house/close/doric-column.js
Greek Revival Tuscan/Doric verandah column for Flagstaff House (moulded circular Attic base,
entasis-tapered shaft, astragal necking ring, curved echinus ovolo, and square abacus).
Unit-height column: origin at base of circular torus (0, 0, 0), total height 4.16 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Clean 17-ring classical Attic base + entasis shaft + Tuscan/Doric echinus capital (0..4.04 m)
profile = [
    (0.000, 0.305),  # circular base plinth fillet
    (0.035, 0.305),
    (0.072, 0.316),  # lower torus bulge
    (0.115, 0.285),  # lower torus top
    (0.165, 0.248),  # scotia cove
    (0.205, 0.272),  # upper torus bulge
    (0.245, 0.240),  # upper torus top
    (0.300, 0.224),  # shaft foot
    (1.400, 0.220),  # lower-mid entasis
    (2.650, 0.206),  # upper-mid taper
    (3.620, 0.190),  # shaft neck
    (3.695, 0.214),  # astragal torus ring
    (3.735, 0.194),  # necking gorge
    (3.840, 0.208),  # hypotrachelion & annulets
    (3.915, 0.248),  # echinus lower swell
    (3.975, 0.288),  # echinus ovolo curve
    (4.040, 0.308),  # echinus rim
]
b.lathe_y(profile, 0.0, 0.0, segs=16)

# Stepped square Tuscan/Doric abacus cap (4.04..4.16 m)
b.box(0.0, 4.080, 0.0, 0.62, 0.080, 0.62)
b.box(0.0, 4.140, 0.0, 0.67, 0.040, 0.67)

b.export("FlagstaffDoricColumn", "fhDoricColumn", bevel=0.0, split_angle=0.65)
