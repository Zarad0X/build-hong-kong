"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/bp_iron_column.py -- src/landmarks/murray-house/close/bp-iron-column.js
1909 Edwardian cast-iron pavilion column for Blake Pier at Stanley (relocated from Pedder Street / Morse Park).
Octagonal stepped base plinth, slender classical cast-iron shaft with ornamental mid-height banding collar,
flared Victorian bell capital, and square saddle block for the arched filigree spandrel brackets.
Origin at pier deck base (0, 0, 0), total height 3.82 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Heavy octagonal stepped cast-iron pedestal base (0.00..0.58 m)
base_oct = [
    (0.000, 0.255),
    (0.065, 0.255),
    (0.085, 0.232),
    (0.240, 0.215),  # chamfered plinth body
    (0.280, 0.228),  # ogee collar lip
    (0.320, 0.190),
    (0.460, 0.172),  # tapered pedestal upper
    (0.510, 0.184),  # torus collar
    (0.560, 0.142),
]
b.lathe_y(base_oct, 0.0, 0.0, segs=8, phase=0.3927)

# Slender classical 16-sided fluted/round cast-iron shaft + Victorian necking & bell capital (0.56..3.68 m)
shaft_profile = [
    (0.560, 0.142),
    (0.600, 0.130),
    (0.640, 0.122),
    (1.560, 0.118),
    (1.590, 0.134),  # decorative mid-shaft cast-iron ring band
    (1.630, 0.138),
    (1.670, 0.134),
    (1.700, 0.116),
    (3.260, 0.106),
    (3.300, 0.126),  # astragal necking ring
    (3.340, 0.132),
    (3.375, 0.112),
    (3.440, 0.122),  # flared Edwardian bell capital
    (3.520, 0.154),
    (3.590, 0.186),
    (3.645, 0.200),
    (3.680, 0.192),
]
b.lathe_y(shaft_profile, 0.0, 0.0, segs=16)

# Square capital abacus + bracket mounting saddle block (3.68..3.82 m)
b.box(0.0, 3.720, 0.0, 0.36, 0.080, 0.36)
b.box(0.0, 3.790, 0.0, 0.42, 0.060, 0.42)

b.export("BlakePierIronColumn", "bpIronColumn", bevel=0.003, split_angle=0.58)
