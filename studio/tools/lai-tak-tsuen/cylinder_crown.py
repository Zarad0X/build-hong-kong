"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/cylinder_crown.py -- src/landmarks/lai-tak-tsuen/close/cylinder-crown.js
Sculpted circular crenellated vertical-fin roof crown & central atrium oculus coping ring
for Lai Kit Lau (勵潔樓) & Tak Chuen Lau (德全樓), Lai Tak Tsuen, Tai Hang.
Verified in HK Tai Hang Lai Tak Tsuen Road Bus Terminus view January 2021 SSG.jpg & LTT2.jpg.
Local coords: origin at cylinder center at roof deck level (y=0), outer R=13.45..13.86 m,
inner oculus R=4.44..4.82 m, crown height y=-0.32..+2.36 m.
"""
import sys

sys.dont_write_bytecode = True

from math import pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Outer molded cornice fascia ring wrapping 360 deg at roof deck edge (y=-0.32..+0.42 m)
b.sweep_arc([
    (13.28, -0.32),
    (13.78, -0.32),
    (13.84, -0.18),
    (13.84, 0.36),
    (13.72, 0.44),
    (13.28, 0.44),
], 0.0, 2.0 * pi, segs=60, closed=True)

# 2. Inner recessed roof parapet wall behind the vertical fins (y=0.40..1.48 m)
b.sweep_arc([
    (13.18, 0.0),
    (13.44, 0.0),
    (13.44, 1.48),
    (13.18, 1.48),
], 0.0, 2.0 * pi, segs=60, closed=True)

# 3. Upper continuous ring tie-beam uniting the 72 crenellated vertical roof fins (y=1.96..2.22 m)
b.sweep_arc([
    (13.46, 1.96),
    (13.76, 1.96),
    (13.76, 2.22),
    (13.46, 2.22),
], 0.0, 2.0 * pi, segs=60, closed=True)

# 4. 72 radial tapered vertical concrete crenellation fins around full 360 deg crown
# Distinct silhouette visible in 01_overview.jpg, 08_bus_terminus.jpg, 15_ltt2.jpg
N_FINS = 72
for i in range(N_FINS):
    ang = 2.0 * pi * i / N_FINS
    b.radial_taper_fin(ang, r_in=13.40, r_out=13.86, y0=0.34, y1=2.36, ht_base=0.115, ht_top=0.092, r_top_in=13.44)

# 5. Inner open-sky circular atrium oculus coping parapet on the rooftop (R=4.44..4.84 m, y=0..1.18 m)
b.sweep_arc([
    (4.44, -0.18),
    (4.80, -0.18),
    (4.80, 1.06),
    (4.86, 1.14),
    (4.78, 1.22),
    (4.44, 1.18),
    (4.38, 1.10),
    (4.44, 1.02),
], 0.0, 2.0 * pi, segs=44, closed=True)

b.export("LaiTakCylinderCrown", "lttCylinderCrown", bevel=0.0, split_angle=0.55)
