# One leaf of the gate on Nathan Road, used for the fence panels too. Seen from near on the photographs of October 2019
# and June 2026: stainless frame, seven bars that cross a rail and then bend into a net of pointed arches, a wide arch over
# them, scrolls in the corners, spikes and balls on the top rail. 1.28 m wide, 2.20 m high without the spikes.
import sys, math; sys.dont_write_bytecode = True
from pathlib import Path
import bpy
sys.path.insert(0, str(Path(__file__).resolve().parent))
from shapes import start, lathe, box, bar, finish

W, H, RAIL, TOP = 0.60, 2.20, 0.82, 2.05
bm = start()
for x0, x1 in ((-0.64, -0.59), (0.59, 0.64)):
    box(bm, x0, x1, -0.022, 0.022, 0.06, H)
for z0, z1 in ((0.06, 0.11), (RAIL - 0.02, RAIL + 0.02), (H - 0.05, H)):
    box(bm, -0.59, 0.59, -0.02, 0.02, z0, z1)
# The wide arch: springs at 1.42, point at 2.03.
S, R = 1.42, 0.61


def big(t):
    """t 0 at the spring, 1 at the point; right half."""
    return 0.585 * (1 - t) ** 0.70, S + R * math.sin(t * math.pi / 2) ** 1.05


right = [big(i / 9) for i in range(10)]
bar(bm, right, 0.028, 0.03)
bar(bm, [(-x, z) for x, z in right], 0.028, 0.03)
xs = [(-0.585 + 1.17 * (i + 1) / 8) for i in range(7)]


def inside(x, z):
    if z <= S:
        return abs(x) < 0.585
    return any(a[1] <= z <= b[1] and abs(x) <= max(a[0], b[0]) for a, b in zip(right, right[1:]))


# Every bar goes straight up and then bends, some to both sides, until it meets the wide arch.
for i, x in enumerate(xs):
    box(bm, x - 0.009, x + 0.009, -0.009, 0.009, 0.11, 1.18)
for x in [-0.585] + xs + [0.585]:
    for s in (-1, 1):
        pts = []
        for k in range(12):
            t = k / 11
            p = (x + s * 0.74 * t ** 1.9, 1.18 + 0.80 * math.sin(t * math.pi / 2) ** 0.9)
            if not inside(*p):
                break
            pts.append(p)
        if len(pts) > 2:
            bar(bm, pts, 0.017, 0.016, 0.004 * s)
# A small pointed arch over the middle bars.
bar(bm, [(-0.15, 1.02), (-0.13, 1.16), (-0.07, 1.25), (0.0, 1.31), (0.07, 1.25), (0.13, 1.16), (0.15, 1.02)], 0.022, 0.028)
# Scrolls in both corners.
for s in (-1, 1):
    for cx, cz, r, turns in ((0.485, 2.035, 0.075, 1.35), (0.33, 2.085, 0.045, 1.2), (0.545, 1.88, 0.04, 1.2)):
        pts = []
        for k in range(12):
            a = -0.6 + turns * 2 * math.pi * k / 11
            q = r * (1 - 0.55 * k / 11)
            pts.append((s * (cx + q * math.cos(a)), cz + q * math.sin(a)))
        bar(bm, pts, 0.011, 0.012)


def top(x, spike):
    prof = [(0.018, 0), (0.030, 0.015), (0.036, 0.042), (0.030, 0.07), (0.010, 0.082)]
    if spike:
        prof += [(0.024, 0.098), (0.027, 0.118), (0.020, 0.138), (0.013, 0.146), (0.022, 0.152), (0.012, 0.205), (0.0, 0.262)]
    else:
        prof += [(0.0, 0.086)]
    before = set(bm.verts)
    lathe(bm, prof, 8)
    for v in set(bm.verts) - before:
        v.co.x += x
        v.co.z += H


for i in range(9):
    top(-0.56 + 1.12 * i / 8, i in (0, 1, 4, 7, 8))
finish(bm, "kowloonMosqueGateArch", "jali-gate", "Kowloon Mosque, one stainless leaf of the gate and fence on Nathan Road.", 36)
