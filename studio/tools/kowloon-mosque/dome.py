# Dome of the roof pavilion. Origin at y = 19.30. Outline fitted to 48 points on its edge in three photographs, with their
# solved cameras: the street view of December 2006 and both aerial views of February 2003 (left over: 0.1 m). A drum of
# 1.9 m, a seam, full shoulders, widest 4 m up, round until the last tenth, a small soft point at 10.36 m.
import sys, math; sys.dont_write_bytecode = True
from pathlib import Path
import bpy
sys.path.insert(0, str(Path(__file__).resolve().parent))
from shapes import start, lathe, finish

keys = [(1.94, 4.95), (2.4, 5.12), (3.0, 5.26), (4.0, 5.35), (5.1, 5.28), (6.1, 5.00), (7.1, 4.50), (8.1, 3.69), (8.9, 2.72), (9.5, 1.78), (9.9, 1.05), (10.15, 0.53), (10.30, 0.18), (10.36, 0.0)]


def radius(z):
    for i in range(len(keys) - 1):
        (a, p), (b, q) = keys[i], keys[i + 1]
        if a <= z <= b:
            l, r = keys[max(0, i - 1)], keys[min(len(keys) - 1, i + 2)]
            m0, m1 = (q - l[1]) / (b - l[0]) if i else (q - p) / (b - a), (r[1] - p) / (r[0] - a)
            t, h = (z - a) / (b - a), b - a
            return p * (1 + 2 * t) * (1 - t) ** 2 + m0 * h * t * (1 - t) ** 2 + q * t * t * (3 - 2 * t) + m1 * h * t * t * (t - 1)
    return 0.0


bm = start()
prof = [(4.86, 0.0), (4.88, 0.9), (4.92, 1.86), (4.88, 1.88), (4.88, 1.92)]
n = 38
for i in range(n + 1):
    t = i / n
    z = 1.94 + (10.36 - 1.94) * (1 - (1 - t) ** 1.25)
    prof.append((max(radius(z), 0.004), z))
lathe(bm, prof, 72)
finish(bm, "kowloonMosqueDome", "dome", "Kowloon Mosque, dome and drum of the roof pavilion.", 40)
