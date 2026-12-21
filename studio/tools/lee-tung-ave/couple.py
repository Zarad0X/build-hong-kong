"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lee-tung-ave/couple.py -- src/landmarks/lee-tung-ave/close/couple.js
Lee Tung Avenue permanent ceramic public art sculpture 'Joyous Encounter' (喜相逢)
by Hong Kong ceramic sculptor Rosanna Li Wei-han (李慧嫻): plump joyful wedding couple
in traditional Chinese wedding attire honoring 'Wedding Card Street' (囍帖街).
Evidenced by 05_sculpture.jpg, 06_2023_01.jpg, 07_2023_12.jpg.
Local coords: origin at ground center between groom (u=-0.44) and bride (u=+0.44), height 1.58 m, facing +Z.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from meshkit import MeshKit

k = MeshKit()

# Subtle rounded stone display plinth pad beneath the pair (0.00 .. 0.055 m)
k.lathe([(0.00, 0.72), (0.045, 0.70), (0.055, 0.66)], u0=0.0, d0=0.0, segs=20, sx=1.22, sz=0.68)

# =====================================================================
# 1. GROOM (left, u = -0.44 m, height 1.58 m — plump Mandarin robe & trousers)
# =====================================================================
gx = -0.44
for lx in (gx - 0.13, gx + 0.13):
    k.lathe([
        (0.05, 0.115),
        (0.11, 0.125),
        (0.16, 0.105),
        (0.45, 0.115),
        (0.64, 0.135),
    ], u0=lx, d0=0.02, segs=12, sx=0.95, sz=1.25)

k.lathe([
    (0.54, 0.24),
    (0.68, 0.30),
    (0.86, 0.33),
    (1.04, 0.32),
    (1.16, 0.25),
    (1.23, 0.13),
    (1.27, 0.11),
], u0=gx, d0=0.0, segs=16, sx=1.18, sz=0.92)

for side in (-1.0, 1.0):
    arm = [
        (gx + side * 0.29, 1.10, 0.00),
        (gx + side * 0.34, 0.94, 0.10),
        (gx + side * 0.24, 0.80, 0.24),
        (gx + side * 0.07, 0.79, 0.29),
    ]
    k.tube_path(arm, [0.115, 0.110, 0.095, 0.075], segs=10)

# Smoothly rounded oval ceramic head (y = 1.25 .. 1.54 m) + compact rounded topknot tuft (1.53 .. 1.58 m)
k.lathe([
    (1.25, 0.095),
    (1.30, 0.130),
    (1.38, 0.148),
    (1.45, 0.138),
    (1.50, 0.106),
    (1.535, 0.058),
    (1.545, 0.018),
], u0=gx, d0=0.02, segs=16, sx=0.98, sz=1.02)
# Compact dark hair crest tuft on top of rounded head (matching 05_sculpture.jpg!)
k.lathe([
    (1.525, 0.052),
    (1.555, 0.056),
    (1.578, 0.036),
    (1.585, 0.012),
], u0=gx, d0=0.01, segs=12, sx=0.88, sz=1.15)

# =====================================================================
# 2. BRIDE (right, u = +0.44 m, height 1.51 m — flared Chinese wedding kwa gown)
# =====================================================================
bx = 0.44
k.lathe([
    (0.05, 0.35),
    (0.16, 0.33),
    (0.38, 0.29),
    (0.60, 0.27),
    (0.78, 0.31),
    (0.96, 0.30),
    (1.10, 0.22),
    (1.17, 0.12),
    (1.21, 0.10),
], u0=bx, d0=0.0, segs=16, sx=1.12, sz=0.95)

for side in (-1.0, 1.0):
    arm = [
        (bx + side * 0.26, 1.03, 0.00),
        (bx + side * 0.32, 0.89, 0.10),
        (bx + side * 0.22, 0.76, 0.23),
        (bx + side * 0.06, 0.75, 0.28),
    ]
    k.tube_path(arm, [0.105, 0.100, 0.088, 0.070], segs=10)

# Smoothly rounded oval ceramic head (y = 1.19 .. 1.47 m) + rounded traditional hair bun (1.45 .. 1.51 m)
k.lathe([
    (1.19, 0.088),
    (1.24, 0.124),
    (1.32, 0.138),
    (1.39, 0.128),
    (1.44, 0.098),
    (1.468, 0.052),
    (1.476, 0.016),
], u0=bx, d0=0.02, segs=16, sx=0.98, sz=1.02)
# Rounded braided hair bun on crown (matching 05_sculpture.jpg!)
k.lathe([
    (1.445, 0.068),
    (1.480, 0.072),
    (1.504, 0.048),
    (1.512, 0.016),
], u0=bx, d0=-0.01, segs=12, sx=1.05, sz=0.95)

k.export("LtaCouple", "ltaCouple", bevel=0.0, split_angle=0.78)
