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
    (0.24, 0.102),
    (0.28, 0.072),  # lower neck
    (0.36, 0.088),
    (0.48, 0.118),  # classical vase belly
    (0.58, 0.108),
    (0.68, 0.072),  # upper waist
    (0.76, 0.060),  # narrowest neck
    (0.84, 0.080),  # capital swell
    (0.90, 0.098),  # abacus collar
    (0.96, 0.104),  # top seat
]
n_bal = 7
for i in range(n_bal):
    u_pos = -1.20 + 2.40 * i / (n_bal - 1)
    b.lathe_y(vase_profile, u0=u_pos, d0=0.0, segs=12, cap_ends=True)

# 3. Overhanging bevelled coping rail (y = 0.96..1.12 m)
b.box(0.0, 1.00, 0.0, span, 0.08, 0.30)
b.box(0.0, 1.08, 0.0, span, 0.08, 0.38)

b.export("RepulseBayColonialBalustrade", "rbColonialBalustrade", bevel=0.008, split_angle=0.58)
