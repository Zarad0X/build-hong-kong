"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/pier_capital.py -- src/landmarks/lui-seng-chun/close/pier-capital.js
Sculpted 1931 fluted/gadrooned ground-floor granite column capital with 4-sided embossed circular medallion discs.
Evidence: HK_LSC_Lui_Seng_Chun_Tong_Mi_Road_1.JPG, HK_LSC_Lui_Seng_Chun_Tong_Mi_Road_2.JPG,
HK_LSC_Lui_Seng_Chun_Lai_Chi_Kok_Road.JPG, HK_MK...December_2022_Px3_01.jpg.
Local coords: centered on square pier axis (0, 0), y = 0.00..0.58 m at top of 0.58 m square granite shaft.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

W = 0.58  # Granite shaft width (0.58 x 0.58 m)
HW = W / 2.0

# 1. Upper collar sleeve seamlessly overlapping the top of the square granite shaft
b.box(0.0, 0.14, 0.0, W + 0.012, 0.28, W + 0.012)

# 2. Iconic circular embossed stone medallion disc on all 4 shaft faces (verified in Tong_Mi_Road_1.JPG!)
R_MED = 0.088
for side in (-1.0, 1.0):
    # Front/back faces (+d / -d)
    d0 = side * (HW + 0.004)
    d1 = side * (HW + 0.028)
    b.cylinder_d(0.0, 0.13, min(d0, d1), max(d0, d1), R_MED, segs=16)
    # Left/right faces (+u / -u): build ring in (y, d) extruded along u
    u0 = side * (HW + 0.004)
    u1 = side * (HW + 0.028)
    poly_yd = [(0.13 + R_MED * cos(2 * pi * i / 16), R_MED * sin(2 * pi * i / 16)) for i in range(16)]
    b.prism_u(poly_yd, min(u0, u1), max(u0, u1))

# 3. Neck fillet band below the vertical flutes
b.box(0.0, 0.275, 0.0, W + 0.036, 0.036, W + 0.036)

# 4. Sculpted 4-sided fluted / gadrooned vertical reed frieze (7 crisp vertical reeds per face, y = 0.29..0.44 m!)
b.box(0.0, 0.365, 0.0, W + 0.024, 0.15, W + 0.024)
n_flutes = 7
for i in range(n_flutes):
    t = -0.225 + 0.45 * i / (n_flutes - 1)
    # Front & back reeds
    for side in (-1.0, 1.0):
        b.box(t, 0.365, side * (HW + 0.028), 0.038, 0.142, 0.034)
        # Left & right reeds
        b.box(side * (HW + 0.028), 0.365, t, 0.034, 0.142, 0.038)

# 5. Stepped classical abacus cornice cap flaring cleanly up to G/F beam soffit (y = 0.44..0.58 m)
b.box(0.0, 0.460, 0.0, W + 0.075, 0.044, W + 0.075)
b.box(0.0, 0.505, 0.0, W + 0.130, 0.048, W + 0.130)
b.box(0.0, 0.555, 0.0, W + 0.180, 0.052, W + 0.180)

b.export("LuiSengChunPierCapital", "luiSengChunPierCapital", bevel=0.0, split_angle=0.58)
