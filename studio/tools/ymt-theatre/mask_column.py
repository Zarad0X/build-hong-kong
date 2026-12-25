"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/mask_column.py -- src/landmarks/ymt-theatre/close/mask-column.js
Entrance column of Yau Ma Tei Theatre. Smooth circular shaft tucked cleanly into the portal wall
recess with a compact low base collar and clean narrow circular necking ring (43.jpg, 37.jpg, 02.jpg)
— no ornate classical Attic base or Tuscan bell capital — and clean cylindrical UVs for tone-on-tone
cream plaster bas-relief mask carving.
Local coords: y = 0 at plinth bottom (terrace level) to y = 3.85 m at top collar; +Z faces street (+d).
"""
import sys

sys.dont_write_bytecode = True

from math import atan2, cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

# 1. Compact low circular base moulding & thin foot pad (y = 0.00 .. 0.18 m, per 43.jpg)
base_profile = [
    (0.00, 0.305),
    (0.045, 0.305),
    (0.065, 0.292),
    (0.095, 0.298),
    (0.125, 0.288),
    (0.155, 0.274),
    (0.18, 0.266),
]
b.lathe(base_profile, segs=36)

# 2. Clean narrow circular necking ring & simple flush collar at top tucked into wall recess (y = 3.66 .. 3.85 m)
cap_profile = [
    (3.66, 0.258),
    (3.69, 0.278),
    (3.73, 0.278),
    (3.755, 0.268),
    (3.78, 0.292),
    (3.85, 0.292),
]
b.lathe(cap_profile, segs=36)

# 3. Smooth slightly tapered cylindrical shaft (y = 0.18 .. 3.66 m)
Y0, Y1 = 0.18, 3.66
SEGS_A, SEGS_Y = 48, 20
rows = []
for iy in range(SEGS_Y + 1):
    t = iy / SEGS_Y
    y = Y0 + (Y1 - Y0) * t
    r = 0.266 - 0.008 * t
    ring = []
    for ia in range(SEGS_A):
        ang = -pi + 2 * pi * ia / SEGS_A
        ring.append((r * sin(ang), y, r * cos(ang)))
    rows.append(b.row(ring))

b.loft(rows, closed=False, cap_ends=True)


def assign_uv(face, uv_layer):
    # Blender co = (u_local, -d_local, y_local). Shaft faces lie strictly within [Y0, Y1].
    ys = [loop.vert.co.z for loop in face.loops]
    y_mid = sum(ys) / len(ys)
    if y_mid <= Y0 + 1e-3 or y_mid >= Y1 - 1e-3 or abs(face.normal.z) > 0.5:
        for loop in face.loops:
            loop[uv_layer].uv = (0.005, 0.005)
        return

    angs = [atan2(loop.vert.co.x, -loop.vert.co.y) for loop in face.loops]
    if max(angs) - min(angs) > pi:
        angs = [a + 2 * pi if a < 0 else a for a in angs]
    for loop, a in zip(face.loops, angs):
        u = (a + pi) / (2 * pi)
        v = max(0.0, min(1.0, (loop.vert.co.z - Y0) / (Y1 - Y0)))
        loop[uv_layer].uv = (u, v)


b.export(
    "YmtMaskColumn",
    "ymtMaskColumn",
    bevel=0.0,
    split_angle=0.58,
    uv_fn=assign_uv,
    normals=True,
    stable=True,
)
