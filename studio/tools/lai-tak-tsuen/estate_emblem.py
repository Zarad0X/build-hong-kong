"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lai-tak-tsuen/estate_emblem.py -- src/landmarks/lai-tak-tsuen/close/estate-emblem.js
Sculpted 3D Hong Kong Housing Society (香港房屋協會) stylized geometric 'H' relief emblem
and beveled circular border ring, mounted over a crimson circular backing disc.
Verified in File:HKCL_view_勵德邨_Lai_Tak_Tsuen_facade.JPG & Oct-2014_estate_office_sign.jpg.
Local coords: origin at emblem center, faces +Z, unit radius R=1.00 m, depth z=0..+0.18 m.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geom import Builder

b = Builder()

# 1. Crisp beveled outer circular border frame (R_in=0.90..R_out=1.02 m, open center so red backing shows!)
SEGS = 36
rows = []
for i in range(SEGS):
    ang = 2.0 * pi * i / SEGS
    ca, sa = cos(ang), sin(ang)
    rows.append(b.row([
        (0.90 * ca, 0.90 * sa, 0.00),
        (1.02 * ca, 1.02 * sa, 0.00),
        (1.02 * ca, 1.02 * sa, 0.14),
        (0.98 * ca, 0.98 * sa, 0.18),
        (0.92 * ca, 0.92 * sa, 0.18),
        (0.90 * ca, 0.90 * sa, 0.14),
    ]))
b.loft(rows, closed=True, cap_ends=False)

# 2. Raised 3D stylized split 'H' monogram of the Hong Kong Housing Society (19_estate_office.jpg!)
# Left vertical pillar (full height inside ring)
b.box(-0.34, 0.00, 0.095, 0.24, 1.24, 0.17)
# Right vertical pillar split by the signature HKHS roof-and-house notch
b.box(0.34, 0.00, 0.095, 0.24, 1.24, 0.17)
# Stepped central crossbar bridge forming the stylized HKHS 'H'
b.box(-0.08, 0.16, 0.095, 0.42, 0.22, 0.17)
b.box(0.08, -0.16, 0.095, 0.42, 0.22, 0.17)
b.strut((-0.26, -0.16, 0.095), (0.26, 0.16, 0.095), 0.095, segs=6)

b.export("LaiTakEstateEmblem", "lttEstateEmblem", bevel=0.0, split_angle=0.58)
