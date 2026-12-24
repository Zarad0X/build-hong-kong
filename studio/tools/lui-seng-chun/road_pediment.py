"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/road_pediment.py -- src/landmarks/lui-seng-chun/close/road-pediment.js
The wider name panel over Lai Chi Kok Road: a low gable with a wing at each side that falls in a hollow curve.
Measured on SS2 05 (December 2020) with the solved camera: gable 4.8 m wide, wings to 7.0 m;
0.98 / 1.32 / 1.69 / 2.20 m above the roof cornice.
Local coords: u centred, y = 0 on top of the roof cornice, d = 0 at the parapet face (+d outward).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import Builder

b = Builder()
GABLE, APEX, SHOULDER = 2.41, 2.20, 1.69
WING = [(3.50, 0.0), (3.50, 0.96), (3.40, 0.99), (3.26, 1.01), (3.13, 1.05), (3.02, 1.11), (2.93, 1.19), (2.87, 1.27), (2.84, 1.33)]


def mirror(half):
    return half + [(-u, y) for u, y in reversed(half) if u > 0]


b.prism_d(mirror(WING + [(GABLE, 1.33), (GABLE, SHOULDER), (0.0, APEX)]), -0.26, 0.0)
slope = (APEX - SHOULDER) / GABLE
for s in (-1, 1):
    def strip(points, d0, d1):
        """A band given by its lower and upper edge on the right-hand side."""
        poly = [(s * u, y) for u, y in points]
        b.prism_d(poly if s > 0 else poly[::-1], d0, d1)

    # Flat border along the edge of gable and wing, then the finer moulding round the name.
    strip([(0, APEX - 0.17), (GABLE, SHOULDER - 0.17), (GABLE, SHOULDER), (0, APEX)], -0.02, 0.035)
    strip([(0, APEX - 0.43), (2.02, APEX - 0.43 - 2.02 * slope), (2.02, APEX - 0.37 - 2.02 * slope), (0, APEX - 0.37)], -0.02, 0.028)
    strip([(1.95, 0.30), (2.02, 0.30), (2.02, APEX - 0.40 - 2.02 * slope), (1.95, APEX - 0.40 - 1.95 * slope)], -0.02, 0.028)
    strip([(2.27, 0.10), (GABLE, 0.10), (GABLE, SHOULDER - 0.16), (2.27, SHOULDER - 0.13)], -0.02, 0.035)
    # Wing: capped rim above, sunk line below.
    lower = [(u, y - 0.13) for u, y in WING[1:]]
    strip(lower[::-1] + WING[1:] + [(2.5, 1.33), (2.5, 1.20)][:0], -0.02, 0.03)
    strip([(2.52, 0.62), (3.18, 0.62), (3.18, 0.67), (2.52, 0.67)], -0.02, 0.022)
b.export("LuiSengChunRoadPediment", "luiSengChunRoadPediment", bevel=0.008, split_angle=0.5)
