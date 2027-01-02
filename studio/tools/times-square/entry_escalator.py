"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/entry_escalator.py -- src/landmarks/times-square/close/entry-escalator.js
Times Square (時代廣場) iconic Triple Parallel Grand Express Escalators — SLEEK STAINLESS-STEEL CHASSIS,
SKIRT BOARDS, COMB LANDINGS & SLIM ROUNDED NEWEL CURBS (refs/13.jpg, 04.jpg)!
Intentionally excludes the clear tempered-glass balustrades, dark grooved steps, and black moving handrails
so close/details.js renders those in true crystal-clear glass, grooved dark charcoal treads, and matte black
rubber handrails (zero opaque solid metal balustrade slabs!).
Local Three.js coords: origin at bottom center on Piazza deck; escalators ascend along -Z & +Y into 2/F Atrium.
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
# Inclined flight: z = -1.35 .. -13.65 m (run = 12.30 m, rise = 8.40 m)
# Top horizontal landing: z = -13.65 .. -15.00 m (y = 8.40 m)
Z_BOT = 0.0
Z_RUN0 = -1.35
Z_RUN1 = -13.65
Z_TOP = -15.00
Y_TOP = 8.40

# 1. Four SLIM stainless-steel lower skirt decks & glass-clamp base curbs (height ONLY 0.28 m above steps!)
#    Leaves y = +0.28 .. +1.05 m completely OPEN for transparent tempered glass balustrades!
BAL_XS = (-3.02, -1.01, 1.01, 3.02)
SKIRT_H = 0.28

skirt_profile = [
    (0.0,           Z_BOT + 0.34),
    (0.24,          Z_BOT + 0.38),
    (SKIRT_H,       Z_BOT + 0.10),
    (SKIRT_H,       Z_RUN0 + 0.08),
    (Y_TOP + SKIRT_H, Z_RUN1 + 0.08),
    (Y_TOP + SKIRT_H, Z_TOP - 0.12),
    (Y_TOP + 0.22,  Z_TOP - 0.36),
    (Y_TOP - 0.56,  Z_TOP - 0.32),
    (Y_TOP - 0.62,  Z_RUN1 - 0.16),
    (-0.08,         Z_RUN0 - 0.16),
    (-0.08,         Z_BOT + 0.20),
]

for bx in BAL_XS:
    w_deck = 0.34 if abs(bx) > 2.0 else 0.42
    add_extruded_profile_x(skirt_profile, bx, w_deck)
    # Slim stainless bottom/top newel base pedestals (supporting the curved glass & black handrail loops)
    add_box(bx, 0.18, Z_BOT + 0.22, w_deck + 0.04, 0.36, 0.44)
    add_box(bx, Y_TOP + 0.18, Z_TOP - 0.22, w_deck + 0.04, 0.36, 0.44)

# 2. Stainless comb landing plates & slender structural underside truss belly linking the 3 flights
FLIGHT_XS = (-2.01, 0.0, 2.01)
for fx in FLIGHT_XS:
    add_box(fx, 0.03, -0.68, 1.54, 0.06, 1.44)
    add_box(fx, Y_TOP - 0.03, -14.32, 1.54, 0.06, 1.44)

truss_prof = [
    (-0.02,         Z_RUN0),
    (Y_TOP - 0.04,  Z_RUN1),
    (Y_TOP - 0.04,  Z_TOP),
    (Y_TOP - 0.72,  Z_TOP),
    (Y_TOP - 0.72,  Z_RUN1 - 0.18),
    (-0.14,         Z_RUN0 - 0.22),
    (-0.14,         Z_BOT),
    (-0.02,         Z_BOT),
]
add_extruded_profile_x(truss_prof, 0.0, 6.22)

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
    "Times Square sleek stainless-steel triple escalator chassis & skirts. Generated from studio/tools/times-square/entry_escalator.py",
)
