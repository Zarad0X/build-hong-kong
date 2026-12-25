"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/blue-house/yellow_pediment.py -- src/landmarks/blue-house/close/yellow-pediment.js
Sculpted triangular gabled concrete entrance pediment/hood over Nos. 6 & 8 Hing Wan Street (Yellow House 黃屋).
Evidence: 灣仔 Wan Chai 慶雲街 Hing Wan Street 黃屋 Yellow House, 2021.jpg
Local coords: u centered (-1.86..+1.86 m), y=0 at horizontal base soffit rising to apex 1.05 m,
d=0 at facade wall projecting outward to +0.34 m.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

HW = 1.84       # half-width of pediment bay (3.68 m total)
APEX_U = 0.0
APEX_Y = 0.98
EAVE_Y = 0.06
BASE_D = 0.12   # recessed tympanum projection
CORNICE_D = 0.34

# 1. Recessed triangular tympanum backing wall (d = 0..0.11 m)
tymp = [
    (-HW + 0.14, 0.06),
    (HW - 0.14, 0.06),
    (0.0, APEX_Y - 0.12),
]
b.prism_d(tymp, 0.0, BASE_D)

# 2. Horizontal moulded lintel sill bar along base of pediment (with stepped underside drip)
b.box(0.0, 0.03, 0.12, HW * 2.02, 0.08, 0.24)
b.box(0.0, 0.085, 0.09, HW * 1.98, 0.04, 0.18)

# 3. Bold projecting raking gable cornice sweeping up both slopes to sharp central apex
# Swept 3-stepped classical profile along left eave -> apex -> right eave
rake_path = [
    (-HW - 0.06, EAVE_Y - 0.02),
    (-HW + 0.12, EAVE_Y + 0.04),
    (0.0, APEX_Y),
    (HW - 0.12, EAVE_Y + 0.04),
    (HW + 0.06, EAVE_Y - 0.02),
]

# Construct crisp lofted 3-tier stepped gable cornice
# Cross-section offsets in (normal_up, d_out)
# Left and right mitered slopes meet cleanly at apex (0, APEX_Y)
tiers = [
    # (dy_bot, dy_top, d_front)
    (-0.09, -0.02, 0.20),  # inner bed moulding
    (-0.02,  0.06, 0.27),  # middle fascia step
    ( 0.06,  0.14, CORNICE_D),  # outer projecting drip coping
]
for dy0, dy1, df in tiers:
    # Left slope from -HW to 0
    poly_l = [
        (-HW - 0.02, EAVE_Y + dy0),
        (0.0, APEX_Y + dy0),
        (0.0, APEX_Y + dy1),
        (-HW - 0.05, EAVE_Y + dy1),
    ]
    b.prism_d(poly_l, 0.0, df)
    # Right slope from 0 to +HW
    poly_r = [
        (0.0, APEX_Y + dy0),
        (HW + 0.02, EAVE_Y + dy0),
        (HW + 0.05, EAVE_Y + dy1),
        (0.0, APEX_Y + dy1),
    ]
    b.prism_d(poly_r, 0.0, df)

# 4. Raised inner triangular framing border recessed inside the tympanum
inner_l = [
    (-HW + 0.28, 0.12),
    (0.0, APEX_Y - 0.20),
    (0.0, APEX_Y - 0.14),
    (-HW + 0.20, 0.12),
]
inner_r = [
    (0.0, APEX_Y - 0.20),
    (HW - 0.28, 0.12),
    (HW - 0.20, 0.12),
    (0.0, APEX_Y - 0.14),
]
b.prism_d(inner_l, BASE_D - 0.01, BASE_D + 0.045)
b.prism_d(inner_r, BASE_D - 0.01, BASE_D + 0.045)

b.export("BlueHouseYellowPediment", "blueHouseYellowPediment", bevel=0.006, split_angle=0.52)
