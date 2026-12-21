"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/gate_pier_cap.py -- src/landmarks/man-mo-temple/close/gate-pier-cap.js
Sculpted pyramidal green-glazed ceramic barrel-tile roof cap & lotus-bottle finial
crowning the four monumental forecourt entrance piers along Hollywood Road.
Ref: 05_facade_2025.jpg, 02_facade_2022_01.jpg.
Local coords: origin at pier cornice seat (y = 0), u/d centered in [-0.56..+0.56], total height ~1.02 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

# 1. Stepped moulded cornice seat beneath the tiled hip roof
c.box(0.0, 0.04, 0.0, 0.90, 0.08, 0.90)
c.box(0.0, 0.11, 0.0, 1.00, 0.07, 1.00)

# 2. Gently concave 4-slope pyramidal hip roof body (curved Lingnan roof profile)
Y0, Y1 = 0.14, 0.56
W0, W1 = 0.54, 0.14
N_LAYERS = 7
rows = []
for i in range(N_LAYERS + 1):
    t = i / N_LAYERS
    # Concave sweep: steeper near apex, flaring gracefully toward eaves
    y = Y0 + (Y1 - Y0) * (t ** 0.85)
    hw = W0 + (W1 - W0) * (t ** 0.72)
    rows.append(c.row([
        (-hw, y, -hw),
        (hw, y, -hw),
        (hw, y, hw),
        (-hw, y, hw),
    ]))
c.loft(rows, closed=False, cap_ends=True)

# 3. Four upturned diagonal hip ridges with circular end medallions
for sx in (-1, 1):
    for sz in (-1, 1):
        pts = []
        rads = []
        for k in range(8):
            t = k / 7
            u = sx * (W1 * 0.95 + (W0 + 0.04 - W1 * 0.95) * t)
            d = sz * (W1 * 0.95 + (W0 + 0.04 - W1 * 0.95) * t)
            # Swept concave ridge + slight upward curl right at eaves corner
            y = Y1 + 0.035 - (Y1 - Y0) * (t ** 1.18) + (0.045 if t > 0.85 else 0.0) * ((t - 0.85) / 0.15) ** 2
            pts.append((u, y, d))
            rads.append(0.036 + 0.012 * t)
        c.tube_path(pts, rads, segs=8, cap_ends=True)

# 4. Individual ribbed barrel-tile flutes & circular drip-end medallions (瓦當) on all 4 slopes
# 5 barrel tiles per slope face
TILE_OFFS = [-0.34, -0.17, 0.0, 0.17, 0.34]
for face_idx in range(4):
    ang = face_idx * pi / 2
    ca, sa = cos(ang), sin(ang)

    def rot_pt(lu, ly, ld):
        return (lu * ca - ld * sa, ly, lu * sa + ld * ca)

    for toff in TILE_OFFS:
        # Tile runs from near ridge down to eaves
        t_start = min(0.75, abs(toff) / W0 * 0.85 + 0.06)
        pts = []
        for k in range(6):
            frac = k / 5
            s = t_start + (1.0 - t_start) * frac
            ld = W1 + (W0 + 0.025 - W1) * s
            lu = toff * (0.28 + 0.72 * s) if abs(toff) > 0.01 else 0.0
            ly = Y1 + 0.02 - (Y1 - Y0) * (s ** 1.12)
            pts.append(rot_pt(lu, ly, ld))
        c.tube_path(pts, 0.038, segs=7, cap_ends=True)
        # Circular drip-end medallion (瓦當) at eaves tip
        tip_u, tip_y, tip_d = pts[-1]
        c.ellipsoid(tip_u, tip_y - 0.01, tip_d, 0.042, 0.042, 0.042, segs=8, rings=5)

# 5. Lathe-turned green glazed ceramic lotus-pedestal & bottle finial (寶瓶)
finial_profile = [
    (0.55, 0.155),
    (0.58, 0.165),
    (0.62, 0.135),
    (0.66, 0.145),
    (0.71, 0.118),
    (0.78, 0.105),
    (0.86, 0.098),
    (0.94, 0.095),
    (0.98, 0.088),
    (1.01, 0.060),
    (1.03, 0.012),
]
c.lathe(finial_profile, u0=0.0, d0=0.0, segs=18)

c.export("GatePierCap", "manMoGatePierCap", bevel=0.0, split_angle=0.58)
