"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/lui-seng-chun/seated_patient.py -- src/landmarks/lui-seng-chun/close/seated-patient.js
The leaning patient of the two bronze men in the yard; see bronze_men.py.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from bronze_men import bow, finish, man

bpy.ops.wm.read_factory_settings(use_empty=True)
# The patient: his left arm reaches across to the other man's knee, palm up; the right hand is gathered at his chest.
man(-0.36, 0.17, 0.80, 0.52, -0.02, (0, 1.228, bow(1.2) + 0.040),
    dict(wide=0.92, bend=bow, collar=0.75, set=0.012, nape=-0.012, seed=0.35, side=1, round=False,
         arms=[((0.172, 0.925, 0.09), (0.285, 0.705, 0.13), (0.335, 0.672, 0.285), 0.035), ((-0.172, 0.925, 0.09), (-0.255, 0.700, 0.16), (-0.115, 0.815, 0.305), 0.055)]), True,
    [(((0.337, 0.672, 0.290), (0.10, -0.06, 1.0), (0.10, -1.0, -0.06)), 1, 0.30, 0.2, False), (((-0.110, 0.820, 0.305), (0.50, 0.85, 0.02), (0.35, -0.15, 1.0)), -1, 0.62, 0.7, False)],
    (6900, 3900, 600))
finish("BronzePatient")
