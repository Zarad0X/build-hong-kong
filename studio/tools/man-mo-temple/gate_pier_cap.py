"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/gate_pier_cap.py -- src/landmarks/man-mo-temple/close/gate-pier-cap.js
Sculpted low-pitched four-slope weathered grass-green ceramic barrel-tile roof cap,
3-tier projecting stepped roughcast white plaster cornice mouldings, exposed white
lime-plaster eaves bedding fillet & drip-tile mortar mouths (白灰批盪瓦口), and
flat-topped cylindrical green ceramic finial (寶頂) crowning the four monumental
forecourt entrance piers along Hollywood Road.
UV-mapped in 3 zones (cols=3, rows=1):
  col 0 = weathered warm off-white stepped cornice plaster
  col 1 = lighter weathered grass-green ceramic barrel tiles, hip ridges & cylindrical finial
  col 2 = bright weathered white lime-plaster bedding cove & drip-tile eaves mouths (瓦口白灰)
Ref: 25_manmo_2025_09.jpg (2025-09-06), 25.jpg & 26.jpg (2020-03-02), 04.jpg (2026-06-13).
Local coords: origin at top of pier shaft (y = 0), cornice overhangs to ±0.69 m, total height ~0.84 m.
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
    c.set_uv_zone(0, 0, cols=3, rows=1, pad=0.04)

def z_green():
    c.set_uv_zone(1, 0, cols=3, rows=1, pad=0.04)

def z_lime():
    c.set_uv_zone(2, 0, cols=3, rows=1, pad=0.04)


# 1. Prominent projecting 3-stepped roughcast off-white plaster cornice mouldings (ref 25_manmo_2025_09.jpg, 25.jpg, 26.jpg!)
z_plaster()
c.box(0.0, 0.030, 0.0, 1.00, 0.060, 1.00)  # Lower frieze transition band
c.box(0.0, 0.092, 0.0, 1.14, 0.064, 1.14)  # Middle stepped moulding
c.box(0.0, 0.160, 0.0, 1.30, 0.072, 1.30)  # Prominent projecting crown cornice lip
c.box(0.0, 0.208, 0.0, 1.36, 0.028, 1.36)  # Thin crisp top drip-edge fillet

# 2. Exposed bright white lime-plaster bedding fillet directly beneath green barrel-tile eaves (ref 25.jpg & 26.jpg!)
z_lime()
c.box(0.0, 0.236, 0.0, 1.24, 0.044, 1.24)

# 3. Low, gentle-pitched concave 4-slope pyramidal lighter grass-green tiled hip roof body (y = 0.24 .. 0.51)
z_green()
Y0, Y1 = 0.235, 0.505
W0, W1 = 0.63, 0.16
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

# 4. Four gently upturned diagonal hip ridges with rounded circular corner end-caps
for sx in (-1, 1):
    for sz in (-1, 1):
        pts = []
        rads = []
        for k in range(7):
            t = k / 6
            u = sx * (W1 * 0.94 + (W0 + 0.055 - W1 * 0.94) * t)
            d = sz * (W1 * 0.94 + (W0 + 0.055 - W1 * 0.94) * t)
            y = Y1 + 0.025 - (Y1 - Y0) * (t ** 1.15) + (0.040 if t > 0.80 else 0.0) * ((t - 0.80) / 0.20) ** 2
            pts.append((u, y, d))
            rads.append(0.040 + 0.014 * t)
        c.tube_path(pts, rads, segs=7, cap_ends=True)

# 5. Individual grass-green barrel-tile flutes + circular drip-end medallions (瓦當) +
#    UNMISTAKABLE WHITE LIME-PLASTER EAVES MOUTHS (瓦口白灰) between & beneath every barrel tile on all 4 slopes!
TILE_OFFS = [-0.42, -0.21, 0.0, 0.21, 0.42]
LIME_OFFS = [-0.52, -0.315, -0.105, 0.105, 0.315, 0.52]
for face_idx in range(4):
    ang = face_idx * pi / 2
    ca, sa = cos(ang), sin(ang)

    def rot_pt(lu, ly, ld):
        return (lu * ca - ld * sa, ly, lu * sa + ld * ca)

    z_green()
    for toff in TILE_OFFS:
        t_start = min(0.74, abs(toff) / W0 * 0.82 + 0.06)
        pts = []
        for k in range(5):
            frac = k / 4
            s = t_start + (1.0 - t_start) * frac
            ld = W1 + (W0 + 0.042 - W1) * s
            lu = toff * (0.28 + 0.72 * s) if abs(toff) > 0.01 else 0.0
            ly = Y1 + 0.015 - (Y1 - Y0) * (s ** 1.10)
            pts.append(rot_pt(lu, ly, ld))
        c.tube_path(pts, 0.046, segs=6, cap_ends=True)
        # Circular embossed green drip-end medallion (瓦當) at eaves tip
        tip_u, tip_y, tip_d = pts[-1]
        c.ellipsoid(tip_u, tip_y - 0.006, tip_d, 0.052, 0.052, 0.052, segs=7, rings=4)

    # Bright white lime-plaster bedding mouths & scalloped underside cove right along eaves (ref 25.jpg & 26.jpg!)
    z_lime()
    for loff in LIME_OFFS:
        mu, my, md = rot_pt(loff, Y0 + 0.012, W0 + 0.032)
        c.ellipsoid(mu, my, md, 0.042, 0.032, 0.038, segs=6, rings=3)
    # Recessed white lime center disc inside each circular 瓦當 drip-tile ring (visible as bright pale rings in 25.jpg!)
    for toff in TILE_OFFS:
        cu, cy, cd = rot_pt(toff, Y0 + 0.002, W0 + 0.088)
        c.ellipsoid(cu, cy, cd, 0.026, 0.026, 0.014, segs=6, rings=3)

# 6. Authentic flat-topped cylindrical weathered grass-green ceramic finial (平頂圓筒綠釉寶頂, ref 25.jpg, 26.jpg!)
z_green()
finial_profile = [
    (0.49, 0.175),
    (0.53, 0.185),
    (0.56, 0.145),
    (0.60, 0.132),
    (0.66, 0.124),
    (0.74, 0.120),
    (0.79, 0.118),
    (0.81, 0.106),
    (0.815, 0.012),
]
c.lathe(finial_profile, u0=0.0, d0=0.0, segs=16)

c.export("GatePierCap", "manMoGatePierCap", bevel=0.0, split_angle=0.58, uv=True)
