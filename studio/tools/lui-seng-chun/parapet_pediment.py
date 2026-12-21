"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/parapet_pediment.py -- src/landmarks/lui-seng-chun/close/parapet-pediment.js
Sculpted stepped Italianate / Art Deco rooftop parapet pediment bearing the '春生雷' (雷生春) relief plaque.
Evidence: Lui_Seng_Chun_part_2_in_April_2022.jpg, Lui_Seng_Chun_(20181126120037).jpg,
HK_MK...December_2020_SS2_05.jpg, 2010 Scale Model.
Local coords: u centered (-1.95..+1.95 m), y = 0 at top of roof cornice (~15.40 m), d = 0 at parapet face (+d outward).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

# 1. Main stepped parapet pediment body (polygon extruded backward from d=+0.06 to d=-0.30 m)
# Silhouette verified directly from 02_april2022_p2.jpg & 26_ss2_05.jpg:
#   Low wing shoulder -> outer step -> pilaster shoulder -> central gently pitched Art Deco pediment crest!
body_poly = [
    (-1.92, 0.00),
    ( 1.92, 0.00),
    ( 1.92, 0.96),
    ( 1.62, 0.96),
    ( 1.62, 1.24),
    ( 1.32, 1.24),
    ( 1.32, 1.56),
    ( 1.12, 1.56),
    ( 1.12, 1.76),
    ( 0.00, 1.98),
    (-1.12, 1.76),
    (-1.12, 1.56),
    (-1.32, 1.56),
    (-1.32, 1.24),
    (-1.62, 1.24),
    (-1.62, 0.96),
    (-1.92, 0.96),
]
b.prism_d(body_poly, -0.30, 0.06)

# 2. Overhanging moulded coping caps on the pitched crest & every stepped shoulder
# Central pitched gable coping (left & right slopes)
for s in (-1.0, 1.0):
    # Pitched top cap
    slope_poly = [
        (0.0, 1.96),
        (s * 1.18, 1.73),
        (s * 1.18, 1.85),
        (0.0, 2.09),
    ]
    if s < 0:
        slope_poly = slope_poly[::-1]
    b.prism_d(slope_poly, -0.34, 0.16)
    # Recessed under-lip fillet along slope
    lip_poly = [
        (0.0, 1.90),
        (s * 1.14, 1.67),
        (s * 1.14, 1.74),
        (0.0, 1.97),
    ]
    if s < 0:
        lip_poly = lip_poly[::-1]
    b.prism_d(lip_poly, -0.30, 0.12)

    # Upper inner step coping (u = 1.12..1.36, y = 1.56)
    b.box(s * 1.24, 1.59, -0.09, 0.28, 0.09, 0.48)
    # Middle step coping (u = 1.32..1.66, y = 1.24)
    b.box(s * 1.49, 1.27, -0.09, 0.36, 0.09, 0.46)
    # Lower wing coping tying into curved/straight parapet wall (u = 1.62..1.94, y = 0.96)
    b.box(s * 1.78, 0.99, -0.10, 0.34, 0.08, 0.44)

# 3. Framing vertical end pilasters & recessed border strips around the central '春生雷' signboard tablet
for s in (-1.0, 1.0):
    b.box(s * 1.18, 0.88, 0.075, 0.16, 1.34, 0.09)   # main framing pilaster
    b.box(s * 1.18, 1.51, 0.095, 0.21, 0.08, 0.13)   # pilaster mini-capital
    b.box(s * 1.46, 0.62, 0.065, 0.12, 1.08, 0.07)   # outer stepped vertical rib

# 4. Horizontal base belt rail & sub-cornice trim beneath the signboard tablet
b.box(0.0, 0.12, 0.08, 3.86, 0.18, 0.12)
b.box(0.0, 0.24, 0.095, 2.52, 0.07, 0.11)  # raised sill ledge directly under '春生雷'

# 5. Subtle vertical Art Deco decorative grooves flanking the tablet
for s in (-1.0, 1.0):
    b.box(s * 1.72, 0.56, 0.065, 0.06, 0.62, 0.05)

b.export("LuiSengChunParapetPediment", "luiSengChunParapetPediment", bevel=0.0, split_angle=0.58)
