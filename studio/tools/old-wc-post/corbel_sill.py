"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/old-wc-post/corbel_sill.py -- src/landmarks/old-wc-post/close/corbel-sill.js
Ornamental projecting colonial window sill with sculpted S-scroll twin corbel brackets & central apron
(explicitly cited on the AMO Declared Monument plaque: "ornamental sills to the arched window openings").
Local coords: centered horizontally (u=0), y=0 at top of window sill shelf, d=0 at wall face (+d outward).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Projecting moulded stone sill shelf (w=1.22 m, top y=0.0, thickness 0.095 m, projection +0.23 m)
# Slightly sloped top weathering surface & crisp underside drip lip
sill_sec_uy = [
    (-0.03, 0.00),
    (0.225, -0.012),
    (0.235, -0.038),
    (0.215, -0.072),
    (0.185, -0.095),
    (-0.03, -0.095),
]
# Sweep sill profile along u from -0.61 to +0.61
r_l = b.row([(-0.61, y, d) for d, y in sill_sec_uy])
r_r = b.row([(0.61, y, d) for d, y in sill_sec_uy])
b.loft([r_l, r_r], closed=False, cap_ends=True)

# Subtle end-return ears under sill corners
for s in (-1.0, 1.0):
    b.box(s * 0.56, -0.108, 0.085, 0.09, 0.036, 0.19)

# 2. Central stepped decorative apron panel tucked between the two corbel brackets (amo_DM040_3.jpg, 2025 photo)
b.box(0.0, -0.165, 0.042, 0.62, 0.14, 0.11)
b.box(0.0, -0.242, 0.025, 0.54, 0.038, 0.075)

# 3. Sculpted twin S-scroll / cyma-curved corbel brackets supporting the outer sill ends (u = ±0.38 m)
def add_corbel(uc):
    # Profile in (y, d) from bottom tip (-0.31) up to sill underside (-0.095)
    # Builds a graceful classical S-curve ogee console bracket!
    n = 14
    prof = [(-0.02, -0.315)]
    for i in range(n + 1):
        t = i / n
        y = -0.315 + t * 0.220
        # S-scroll projection: narrow rounded toe at bottom, sweeping outward into bold upper volute
        s = 0.5 - 0.5 * cos(pi * t)
        d = 0.045 + 0.145 * s + 0.018 * cos(2.0 * pi * t)
        prof.append((d, y))
    prof.append((-0.02, -0.095))
    hw = 0.072
    r0 = b.row([(uc - hw, y, d) for d, y in prof])
    r1 = b.row([(uc + hw, y, d) for d, y in prof])
    b.loft([r0, r1], closed=False, cap_ends=True)
    # Recessed side flute / shoulder cap at top of bracket
    b.box(uc, -0.115, 0.095, 0.162, 0.042, 0.205)

add_corbel(-0.37)
add_corbel(0.37)

b.export("OWCPCorbelSill", "owcpCorbelSill", bevel=0.0, split_angle=0.58)
