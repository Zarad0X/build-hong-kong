"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/chun-yeung-st/sign_truss.py -- src/landmarks/chun-yeung-st/close/sign-truss.js
Sculpted Hong Kong projecting signboard cantilevered steel truss & decorative scrollwork bracket
(verified supporting 鈔坑同鄉會, 雙喜粉麵廠, 富麗華髮型, 名豐大藥房, M1 Hotel & 榮華押
in 01_sign_cys.jpg, 03_tram_140.jpg, 06_cys_2023.jpg & 16_terminus_2023_1.jpg):
wall anchor backplates, cantilevered top/bottom steel outrigger arms, diagonal X-bracing,
upper diagonal tension stay rod, and decorative wrought-iron scrolled lower corbel bracket.
Local coords: wall plane at d = 0, projection outward along +d (d in [0, 2.22 m]), sign height y in [-0.58, +0.58].
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

PROJ = 2.20
H_HALF = 0.56
THICK_U = 0.12  # half-width between twin steel framing rails cradling the lightbox

# 1. Wall anchor mounting steel backplates & bolt bosses
for y_plate in (-H_HALF, H_HALF, H_HALF + 0.72):
    b.box(0.0, y_plate, 0.025, 0.34, 0.22, 0.045)

# 2. Twin cantilevered top & bottom steel frame outriggers + end tie verticals
for su in (-1.0, 1.0):
    uu = su * THICK_U
    # Upper & lower horizontal cantilever rails
    b.tube((uu, H_HALF, 0.02), (uu, H_HALF, PROJ), 0.022, 0.020, segs=6)
    b.tube((uu, -H_HALF, 0.02), (uu, -H_HALF, PROJ), 0.022, 0.020, segs=6)
    # Vertical perimeter frame posts
    for d_post in (0.16, PROJ):
        b.tube((uu, -H_HALF, d_post), (uu, H_HALF, d_post), 0.020, 0.020, segs=6)
    # Upper diagonal tension stay rod from high wall anchor to outer top corner!
    b.tube((uu * 0.7, H_HALF + 0.72, 0.03), (uu, H_HALF + 0.01, PROJ * 0.88), 0.014, 0.014, segs=6)
    # Secondary inner tension brace
    b.tube((uu * 0.7, H_HALF + 0.72, 0.03), (uu, H_HALF + 0.01, PROJ * 0.42), 0.012, 0.012, segs=6)

# 3. Cross-ties & top horizontal spreader bars linking left/right rails
for d_tie in (0.20, PROJ * 0.52, PROJ):
    b.tube((-THICK_U, H_HALF, d_tie), (THICK_U, H_HALF, d_tie), 0.018, 0.018, segs=6)
    b.tube((-THICK_U, -H_HALF, d_tie), (THICK_U, -H_HALF, d_tie), 0.018, 0.018, segs=6)

# 4. Sculpted wrought-iron decorative lower S-scroll corbel brace (classic HK vintage street sign bracket!)
scroll_pts = []
for i in range(15):
    t = i / 14.0
    d = 0.04 + (PROJ * 0.62) * t
    y = -H_HALF - 0.54 * (1.0 - t) ** 1.35 + 0.09 * sin(t * 2.0 * pi)
    scroll_pts.append((0.0, y, d))
b.poly_tube(scroll_pts, 0.016, segs=6, cap=True)
# Inner decorative volute curl tucked under the corbel
curl_pts = []
for i in range(11):
    a = -0.4 + 1.65 * pi * i / 10.0
    rad = 0.14 * (1.0 - 0.45 * i / 10.0)
    curl_pts.append((0.0, -H_HALF - 0.22 + rad * sin(a), 0.34 + rad * cos(a)))
b.poly_tube(curl_pts, 0.012, segs=5, cap=True)

b.export("ChunYeungSignTruss", "cySignTruss", bevel=0.0, split_angle=0.65)
