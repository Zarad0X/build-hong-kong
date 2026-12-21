"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/flagstaff-house/balustrade.py -- src/landmarks/flagstaff-house/close/balustrade.js
Signature Flagstaff House 1/F veranda pierced geometric balustrade bay panel:
stepped plinth base, recessed framing rails, left & right chamfered vertical slot openings,
central pierced square panel with inscribed circular ring and corner diagonal struts,
and deeply profiled moulded coping rail (verified in 2012-2026 South & North photos).
Local coords: centered along bay u in [-1.62, +1.62] (width 3.24 m), y in [0, 1.12] m, d centered at 0.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

W = 3.24        # clear span between column pedestals
H = 1.12        # total balustrade height above 1/F veranda deck
TH = 0.22       # main wall thickness

# 1. Stepped base plinth (y = 0..0.24)
b.box(0.0, 0.07, 0.0, W + 0.04, 0.14, TH + 0.08)
b.box(0.0, 0.18, 0.0, W + 0.02, 0.09, TH + 0.04)
b.box(0.0, 0.24, 0.0, W, 0.04, TH + 0.02)

# 2. Horizontal rail above openings + profiled coping cap (y = 0.88..1.12)
b.box(0.0, 0.92, 0.0, W, 0.09, TH + 0.02)
b.box(0.0, 0.99, 0.0, W + 0.04, 0.06, TH + 0.08)
b.box(0.0, 1.05, 0.0, W + 0.08, 0.06, TH + 0.14)
b.box(0.0, 1.10, 0.0, W + 0.04, 0.04, TH + 0.10)

# 3. Solid wall piers between openings (y = 0.26..0.88, height = 0.62 m):
# Layout symmetric about u=0:
#   - Central square opening u in [-0.36, +0.36] (0.72 m wide x 0.62 m tall)
#   - Mid solid piers: u in [-0.88, -0.36] and [+0.36, +0.88]
#   - Left & right vertical slots: u in [-1.06, -0.88] and [+0.88, +1.06] (0.18 m wide)
#   - Outer solid piers: u in [-1.62, -1.06] and [+1.06, +1.62]
ym = 0.57
hm = 0.62
for u0, u1 in [(-1.62, -1.06), (-0.88, -0.36), (0.36, 0.88), (1.06, 1.62)]:
    b.box((u0 + u1) / 2.0, ym, 0.0, u1 - u0, hm, TH)
    # Recessed decorative outer panel frame moulding on front (+d) and back (-d) faces
    pw = (u1 - u0) - 0.14
    if pw > 0.16:
        uc = (u0 + u1) / 2.0
        for sd in (-1.0, 1.0):
            # Top & bottom moulded trim bars
            b.box(uc, 0.82, sd * (TH / 2.0 + 0.016), pw, 0.045, 0.032)
            b.box(uc, 0.32, sd * (TH / 2.0 + 0.016), pw, 0.045, 0.032)
            # Left & right vertical bars
            b.box(uc - pw / 2.0 + 0.022, ym, sd * (TH / 2.0 + 0.016), 0.045, 0.54, 0.032)
            b.box(uc + pw / 2.0 - 0.022, ym, sd * (TH / 2.0 + 0.016), 0.045, 0.54, 0.032)

# 4. Chamfered slot inner trim frames around the two vertical slots
for s in (-1.0, 1.0):
    us = s * 0.97
    for sd in (-1.0, 1.0):
        b.box(us, 0.865, sd * (TH / 2.0 + 0.014), 0.24, 0.035, 0.028)
        b.box(us, 0.275, sd * (TH / 2.0 + 0.014), 0.24, 0.035, 0.028)
    for sx in (-1.0, 1.0):
        b.box(us + sx * 0.105, ym, 0.0, 0.032, hm, TH + 0.03)

# 5. Central pierced square medallion frame with inscribed circular ring & corner ties (u in [-0.36, 0.36])
# Inner rectangular surround frame
b.box(-0.34, ym, 0.0, 0.045, hm, TH + 0.03)
b.box(0.34, ym, 0.0, 0.045, hm, TH + 0.03)
b.box(0.0, 0.86, 0.0, 0.72, 0.045, TH + 0.03)
b.box(0.0, 0.28, 0.0, 0.72, 0.045, TH + 0.03)

# Sculpted circular ring inscribed inside the central opening (outer R=0.285, inner R=0.205)
ring_segs = 24
ring_path = [
    (0.245 * cos(2.0 * pi * i / ring_segs), ym + 0.245 * sin(2.0 * pi * i / ring_segs))
    for i in range(ring_segs)
]
ring_sec = [
    (-0.042, -0.068),
    (0.042, -0.068),
    (0.032, -0.088),
    (-0.032, -0.088),
    (-0.042, -0.068),
]
# Closed rectangular-chamfered profile swept around circle
ring_sec_full = [
    (-0.042, -0.062),
    (0.042, -0.062),
    (0.042, 0.062),
    (-0.042, 0.062),
]
b.sweep_uy(ring_path, ring_sec_full, closed=True)

# Four sculpted corner boss ties connecting the circular ring to the square opening corners
for sx in (-1.0, 1.0):
    for sy in (-1.0, 1.0):
        b.box(sx * 0.235, ym + sy * 0.205, 0.0, 0.16, 0.075, 0.10)
        b.box(sx * 0.265, ym + sy * 0.185, 0.0, 0.075, 0.15, 0.10)

# Cardinal vertical/horizontal tangent bosses anchoring the ring to the frame
b.box(0.0, ym + 0.275, 0.0, 0.085, 0.07, 0.11)
b.box(0.0, ym - 0.275, 0.0, 0.085, 0.07, 0.11)
b.box(-0.295, ym, 0.0, 0.08, 0.085, 0.11)
b.box(0.295, ym, 0.0, 0.08, 0.085, 0.11)

b.export("FlagstaffBalustrade", "fhBalustrade", bevel=0.003, split_angle=0.58)
