"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/colonial_balustrade.py -- src/landmarks/repulse-bay/close/colonial-balustrade.js
Sculpted colonial turned stone balustrade bay (7 lathe-revolved vase balusters + stepped base
plinth + bevelled overhanging coping) lining The Front Lawn along Repulse Bay Road,
The Verandah roof parapet, and entrance terraces (verified against 2012/2015/2016 photos).
Origin: bottom center of 3.00 m bay (u in [-1.50, +1.50], y in [0.00, 1.12], d in [-0.18, +0.18]).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

span = 3.00

# 1. Stepped lower plinth rail (y = 0.00..0.18 m)
b.box(0.0, 0.06, 0.0, span, 0.12, 0.34)
b.box(0.0, 0.15, 0.0, span, 0.06, 0.28)

# 2. Seven lathe-revolved colonial bottle/vase balusters across the 3.00 m bay (y = 0.18..0.96 m)
vase_profile = [
    (0.18, 0.105),  # square/round foot base
    (0.25, 0.098),
    (0.30, 0.070),  # lower neck
    (0.46, 0.118),  # classical vase belly
    (0.60, 0.102),
    (0.74, 0.060),  # narrowest neck
    (0.84, 0.082),  # capital swell
    (0.91, 0.100),  # abacus collar
    (0.96, 0.104),  # top seat
]
n_bal = 7
for i in range(n_bal):
    u_pos = -1.20 + 2.40 * i / (n_bal - 1)
    b.lathe_y(vase_profile, u0=u_pos, d0=0.0, segs=9, cap_ends=True)

# 3. Overhanging bevelled coping rail (y = 0.96..1.12 m)
b.box(0.0, 1.00, 0.0, span, 0.08, 0.30)
b.box(0.0, 1.07, 0.0, span, 0.07, 0.38)
b.box(0.0, 1.115, 0.0, span, 0.025, 0.34)

b.export("RepulseBayColonialBalustrade", "rbColonialBalustrade", bevel=0.0, split_angle=0.58)
