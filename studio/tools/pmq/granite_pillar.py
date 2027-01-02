"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/pmq/granite_pillar.py -- src/landmarks/pmq/close/granite-pillar.js
Preserved 1889 Central School (Queen's College) dressed granite entrance gate pillar standing
along PMQ's Staunton Street and lower Aberdeen Street heritage perimeter boundaries.
Ref: Entrance_of_the_former_Central_School_201407.jpg (ref 06.jpg), PMQ_Overview_201510.jpg.
Local coords: origin at pillar base center (y = 0), total height 2.38 m, plinth footprint 0.94 × 0.94 m.
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# Classical stepped Victorian colonial dressed granite gate pier profile (ref 06.jpg):
# [(y, half_width, half_depth), ...] — subtle chamfered arrises on every tier
profile = [
    # Heavy dressed granite plinth block
    (0.00, 0.47, 0.47),
    (0.56, 0.47, 0.47),
    # Bevelled plinth weathering & stepped waist transition
    (0.66, 0.41, 0.41),
    (0.74, 0.41, 0.41),
    (0.81, 0.355, 0.355),
    # Main slightly tapered dressed granite shaft
    (1.76, 0.34, 0.34),
    # Classical necking & stepped projecting cornice mouldings
    (1.83, 0.385, 0.385),
    (1.90, 0.385, 0.385),
    (1.97, 0.46, 0.46),
    (2.10, 0.46, 0.46),
    # Recessed bevelled cap skirt & low pyramidal coping crown
    (2.17, 0.41, 0.41),
    (2.22, 0.41, 0.41),
    (2.34, 0.16, 0.16),
    (2.38, 0.04, 0.04),
]

c.chamfer_stack(profile, chamfer=0.022)

# Subtle carved rusticated horizontal channel reveals near plinth & cornice
for y_band in (0.58, 1.85):
    c.box(0.0, y_band, 0.0, 0.86, 0.03, 0.86)

c.export("GranitePillar", "pmqGranitePillar", bevel=0.008, split_angle=0.52)
