"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cape-daguilar/cornice.py -- src/landmarks/cape-daguilar/close/cornice.js
1875 Cape D'Aguilar Lighthouse three-stepped corbeled classical granite gallery cornice,
vertical whitewashed parapet fascia, coping lip, and circular gallery deck floor.
Origin at tower center on terrace deck (y=0); spans y = 8.42..9.72 m (exact AMO 9.7 m masonry crown).
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from geo_util import MeshKit

kit = MeshKit()

# Profile verified from AMO DM080_1.jpg, DM080_4.jpg & Commons 02.jpg, 04.jpg, 13.jpg:
# Shaft meets cornice at y=8.45 m, r=2.355 m; flares through 3 rounded classical stepped rings
# out to r=3.01 m vertical upper gallery fascia drum (y=9.08..9.68 m) with top rim lip.
profile = [
    (8.42, 2.320),   # tuck slightly inside top of tapered shaft (zero seam gap)
    (8.45, 2.355),   # shaft top neck
    (8.48, 2.390),   # lower astragal fillet
    (8.53, 2.475),   # ring 1 lower torus bulge
    (8.59, 2.510),   # ring 1 crest
    (8.63, 2.495),   # recessed shadow cove 1
    (8.68, 2.580),   # ring 2 lower ovolo curve
    (8.75, 2.685),   # ring 2 bold middle torus
    (8.81, 2.715),   # ring 2 top crest
    (8.85, 2.695),   # recessed shadow cove 2
    (8.91, 2.815),   # ring 3 broad corbeled cavetto/corona
    (8.99, 2.935),   # ring 3 outer shoulder
    (9.05, 2.970),   # drip fillet transition
    (9.08, 3.005),   # vertical gallery fascia bottom edge
    (9.11, 3.015),   # crisp outer gallery drum face
    (9.64, 3.015),   # top of gallery fascia drum
    (9.68, 3.028),   # subtle weather lip beading
    (9.72, 3.000),   # gallery rim coping top outer edge
    (9.72, 2.880),   # coping top inner edge
    (9.68, 2.840),   # slight drop onto waterproofed circular gallery deck
    (9.68, 0.400),   # inner deck surface (pedestal sits over center)
]

kit.lathe(profile, u0=0.0, d0=0.0, segs=64, cap_bot=True, cap_top=True)

kit.export("CapeDaguilarCornice", "cdCornice", bevel=0.0, split_angle=0.62)
