# Dome of the roof pavilion. Origin at y = 19.30. Profile measured on the aerial views of 2003 and the street views of
# 2006 and 2026: a drum of 1.9 m whose wall already leans out, a seam, the widest place 3.6 m up, a soft point at 10.58 m.
import sys, math; sys.dont_write_bytecode = True
from pathlib import Path
import bpy
sys.path.insert(0, str(Path(__file__).resolve().parent))
from shapes import start, lathe, finish

keys = [(1.94, 4.80), (2.7, 4.99), (3.6, 5.08), (4.5, 5.04), (5.4, 4.87), (6.3, 4.54), (7.2, 4.04), (8.0, 3.42), (8.7, 2.75), (9.3, 2.05), (9.8, 1.36), (10.2, 0.74), (10.45, 0.29), (10.58, 0.0)]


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
prof = [(4.70, 0.0), (4.72, 0.9), (4.75, 1.86), (4.72, 1.88), (4.72, 1.92)]
n = 38
for i in range(n + 1):
    t = i / n
    z = 1.94 + (10.58 - 1.94) * (1 - (1 - t) ** 1.25)
    prof.append((max(radius(z), 0.004), z))
lathe(bm, prof, 72)
finish(bm, "kowloonMosqueDome", "dome", "Kowloon Mosque, dome and drum of the roof pavilion.", 40)
