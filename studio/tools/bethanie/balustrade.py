"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/balustrade.py -- src/landmarks/bethanie/close/balustrade.js
Signature Béthanie Neo-Gothic pierced trefoil-lancet veranda & driveway balustrade bay panel:
stepped moulded plinth, 7 slender Gothic pointed lancet slots with recessed chamfered arch moulds,
upper spandrel pierced trefoil eyelets between arches, and overhanging chamfered coping rail
(verified in M0103 Béthanie 4, 10, HK Béthanie Front & East staircase close-up photos).
Local coords: u in [-1.60, +1.60] (width 3.20 m), y in [0.0, 1.02] m, d centered at 0.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder, pointed_arch_pts

b = MeshBuilder()

W = 3.20
H = 1.02
TH = 0.19
N = 7           # 7 Gothic pointed lancet openings per 3.20 m bay
pitch = W / N   # 0.457 m per opening

# 1. Stepped base plinth (y = 0.00..0.15)
b.box(0.0, 0.050, 0.0, W + 0.02, 0.10, TH + 0.07)
b.box(0.0, 0.125, 0.0, W, 0.05, TH + 0.03)

# 2. Top moulded fascia & overhanging chamfered coping rail (y = 0.87..1.02)
b.box(0.0, 0.895, 0.0, W, 0.05, TH + 0.02)
b.box(0.0, 0.945, 0.0, W + 0.03, 0.05, TH + 0.08)
b.box(0.0, 0.995, 0.0, W + 0.05, 0.05, TH + 0.11)

# 3. End piers bounding the panel
pier_w = 0.115
for s in (-1.0, 1.0):
    b.box(s * (W / 2.0 - pier_w / 2.0), 0.51, 0.0, pier_w, 0.72, TH)

# 4. Pierced miniature Gothic lancet arcade + upper trefoil spandrel eyelets (y = 0.15..0.87)
y_base = 0.15
y_spring = 0.50
arch_rise = 0.18
y_top = 0.87
slot_hw = 0.118

for i in range(N):
    uc = -W / 2.0 + (i + 0.5) * pitch
    # Left & right vertical moulded lancet piers (between adjacent openings)
    if i < N - 1:
        u_mid = -W / 2.0 + (i + 1.0) * pitch
        pw = pitch - 2.0 * slot_hw  # ~0.22 m pier width
        # Lower solid mullion shaft between lancets (y_base .. y_spring + 0.04)
        b.box(u_mid, (y_base + y_spring + 0.02) / 2.0, 0.0, pw, (y_spring + 0.02) - y_base, TH)
        # Sculpted pierced trefoil / circular eyelet carved into the upper spandrel above each mullion
        eye_y = 0.725
        eye_r = 0.072
        b.ring_uy(u_mid, eye_y, eye_r, 0.026, -TH / 2.0, TH / 2.0, segs=10)
        # Solid web connecting eyelet top to top rail and bottom to arch haunches
        b.box(u_mid, 0.835, 0.0, pw * 0.92, 0.070, TH)
        b.box(u_mid, 0.595, 0.0, pw * 0.78, 0.130, TH)

    # Pointed Gothic arch moulding sweeping around each lancet head
    arch_path = pointed_arch_pts(uc, y_spring, slot_hw + 0.024, arch_rise + 0.024, segs=5)
    sec = [
        (-0.026, -TH / 2.0 - 0.014),
        (0.026, -TH / 2.0 - 0.014),
        (0.026, TH / 2.0 + 0.014),
        (-0.026, TH / 2.0 + 0.014),
    ]
    b.sweep_uy(arch_path, sec, closed=False)

    # Spandrel fill directly above each lancet apex connecting smoothly to upper rail (y = 0.70..0.87)
    apex_y = y_spring + arch_rise
    b.box(uc, (apex_y + y_top) / 2.0, 0.0, slot_hw * 1.45, y_top - apex_y, TH)

    # Subtle stepped sill & jamb chamfer beads around each lancet opening
    for s in (-1.0, 1.0):
        b.box(uc + s * (slot_hw + 0.015), (y_base + y_spring) / 2.0, 0.0, 0.032, y_spring - y_base, TH + 0.024)

b.export("BethanieBalustrade", "bethanieBalustrade", bevel=0.0, split_angle=0.58)
