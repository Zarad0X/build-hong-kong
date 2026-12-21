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

# 1. Vertical structural steel/glass stabilizer mullion fin recessed behind curtain wall
# Chamfered vertical blade fin (thickness u = 0.055 m, depth d in [-0.36 .. +0.01])
c.box(0.0, H / 2, -0.175, 0.052, H, 0.35)
# Top & bottom steel shoe channels gripping fin to Qube steel structure
c.box(0.0, 0.12, -0.19, 0.11, 0.24, 0.42)
c.box(0.0, H - 0.14, -0.19, 0.11, 0.28, 0.42)

# 2. Five vertical tiers of sculpted 4-point stainless-steel spider patch fittings (ref 07.jpg & ext_qube.jpg)
for y_node in (0.28, 1.72, 3.16, 4.60, H - 0.18):
    # Central stainless splice plate clamping the fin
    c.box(0.0, y_node, -0.10, 0.095, 0.28, 0.26)
    # Tapered horizontal stainless spider arms extending left/right to grip adjacent glass panes
    for su in (-1, 1):
        arm_poly = [
            (0.0, y_node + 0.06),
            (su * 0.16, y_node + 0.032),
            (su * 0.16, y_node - 0.032),
            (0.0, y_node - 0.06),
        ]
        if su < 0:
            arm_poly.reverse()
        c.prism_d(arm_poly, -0.04, 0.025)
        # Circular stainless routel patch bolt bosses protruding cleanly on outer glass face
        for sy in (-1, 1):
            c.tube_path(
                [(su * 0.135, y_node + sy * 0.085, -0.02), (su * 0.135, y_node + sy * 0.085, 0.055)],
                0.028,
                segs=10,
                cap_ends=True,
            )
            # Connecting angled spider sub-arm to upper/lower bolt
            c.tube_path(
                [(0.0, y_node, -0.01), (su * 0.135, y_node + sy * 0.085, 0.02)],
                0.018,
                segs=6,
                cap_ends=True,
            )

c.export("QubeSpiderFin", "pmqQubeSpiderFin", bevel=0.0, split_angle=0.58)
