"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/mh_chimney.py -- src/landmarks/murray-house/close/mh-chimney.js
1846 Murray House classical granite roof chimney stack with stepped stone cornice cap and twin stone chimney pots.
8 stacks stand in 4 symmetrical pairs straddling the Chinese pan-and-roll tiled hipped roof ridge.
Origin at base intersection center (0, 0, 0), total height 3.05 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Base apron / roof saddle skirt (0.00..0.42 m)
b.box(0.0, 0.21, 0.0, 1.80, 0.42, 1.14)
b.box(0.0, 0.48, 0.0, 1.70, 0.14, 1.04)

# Main rectangular granite chimney shaft with subtle classical corner pilasters (0.55..1.92 m)
b.box(0.0, 1.235, 0.0, 1.56, 1.37, 0.92)
# Corner pilaster strips giving crisp light-and-shadow relief
for su in (-0.70, 0.70):
    for sd in (-0.40, 0.40):
        b.box(su, 1.24, sd, 0.20, 1.32, 0.16)

# Classical stepped projecting stone cornice neck & cap (1.92..2.38 m)
b.box(0.0, 1.98, 0.0, 1.68, 0.12, 1.04)
b.box(0.0, 2.11, 0.0, 1.88, 0.14, 1.24)
b.box(0.0, 2.23, 0.0, 1.76, 0.10, 1.12)
b.box(0.0, 2.33, 0.0, 1.62, 0.10, 0.98)

# Twin classical stone chimney pots rising symmetrically at u = ±0.40 m (2.38..3.05 m)
for pu in (-0.40, 0.40):
    # Square pot pedestal base
    b.box(pu, 2.44, 0.0, 0.56, 0.14, 0.56)
    # Octagonal classical flared stone flue pot
    pot_profile = [
        (2.50, 0.245),
        (2.54, 0.235),
        (2.74, 0.215),
        (2.86, 0.228),
        (2.92, 0.258),  # lower crown collar
        (2.96, 0.242),
        (3.01, 0.262),  # top flared rim lip
        (3.05, 0.256),
        (3.05, 0.165),  # recessed top flue throat
        (2.88, 0.155),
    ]
    b.lathe_y(pot_profile, u0=pu, d0=0.0, segs=8, phase=0.3927)

b.export("MurrayChimney", "mhChimney", bevel=0.005, split_angle=0.58)
