"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/cylinder_crown.py -- src/landmarks/lai-tak-tsuen/close/cylinder-crown.js
Sculpted open-sky 72-fin crenellated vertical concrete louver crown & central atrium oculus
coping ring for Lai Kit Lau (勵潔樓) & Tak Chuen Lau (德全樓), Lai Tak Tsuen, Tai Hang.
Verified in HK Tai Hang Lai Tak Tsuen Road Bus Terminus view January 2021 SSG.jpg, 02.jpg & 22.jpg:
tall freestanding vertical concrete fins rising cleanly above a low pale roof curb with open sky gaps.
Local coords: origin at cylinder center at roof deck level (y=0), outer R=13.34..13.84 m,
inner oculus R=4.44..4.82 m, crown height y=-0.26..+2.52 m.
"""
import sys

sys.dont_write_bytecode = True

from math import pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Slim lower molded cornice fascia ring at roof deck edge (y=-0.26..+0.36 m)
b.sweep_arc([
    (13.26, -0.26),
    (13.78, -0.26),
    (13.84, -0.14),
    (13.84, 0.30),
    (13.70, 0.38),
    (13.26, 0.38),
], 0.0, 2.0 * pi, segs=48, closed=True)

# 2. Low recessed inner roof curb (y=0.0..0.52 m) — kept low so open sky shines cleanly between all 72 fins!
b.sweep_arc([
    (13.08, 0.00),
    (13.34, 0.00),
    (13.34, 0.52),
    (13.08, 0.52),
], 0.0, 2.0 * pi, segs=48, closed=True)

# 3. 72 tall freestanding open-sky vertical concrete comb fins around full 360 deg crown (04.jpg, 02.jpg, 22.jpg!)
# Width ~0.15 m on 1.19 m pitch -> ~87% open sky gaps forming the crisp comb silhouette against the sky!
N_FINS = 72
for i in range(N_FINS):
    ang = 2.0 * pi * i / N_FINS
    b.radial_taper_fin(ang, r_in=13.36, r_out=13.84, y0=0.30, y1=2.52, ht_base=0.078, ht_top=0.064, r_top_in=13.42)

# 4. Inner open-sky circular atrium oculus coping parapet on the rooftop (R=4.44..4.80 m, y=-0.16..1.05 m)
b.sweep_arc([
    (4.44, -0.16),
    (4.80, -0.16),
    (4.80, 0.96),
    (4.84, 1.04),
    (4.76, 1.10),
    (4.44, 1.08),
    (4.40, 1.00),
    (4.44, 0.94),
], 0.0, 2.0 * pi, segs=44, closed=True)

b.export("LaiTakCylinderCrown", "lttCylinderCrown", bevel=0.0, split_angle=0.55)
