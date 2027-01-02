"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tamar-cgc/cgo_louver_bay.py -- src/landmarks/tamar-cgc/close/cgo-louver-bay.js
Sculpted aerofoil vertical architectural sun-shading louver fin bay with tapered outrigger brackets
and bullnose transom cap for CGO High Block Bridge, West Wing, and Chief Executive's Office facades
(verified from ref_01, ref_05, ref_15, ref_16, ref_19).
Three.js local metres: origin at bay bottom-center (0, 0, 0), width X in [-3.0..+3.0m] (6.0m module),
height Y in [0..4.2m] (1 storey), projecting outward along +Z [0..0.72m].
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

def add_extruded_poly(poly_xz, y0, y1):
    bot = [bm.verts.new(to_bl(x, y0, z)) for x, z in poly_xz]
    top = [bm.verts.new(to_bl(x, y1, z)) for x, z in poly_xz]
    n = len(poly_xz)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((bot[i], bot[j], top[j], top[i]))
    bm.faces.new(list(reversed(bot)))
    bm.faces.new(top)

def add_extruded_yz(poly_yz, x0, x1):
    left = [bm.verts.new(to_bl(x0, y, z)) for y, z in poly_yz]
    right = [bm.verts.new(to_bl(x1, y, z)) for y, z in poly_yz]
    n = len(poly_yz)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((left[i], right[i], right[j], left[j]))
    bm.faces.new(left)
    bm.faces.new(list(reversed(right)))

# 5 vertical streamlined aerofoil aluminium sun-shading blades per 6.0m structural bay (1.2m pitch)
# Each blade has a tapered bullnose aerofoil cross-section protruding 0.62m from the curtain wall mullion.
FIN_XS = [-2.4, -1.2, 0.0, 1.2, 2.4]
aerofoil = [
    (-0.045, 0.08),
    ( 0.045, 0.08),
    ( 0.062, 0.24),
    ( 0.052, 0.48),
    ( 0.022, 0.63),
    ( 0.000, 0.66),
    (-0.022, 0.63),
    (-0.052, 0.48),
    (-0.062, 0.24),
]

for fx in FIN_XS:
    poly = [(fx + dx, dz) for dx, dz in aerofoil]
    add_extruded_poly(poly, 0.0, 4.20)
    # Tapered cantilevered cast-aluminium outrigger brackets at top & bottom of each blade
    bracket_yz = [
        (0.06, 0.00),
        (0.28, 0.00),
        (0.22, 0.22),
        (0.16, 0.56),
        (0.10, 0.56),
        (0.06, 0.14),
    ]
    for y_off in (0.0, 3.88):
        add_extruded_yz([(y + y_off, z) for y, z in bracket_yz], fx - 0.024, fx + 0.024)

# Horizontal bullnose architectural spandrel transom bar tying the 5 vertical fins at floor slab level (y=4.05..4.20m)
transom_yz = [
    (3.98, 0.00),
    (4.20, 0.00),
    (4.20, 0.46),
    (4.15, 0.54),
    (4.06, 0.54),
    (3.98, 0.44),
]
add_extruded_yz(transom_yz, -3.00, 3.00)

# Fine mid-height horizontal structural tie rod with elliptical section at y=2.08m
mid_yz = [
    (2.04, 0.14),
    (2.12, 0.14),
    (2.11, 0.34),
    (2.05, 0.34),
]
add_extruded_yz(mid_yz, -3.00, 3.00)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TamarCgoLouverBay")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TamarCgoLouverBay", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "tamarCgoLouverBay",
    sys.argv[sys.argv.index("--") + 1],
    "CGO & CEO sculpted aerofoil vertical louver fin module with outrigger brackets. Blender 5.2.6, 0.1 mm units.",
)
