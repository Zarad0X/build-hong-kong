"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/goldfish/shop_awning.py -- src/landmarks/goldfish/close/shop-awning.js
Sculpted Hong Kong Goldfish Market corrugated-iron fixed street canopy ('鐵架浪板簷篷')
with trapezoidal corrugated metal roof sheet, front rain-drip gutter fascia, wall ledger bar,
underside welded angle-iron rafter trusses and twin diagonal steel tension rods.
Local coords: origin (0,0,0) at wall header center; u in [-2.05, +2.05], y in [-0.46, +0.28], d in [0, +1.36] outward (+Z).
"""
from math import sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

W = 4.04
PROJ = 1.32
DROP = 0.28
nu = 36
nd = 4
thick = 0.018

# 1. Sloped corrugated galvanized/painted iron canopy sheet (trapezoidal metal corrugations, NO resort beach scallops!)
rows = []
for iu in range(nu + 1):
    fu = iu / nu
    u = -W / 2.0 + W * fu
    # Crisp corrugated iron ridges across canopy width (18 corrugation waves)
    wave = sin(fu * 18.0 * pi)
    rib = 0.016 * (1.0 if wave > 0.25 else (-1.0 if wave < -0.25 else wave * 4.0))
    top_pts = []
    bot_pts = []
    for idp in range(nd + 1):
        fd = idp / nd
        d = 0.02 + (PROJ - 0.02) * fd
        y_top = -DROP * fd + rib
        top_pts.append((u, y_top, d))
        bot_pts.append((u, y_top - thick, d))
    rows.append(b.row(top_pts + bot_pts[::-1]))
b.loft(rows, closed=False, cap_ends=True)

# 2. Folded sheet-metal front rain-gutter lip & side drip flashings (straight gritty HK metal edge!)
b.box(0.0, -DROP - 0.055, PROJ + 0.015, W + 0.04, 0.11, 0.032)
b.box(0.0, -DROP - 0.105, PROJ - 0.030, W + 0.04, 0.022, 0.095)
for s in (-1.0, 1.0):
    ux = s * (W / 2.0 + 0.01)
    # Side angle-iron apron fascia tapering along canopy slope
    side_rows = [
        b.row([
            (ux - 0.012,  0.02, 0.02),
            (ux + 0.012,  0.02, 0.02),
            (ux + 0.012, -0.10, 0.02),
            (ux - 0.012, -0.10, 0.02),
        ]),
        b.row([
            (ux - 0.012, -DROP + 0.01, PROJ + 0.02),
            (ux + 0.012, -DROP + 0.01, PROJ + 0.02),
            (ux + 0.012, -DROP - 0.11, PROJ + 0.02),
            (ux - 0.012, -DROP - 0.11, PROJ + 0.02),
        ]),
    ]
    b.loft(side_rows, closed=False, cap_ends=True)

# 3. Exposed underside Hong Kong welded angle-iron truss frame (clearly visible looking up in 05.jpg & 10.jpg!)
# Wall ledger bar + mid purlin + front tie beam
b.box(0.0, -0.045, 0.035, W + 0.02, 0.055, 0.045)
b.box(0.0, -DROP * 0.50 - 0.045, PROJ * 0.50, W - 0.04, 0.036, 0.036)
b.box(0.0, -DROP - 0.055, PROJ - 0.06, W - 0.02, 0.044, 0.044)

# 4 underside steel rafters + end diagonal knee braces & upper tension stay rods
for u_raf in (-W * 0.48, -W * 0.16, W * 0.16, W * 0.48):
    b.tube((u_raf, -0.045, 0.03), (u_raf, -DROP - 0.045, PROJ - 0.04), 0.020, 0.020, segs=6)
    # Diagonal under-rafter truss strut
    b.tube((u_raf, -0.34, 0.025), (u_raf, -DROP * 0.62 - 0.045, PROJ * 0.62), 0.015, 0.015, segs=6)

for s in (-1.0, 1.0):
    ux = s * (W * 0.46)
    # Upper diagonal steel tie-rod anchoring front edge back up to wall masonry
    b.tube((ux, 0.26, 0.02), (ux, -DROP + 0.01, PROJ - 0.12), 0.012, 0.012, segs=6)
    b.box(ux, 0.26, 0.02, 0.09, 0.09, 0.03)
    b.box(ux, -0.34, 0.02, 0.08, 0.12, 0.03)

b.export("GoldfishShopAwning", "gfShopAwning", bevel=0.0, split_angle=0.58)
