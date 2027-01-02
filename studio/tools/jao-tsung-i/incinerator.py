"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/incinerator.py -- src/landmarks/jao-tsung-i/close/incinerator.js
Historic 1920s red-brick Old Incinerator chimney & furnace (古焚化爐) of the Former Lai Chi Kok
Hospital / Jao Tsung-I Academy (verified on 19.jpg / Commons panoramio (13) & LandsD basemap INC).
Features weathered concrete pedestal base, smooth four-sided sloped brick transition frustum
(no chunky staircase blocks!), protruding sloped firebox with concrete brow hood and detailed
cast-iron double furnace doors with frame/latch/hinges, tapering square brick chimney stack,
and 4 crisp open top flue vents under a projecting concrete cornice cap.
Origin at center of concrete furnace base (0, 0, 0), furnace hatch facing +Z, height 4.68 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Weathered concrete furnace pedestal base (y = 0.00..1.16 m)
b.box(0.0, 0.58, 0.0, 1.54, 1.16, 1.54)
# Front concrete hearth step & ash tray sill below sloped firebox (+Z)
b.box(0.0, 0.15, 1.05, 1.48, 0.30, 0.64)
b.box(0.0, 1.06, 0.90, 1.06, 0.14, 0.28)

# 2. Smoothly tapering four-sided brick shoulder frustum (y = 1.16..1.78 m, verified smooth taper on 19.jpg!)
b.tapered_box(0.0, 1.16, -0.06, 1.46, 1.46, 1.78, 0.92, 0.92)

# 3. Protruding sloped front firebox & projecting concrete brow hood (y = 1.12..1.76 m)
hood_rows = [
    b.row([(-0.46, 1.12, 0.50), (0.46, 1.12, 0.50), (0.46, 1.12, 0.96), (-0.46, 1.12, 0.96)]),
    b.row([(-0.46, 1.62, 0.40), (0.46, 1.62, 0.40), (0.46, 1.62, 0.72), (-0.46, 1.62, 0.72)]),
]
b.loft(hood_rows, closed=False, cap_ends=True)
# Distinct projecting concrete brow hood capping the sloped furnace firebox (19.jpg!)
cap_rows = [
    b.row([(-0.52, 1.60, 0.34), (0.52, 1.60, 0.34), (0.52, 1.60, 0.78), (-0.52, 1.60, 0.78)]),
    b.row([(-0.52, 1.71, 0.34), (0.52, 1.71, 0.34), (0.52, 1.71, 0.74), (-0.52, 1.71, 0.74)]),
]
b.loft(cap_rows, closed=False, cap_ends=True)

# 4. Detailed sloped cast-iron double furnace doors, outer perimeter frame, hinge pins & central latch bar (+Z > 0.72)
def sloped_slab(x0, x1, t0, t1, d_off, thick):
    """Build a sloped rectangular plate along the firebox face (t=0 at bottom y=1.14,z=0.96 -> t=1 at top y=1.60,z=0.73)."""
    y0, z0 = 1.14 + 0.46 * t0, 0.96 - 0.23 * t0
    y1, z1 = 1.14 + 0.46 * t1, 0.96 - 0.23 * t1
    # Outward normal of slope is approx (0, 0.447, 0.894)
    ny, nz = 0.447, 0.894
    r0 = b.row([
        (x0, y0 + ny * d_off, z0 + nz * d_off),
        (x1, y0 + ny * d_off, z0 + nz * d_off),
        (x1, y1 + ny * d_off, z1 + nz * d_off),
        (x0, y1 + ny * d_off, z1 + nz * d_off),
    ])
    r1 = b.row([
        (x0, y0 + ny * (d_off + thick), z0 + nz * (d_off + thick)),
        (x1, y0 + ny * (d_off + thick), z0 + nz * (d_off + thick)),
        (x1, y1 + ny * (d_off + thick), z1 + nz * (d_off + thick)),
        (x0, y1 + ny * (d_off + thick), z1 + nz * (d_off + thick)),
    ])
    b.loft([r0, r1], closed=False, cap_ends=True)

# Outer cast-iron perimeter frame flange
sloped_slab(-0.42, 0.42, 0.00, 0.98, 0.00, 0.032)
# Twin slightly proud cast-iron door leaves with central vertical seam & raised panel borders
for s in (-1.0, 1.0):
    xa, xb = (0.015, 0.37) if s > 0 else (-0.37, -0.015)
    sloped_slab(xa, xb, 0.07, 0.91, 0.032, 0.026)
    # Recessed decorative panel rim inside each iron door leaf
    sloped_slab(xa + 0.04, xb - 0.04, 0.18, 0.80, 0.058, 0.012)
    # Pair of exterior iron hinge barrels along outer edges
    hx0, hx1 = (0.37, 0.41) if s > 0 else (-0.41, -0.37)
    sloped_slab(hx0, hx1, 0.22, 0.34, 0.045, 0.028)
    sloped_slab(hx0, hx1, 0.66, 0.78, 0.045, 0.028)
# Central vertical latch bar & horizontal iron handle
sloped_slab(-0.022, 0.022, 0.08, 0.90, 0.058, 0.020)
sloped_slab(-0.10, 0.12, 0.46, 0.54, 0.078, 0.026)

# 5. Gently tapering square red-brick chimney stack (y = 1.78..4.02 m)
b.tapered_box(0.0, 1.78, -0.06, 0.92, 0.92, 4.02, 0.80, 0.80)

# 6. Four slender corner brick piers framing 4 crisp open square top flue vents (y = 4.02..4.46 m, 19.jpg!)
for sx in (-1.0, 1.0):
    for sz in (-1.0, 1.0):
        b.box(sx * 0.305, 4.24, -0.06 + sz * 0.305, 0.19, 0.44, 0.19)

# 7. Projecting weathered concrete cornice slab & low pyramidal cap (y = 4.46..4.70 m)
b.box(0.0, 4.50, -0.06, 1.02, 0.09, 1.02)
b.tapered_box(0.0, 4.545, -0.06, 0.94, 0.94, 4.70, 0.20, 0.20)

b.export("JtiaIncinerator", "jtiaIncinerator", bevel=0.004, split_angle=0.62)
