"""blender -b --factory-startup --python-exit-code 1 -P studio/tools/temple-street/dougong_bracket.py -- src/landmarks/temple-street/close/dougong-bracket.js
Sculpted stylized crimson stepped dougong bracket cluster (斗栱 / 駝峰座斗) supporting the central roof soffit
above the upper main crossbeam of Temple Street Archway (verified clearly in crop_arch_top.jpg & 07_2024_apr_02.jpg).
Features central square bearing block (升斗), curved sweeping bracket arms (華栱 / 翹) projecting both laterally
(along X) and front-to-back (along Z), and upper bearing cap blocks receiving the white plaster roof soffit.
Local coords: origin (0,0,0) seated on top of upper red crossbeam (world y = 8.24 m), total height 0.66 m.
"""
import sys

sys.dont_write_bytecode = True

from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parent))
from mesh_util import MeshBuilder

b = MeshBuilder()

# 1. Central stout vertical post / bearing core (0.28 m wide x 0.44 m deep x 0.66 m tall)
b.box(0.0, 0.33, 0.0, 0.28, 0.66, 0.44)

# 2. Lower stepped cross-arm (泥道栱) along X with curved upturned cradle ends
def add_bracket_arm_x(y_bot, half_span, thick_z):
    # Profile of curved upturned bracket arm in (u, y) swept across z in [-thick_z/2, +thick_z/2]
    pts_2d = [
        (-half_span,        y_bot + 0.28),
        (-half_span + 0.08, y_bot + 0.28),
        (-half_span + 0.09, y_bot + 0.14),
        (-0.14,             y_bot + 0.14),
        ( 0.14,             y_bot + 0.14),
        ( half_span - 0.09, y_bot + 0.14),
        ( half_span - 0.08, y_bot + 0.28),
        ( half_span,        y_bot + 0.28),
        ( half_span - 0.01, y_bot + 0.10),
        ( half_span - 0.08, y_bot + 0.02),
        ( half_span - 0.18, y_bot + 0.00),
        (-half_span + 0.18, y_bot + 0.00),
        (-half_span + 0.08, y_bot + 0.02),
        (-half_span + 0.01, y_bot + 0.10),
    ]
    hz = thick_z * 0.5
    r0 = b.row([(u, y, -hz) for u, y in pts_2d])
    r1 = b.row([(u, y,  hz) for u, y in pts_2d])
    b.loft([r0, r1], closed=False, cap_ends=True)


add_bracket_arm_x(0.08, 0.34, 0.26)

# 3. Transverse front-to-back curved cantilever bracket (華栱) projecting along ±Z under the eaves
def add_bracket_arm_z(y_bot, half_span, thick_x):
    pts_2d = [
        (-half_span,        y_bot + 0.26),
        (-half_span + 0.08, y_bot + 0.26),
        (-half_span + 0.09, y_bot + 0.13),
        (-0.16,             y_bot + 0.13),
        ( 0.16,             y_bot + 0.13),
        ( half_span - 0.09, y_bot + 0.13),
        ( half_span - 0.08, y_bot + 0.26),
        ( half_span,        y_bot + 0.26),
        ( half_span - 0.01, y_bot + 0.09),
        ( half_span - 0.08, y_bot + 0.02),
        ( half_span - 0.18, y_bot + 0.00),
        (-half_span + 0.18, y_bot + 0.00),
        (-half_span + 0.08, y_bot + 0.02),
        (-half_span + 0.01, y_bot + 0.09),
    ]
    hx = thick_x * 0.5
    r0 = b.row([(-hx, y, d) for d, y in pts_2d])
    r1 = b.row([( hx, y, d) for d, y in pts_2d])
    b.loft([r0, r1], closed=False, cap_ends=True)


add_bracket_arm_z(0.18, 0.44, 0.24)

# 4. Stepped upper bearing cap block (大斗) meeting white soffit cleanly
b.box(0.0, 0.59, 0.0, 0.38, 0.14, 0.54)

b.export("TempleStreetDougongBracket", "tsDougongBracket", bevel=0.008, split_angle=0.58)
