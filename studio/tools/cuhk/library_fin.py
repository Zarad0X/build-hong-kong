"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cuhk/library_fin.py -- src/landmarks/cuhk/close/library-fin.js

Sculpt one reusable brutalist trapezoidal-prism concrete sun-breaker bay for the
CUHK University Library (大學圖書館, W. Szeto, 1972) overhanging 3/F-4/F facades.
Calibrated to CUHK_UniversityLibrary.JPG (2008) & University_Library_2023.jpg (2023):
24 crisp sawtooth beveled vertical fins across the East facade (1.76 m pitch, 1.28 m wide fin,
0.48 m deep dark recessed two-tier slit window between adjacent fins) rising directly to a crisp
crenellated sawtooth roofline with ZERO flat horizontal cornice slab capping the front!
Local metres, origin at bottom-center of the cantilevered facade bay:
  Blender +X -> Three.js +X (along facade width, 1.76 m pitch)
  Blender +Y -> Three.js -Z (outward prow projects along +Y, depth 0..+0.96 m)
  Blender +Z -> Three.js +Y (Up, height 0..8.35 m)
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def add_extruded_poly(poly_xy, z0, z1, top_inset=0.0, bot_inset=0.0):
    """Loft a 2D XY polygon from z0 to z1 with optional bevelled soffit/sawtooth crown."""
    n = len(poly_xy)
    r0 = [bm.verts.new(Vector((x, y - bot_inset if y > 0.1 else y, z0))) for x, y in poly_xy]
    r1 = [bm.verts.new(Vector((x, y - top_inset if y > 0.1 else y, z1))) for x, y in poly_xy]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


# Crisp trapezoidal concrete sun-breaker pier (1.28 m wide on 1.76 m module -> 0.48 m deep dark slit window!)
# Profile in XY: Y = 0 is recessed window plane, Y = +0.96 is forward beveled prow face.
pier_profile = [
    (-0.64, 0.00),
    (0.64, 0.00),
    (0.64, 0.38),
    (0.42, 0.96),
    (-0.42, 0.96),
    (-0.64, 0.38),
]

# Lower canted soffit haunch transition (Z = 0.00 .. 0.38 m)
add_extruded_poly(pier_profile, 0.00, 0.38, top_inset=0.0, bot_inset=0.42)
# Full-height vertical beveled folded concrete fin body rising straight to skyline (Z = 0.38 .. 8.10 m)
add_extruded_poly(pier_profile, 0.38, 8.10)
# Crisp beveled sawtooth top coping cap terminating cleanly at skyline (Z = 8.10 .. 8.35 m)
add_extruded_poly(pier_profile, 8.10, 8.35, top_inset=0.12, bot_inset=0.0)

# Recessed horizontal spandrel transom dividing the 3/F and 4/F dark vertical slit windows
spandrel = [
    (-0.88, -0.06),
    (0.88, -0.06),
    (0.88, 0.24),
    (-0.88, 0.24),
]
add_extruded_poly(spandrel, 3.78, 4.46)
# Bottom slit-window sill lintel & recessed top head lintel (kept recessed behind the sawtooth crown!)
add_extruded_poly(spandrel, 0.16, 0.72)
add_extruded_poly(spandrel, 7.28, 7.92)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("LibrarySunFin")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("LibrarySunFin", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("ConcreteChamfer", "BEVEL")
bevel.width = 0.022
bevel.segments = 1
bevel.angle_limit = math.radians(30.0)
bpy.ops.object.modifier_apply(modifier=bevel.name)

split = obj.modifiers.new("HardEdges", "EDGE_SPLIT")
split.split_angle = math.radians(35.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeCuhkLibraryFin",
    out_path,
    "CUHK University Library (W. Szeto 1972) 24-bay sawtooth trapezoidal concrete fin module, Blender 5.2, 0.1 mm units.",
    stable=True,
)
