"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/bethanie/cupola.py -- src/landmarks/bethanie/close/cupola.js
Signature 1887 Old Dairy Farm octagonal cowshed (The Wellcome Theatre) roof ventilation cupola / lantern:
octagonal base curb, 8 corner pilasters, alternating horizontal ventilation louvre slats & recessed
clerestory window frames, overhanging moulded octagonal eaves cornice, and low 8-sided pyramidal cap
(verified in The Two Old Chowsheds of Dairy Farm, Hong Kong.JPG & LandsD Z20 orthophoto).
Local coords: centered at (0, 0), base at y = 0.0 (roof peak collar), total height 1.62 m, R = 1.55 m.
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

# 1. Octagonal base curb & flashing skirt (y = 0.00..0.24)
b.lathe_y([
    (0.00, R_BASE + 0.08),
    (0.14, R_BASE + 0.04),
    (0.18, R_BASE),
    (0.24, R_WALL),
], segs=SEGS, phase=PHASE)

# 2. Solid octagonal core drum recessed slightly inside pilasters (backing the louvres & glass)
b.lathe_y([
    (0.24, R_WALL - 0.10),
    (1.08, R_WALL - 0.10),
], segs=SEGS, phase=PHASE)

# 3. 8 corner pilasters + per-face frames & horizontal louvre slats around the octagon (y = 0.24..1.08)
for k in range(SEGS):
    ang0 = PHASE + 2.0 * pi * k / SEGS
    ang1 = PHASE + 2.0 * pi * (k + 1) / SEGS
    angm = (ang0 + ang1) * 0.5
    # Corner pilaster at vertex k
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
        (vx - hw * tx - hd * ca, 1.10, vz - hw * tz - hd * sa),
        (vx + hw * tx - hd * ca, 1.10, vz + hw * tz - hd * sa),
        (vx + hw * tx + hd * ca, 1.10, vz + hw * tz + hd * sa),
        (vx - hw * tx + hd * ca, 1.10, vz - hw * tz + hd * sa),
    ])
    b.loft([r0, r1], closed=False, cap_ends=True)

    # Face center & tangent vector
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

    # Bottom sill & top header bar on every face
    face_bar(0.0, 0.29, 0.01, face_half * 2.0, 0.08, 0.12)
    face_bar(0.0, 1.03, 0.01, face_half * 2.0, 0.08, 0.12)

    if k % 2 == 0:
        # Cardinal faces: crisp white horizontal ventilation louvre slats (verified in 31_!)
        for s_idx in range(7):
            sy = 0.37 + s_idx * 0.095
            face_bar(0.0, sy, 0.005, face_half * 1.92, 0.042, 0.09)
    else:
        # Diagonal faces: recessed clerestory window frames with central vertical mullion (verified in 31_!)
        face_bar(0.0, 0.66, 0.00, 0.055, 0.66, 0.08)
        face_bar(-face_half + 0.04, 0.66, 0.00, 0.06, 0.66, 0.09)
        face_bar(face_half - 0.04, 0.66, 0.00, 0.06, 0.66, 0.09)

# 4. Moulded overhanging octagonal eaves cornice + low 8-sided pyramidal lantern roof (y = 1.08..1.62)
b.lathe_y([
    (1.08, R_WALL + 0.04),
    (1.13, R_WALL + 0.24),
    (1.22, R_WALL + 0.28),
    (1.25, R_WALL + 0.18),
    (1.52, 0.24),
    (1.58, 0.10),
    (1.64, 0.03),
], segs=SEGS, phase=PHASE)

b.export("BethanieCupola", "bethanieCupola", bevel=0.0, split_angle=0.58)
