"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/gate_pier_cap.py -- src/landmarks/man-mo-temple/close/gate-pier-cap.js
Sculpted low-pitched four-slope green-glazed ceramic barrel-tile roof cap, projecting stepped
white plaster cornice mouldings & flat-topped cylindrical green ceramic finial (寶頂) crowning
the four monumental forecourt entrance piers along Hollywood Road.
UV-mapped in 2 zones: col 0 = weathered white stepped cornice plaster, col 1 = aged dark blue-green
ceramic barrel tiles & cylindrical finial.
Ref: 04.jpg (2026-06-13), 25.jpg & 26.jpg (2020-03-02).
Local coords: origin at top of pier shaft (y = 0), cornice overhangs to ±0.66 m, total height ~0.82 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

def z_plaster():
    c.set_uv_zone(0, 0, cols=2, rows=1, pad=0.04)

def z_green():
    c.set_uv_zone(1, 0, cols=2, rows=1, pad=0.04)


# 1. Prominent projecting 3-stepped white plaster cornice mouldings (ref 04.jpg, 25.jpg, 26.jpg!)
z_plaster()
c.box(0.0, 0.035, 0.0, 1.00, 0.07, 1.00)
c.box(0.0, 0.105, 0.0, 1.14, 0.07, 1.14)
c.box(0.0, 0.175, 0.0, 1.28, 0.075, 1.28)

# 2. Low, gentle-pitched concave 4-slope pyramidal green tiled hip roof body (y = 0.20 .. 0.48)
z_green()
Y0, Y1 = 0.205, 0.485
W0, W1 = 0.62, 0.16
N_LAYERS = 6
rows = []
for i in range(N_LAYERS + 1):
    t = i / N_LAYERS
    y = Y0 + (Y1 - Y0) * (t ** 0.88)
    hw = W0 + (W1 - W0) * (t ** 0.78)
    rows.append(c.row([
        (-hw, y, -hw),
        (hw, y, -hw),
        (hw, y, hw),
        (-hw, y, hw),
    ]))
c.loft(rows, closed=False, cap_ends=True)

# 3. Four gently upturned diagonal hip ridges with rounded circular corner end-caps
for sx in (-1, 1):
    for sz in (-1, 1):
        pts = []
        rads = []
        for k in range(7):
            t = k / 6
            u = sx * (W1 * 0.94 + (W0 + 0.05 - W1 * 0.94) * t)
            d = sz * (W1 * 0.94 + (W0 + 0.05 - W1 * 0.94) * t)
            y = Y1 + 0.025 - (Y1 - Y0) * (t ** 1.15) + (0.035 if t > 0.82 else 0.0) * ((t - 0.82) / 0.18) ** 2
            pts.append((u, y, d))
            rads.append(0.038 + 0.012 * t)
        c.tube_path(pts, rads, segs=7, cap_ends=True)

# 4. Individual green glazed barrel-tile flutes & circular flat drip-end medallions (瓦當) on all 4 slopes
TILE_OFFS = [-0.40, -0.20, 0.0, 0.20, 0.40]
for face_idx in range(4):
    ang = face_idx * pi / 2
    ca, sa = cos(ang), sin(ang)

    def rot_pt(lu, ly, ld):
        return (lu * ca - ld * sa, ly, lu * sa + ld * ca)

    for toff in TILE_OFFS:
        t_start = min(0.74, abs(toff) / W0 * 0.82 + 0.06)
        pts = []
        for k in range(5):
            frac = k / 4
            s = t_start + (1.0 - t_start) * frac
            ld = W1 + (W0 + 0.035 - W1) * s
            lu = toff * (0.28 + 0.72 * s) if abs(toff) > 0.01 else 0.0
            ly = Y1 + 0.015 - (Y1 - Y0) * (s ** 1.10)
            pts.append(rot_pt(lu, ly, ld))
        c.tube_path(pts, 0.044, segs=6, cap_ends=True)
        # Circular embossed drip-end medallion (瓦當) at eaves tip
        tip_u, tip_y, tip_d = pts[-1]
        c.ellipsoid(tip_u, tip_y - 0.008, tip_d, 0.048, 0.048, 0.048, segs=7, rings=4)

# 5. Authentic flat-topped cylindrical green glazed ceramic finial (平頂圓筒綠釉寶頂, ref 04.jpg, 25.jpg, 26.jpg!)
finial_profile = [
    (0.47, 0.175),
    (0.51, 0.185),
    (0.54, 0.145),
    (0.58, 0.130),
    (0.64, 0.122),
    (0.72, 0.118),
    (0.77, 0.116),
    (0.79, 0.105),
    (0.795, 0.012),
]
c.lathe(finial_profile, u0=0.0, d0=0.0, segs=16)

c.export("GatePierCap", "manMoGatePierCap", bevel=0.0, split_angle=0.58, uv=True)
