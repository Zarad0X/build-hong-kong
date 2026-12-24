"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/stepped_bracket.py -- src/landmarks/lui-seng-chun/close/stepped-bracket.js
Sculpted 5-tier stepped Art Deco / Italianate haunched lintel corner bracket inside the 2/F central prow bay.
Evidence: 旺角_Mong_Kok_雷生春_Lui_Seng_Chun_窗戶_Window,_2021.jpg, Lui_Seng_Chun_part_2_in_April_2022.jpg.
Local coords: origin (0, 0, 0) at upper-outer bay corner; +u extends inward into opening (0..0.46 m),
y extends downward (-0.48..0.00 m), d centered (-0.23..+0.23 m) matching pilaster thickness.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# 5 concentric stepped Art Deco ribs visible in 22_window_2021.jpg!
# Each rib wraps cleanly from the inner vertical face to the upper horizontal lintel soffit,
# stepping progressively inward in (u, -y) while slightly varying depth d for crisp sculptural relief.
steps = [
    (0.45, 0.46, 0.34),  # innermost recessed main corbel web
    (0.39, 0.40, 0.38),
    (0.33, 0.34, 0.42),
    (0.27, 0.28, 0.45),
    (0.21, 0.22, 0.48),  # outermost boldest stepped shoulder cheek
]

for idx, (u_len, y_drop, dep) in enumerate(steps):
    # Chamfered stair-stepped L-haunch polygon in (u, y)
    cut = 0.065 * (idx + 1) * 0.45
    poly = [
        (0.0, 0.0),
        (u_len, 0.0),
        (u_len, -0.075),
        (u_len - 0.095, -0.145),
        (0.145, -y_drop + 0.095),
        (0.075, -y_drop),
        (0.0, -y_drop),
    ]
    b.prism_d(poly, -dep / 2.0, dep / 2.0)

# Upper crown mouldings tying bracket cleanly into the pilaster capital & beam soffit
b.box(0.23, -0.025, 0.0, 0.48, 0.05, 0.49)
b.box(0.025, -0.24, 0.0, 0.05, 0.48, 0.49)

b.export("LuiSengChunSteppedBracket", "luiSengChunSteppedBracket", bevel=0.0, split_angle=0.58)
