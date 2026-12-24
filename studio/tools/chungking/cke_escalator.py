"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chungking/cke_escalator.py -- src/landmarks/chungking/close/cke-escalator.js
Sculpted twin ascending escalators with sweeping curved stainless-steel handrail newels, balustrades,
and stepped aluminum treads for the CKE 重慶站 Shopping Mall Nathan Road portal (12_may2021_03.jpg).
Local coords: u across portal (+X, -1.80..+1.80 m), y up from sidewalk (+Y, 0..4.40 m),
d forward toward Nathan Rd (+Z, -6.50..+0.40 m; escalator ascends from d=+0.20 into the mall at d=-6.40).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# Twin escalator tracks centered at u = -0.78 and u = +0.78 (each track clear tread width 1.02 m)
# Inclined run: d = -0.35 (y = 0.0) up to d = -5.75 (y = 3.60) -> ~33.7 deg incline
D_START, D_END = -0.35, -5.75
Y_START, Y_END = 0.0, 3.60
N_STEPS = 20

# 1. Stepped escalator treads & landing comb plates for both twin lanes
for lane_u in (-0.78, +0.78):
    # Lower horizontal entry deck
    b.box(lane_u, 0.06, +0.10, 1.06, 0.12, 0.90)
    # Upper horizontal landing deck
    b.box(lane_u, Y_END + 0.06, D_END - 0.45, 1.06, 0.12, 0.90)
    # Sloped structural truss under-belly
    belly = [
        (Y_START - 0.12, D_START + 0.45),
        (Y_START + 0.05, D_START + 0.45),
        (Y_END + 0.05, D_END - 0.80),
        (Y_END - 0.48, D_END - 0.80),
        (Y_START - 0.12, D_START - 0.25),
    ]
    b.prism_u(belly, lane_u - 0.56, lane_u + 0.56)
    # 20 crisp stepped treads
    for i in range(N_STEPS):
        t = (i + 0.5) / N_STEPS
        d = D_START + (D_END - D_START) * t
        y = Y_START + (Y_END - Y_START) * t
        b.box(lane_u, y + 0.09, d, 1.02, 0.18, 0.30)

# 2. Three sculpted stainless-steel balustrades (left outer, center twin divider, right outer)
# with smooth semi-circular curved handrail newels at lower entrance (matching 12_may2021_03.jpg!)
for bu, bw in ((-1.42, 0.20), (0.0, 0.26), (+1.42, 0.20)):
    # Solid lower skirt + swept balustrade core
    skirt_yd = [
        (0.0, +0.35),
        (0.42, +0.35),
        (0.42, D_START),
        (Y_END + 0.42, D_END),
        (Y_END + 0.42, D_END - 0.85),
        (Y_END - 0.35, D_END - 0.85),
        (0.0, D_START - 0.30),
    ]
    b.prism_u(skirt_yd, bu - bw / 2.0, bu + bw / 2.0)

    # Sweeping rubber/stainless handrail path: curved lower C-newel -> inclined straight run -> upper curved return
    # Build curved path points (y, d)
    path = []
    # Lower semi-circular newel curve centered at (y=0.66, d=+0.15), radius 0.34 m
    R_NEWEL = 0.32
    yc0, dc0 = 0.62, +0.16
    for k in range(9):
        ang = -pi * 0.55 + pi * 1.10 * (k / 8.0)
        path.append((yc0 + R_NEWEL * sin(ang), dc0 + R_NEWEL * cos(ang)))
    # Straight transition to top landing
    path.append((0.94, D_START + 0.05))
    path.append((Y_END + 0.94, D_END + 0.05))
    path.append((Y_END + 0.94, D_END - 0.65))
    # Upper curved return
    yc1, dc1 = Y_END + 0.62, D_END - 0.65
    for k in range(5):
        ang = pi * 0.5 + pi * 0.5 * (k / 4.0)
        path.append((yc1 + R_NEWEL * sin(ang), dc1 + R_NEWEL * cos(ang)))

    # Sweep rounded rectangular handrail tube along path
    hr_w = bw * 0.55
    hr_h = 0.055
    for k in range(len(path) - 1):
        y0, d0 = path[k]
        y1, d1 = path[k + 1]
        b.strut((bu, y0, d0), (bu, y1, d1), max(hr_w, hr_h) * 0.65, segs=8)

# 3. Sculpted entrance portal side guard stanchions & bottom safety bumper bollards
for bu in (-1.42, 0.0, +1.42):
    b.box(bu, 0.45, +0.46, 0.16, 0.90, 0.14)

b.export("ChungkingCkeEscalator", "ckCkeEscalator", bevel=0.0, split_angle=0.58)
