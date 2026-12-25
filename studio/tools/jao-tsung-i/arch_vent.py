"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/arch_vent.py -- src/landmarks/jao-tsung-i/close/arch-vent.js
Semicircular arched gable ventilation hood & moulded architrave for Jao Tsung-I Academy
(Art Gallery, Heritage Hall, and Middle/Upper Zone historic brick & plaster gables).
Origin at center of sill base (0, 0, 0), facing outward along +Z (d > 0).
Inner clear radius 0.56 m, outer moulded hood radius 0.72 m, sill width 1.48 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Projecting chamfered sill ledge at y = 0.0..0.085 m
sill_profile = [
    (-0.74, -0.02),
    ( 0.74, -0.02),
    ( 0.74,  0.075),
    ( 0.68,  0.090),
    (-0.68,  0.090),
    (-0.74,  0.075),
]
b.prism_uy(sill_profile, -0.02, 0.145)

# 2. Stepped semicircular moulded hood architrave sweeping from 0..pi with projecting label-stop ears
R_in = 0.54
N = 22
arch_path = []
# Left horizontal label-stop ear
arch_path.append((-0.73, 0.085))
arch_path.append((-0.62, 0.085))
for i in range(N + 1):
    a = pi - pi * i / N
    arch_path.append((R_in * cos(a), 0.085 + R_in * sin(a)))
# Right horizontal label-stop ear
arch_path.append((0.62, 0.085))
arch_path.append((0.73, 0.085))

# Profile in (radial_out, depth_d): inner reveal -> step -> projecting hood -> drip roll
hood_sec = [
    (0.00, -0.03),
    (0.00,  0.07),
    (0.06,  0.08),
    (0.08,  0.14),
    (0.15,  0.155),
    (0.18,  0.125),
    (0.18, -0.03),
]
b.sweep_uy(arch_path, hood_sec, closed=False)

# 3. Recessed curved inner arch frame ring & 5 tilted horizontal louver blades inside semicircle
frame_path = [(0.50 * cos(pi - pi * i / 18), 0.085 + 0.50 * sin(pi - pi * i / 18)) for i in range(19)]
b.sweep_uy(frame_path, [(0.00, -0.04), (0.00, 0.04), (0.045, 0.04), (0.045, -0.04)], closed=False)

for k in range(5):
    ly = 0.155 + k * 0.095
    dy = ly - 0.085
    if dy >= 0.49:
        continue
    half_w = (0.495 * 0.495 - dy * dy) ** 0.5
    # Angled louver slat shedding rainwater outward
    r0 = b.row([
        (-half_w, ly - 0.020,  0.040),
        ( half_w, ly - 0.020,  0.040),
        ( half_w, ly + 0.018, -0.015),
        (-half_w, ly + 0.018, -0.015),
    ])
    r1 = b.row([
        (-half_w, ly - 0.005,  0.046),
        ( half_w, ly - 0.005,  0.046),
        ( half_w, ly + 0.033, -0.009),
        (-half_w, ly + 0.033, -0.009),
    ])
    b.loft([r0, r1], closed=False, cap_ends=True)

b.export("JtiaArchVent", "jtiaArchVent", bevel=0.003, split_angle=0.58)
