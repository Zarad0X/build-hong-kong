"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/pmq/qube_spider_fin.py -- src/landmarks/pmq/close/qube-spider-fin.js
Structural vertical glass-fin and brushed stainless-steel 4-point spider patch-fitting bracket
assembly articulating The Qube's double-height floating exhibition curtain wall (2/F-3/F).
Ref: The_CUBE.jpg, PMQ_building_in_Sheung_Wan.jpg (ref 07.jpg), PMQ_20-05-2022(3).jpg.
Local coords: origin at base of glass curtain wall on white girder top (y = 0), height 6.08 m,
glass plane at d = 0, structural fin projects inward to -d = 0.34 m and spider caps proud to +d = 0.06 m.
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

H = 6.08

# 1. Sleek recessed internal vertical structural stabilizer fin tucked BEHIND flush Qube glazing
# Blade fin strictly inside curtain wall (thickness u = 0.036 m, depth d in [-0.36 .. -0.025])
c.box(0.0, H / 2, -0.19, 0.036, H, 0.33)
# Top & bottom concealed steel shoe channels gripping fin to Qube structure
c.box(0.0, 0.10, -0.20, 0.085, 0.20, 0.38)
c.box(0.0, H - 0.12, -0.20, 0.085, 0.24, 0.38)

# 2. Five vertical tiers of compact internal 4-point stainless-steel spider fittings (flush behind outer glass per 26.jpg!)
for y_node in (0.28, 1.72, 3.16, 4.60, H - 0.18):
    # Central compact splice clamp on internal fin
    c.box(0.0, y_node, -0.11, 0.068, 0.20, 0.20)
    for su in (-1, 1):
        arm_poly = [
            (0.0, y_node + 0.042),
            (su * 0.125, y_node + 0.022),
            (su * 0.125, y_node - 0.022),
            (0.0, y_node - 0.042),
        ]
        if su < 0:
            arm_poly.reverse()
        c.prism_d(arm_poly, -0.06, -0.015)
        for sy in (-1, 1):
            c.tube_path(
                [(su * 0.105, y_node + sy * 0.068, -0.055), (su * 0.105, y_node + sy * 0.068, -0.012)],
                0.018,
                segs=8,
                cap_ends=True,
            )
            c.tube_path(
                [(0.0, y_node, -0.045), (su * 0.105, y_node + sy * 0.068, -0.02)],
                0.013,
                segs=6,
                cap_ends=True,
            )

c.export("QubeSpiderFin", "pmqQubeSpiderFin", bevel=0.0, split_angle=0.58)
