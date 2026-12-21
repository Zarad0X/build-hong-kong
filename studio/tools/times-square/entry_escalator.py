"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/entry_escalator.py -- src/landmarks/times-square/close/entry-escalator.js
Times Square (時代廣場) iconic Triple Parallel Grand Express Escalators rising directly from the Open Piazza
main colonnade (y=0.0, z=0.0) into the 2/F Atrium lobby (y=8.75 m, z=-14.20 m) per curated/17.jpg & 18.jpg!
Features 3 parallel escalator flights (total width 6.10 m), 34 grooved steps per flight, solid truss side aprons,
and 4 sweeping stainless-steel balustrades with semicircular rounded newel ends at both landings.
Local Three.js coords: origin at bottom center on Piazza deck; escalators ascend along -Z (inward into mall) & +Y.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def pt(x, y, z):
    return (x, -z, y)


def add_box(x0, y0, z0, w, h, d):
    hw, hh, hd = w / 2.0, h / 2.0, d / 2.0
    vs = [
        bm.verts.new(pt(x0 - hw, y0 - hh, z0 - hd)),
        bm.verts.new(pt(x0 + hw, y0 - hh, z0 - hd)),
        bm.verts.new(pt(x0 + hw, y0 + hh, z0 - hd)),
        bm.verts.new(pt(x0 - hw, y0 + hh, z0 - hd)),
        bm.verts.new(pt(x0 - hw, y0 - hh, z0 + hd)),
        bm.verts.new(pt(x0 + hw, y0 - hh, z0 + hd)),
        bm.verts.new(pt(x0 + hw, y0 + hh, z0 + hd)),
        bm.verts.new(pt(x0 - hw, y0 + hh, z0 + hd)),
    ]
    for f in (
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7),
    ):
        bm.faces.new([vs[i] for i in f])


def add_extruded_profile_x(profile_yz, x_center, thickness):
    """Extrude a closed 2D polygon in (y, z) along X centered at x_center with width=thickness."""
    hx = thickness / 2.0
    left = [bm.verts.new(pt(x_center - hx, y, z)) for y, z in profile_yz]
    right = [bm.verts.new(pt(x_center + hx, y, z)) for y, z in profile_yz]
    n = len(profile_yz)
    bm.faces.new(list(reversed(left)))
    bm.faces.new(right)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([left[i], left[j], right[j], right[i]])


# Escalator run dimensions:
# Bottom horizontal landing: z = 0.0 .. -1.35 m (y = 0.0)
# Inclined 31.5° flight: z = -1.35 .. -13.65 m (run = 12.30 m, rise = 8.40 m)
# Top horizontal landing: z = -13.65 .. -15.00 m (y = 8.40 m)
Z_BOT = 0.0
Z_RUN0 = -1.35
Z_RUN1 = -13.65
Z_TOP = -15.00
Y_TOP = 8.40

# 1. Four sculpted side & divider balustrades with rounded semicircular newel ends!
# Flight centers: x = -2.02, 0.0, +2.02 (each flight clear tread width = 1.48 m, balustrade thickness = 0.44 m)
BAL_XS = (-3.00, -1.01, 1.01, 3.00)
BAL_H = 1.06  # handrail height above steps
NEWEL_R = 0.48

bal_profile = []
# Bottom semicircular curved newel nose centered at (y = 0.56, z = 0.0) sweeping forward to z = +0.48
for i in range(9):
    ang = -pi / 2.0 + pi * i / 8.0  # bottom (-pi/2) -> front (+Z, 0) -> top (+pi/2)
    bal_profile.append((0.56 + NEWEL_R * sin(ang), 0.0 + NEWEL_R * cos(ang)))
# Top handrail edge climbing from bottom landing up the slope to top landing
bal_profile.append((BAL_H, Z_RUN0 + 0.12))
bal_profile.append((Y_TOP + BAL_H, Z_RUN1 + 0.12))
# Top semicircular newel nose centered at (y = Y_TOP + 0.56, z = Z_TOP) sweeping back to z = Z_TOP - 0.48
for i in range(9):
    ang = pi / 2.0 + pi * i / 8.0
    bal_profile.append((Y_TOP + 0.56 + NEWEL_R * sin(ang), Z_TOP + NEWEL_R * cos(ang)))
# Underside structural truss soffit returning down to bottom landing
bal_profile.append((Y_TOP - 0.72, Z_RUN1 - 0.15))
bal_profile.append((0.02, Z_RUN0 - 0.15))

for bx in BAL_XS:
    w_bal = 0.46 if abs(bx) > 2.0 else 0.50
    add_extruded_profile_x(bal_profile, bx, w_bal)
    # Recessed black rubber moving handrail cap strip along top of each balustrade
    handrail_prof = [
        (BAL_H + 0.02, Z_BOT + 0.35),
        (BAL_H + 0.09, Z_BOT + 0.35),
        (BAL_H + 0.09, Z_RUN0 + 0.15),
        (Y_TOP + BAL_H + 0.09, Z_RUN1 + 0.15),
        (Y_TOP + BAL_H + 0.09, Z_TOP - 0.30),
        (Y_TOP + BAL_H + 0.02, Z_TOP - 0.30),
        (Y_TOP + BAL_H + 0.02, Z_RUN1 + 0.12),
        (BAL_H + 0.02, Z_RUN0 + 0.12),
    ]
    add_extruded_profile_x(handrail_prof, bx, 0.16)

# 2. Three parallel flights of 32 individual escalator steps + bottom & top comb plates + underside truss deck
FLIGHT_XS = (-2.01, 0.0, 2.01)
N_STEPS = 32
dz_step = (Z_RUN1 - Z_RUN0) / N_STEPS
dy_step = Y_TOP / N_STEPS

for fx in FLIGHT_XS:
    # Bottom comb landing plate
    add_box(fx, 0.04, -0.68, 1.50, 0.08, 1.42)
    # Top comb landing plate
    add_box(fx, Y_TOP - 0.04, -14.32, 1.50, 0.08, 1.42)
    # Individual stepped treads
    for s in range(N_STEPS):
        sy = (s + 0.5) * dy_step
        sz = Z_RUN0 + (s + 0.5) * dz_step
        add_box(fx, sy, sz, 1.48, dy_step * 1.15, abs(dz_step) * 1.18)

# Solid structural underside truss belly linking all 3 flights (clean bottom profile when viewed from Piazza!)
truss_prof = [
    (0.0, Z_RUN0),
    (Y_TOP, Z_RUN1),
    (Y_TOP, Z_TOP),
    (Y_TOP - 0.95, Z_TOP),
    (Y_TOP - 0.95, Z_RUN1 - 0.20),
    (-0.15, Z_RUN0 - 0.25),
    (-0.15, Z_BOT),
    (0.0, Z_BOT),
]
add_extruded_profile_x(truss_prof, 0.0, 6.20)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("TimesSquareEntryEscalator")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareEntryEscalator", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsEntryEscalator",
    out_path,
    "Times Square triple grand entry escalators. Generated from studio/tools/times-square/entry_escalator.py",
)
