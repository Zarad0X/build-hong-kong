"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/incense_burner.py -- src/landmarks/man-mo-temple/close/incense-burner.js
Sculpted Qing Dynasty ceremonial antique bronze tripod cauldron incense burner (清代三足獅耳銅香爐):
- Carved dark stand with three cabriole beast legs & stretcher ring
- Broad squat bulbous cauldron belly with tiered waist collar & wide rolled lip
- Recessed pale grey incense ash bed inside bowl (UV zone 1 = ash, UV zone 0 = oxidized antique bronze)
- Sculpted taotie / lion-head relief masks flanking belly sides (NO smooth balls!)
- Delicate ornate twin carved dragon-pillar upright incense bridge posts (ref 13.jpg & 14.jpg)
Local coords: origin at floor base (y = 0), total height ~1.62 m, cauldron diameter ~0.86 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# UV zones (2 cols x 1 row): col 0 = oxidized antique bronze patina, col 1 = pale incense ash bed
def z_bronze():
    c.set_uv_zone(0, 0, cols=2, rows=1, pad=0.04)

def z_ash():
    c.set_uv_zone(1, 0, cols=2, rows=1, pad=0.04)


z_bronze()

# 1. Carved dark tripod stand with moulded collar apron & three cabriole beast legs (y = 0.0 .. 0.56)
for k in range(3):
    ang = pi / 6 + 2 * pi * k / 3
    ca, sa = cos(ang), sin(ang)
    leg_pts = [
        (0.35 * ca, 0.02, 0.35 * sa),
        (0.31 * ca, 0.16, 0.31 * sa),
        (0.32 * ca, 0.36, 0.32 * sa),
        (0.37 * ca, 0.52, 0.37 * sa),
        (0.33 * ca, 0.60, 0.33 * sa),
    ]
    c.tube_path(leg_pts, [0.042, 0.034, 0.036, 0.048, 0.042], segs=7, cap_ends=True)
    # Carved claw foot resting on floor
    c.ellipsoid(0.35 * ca, 0.028, 0.35 * sa, 0.055, 0.030, 0.055, segs=7, rings=4)
    # Cross stretcher bracing
    c.tube_path([(0.32 * ca, 0.22, 0.32 * sa), (0.0, 0.22, 0.0)], 0.022, segs=6, cap_ends=True)

# 2. Broad, stately Qing bulbous cauldron body & stepped pedestal ring (y = 0.54 .. 1.18, ref 13.jpg & 14.jpg!)
cauldron_prof = [
    (0.54, 0.36),
    (0.60, 0.40),
    (0.66, 0.37),
    (0.70, 0.32),
    (0.75, 0.35),
    (0.80, 0.31),
    (0.86, 0.39),
    (0.95, 0.45),
    (1.03, 0.44),
    (1.10, 0.37),
    (1.15, 0.41),
    (1.18, 0.42),
    (1.18, 0.35),
    (1.10, 0.33),
]
c.lathe(cauldron_prof, u0=0.0, d0=0.0, segs=22)

# Moulded relief collar ribs around cauldron waist
for y_rib, r_rib in [(0.74, 0.36), (0.85, 0.40), (1.12, 0.39)]:
    c.lathe([(y_rib - 0.015, r_rib - 0.01), (y_rib, r_rib + 0.012), (y_rib + 0.015, r_rib - 0.01)], segs=20)

# 3. Sculpted Taotie / Lion-Head Relief Ears (獸面獅耳, ref 13.jpg & 14.jpg — flat-moulded carved masks, NOT round balls!)
for s in (-1, 1):
    # Carved lion-mask forehead, cheekbones & wide snout hugging the curved cauldron belly
    c.ellipsoid(s * 0.43, 0.99, 0.0, 0.068, 0.115, 0.135, segs=8, rings=5)
    c.ellipsoid(s * 0.46, 0.96, 0.0, 0.055, 0.065, 0.092, segs=7, rings=4)
    # Brow ridges & ears framing the mask
    for dz in (-1, 1):
        c.ellipsoid(s * 0.44, 1.05, dz * 0.085, 0.038, 0.038, 0.044, segs=6, rings=3)
    # Hanging bronze ring handle clenched in lion jaws
    ring_pts = [
        (s * 0.47, 0.94, -0.055),
        (s * 0.50, 0.87, -0.048),
        (s * 0.50, 0.83, 0.0),
        (s * 0.50, 0.87, 0.048),
        (s * 0.47, 0.94, 0.055),
    ]
    c.tube_path(ring_pts, 0.020, segs=6, cap_ends=True)

# 4. Ornate Carved Twin Dragon-Pillar Upright Incense Bridge (雕花雙龍立耳, ref 13.jpg & 14.jpg)
for s in (-1, 1):
    # Slender carved dragon column with curled dragon brackets & small lion finial atop
    post_pts = [
        (s * 0.21, 1.15, 0.0),
        (s * 0.22, 1.32, 0.01),
        (s * 0.20, 1.48, -0.01),
        (s * 0.21, 1.62, 0.0),
    ]
    c.tube_path(post_pts, [0.024, 0.020, 0.019, 0.018], segs=6, cap_ends=True)
    # Curled dragon relief fins clinging to each upright post
    for fy in (1.28, 1.44):
        c.ellipsoid(s * 0.25, fy, 0.0, 0.042, 0.055, 0.024, segs=6, rings=3)
    # Miniature sculpted lion finial atop post
    c.ellipsoid(s * 0.21, 1.66, 0.0, 0.030, 0.042, 0.030, segs=6, rings=4)
# Ornate scrolled cross-bridge bars (curved rather than plain ladder rungs!)
c.tube_path([(-0.21, 1.44, 0.0), (0.0, 1.47, 0.0), (0.21, 1.44, 0.0)], 0.013, segs=5)
c.tube_path([(-0.21, 1.56, 0.0), (0.0, 1.59, 0.0), (0.21, 1.56, 0.0)], 0.014, segs=5)

# 5. Recessed Pale Incense Ash Mound filling the cauldron bowl (UV zone 1 = ash bed!)
z_ash()
ash_prof = [
    (1.11, 0.345),
    (1.135, 0.26),
    (1.152, 0.14),
    (1.160, 0.015),
]
c.lathe(ash_prof, u0=0.0, d0=0.0, segs=16)

c.export("IncenseBurner", "manMoIncenseBurner", bevel=0.0, split_angle=0.60, uv=True)
