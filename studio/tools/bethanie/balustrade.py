"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/balustrade.py -- src/landmarks/bethanie/close/balustrade.js
Signature Béthanie Neo-Gothic pierced trefoil-lancet veranda & driveway balustrade bay panel:
stepped moulded plinth, 7 slender tall keyhole Gothic pointed lancet slots, genuinely pierced
inverted-trefoil eyelets between arches, and slim chamfered coping rail
(verified in M0103 Béthanie 4, 10, 18–22, HK Béthanie Front & East staircase close-up photos).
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
TH = 0.18
N = 7           # 7 slender keyhole Gothic lancet openings per 3.20 m bay
pitch = W / N   # 0.457 m per opening

# 1. Stepped base plinth (y = 0.00..0.13)
b.box(0.0, 0.065, 0.0, W + 0.02, 0.13, TH + 0.05)

# 2. Slim moulded top rail (y = 0.90..1.02)
b.box(0.0, 0.960, 0.0, W + 0.04, 0.12, TH + 0.06)

# 3. End piers bounding the panel
pier_w = 0.105
for s in (-1.0, 1.0):
    b.box(s * (W / 2.0 - pier_w / 2.0), 0.515, 0.0, pier_w, 0.77, TH)

# 4. Tall slender keyhole Gothic lancets + GENUINELY PIERCED circular/trefoil eyelets (y = 0.13..0.90)
y_base = 0.13
y_spring = 0.58
arch_rise = 0.21   # apex at 0.79 m -> tall slender keyhole proportion (M0103 18–20!)
y_top = 0.90
slot_hw = 0.108

for i in range(N):
    uc = -W / 2.0 + (i + 0.5) * pitch
    # Mullions & genuinely pierced eyelets between adjacent lancets
    if i < N - 1:
        u_mid = -W / 2.0 + (i + 1.0) * pitch
        pw = pitch - 2.0 * slot_hw  # ~0.24 m center-to-center mullion
        # Lower solid slender mullion shaft up to arch springing
        b.box(u_mid, (y_base + y_spring) / 2.0, 0.0, pw * 0.96, y_spring - y_base, TH + 0.014)
        # Genuinely PIERCED eyelet centered at y = 0.775 (hollow straight through!)
        eye_y = 0.775
        eye_r = 0.074
        b.ring_uy(u_mid, eye_y, eye_r, 0.026, -TH / 2.0, TH / 2.0, segs=8)
        # Thin upper & lower webs tying the pierced ring into rail & mullion (ZERO backing across hole!)
        b.box(u_mid, 0.875, 0.0, pw * 0.85, 0.050, TH)
        b.box(u_mid, 0.635, 0.0, pw * 0.62, 0.115, TH)

    # Crisp pointed Gothic arch moulding sweeping around each keyhole lancet head
    arch_path = pointed_arch_pts(uc, y_spring, slot_hw + 0.022, arch_rise + 0.020, segs=4)
    sec = [
        (-0.022, -TH / 2.0 - 0.012),
        (0.022, -TH / 2.0 - 0.012),
        (0.022, TH / 2.0 + 0.012),
        (-0.022, TH / 2.0 + 0.012),
    ]
    b.sweep_uy(arch_path, sec, closed=False)

    # Upper spandrel web directly over lancet apex (keeps neighbouring pierced eyelets completely clear!)
    apex_y = y_spring + arch_rise
    b.box(uc, (apex_y + y_top) / 2.0, 0.0, slot_hw * 1.25, y_top - apex_y, TH)

b.export("BethanieBalustrade", "bethanieBalustrade", bevel=0.0, split_angle=0.58)
