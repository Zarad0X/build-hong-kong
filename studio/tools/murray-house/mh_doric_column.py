"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/mh_doric_column.py -- src/landmarks/murray-house/close/mh-doric-column.js
1846 monolithic granite 1/F Doric/Tuscan veranda column for Murray House (and promenade monument columns).
Origin at base of square plinth (0, 0, 0), total height 3.80 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Moulded square granite plinth (0.00..0.16 m)
b.box(0.0, 0.080, 0.0, 0.66, 0.160, 0.66)

# Revolved circular Attic base + classical entasis shaft + Doric echinus capital (0.16..3.66 m)
profile = [
    (0.160, 0.295),  # base collar fillet
    (0.185, 0.305),  # lower torus bulge
    (0.225, 0.282),  # lower torus top
    (0.250, 0.258),  # scotia lower fillet
    (0.285, 0.242),  # scotia cove
    (0.320, 0.264),  # upper torus bulge
    (0.350, 0.238),  # upper torus top
    (0.385, 0.224),  # apophyge fillet
    (0.440, 0.220),  # shaft foot
    (1.250, 0.217),  # lower third gentle entasis
    (2.100, 0.209),  # mid shaft
    (2.850, 0.197),  # upper third
    (3.300, 0.186),  # shaft neck
    (3.335, 0.194),  # astragal fillet
    (3.370, 0.212),  # astragal torus ring
    (3.405, 0.190),  # necking gorge
    (3.475, 0.194),  # hypotrachelion band
    (3.505, 0.208),  # annulets
    (3.535, 0.218),
    (3.575, 0.248),  # echinus lower swell
    (3.620, 0.285),  # echinus ovolo curve
    (3.655, 0.304),  # echinus rim
    (3.665, 0.306),
]
b.lathe_y(profile, 0.0, 0.0, segs=22)

# Stepped square Doric abacus (3.66..3.80 m)
b.box(0.0, 3.710, 0.0, 0.62, 0.095, 0.62)
b.box(0.0, 3.778, 0.0, 0.68, 0.044, 0.68)

b.export("MurrayDoricColumn", "mhDoricColumn", bevel=0.004, split_angle=0.58)
