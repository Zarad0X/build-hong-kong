# One merlon with its share of the parapet: a lobed head on a short neck, so that the gaps between two of them
# look like keyholes. Counted and measured on the facade photograph of June 2017 and on the aerial views of 2003:
# pitch 0.65 m, 0.69 m high, three deep lobes on each side and a clear point.
import sys, math; sys.dont_write_bytecode = True
from pathlib import Path
import bpy
sys.path.insert(0, str(Path(__file__).resolve().parent))
from shapes import start, plate, finish

P, H, D = 0.65, 0.69, 0.20
half = [(P / 2, -0.06), (P / 2, 0.0), (0.195, 0.0), (0.195, 0.028), (0.170, 0.028), (0.170, 0.056), (0.148, 0.060), (0.150, 0.105), (0.176, 0.160), (0.222, 0.200)]
# Lobes: arcs that stand on an ellipse round the middle of the head.
cx, cz, rx, rz = 0.0, 0.375, 0.258, 0.225
a = [-38, 0, 36, 70]
for s, e in zip(a, a[1:]):
    for k in range(1, 6):
        t = math.radians(s + (e - s) * k / 5)
        lift = 0.96 + 0.17 * math.sin(math.pi * k / 5) ** 0.8
        half.append((rx * lift * math.cos(t), cz + rz * lift * math.sin(t)))
half += [(0.055, 0.622), (0.022, 0.655), (0.0, H)]
loop = half + [(-x, z) for x, z in reversed(half[:-1])]
bm = start()
plate(bm, [loop], -D / 2, D / 2)
finish(bm, "kowloonMosqueMerlon", "merlon", "Kowloon Mosque, one merlon of the parapet: lobed head, neck, half keyhole on each side.")
