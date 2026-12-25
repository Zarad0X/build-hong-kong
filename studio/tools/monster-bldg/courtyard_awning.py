"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/monster-bldg/courtyard_awning.py -- src/landmarks/monster-bldg/close/courtyard-awning.js
Sculpted sloped corrugated weathered turquoise/emerald courtyard shopfront awning canopy (中庭斜簷篷)
with straight utility drip fascia (NO decorative scallops!), tubular aged-steel rafters, knee braces,
and slender dark steel front stanchion pipes.
Height calibrated so upper ledger at y = 3.70 m above deck meets lowest residential bay at Y = 4.95 m cleanly!
Verified in Yick Cheong Building Podium 201803.jpg, 怪獸大廈平台 2020.08.22.jpg & Aug 2015 C.JPG.
Local coords: u along shopfront (-3.0..+3.0 m), y above courtyard deck (0..+3.72 m), d outward from shop wall (0..+2.70 m).
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Sloped corrugated weathered plastic/tarpaulin canopy roof (6.0 m bay, 2.65 m outward projection)
# High edge against wall at y = 3.70 m (= Y 4.95 m, flush with lowest residential bay!), sloping down to y = 2.76 m at d = 2.65 m
b.corrugated_roof(-3.00, 3.00, 3.70, 0.00, 2.76, 2.65, waves=14, amp=0.022, thick=0.016)

# 2. Simple straight folded utility front drip lip along outer eave (NO white decorative scallops!)
b.box(0.0, 2.69, 2.66, 6.00, 0.14, 0.022)

# 3. Tubular aged-steel structural framing: wall ledger, mid purlin, front eave tie-beam, 3 rafters & front stanchions
b.strut((-3.00, 3.64, 0.04), (3.00, 3.64, 0.04), 0.026, segs=5)  # wall ledger pipe
b.strut((-3.00, 3.18, 1.32), (3.00, 3.18, 1.32), 0.022, segs=5)  # mid purlin
b.strut((-3.00, 2.72, 2.56), (3.00, 2.72, 2.56), 0.028, segs=5)  # front eave tie-beam

for ru in (-2.85, 0.0, 2.85):
    b.strut((ru, 3.64, 0.04), (ru, 2.72, 2.56), 0.024, segs=5)   # sloped rafter
    b.strut((ru, 2.95, 0.04), (ru, 3.24, 1.10), 0.018, segs=4)   # rear wall diagonal brace

# Front vertical aged-steel stanchion pipes with base anchor plates & top angle braces
for pu in (-2.85, 2.85):
    b.strut((pu, 0.0, 2.54), (pu, 2.74, 2.54), 0.030, segs=6)
    b.box(pu, 0.025, 2.54, 0.14, 0.05, 0.14)
    b.strut((pu, 2.22, 2.54), (pu, 2.94, 1.96), 0.018, segs=4)   # front rafter knee brace

b.export("MonsterCourtyardAwning", "mbCourtyardAwning", bevel=0.0, split_angle=0.58)
