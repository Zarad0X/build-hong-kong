"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/old-wc-post/gable_coping.py -- src/landmarks/old-wc-post/close/gable-coping.js
Moulded dark charcoal/black coping cap sweeping continuously over the three curved Dutch gable parapets.
Shares the exact dutch_gable_profile() curve with dutch_gable.py so it locks onto the stucco parapet seamlessly.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder, dutch_gable_profile

b = MeshBuilder()

HALF_W = 2.84
top_pts = dutch_gable_profile(HALF_W, y_edge=0.64, y_shoulder=1.34, u_shoulder=1.08, r_crest=0.88, y_crest_c=1.42)

# Moulded overhanging bullnose saddle-coping section (t=normal upward along curve, d=front/back overhang)
coping_sec = [
    (-0.02, -0.40),
    (-0.02, 0.105),
    (0.045, 0.115),
    (0.095, 0.085),
    (0.135, 0.015),
    (0.145, -0.15),
    (0.125, -0.34),
    (0.065, -0.41),
]
b.sweep_uy(top_pts, coping_sec, closed=False)

# End return lugs capping the left & right outer pier shoulders cleanly
for s in (-1.0, 1.0):
    b.box(s * (HALF_W + 0.02), 0.68, -0.15, 0.12, 0.15, 0.52)

b.export("OWCPGableCoping", "owcpGableCoping", bevel=0.0, split_angle=0.65)
