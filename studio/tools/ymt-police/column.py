"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-police/column.py -- src/landmarks/ymt-police/close/column.js
Classical Edwardian Tuscan verandah column (square plinth, Attic base, entasis shaft, necking, echinus, abacus).
Local coords: origin at base center (0,0,0), total height 3.00 m (+Y).
"""
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

# Square plinth base (0..0.18 m)
b.box(0.0, 0.09, 0.0, 0.48, 0.18, 0.48)
b.box(0.0, 0.195, 0.0, 0.44, 0.03, 0.44)

# Revolved Attic base + entasis-tapered shaft + Tuscan echinus capital
profile = [
    (0.20, 0.220),   # lower torus bottom
    (0.23, 0.232),   # lower torus bulge
    (0.26, 0.215),   # lower torus top
    (0.275, 0.198),  # fillet
    (0.305, 0.184),  # scotia waist
    (0.335, 0.204),  # upper torus bulge
    (0.365, 0.186),  # upper torus top
    (0.39, 0.175),   # apophyge into shaft
    (0.70, 0.174),   # lower third shaft
    (1.20, 0.170),   # subtle entasis
    (1.75, 0.162),
    (2.25, 0.153),
    (2.60, 0.145),   # shaft neck
    (2.64, 0.150),   # astragal fillet
    (2.67, 0.168),   # astragal torus ring
    (2.70, 0.152),   # necking groove
    (2.74, 0.158),   # necking band
    (2.77, 0.176),   # echinus lower curve
    (2.81, 0.205),   # echinus ovolo
    (2.85, 0.228),   # echinus rim
    (2.875, 0.234),  # top fillet
]
b.lathe(profile, 0.0, 0.0, segs=22)

# Chamfered square abacus cap (2.875..3.00 m)
b.box(0.0, 2.915, 0.0, 0.46, 0.08, 0.46)
b.box(0.0, 2.978, 0.0, 0.50, 0.044, 0.50)

b.export("YmtColumn", "ymtColumn", bevel=0.004, split_angle=0.58)
