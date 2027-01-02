"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/repulse-bay/verandah_canopy.py -- src/landmarks/repulse-bay/close/verandah-canopy.js
Sculpted Art Nouveau / colonial projecting fan-shaped wrought-iron canopy with bold radiating
13-rib concave underside, semicircular iron backplate hub, double scalloped front fascia rim,
and prominent forward-projecting openwork double C-scroll & S-scroll corbel brackets mounted
cleanly on the FRONT face of The Verandah twin grand staircase piers (verified against 07.jpg).
Origin: front wall-face centerline at lower canopy springline (u=0, y=0, d=0 -> projects +d forward).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Bold projecting elliptical upward-arched fan fascia rim (opens its concave underside to eye-level view!)
#    Wide graceful proportion matching 07.jpg: r_u = 2.82 m, forward projection r_d = 2.60 m, crown arch_h = 0.44 m.
r_u = 2.82
r_d = 2.60
arch_h = 0.44
y_hub = -0.14
segs = 24

outer_pts = []
lower_rim = []
hub_pts = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs
    ca = max(0.0, cos(a))
    u = r_u * sin(a)
    d = r_d * ca
    y = 0.12 + arch_h * (ca ** 0.78)
    outer_pts.append((u, y, d))
    lower_rim.append((u * 0.988, y - 0.17, d * 0.988))
    hub_pts.append((0.48 * sin(a), y_hub + 0.12 * ca, 0.08 + 0.38 * ca))

# Heavy moulded curved outer iron fascia rim + lower valance bar + decorative scalloped valance ties (delicate Art Nouveau profile!)
b.tube_3d(outer_pts, radius=0.064, segs=7, closed=False)
b.tube_3d(lower_rim, radius=0.036, segs=6, closed=False)
for i in range(0, segs + 1, 2):
    u0, y0, d0 = outer_pts[i]
    u1, y1, d1 = lower_rim[i]
    b.tube_3d([(u0, y0, d0), (u1, y1, d1)], radius=0.022, segs=5, closed=False)

# Wall-mounted semicircular iron hub & back transom bar
wall_bar = [
    (r_u * sin(-pi / 2.0 + pi * i / 16), 0.12 + 0.40 * max(0.0, cos(-pi / 2.0 + pi * i / 16)), 0.04)
    for i in range(17)
]
b.tube_3d(wall_bar, radius=0.056, segs=6, closed=False)
b.tube_3d(hub_pts, radius=0.068, segs=6, closed=False)
# Solid dark wrought-iron semicircular hub plaque at rear underside center (07.jpg!)
hub_poly = [(0.46 * sin(-pi / 2.0 + pi * i / 12), 0.04 + 0.36 * max(0.0, cos(-pi / 2.0 + pi * i / 12))) for i in range(13)]
b.prism_ud(hub_poly, y_hub - 0.05, y_hub + 0.07)

# 2. Thirteen BOLD radiating wrought-iron fan ribs sweeping from rear hub out to the projecting front arch rim!
n_ribs = 13
for k in range(n_ribs):
    a = -pi / 2.0 + pi * k / (n_ribs - 1)
    ca = max(0.0, cos(a))
    y_rim = 0.12 + arch_h * (ca ** 0.78)
    rib_path = []
    for s_idx in range(7):
        t = s_idx / 6.0
        u = (0.16 + 0.84 * t) * r_u * sin(a)
        d = (0.12 + 0.88 * t) * r_d * ca
        # Concave upward-sweeping rib profile so all 13 ribs & luminous frosted opal glass panels read boldly from below
        y = y_hub + (y_rim - y_hub) * (t ** 0.86) + 0.05 * sin(pi * t)
        rib_path.append((u, y, d))
    b.tube_3d(rib_path, radius=0.040, segs=6, closed=False)

# Intermediate curved purlin tie-arc at mid-span tying all 13 ribs together
mid_arc = []
for i in range(segs + 1):
    a = -pi / 2.0 + pi * i / segs
    ca = max(0.0, cos(a))
    t = 0.56
    u = (0.16 + 0.84 * t) * r_u * sin(a)
    d = (0.12 + 0.88 * t) * r_d * ca
    y_rim = 0.12 + arch_h * (ca ** 0.78)
    y = y_hub + (y_rim - y_hub) * (t ** 0.86) + 0.05 * sin(pi * t)
    mid_arc.append((u, y, d))
b.tube_3d(mid_arc, radius=0.036, segs=5, closed=False)

# 3. Pair of PROMINENT forward-projecting Art Nouveau openwork wrought-iron scrollwork corbel brackets (07.jpg!)
#    Mounted cleanly on the stair-facing inner edges of the twin staircase piers (u = +-1.74, matching 07.jpg!)
#    so both inner brackets stand in dramatic crisp openwork silhouette against the sunlit cream stucco piers!
for side in (-1.0, 1.0):
    u_br = side * 1.74
    # Heavy vertical wall-face mounting backstrap + top horizontal return tie beam supporting canopy side edge
    b.box(u_br, -0.84, 0.06, 0.12, 1.98, 0.13)
    b.box(u_br, 0.10, 0.96, 0.11, 0.12, 1.88)
    # Side canopy support struts tying top of bracket outward to canopy rim
    b.tube_3d([(u_br, 0.10, 0.25), (side * r_u, 0.12, 0.08)], radius=0.050, segs=5, closed=False)
    b.tube_3d([(u_br, 0.10, 1.24), (side * (r_u * 0.88), 0.27, 1.24)], radius=0.050, segs=5, closed=False)
    # Bold sweeping concave main cantilever bracket arch projecting +1.96 m forward!
    strut = [
        (u_br, -1.80, 0.09),
        (u_br - side * 0.02, -1.22, 0.44),
        (u_br - side * 0.04, -0.62, 0.90),
        (u_br - side * 0.02, -0.15, 1.44),
        (u_br,  0.10, 1.96),
    ]
    b.tube_3d(strut, radius=0.056, segs=6, closed=False)
    # Secondary inner parallel flange rib tracing the concave sweep (gives authentic forged-iron bracket depth!)
    strut_in = [
        (u_br, -1.56, 0.10),
        (u_br, -1.04, 0.38),
        (u_br, -0.52, 0.74),
        (u_br, -0.12, 1.22),
        (u_br,  0.08, 1.70),
    ]
    b.tube_3d(strut_in, radius=0.032, segs=5, closed=False)
    # Large upper Art Nouveau C-scroll volute filling upper spandrel (boldly visible below canopy rim!)
    scroll1 = []
    for j in range(13):
        ang = 0.15 + 2.1 * pi * j / 12.0
        rr = 0.42 * (1.0 - 0.58 * j / 12.0)
        scroll1.append((u_br - side * 0.03 * sin(ang), -0.34 + rr * sin(ang), 0.58 + rr * cos(ang)))
    b.tube_3d(scroll1, radius=0.038, segs=5, closed=False)
    # Forward outer spiral scroll near canopy front lip
    scroll_f = []
    for j in range(11):
        ang = -0.25 + 1.95 * pi * j / 10.0
        rr = 0.30 * (1.0 - 0.55 * j / 10.0)
        scroll_f.append((u_br - side * 0.02 * sin(ang), -0.10 + rr * sin(ang), 1.28 + rr * cos(ang)))
    b.tube_3d(scroll_f, radius=0.034, segs=5, closed=False)
    # Middle reverse S-scroll linking upper and lower volutes
    scroll2 = []
    for j in range(11):
        ang = pi + 1.85 * pi * j / 10.0
        rr = 0.29 * (1.0 - 0.52 * j / 10.0)
        scroll2.append((u_br - side * 0.02 * sin(ang), -0.88 + rr * sin(ang), 0.40 + rr * cos(ang)))
    b.tube_3d(scroll2, radius=0.034, segs=5, closed=False)
    # Lower teardrop scroll & terminal volute curl near pier base
    scroll3 = []
    for j in range(9):
        ang = 0.4 + 1.75 * pi * j / 8.0
        rr = 0.19 * (1.0 - 0.50 * j / 8.0)
        scroll3.append((u_br, -1.38 + rr * sin(ang), 0.24 + rr * cos(ang)))
    b.tube_3d(scroll3, radius=0.030, segs=5, closed=False)

b.export("RepulseBayVerandahCanopy", "rbVerandahCanopy", bevel=0.0, split_angle=0.62)
