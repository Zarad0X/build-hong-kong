"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/wave_wing_fin.py -- src/landmarks/repulse-bay/close/wave-wing-fin.js
Sculpted cantilevered horizontal tapered wing-fin characteristic of the outer East edge
of Nicholson Tower and the sweeping West prow of De Ricou Tower (The Repulse Bay, 1989).
Verified against 2016 Ank Kumar 05 & 2024 drone photos:
  - Origin at facade wall junction (u=0, y=0, d=0).
  - Sweeps outward along +u by 3.60 m, tapering sharply in both plan depth (+d) and vertical
    thickness (y) into an aerodynamic razor-tip balcony slab & curved fascia ribbon.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# Loft 10 stations from wall root (u = -0.35 m) out to sharp cantilevered tip (u = +3.65 m)
# Depth in d spans from back wall d=-4.6 m to sweeping forward balcony prow d=+2.2 m at root,
# tapering smoothly to a crisp nautical bow point at u=+3.65 m!
stations = [
    # (u, d_back, d_front, y_bot, y_top)
    (-0.35, -4.60, 1.95, -0.44, 0.08),
    (0.00,  -4.60, 2.05, -0.44, 0.08),
    (0.65,  -4.45, 2.00, -0.42, 0.08),
    (1.30,  -4.10, 1.82, -0.38, 0.07),
    (1.95,  -3.55, 1.52, -0.34, 0.06),
    (2.55,  -2.80, 1.12, -0.29, 0.05),
    (3.05,  -1.95, 0.68, -0.24, 0.04),
    (3.42,  -1.15, 0.28, -0.19, 0.03),
    (3.65,  -0.55, 0.02, -0.14, 0.02),
]

rows = []
for u, db, df, yb, yt in stations:
    # Subtle bevelled nautical section with crisp nose fascia and recessed soffit drip
    mid_y = (yb + yt) * 0.5
    rows.append(b.row([
        (u, yb, db),
        (u, yb, df - 0.12),
        (u, mid_y - 0.02, df),
        (u, yt, df - 0.08),
        (u, yt, db),
    ]))
b.loft(rows, closed=False, cap_ends=True)

# Perimeter white balcony handrail frame along the outer curved edge (y = 0.08..1.05 m)
rail_pts = [(u, 1.05, df - 0.16) for u, db, df, yb, yt in stations[1:7]]
b.tube_3d(rail_pts, radius=0.04, segs=8, closed=False)
for u, db, df, yb, yt in stations[1:7:2]:
    b.box(u, 0.56, df - 0.16, 0.05, 0.96, 0.05)

b.export("RepulseBayWaveWingFin", "rbWaveWingFin", bevel=0.012, split_angle=0.55)
