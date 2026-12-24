"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/pilaster_capital.py -- src/landmarks/lui-seng-chun/close/pilaster-capital.js
Cap of the two-storey piers of the first and second floors: a hollow moulding opens to a slab whose four edges
carry a Greek key in low relief, as in ..._December_2020_SS2_05.jpg and ..._SS2_24.jpg.
Local coords: centred on the pier, y = 0 at the top of the 0.60 m shaft, 0.46 m high.
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi, asin, hypot
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()

H = 0.30


def square(y, h):
    return b.row([(-h, y, -h), (h, y, -h), (h, y, h), (-h, y, h)])


# Bead, hollow, slab, fillet: one closed square profile.
PROFILE = [(0.0, H + 0.004), (0.004, H + 0.022), (0.036, H + 0.022), (0.040, H + 0.008), (0.090, H + 0.012),
           (0.125, H + 0.026), (0.155, H + 0.050), (0.178, H + 0.082), (0.186, H + 0.098), (0.215, H + 0.098),
           (0.220, H + 0.088), (0.392, H + 0.088), (0.397, H + 0.112), (0.446, H + 0.112), (0.460, H + 0.100)]
b.loft([square(y, h) for y, h in PROFILE])
# Greek key: three hooks to each side between two thin lines.
F = H + 0.088
KEY = [(-0.085, 0.0, 0.020, 0.124), (-0.005, 0.052, 0.16, 0.020), (0.065, 0.012, 0.020, 0.10),
       (0.025, -0.028, 0.080, 0.020), (-0.012, -0.004, 0.020, 0.060)]
for side in range(4):
    c, s = [(1, 0), (0, 1), (-1, 0), (0, -1)][side]

    def bar(u, y, w, h):
        hw, hh = w / 2, h / 2
        rows = []
        for d in (F - 0.004, F + 0.014):
            rows.append(b.row([(uu * c + d * s, y + yy, -uu * s + d * c) for uu, yy in ((u - hw, -hh), (u + hw, -hh), (u + hw, hh), (u - hw, hh))]))
        b.loft(rows)
    bar(0, 0.380, 2 * F - 0.03, 0.014)
    bar(0, 0.232, 2 * F - 0.03, 0.014)
    for k in (-1, 0, 1):
        for u, y, w, h in KEY:
            bar(k * 0.232 + u, 0.306 + y, w, h)
b.export("LuiSengChunPilasterCapital", "luiSengChunPilasterCapital", split_angle=0.5)
