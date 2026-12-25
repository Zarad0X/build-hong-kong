"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ymt-theatre/front_pediment.py -- src/landmarks/ymt-theatre/close/front-pediment.js
Upper front of Yau Ma Tei Theatre, above the canopy: plain low gable, two-step cornice, frieze of 16 raised
blocks, stepped voussoirs that turn into level courses, keystone, side piers and concave shoulders.
Joints and block count after https://commons.wikimedia.org/wiki/File:Yau_Ma_Tei_Theatre_25-02-2024.jpg ;
sizes after the measured section B-B in the Heritage Impact Assessment of 2019.
Local coords: u from the middle of the front, y from the footway, d = 0 at the wall face, +d to the street.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, tan, radians
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from moulding import Builder

b = Builder()

BACK, FACE, SUNK = -0.44, 0.0, -0.022
GAP = 0.010                       # half a joint
U = 3.985                         # half width of the middle block
YC, R = 4.70, 2.20                # centre and radius of the arch
LIP = 7.55                        # underside of the frieze
N = 40


def arc(a0, a1, n):
    return [(R * cos(a0 + (a1 - a0) * i / n), YC + R * sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]


def both(poly, d0, d1):
    b.prism(poly, d0, d1)
    b.prism([(-u, y) for u, y in reversed(poly)], d0, d1)


# The wall behind the joints: two halves that meet over the crown.
both([(R, YC), (U, YC), (U, LIP), (0.0, LIP)] + arc(pi / 2, 0.0, N // 2)[:-1], BACK, SUNK)
# Reveal of the arch comes forward to the face of the stones.

# Stepped voussoirs. Course i lies between LEVEL[i] and LEVEL[i + 1]; its joint turns down to the arch at ANGLE[i].
LEVEL = [LIP - 0.39 * i for i in range(8)]
ANGLE = [radians(a) for a in (53.0, 44.4, 35.8, 27.2, 18.6, 10.0)]
KEY = radians(84.2)


def ray(angle, y):
    return ((y - YC) / tan(angle), y)


def inset(poly, g):
    """Move every edge of a clockwise or anticlockwise simple polygon inwards by g."""
    area = sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(poly, poly[1:] + poly[:1]))
    s = 1.0 if area > 0 else -1.0
    out, n = [], len(poly)
    for i in range(n):
        p, q, r = poly[i - 1], poly[i], poly[(i + 1) % n]
        e0, e1 = (q[0] - p[0], q[1] - p[1]), (r[0] - q[0], r[1] - q[1])
        l0, l1 = (e0[0] ** 2 + e0[1] ** 2) ** 0.5, (e1[0] ** 2 + e1[1] ** 2) ** 0.5
        n0, n1 = (-e0[1] / l0 * s, e0[0] / l0 * s), (-e1[1] / l1 * s, e1[0] / l1 * s)
        k = 1.0 + n0[0] * n1[0] + n0[1] * n1[1]
        out.append((q[0] + (n0[0] + n1[0]) / k * g, q[1] + (n0[1] + n1[1]) / k * g))
    return out


def stone(poly, d1=FACE):
    both(inset(poly, GAP), SUNK, d1)


corners = [ray(ANGLE[i], LEVEL[i + 1]) for i in range(6)]
for i in range(6):
    u1, y1 = corners[i]
    # Level course from the side of the block to the upright joint.
    stone([(u1, LEVEL[i + 1]), (U, LEVEL[i + 1]), (U, LEVEL[i]), (u1, LEVEL[i])])
    if i == 0:
        continue
    u0, y0 = corners[i - 1]
    a0, a1 = ANGLE[i - 1], ANGLE[i]
    stone([(u0, y0), (u1, y0), (u1, y1)] + arc(a1, a0, 4))
# Straight radials below the frieze, from the last stepped one to the key.
TOP = [ANGLE[0], radians(61.5), radians(69.5), radians(77.0), KEY]
for k in range(4):
    a0, a1 = TOP[k], TOP[k + 1]
    outer = [ray(a1, LIP), ray(a0, LIP)] if k else [ray(a1, LIP), (corners[0][0], LIP), corners[0]]
    stone(outer + arc(a0, a1, 4))
# Last springers beside the arch, down to the canopy.
stone([(corners[5][0], corners[5][1]), (U, corners[5][1]), (U, YC), (R, YC)] + arc(0.0, ANGLE[5], 4)[1:])
# Key: a flat band with a narrower one in front, up to the frieze.
b.prism(inset([(-0.30, LIP), (0.30, LIP), (0.22, YC + 1.0 * R), (-0.22, YC + 1.0 * R)], 0.0), SUNK, 0.022)
b.prism([(-0.21, LIP), (0.21, LIP), (0.155, YC + 0.995 * R), (-0.155, YC + 0.995 * R)], SUNK, 0.055)

# Frieze: a lip, sixteen raised blocks, two-step cornice, plain gable above.
b.box(0.0, 8.02, 0.5 * (BACK + 0.018), 2 * U + 0.03, 0.94, 0.018 - BACK)
for i in range(16):
    uc = (i - 7.5) * 2 * U / 16
    b.prism([(uc - 0.205, 7.64), (uc + 0.205, 7.64), (uc + 0.205, 8.16), (uc - 0.205, 8.16)], 0.0, 0.050)
b.box(0.0, 8.43, 0.5 * (BACK + 0.075), 2 * U + 0.14, 0.24, 0.075 - BACK)
b.box(0.0, 8.575, 0.5 * (BACK + 0.120), 2 * U + 0.23, 0.05, 0.120 - BACK)
b.prism([(-U, 8.55), (U, 8.55), (U, 8.96), (0.0, 9.30), (-U, 8.96)], BACK, -0.01)

# Side piers with their own joints, concave shoulders and the flat ends.
for i in range(8):
    y1, y0 = 7.37 - 0.39 * i, max(YC, 7.37 - 0.39 * (i + 1))
    if y1 - y0 > 0.05:
        stone([(U + 0.02, y0), (4.345, y0), (4.345, y1), (U + 0.02, y1)], -0.045)
both([(U, YC), (4.345, YC), (4.345, 7.37), (U, 7.37)], BACK, -0.061)
M = 18
curve = [(4.345 + 1.66 * (1.0 - cos(pi / 2 * i / M)), 7.20 - 1.35 * sin(pi / 2 * i / M)) for i in range(M + 1)]
wing = [(4.345, YC), (6.36, YC), (6.36, 5.85)] + curve[::-1]
both(wing, BACK, -0.075)
# A narrow raised margin follows the curve; a sunk panel lies below it.
rim = curve + [(6.36, 5.85), (6.36, 5.74), (6.0, 5.74)] + [(max(4.345, u - 0.02), y - 0.12) for u, y in curve[::-1]][1:]
both(rim, -0.08, -0.045)

b.export("YmtFrontPediment", "ymtFrontPediment", bevel=0.0, split_angle=0.30)
