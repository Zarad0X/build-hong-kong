"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/doric_column.py -- src/landmarks/flagstaff-house/close/doric-column.js
Greek Revival Tuscan/Doric verandah column for Flagstaff House (moulded circular Attic base,
entasis-tapered shaft, astragal necking ring, curved echinus ovolo, and square abacus).
Unit-height column: origin at base of circular torus (0, 0, 0), total height 4.16 m (+Y).
Plinth blocks sit separately underneath on G/F so the same column scales cleanly for G/F, 1/F,
North granite colonnade, red-tiled pavilion veranda, and K.S. Lo Gallery portico.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Revolved circular Attic base + classical entasis shaft + Tuscan/Doric echinus capital (0..4.04 m)
profile = [
    (0.000, 0.305),  # circular base plinth fillet
    (0.035, 0.305),
    (0.065, 0.316),  # lower torus bulge
    (0.105, 0.295),  # lower torus top
    (0.125, 0.268),  # fillet
    (0.165, 0.246),  # scotia cove
    (0.205, 0.272),  # upper torus bulge
    (0.240, 0.244),  # upper torus top
    (0.275, 0.228),  # apophyge fillet
    (0.320, 0.224),  # shaft foot
    (1.100, 0.222),  # lower third slight entasis
    (2.000, 0.214),  # mid shaft
    (2.850, 0.202),  # upper third
    (3.620, 0.190),  # shaft neck
    (3.660, 0.196),  # astragal fillet
    (3.700, 0.214),  # astragal torus ring
    (3.735, 0.194),  # necking gorge
    (3.815, 0.198),  # hypotrachelion necking band
    (3.845, 0.212),  # annulets
    (3.875, 0.218),
    (3.915, 0.246),  # echinus lower swell
    (3.965, 0.284),  # echinus ovolo curve
    (4.015, 0.304),  # echinus rim
    (4.040, 0.308),  # echinus top fillet
]
b.lathe_y(profile, 0.0, 0.0, segs=22)

# Stepped square Tuscan/Doric abacus cap (4.04..4.16 m)
b.box(0.0, 4.080, 0.0, 0.62, 0.080, 0.62)
b.box(0.0, 4.140, 0.0, 0.67, 0.040, 0.67)

b.export("FlagstaffDoricColumn", "fhDoricColumn", bevel=0.004, split_angle=0.58)
