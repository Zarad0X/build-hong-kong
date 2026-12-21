"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/jao_statue.py -- src/landmarks/jao-tsung-i/close/jao-statue.js
Standing bronze statue of Sinologist Professor Jao Tsung-I (饒宗頤教授銅像) in the Lower Zone
courtyard facing the Lotus Reflecting Pond ("Light and Shadow").
Origin at base of cast bronze plinth plate (0, 0, 0), facing +Z, total statue height 1.88 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Cast bronze stepped base plate (y = 0.00..0.09 m)
b.tapered_box(0.0, 0.00, 0.0, 0.62, 0.56, 0.06, 0.58, 0.52)
b.tapered_box(0.0, 0.06, 0.0, 0.58, 0.52, 0.09, 0.50, 0.44)

# 2. Shoes & tailored trouser legs (y = 0.09..0.88 m)
for s in (-1.0, 1.0):
    ux = s * 0.115
    # Shoe
    b.tapered_box(ux, 0.09, 0.045, 0.11, 0.25, 0.16, 0.095, 0.19)
    # Slightly natural trouser drape profile
    leg_pts = [
        (ux, 0.15, 0.00),
        (ux, 0.36, 0.01),
        (ux * 0.96, 0.58, 0.015),
        (ux * 0.90, 0.86, 0.005),
    ]
    b.tube_path(leg_pts, [0.068, 0.076, 0.084, 0.094], segs=12)

# 3. Classic Chinese Zhongshan / scholar tunic coat (y = 0.78..1.52 m, elliptical draped torso)
torso_specs = [
    (0.76, 0.225, 0.155,  0.005),  # coat hem flare
    (0.88, 0.220, 0.150,  0.008),  # hip
    (1.04, 0.210, 0.145,  0.012),  # waist
    (1.22, 0.225, 0.152,  0.014),  # chest
    (1.38, 0.242, 0.146,  0.010),  # broad shoulders
    (1.46, 0.195, 0.125,  0.004),  # shoulder slope
    (1.50, 0.092, 0.092,  0.000),  # mandarin collar base
    (1.55, 0.082, 0.082,  0.000),  # collar rim
]
torso_rows = []
segs = 18
for y, rx, rz, dz in torso_specs:
    row_pts = []
    for i in range(segs):
        a = 2.0 * pi * i / segs
        # Subtle vertical coat-drape fluting along sides
        flute = 1.0 + 0.025 * cos(4.0 * a)
        row_pts.append((rx * flute * cos(a), y, dz + rz * flute * sin(a)))
    torso_rows.append(b.row(row_pts))
b.loft(torso_rows, closed=False, cap_ends=True)

# Coat lapels & central buttoned placket detail on front (+d)
b.box(0.0, 1.14, 0.148, 0.045, 0.66, 0.024)
for py in (0.94, 1.08, 1.22, 1.35):
    b.box(0.0, py, 0.162, 0.022, 0.022, 0.012)

# 4. Gently bent arms & clasped scholar hands resting calmly at waist front
for s in (-1.0, 1.0):
    arm_pts = [
        (s * 0.215, 1.40,  0.005),  # shoulder joint
        (s * 0.255, 1.23, -0.010),  # upper arm
        (s * 0.245, 1.07,  0.045),  # elbow
        (s * 0.165, 1.00,  0.140),  # forearm curving inward
        (s * 0.055, 0.99,  0.185),  # wrist / clasped hands
    ]
    b.tube_path(arm_pts, [0.068, 0.060, 0.054, 0.048, 0.040], segs=10)
# Clasped hands / scroll cylinder held lightly at waist
b.lathe_y([(0.955, 0.044), (0.990, 0.058), (1.025, 0.044)], 0.0, 0.195, segs=12)

# 5. Neck & sculpted dignified scholar head (y = 1.54..1.87 m)
head_specs = [
    (1.540, 0.066, 0.068,  0.002),  # neck base
    (1.585, 0.064, 0.066,  0.006),  # upper neck
    (1.615, 0.082, 0.095,  0.014),  # jaw / chin
    (1.665, 0.098, 0.114,  0.018),  # cheeks / nose bridge
    (1.725, 0.102, 0.118,  0.014),  # brow / spectacles ridge
    (1.785, 0.098, 0.112,  0.006),  # forehead / crown
    (1.840, 0.072, 0.082, -0.002),  # upper cranium
    (1.872, 0.025, 0.028, -0.005),  # crown apex
]
head_rows = []
for y, rx, rz, dz in head_specs:
    head_rows.append(b.row([
        (rx * cos(2.0 * pi * i / 16), y, dz + rz * sin(2.0 * pi * i / 16))
        for i in range(16)
    ]))
b.loft(head_rows, closed=False, cap_ends=True)

# Subtle sculpted spectacles rim & nose ridge
b.box(0.0, 1.718, 0.128, 0.125, 0.024, 0.018)

b.export("JtiaBronzeStatue", "jtiaBronzeStatue", bevel=0.0, split_angle=0.85)
