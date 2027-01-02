"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/cornice.py -- src/landmarks/cape-daguilar/close/cornice.js
1875 Cape D'Aguilar Lighthouse softened three-stepped classical gallery cornice,
slim low whitewashed parapet fascia (exact 16.jpg / 01.jpg proportion), rounded coping lip,
and circular gallery deck floor.
Origin at tower center on ground datum (y=0 -> Y0); spans y = 8.42..9.70 m (exact AMO 9.7 m).
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit

kit = MeshKit()

# Profile calibrated directly to AMO DM080_4 (16.jpg) & Commons 01.jpg, 03.jpg:
# Graceful soft rounded 3-ring classical flare from r=2.355 m (y=8.45 m) to r=2.86 m (y=9.34 m),
# crowned by a SLIM crisp vertical gallery rim fascia (y=9.34..9.66 m = 0.32 m, matching 16.jpg!).
profile = [
    (8.42, 2.320),   # tuck slightly inside top of tapered shaft
    (8.45, 2.355),   # shaft top neck
    (8.51, 2.388),   # smooth concave neck fillet
    (8.59, 2.465),   # ring 1 soft rounded lower ovolo
    (8.66, 2.508),   # ring 1 gentle crest
    (8.72, 2.515),   # ring 1 soft transition step
    (8.80, 2.595),   # ring 2 smooth middle torus curve
    (8.89, 2.668),   # ring 2 broad crest
    (8.96, 2.678),   # ring 2 soft transition step
    (9.05, 2.755),   # ring 3 graceful upper corona flare
    (9.16, 2.828),   # ring 3 rounded shoulder
    (9.26, 2.852),   # smooth bevel into slim gallery rim
    (9.34, 2.862),   # slim vertical gallery fascia bottom
    (9.64, 2.862),   # slim vertical gallery fascia top (0.30 m crisp band matching 16.jpg!)
    (9.67, 2.874),   # subtle rounded weather lip beading
    (9.70, 2.848),   # gallery rim coping top outer edge
    (9.70, 2.740),   # coping top inner edge
    (9.66, 2.700),   # gentle step onto waterproofed circular gallery deck
    (9.66, 0.350),   # inner deck surface
]

kit.lathe(profile, u0=0.0, d0=0.0, segs=64, cap_bot=True, cap_top=True)

kit.export("CapeDaguilarCornice", "cdCornice", bevel=0.0, split_angle=0.88)
