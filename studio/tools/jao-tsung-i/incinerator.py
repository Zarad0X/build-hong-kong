"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/jao-tsung-i/incinerator.py -- src/landmarks/jao-tsung-i/close/incinerator.js
Historic 1920s red-brick Old Incinerator chimney & furnace (古焚化爐) of the Former Lai Chi Kok
Hospital / Jao Tsung-I Academy (verified from Commons panoramio (13) & LandsD basemap INC).
Origin at center of concrete furnace base (0, 0, 0), furnace hatch facing +Z, height 4.65 m (+Y).
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import MeshBuilder

b = MeshBuilder()

# 1. Concrete furnace pedestal base (y = 0.00..1.16 m)
b.box(0.0, 0.58, 0.0, 1.54, 1.16, 1.54)
# Front ash hearth step & projecting concrete sill under furnace hatch (+Z)
b.box(0.0, 0.16, 1.08, 1.46, 0.32, 0.68)
b.box(0.0, 1.04, 0.88, 1.04, 0.12, 0.24)

# 2. Sloping front brick firebox hood housing twin angled cast-iron furnace doors (y = 1.10..1.72 m)
hood_rows = [
    b.row([(-0.46, 1.10, 0.52), (0.46, 1.10, 0.52), (0.46, 1.10, 0.96), (-0.46, 1.10, 0.96)]),
    b.row([(-0.46, 1.62, 0.42), (0.46, 1.62, 0.42), (0.46, 1.62, 0.72), (-0.46, 1.62, 0.72)]),
    b.row([(-0.48, 1.72, 0.38), (0.48, 1.72, 0.38), (0.48, 1.72, 0.76), (-0.48, 1.72, 0.76)]),
]
b.loft(hood_rows, closed=False, cap_ends=True)

# Twin cast-iron sloped furnace doors & central latch bar on front of firebox
for s in (-1.0, 1.0):
    d0 = b.row([
        (s * 0.02, 1.16, 0.965), (s * 0.38, 1.16, 0.965),
        (s * 0.38, 1.56, 0.765), (s * 0.02, 1.56, 0.765),
    ])
    d1 = b.row([
        (s * 0.02, 1.17, 1.005), (s * 0.38, 1.17, 1.005),
        (s * 0.38, 1.57, 0.805), (s * 0.02, 1.57, 0.805),
    ])
    if s < 0:
        d0, d1 = d0[::-1], d1[::-1]
    b.loft([d0, d1], closed=False, cap_ends=True)

# 3. Four corbelled brick steps transitioning pedestal into main chimney shaft (y = 1.16..1.76 m)
for k in range(4):
    yk = 1.16 + k * 0.15
    wk = 1.44 - k * 0.14
    b.box(0.0, yk + 0.075, -0.06, wk, 0.15, wk)

# 4. Gently tapering square red-brick chimney stack (y = 1.76..4.02 m)
b.tapered_box(0.0, 1.76, -0.06, 0.94, 0.94, 4.02, 0.84, 0.84)

# 5. Four corner brick piers framing open flue vents at top (y = 4.02..4.42 m)
for sx in (-1.0, 1.0):
    for sz in (-1.0, 1.0):
        b.box(sx * 0.31, 4.22, -0.06 + sz * 0.31, 0.22, 0.40, 0.22)

# 6. Projecting concrete cornice slab & low pyramidal cap (y = 4.42..4.68 m)
b.box(0.0, 4.47, -0.06, 1.04, 0.10, 1.04)
b.tapered_box(0.0, 4.52, -0.06, 0.96, 0.96, 4.68, 0.22, 0.22)

b.export("JtiaIncinerator", "jtiaIncinerator", bevel=0.005, split_angle=0.58)
