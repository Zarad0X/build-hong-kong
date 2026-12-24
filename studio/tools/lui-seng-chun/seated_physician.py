"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/seated_physician.py -- src/landmarks/lui-seng-chun/close/seated-physician.js
The upright physician of the two bronze men in the yard; see bronze_men.py.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bronze_men import still, finish, man

bpy.ops.wm.read_factory_settings(use_empty=True)
# The physician: his right hand lies on that wrist, the left one points.
man(0.34, -0.15, -0.44, -0.55, 0.03, (0, 1.246, 0.030),
    dict(wide=1.00, bend=still, collar=0.30, set=0.016, nape=0.004, seed=1.9, side=-1, round=True,
         arms=[((0.188, 0.928, 0.0), (0.300, 0.705, 0.08), (0.165, 0.790, 0.265), 0.080), ((-0.188, 0.928, 0.0), (-0.295, 0.710, 0.07), (-0.222, 0.735, 0.255), 0.030)]), False,
    [(((0.160, 0.795, 0.270), (-0.90, 0.22, 0.35), (0.10, 0.75, 0.60)), 1, 1.05, 0.7, True), (((-0.218, 0.737, 0.260), (0.70, -0.06, 0.70), (0, 1, 0.1)), -1, 0.22, 0.3, False)],
    (6900, 3900, 600))

finish("BronzePhysician")
