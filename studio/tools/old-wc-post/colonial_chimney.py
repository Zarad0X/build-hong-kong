"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/old-wc-post/colonial_chimney.py -- src/landmarks/old-wc-post/close/colonial-chimney.js
White plastered Edwardian colonial chimney stack crowning the West Wing Chinese tiled roof ridge.
Local coords: origin at roof ridge contact (u=0, y=0, d=0); saddle extends down to y=-0.38 m to seat cleanly in roof.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Saddle base buried into the 25-degree Chinese tiled roof ridge (y=-0.38..+0.04 m)
b.tapered_box(0.0, -0.38, 0.0, 0.72, 0.62, 0.04, 0.66, 0.56)

# 2. Flashing plinth collar & slightly tapered main plastered chimney shaft (y=0.04..0.72 m)
b.box(0.0, 0.075, 0.0, 0.64, 0.07, 0.54)
b.tapered_box(0.0, 0.11, 0.0, 0.54, 0.45, 0.66, 0.50, 0.42)

# 3. Moulded classical necking band + flaring oversailing cyma cornice crown (y=0.66..0.94 m)
b.box(0.0, 0.685, 0.0, 0.56, 0.05, 0.48)
b.tapered_box(0.0, 0.71, 0.0, 0.54, 0.46, 0.80, 0.72, 0.62)
b.box(0.0, 0.84, 0.0, 0.76, 0.08, 0.66)
b.tapered_box(0.0, 0.88, 0.0, 0.74, 0.64, 0.96, 0.56, 0.48)

# 4. Raised square flue pot collar (dark rain cap mounted above in JS so it gets distinct charcoal metal material)
b.box(0.0, 1.00, 0.0, 0.44, 0.08, 0.36)

b.export("OWCPColonialChimney", "owcpColonialChimney", bevel=0.008, split_angle=0.58)
