"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/pmq/pmq_gate_logo.py -- src/landmarks/pmq/close/pmq-gate-logo.js
Sculpted 3D cutout 'PMQ' monumental stencil-serif typography integrated into PMQ's contemporary
steel-framed entrance gates at Staunton Street and 35 Aberdeen Street.
Ref: Entrance_of_the_former_Central_School_201407.jpg (ref 06.jpg), HK_SW_Aberdeen_Street_PMQ_name_sign_n_tree_May_2022_Px3_01.jpg.
Local coords: centered horizontally u in [-0.72 .. +0.72], vertical y in [0.0 .. 2.28], thickness d in [-0.028 .. +0.028].
"""
import sys

sys.dont_write_bytecode = True

from math import pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft

c = Craft()

D0, D1 = -0.026, 0.026

# 1. Bold stencil-serif 'P' (upper-left, y in [1.34 .. 2.20], u in [-0.66 .. +0.18]) — iconic PMQ gate motif!
# Left vertical stem + top & bottom classical horizontal serifs
c.box(-0.46, 1.77, 0.0, 0.22, 0.84, 0.052)
c.box(-0.44, 2.17, 0.0, 0.36, 0.06, 0.052)
c.box(-0.46, 1.37, 0.0, 0.36, 0.06, 0.052)
# Rounded half-bowl of 'P' (centered at u=-0.26, y=1.94, outer r=0.26, inner r=0.08, right semicircle)
c.ring_d(-0.26, 1.94, 0.08, 0.26, D0, D1, segs=16, a0=-pi / 2, a1=pi / 2)
# Connecting horizontal arms joining stem to bowl
c.box(-0.32, 2.12, 0.0, 0.20, 0.16, 0.052)
c.box(-0.32, 1.76, 0.0, 0.20, 0.14, 0.052)

# 2. Geometric stencil 'M' (mid-right, y in [0.96 .. 1.38], u in [+0.14 .. +0.64])
c.box(0.18, 1.17, 0.0, 0.08, 0.42, 0.052)
c.box(0.60, 1.17, 0.0, 0.08, 0.42, 0.052)
# Diagonal V-strokes of 'M'
poly_m_left = [(0.18, 1.38), (0.27, 1.38), (0.43, 1.00), (0.35, 1.00)]
poly_m_right = [(0.51, 1.38), (0.60, 1.38), (0.43, 1.00), (0.35, 1.00)]
c.prism_d(poly_m_left, D0, D1)
c.prism_d(poly_m_right, D0, D1)

# 3. Iconic circular split-tail 'Q' (lower-center, y in [0.14 .. 0.86], u in [-0.36 .. +0.36])
# Circular ring of 'Q' with clean vertical drop tail (signature PMQ emblem!)
c.ring_d(-0.02, 0.54, 0.15, 0.34, D0, D1, segs=24)
# Signature vertical pendant tail dropping through the bottom of the 'Q' (matching ref 06.jpg & 08.jpg!)
c.box(-0.02, 0.26, 0.0, 0.13, 0.36, 0.054)

c.export("PmqGateLogo", "pmqGateLogo", bevel=0.005, split_angle=0.55)
