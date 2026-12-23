"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/pilaster_capital.py -- src/landmarks/lui-seng-chun/close/pilaster-capital.js
Sculpted 1/F–2/F giant-order square pilaster capital with Greek-key meander relief frieze & stepped abacus.
Evidence: Lui_Seng_Chun_part_2_in_April_2022.jpg, HK_MK...December_2020_SS2_05.jpg, HK_MK...December_2020_SS2_24.jpg.
Local coords: centered on pilaster axis (0, 0), y = 0.00..0.44 m atop 0.56 x 0.48 m giant pilaster shaft.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

W, D = 0.56, 0.48
HW, HD = W / 2.0, D / 2.0

# 1. Lower astragal necking ring (y = 0.00..0.055 m)
b.box(0.0, 0.028, 0.0, W + 0.044, 0.056, D + 0.044)

# 2. Central frieze core (y = 0.055..0.215 m)
b.box(0.0, 0.135, 0.0, W + 0.010, 0.160, D + 0.010)

# 3. Sculpted 3D Greek-key / meander relief fretwork along front (+d) & side (±u) faces
def meander_front(d_face, sign_d):
    # 3 repeating Greek-key interlocking motifs across width W = 0.56 m
    # Top & bottom border bars of the meander band
    d_c = d_face + sign_d * 0.015
    b.box(0.0, 0.200, d_c, W - 0.02, 0.018, 0.026)
    b.box(0.0, 0.070, d_c, W - 0.02, 0.018, 0.026)
    for k in range(3):
        uc = -0.175 + k * 0.175
        # Interlocking squared spiral strokes
        b.box(uc - 0.055, 0.135, d_c, 0.020, 0.116, 0.026)
        b.box(uc + 0.000, 0.174, d_c, 0.096, 0.020, 0.026)
        b.box(uc + 0.042, 0.138, d_c, 0.020, 0.076, 0.026)
        b.box(uc + 0.006, 0.106, d_c, 0.058, 0.020, 0.026)
        b.box(uc - 0.016, 0.130, d_c, 0.020, 0.048, 0.026)

meander_front(HD + 0.005, 1.0)
meander_front(-(HD + 0.005), -1.0)

# Side faces (±u) meander bars
for s in (-1.0, 1.0):
    u_c = s * (HW + 0.018)
    b.box(u_c, 0.200, 0.0, 0.026, 0.018, D - 0.02)
    b.box(u_c, 0.070, 0.0, 0.026, 0.018, D - 0.02)
    for k in (-1, 0, 1):
        zc = k * 0.145
        b.box(u_c, 0.135, zc - 0.042, 0.026, 0.112, 0.020)
        b.box(u_c, 0.170, zc + 0.004, 0.026, 0.020, 0.078)
        b.box(u_c, 0.132, zc + 0.036, 0.026, 0.068, 0.020)
        b.box(u_c, 0.105, zc + 0.004, 0.026, 0.020, 0.052)

# 4. Flared 3-step classical echinus & abacus cornice cap (y = 0.215..0.440 m)
b.box(0.0, 0.242, 0.0, W + 0.068, 0.054, D + 0.068)
b.box(0.0, 0.302, 0.0, W + 0.130, 0.066, D + 0.130)
b.box(0.0, 0.388, 0.0, W + 0.190, 0.106, D + 0.190)

b.export("LuiSengChunPilasterCapital", "luiSengChunPilasterCapital", bevel=0.0, split_angle=0.58)
