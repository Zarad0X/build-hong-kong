"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/cupola.py -- src/landmarks/bethanie/close/cupola.js
Signature 1887 Old Dairy Farm octagonal cowshed (The Wellcome Theatre) white ventilation cupola / lantern drum:
octagonal white base curb, 8 corner pilasters, open recessed horizontal ventilation louvre slats & clerestory
frames around all 8 sides (hollow inside so dark recessed vent interior reads behind the white slats, and topped
in bethanie.js by an overhanging dark charcoal-grey 8-sided pyramidal roof matching 2006 cowsheds photo 44.jpg!).
Local coords: centered at (0, 0), base at y = 0.0 (roof peak collar), drum top y = 1.12 m, R = 1.50 m.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

SEGS = 8
PHASE = pi / 8.0   # flat faces align with cardinal & 45° axes
R_BASE = 1.56
R_WALL = 1.48

# 1. Octagonal white base curb & flashing skirt (y = 0.00..0.24)
b.lathe_y([
    (0.00, R_BASE + 0.08),
    (0.14, R_BASE + 0.04),
    (0.18, R_BASE),
    (0.24, R_WALL),
], segs=SEGS, phase=PHASE)

# 2. 8 corner pilasters + per-face frames & open horizontal louvre slats around the octagon (y = 0.24..1.10)
# (NO solid white core drum behind slats — dark recessed interior tube in bethanie.js gives crisp dark vent slots!)
for k in range(SEGS):
    ang0 = PHASE + 2.0 * pi * k / SEGS
    ang1 = PHASE + 2.0 * pi * (k + 1) / SEGS
    angm = (ang0 + ang1) * 0.5
    vx, vz = R_WALL * cos(ang0), R_WALL * sin(ang0)
    ca, sa = cos(ang0), sin(ang0)
    tx, tz = -sa, ca
    hw, hd = 0.095, 0.085
    r0 = b.row([
        (vx - hw * tx - hd * ca, 0.22, vz - hw * tz - hd * sa),
        (vx + hw * tx - hd * ca, 0.22, vz + hw * tz - hd * sa),
        (vx + hw * tx + hd * ca, 0.22, vz + hw * tz + hd * sa),
        (vx - hw * tx + hd * ca, 0.22, vz - hw * tz + hd * sa),
    ])
    r1 = b.row([
        (vx - hw * tx - hd * ca, 1.12, vz - hw * tz - hd * sa),
        (vx + hw * tx - hd * ca, 1.12, vz + hw * tz - hd * sa),
        (vx + hw * tx + hd * ca, 1.12, vz + hw * tz + hd * sa),
        (vx - hw * tx + hd * ca, 1.12, vz - hw * tz + hd * sa),
    ])
    b.loft([r0, r1], closed=False, cap_ends=True)

    r_apothem = R_WALL * cos(pi / SEGS)
    fcx, fcz = r_apothem * cos(angm), r_apothem * sin(angm)
    nx, nz = cos(angm), sin(angm)
    fx, fz = -nz, nx
    face_half = R_WALL * sin(pi / SEGS) - 0.10

    def face_bar(u_off, y_c, d_off, bar_w, bar_h, bar_d):
        cx = fcx + u_off * fx + d_off * nx
        cz = fcz + u_off * fz + d_off * nz
        hh, hbw, hbd = bar_h * 0.5, bar_w * 0.5, bar_d * 0.5
        q0 = b.row([
            (cx - hbw * fx - hbd * nx, y_c - hh, cz - hbw * fz - hbd * nz),
            (cx + hbw * fx - hbd * nx, y_c - hh, cz + hbw * fz - hbd * nz),
            (cx + hbw * fx + hbd * nx, y_c - hh, cz + hbw * fz + hbd * nz),
            (cx - hbw * fx + hbd * nx, y_c - hh, cz - hbw * fz + hbd * nz),
        ])
        q1 = b.row([
            (cx - hbw * fx - hbd * nx, y_c + hh, cz - hbw * fz - hbd * nz),
            (cx + hbw * fx - hbd * nx, y_c + hh, cz + hbw * fz - hbd * nz),
            (cx + hbw * fx + hbd * nx, y_c + hh, cz + hbw * fz + hbd * nz),
            (cx - hbw * fx + hbd * nx, y_c + hh, cz - hbw * fz + hbd * nz),
        ])
        b.loft([q0, q1], closed=False, cap_ends=True)

    # Bottom sill & top cornice frieze on every face
    face_bar(0.0, 0.28, 0.01, face_half * 2.0, 0.08, 0.12)
    face_bar(0.0, 1.05, 0.01, face_half * 2.0, 0.10, 0.14)

    # Crisp open horizontal ventilation louvre slats with central vertical stile (verified in 44.jpg!)
    face_bar(0.0, 0.66, 0.01, 0.055, 0.70, 0.09)
    for s_idx in range(6):
        sy = 0.38 + s_idx * 0.112
        face_bar(0.0, sy, 0.005, face_half * 1.92, 0.036, 0.085)

# 3. White moulded cornice ring beneath the dark charcoal overhanging lantern roof (built in bethanie.js)
b.lathe_y([
    (1.08, R_WALL + 0.03),
    (1.14, R_WALL + 0.14),
    (1.18, R_WALL + 0.14),
], segs=SEGS, phase=PHASE)

b.export("BethanieCupola", "bethanieCupola", bevel=0.0, split_angle=0.58)
