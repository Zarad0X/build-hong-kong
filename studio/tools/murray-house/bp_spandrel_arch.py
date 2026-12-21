"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/murray-house/bp_spandrel_arch.py -- src/landmarks/murray-house/close/bp-spandrel-arch.js
1909 Edwardian openwork wrought-iron & cast-iron arched filigree spandrel bracket for Blake Pier at Stanley.
Matches the pierced lacy circular & teardrop spandrel silhouettes documented in 2015–2023 Blake Pier photos.
Origin at bottom center of arch springing line (0, 0, 0); unit span 3.10 m (-1.55..+1.55), rise 1.24 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

HALF = 1.55     # half-bay span between column centers
TOP_Y = 1.24    # top chord height above springing line
CROWN_Y = 1.10  # arch intrados crown height

# 1. Double-flanged horizontal top beam chord & soffit rib
b.box(0.0, TOP_Y - 0.025, 0.0, HALF * 2.0, 0.050, 0.145)
b.box(0.0, TOP_Y - 0.085, 0.0, HALF * 2.0, 0.075, 0.064)

# 2. Vertical end mounting straps hugging left & right cast-iron columns
for s in (-1.0, 1.0):
    b.box(s * (HALF - 0.045), TOP_Y * 0.50, 0.0, 0.090, TOP_Y, 0.115)
    # Moulded springing bracket shoe at y = 0.00
    b.box(s * (HALF - 0.06), 0.045, 0.0, 0.15, 0.090, 0.15)

# 3. Graceful swept elliptical/semicircular iron arch rib with I-beam flanges
arch_pts = []
n_arc = 28
for i in range(n_arc + 1):
    a = pi * i / n_arc  # 0 (right) -> pi (left)
    u = (HALF - 0.04) * cos(a)
    # Smooth three-centered Victorian pier arch curve rising cleanly from y=0.02 to CROWN_Y
    y = 0.02 + (CROWN_Y - 0.02) * (sin(a) ** 0.78)
    arch_pts.append((u, y))

# Sweep thick moulded flanged cross-section along the arch rib
web_sec = [
    (-0.045, -0.055),
    (0.045, -0.055),
    (0.045, 0.055),
    (-0.045, 0.055),
]
flange_sec = [
    (-0.022, -0.082),
    (0.022, -0.082),
    (0.022, 0.082),
    (-0.022, 0.082),
]
b.sweep_uy(arch_pts, web_sec, closed=False)
b.sweep_uy(arch_pts, flange_sec, closed=False)

# 4. Sculpted openwork Victorian circular & teardrop filigree rings + struts in BOTH spandrels
for s in (-1.0, 1.0):
    # Primary large spandrel ring
    b.ring_uy(s * 1.15, 0.85, 0.165, 0.218, 0.058, segs=18)
    # Delicate inner quatrefoil/cross hub inside primary ring
    b.strut_uy(s * 0.99, 0.85, s * 1.31, 0.85, 0.024, 0.040)
    b.strut_uy(s * 1.15, 0.69, s * 1.15, 1.01, 0.024, 0.040)
    b.ring_uy(s * 1.15, 0.85, 0.025, 0.058, 0.054, segs=12)

    # Secondary upper inner ring nestled toward the arch crown
    b.ring_uy(s * 0.72, 1.02, 0.082, 0.124, 0.054, segs=14)

    # Lower teardrop / trefoil ring tucked beside column shaft
    b.ring_uy(s * 1.36, 0.45, 0.078, 0.118, 0.054, segs=14)

    # Small upper-outer corner ringlet
    b.ring_uy(s * 1.41, 1.08, 0.042, 0.072, 0.050, segs=12)

    # Lace web tie bars linking rings cleanly to top chord, column strap, and arch rib
    b.strut_uy(s * 1.48, 0.62, s * 0.92, 1.18, 0.032, 0.046)
    b.strut_uy(s * 1.48, 0.26, s * 1.26, 0.68, 0.030, 0.044)
    b.strut_uy(s * 0.54, 1.18, s * 0.54, 1.01, 0.030, 0.044)

# Central keystone boss bar connecting crown to top chord
b.box(0.0, (CROWN_Y + TOP_Y) * 0.5, 0.0, 0.080, TOP_Y - CROWN_Y + 0.04, 0.088)

b.export("BlakePierSpandrelArch", "bpSpandrelArch", bevel=0.0, split_angle=0.58)
