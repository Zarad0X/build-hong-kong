"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cuhk/library_fin.py -- src/landmarks/cuhk/close/library-fin.js

Sculpt one reusable brutalist trapezoidal-prism concrete sun-breaker bay for the
CUHK University Library (大學圖書館, W. Szeto, 1972) overhanging 3/F-4/F facades.
Local metres, origin at bottom-center of the cantilevered facade bay:
  Blender +X -> Three.js +X (along facade width, 1.72 m pitch)
  Blender +Y -> Three.js -Z (inward toward facade wall, depth 0..-1.15 m; +Y projects outward)
  Blender +Z -> Three.js +Y (Up, height 0..8.15 m)
Instanced around all 4 cantilevered upper walls of the University Library.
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
    """Loft a 2D XY polygon from z0 to z1 with optional bevelled soffit/coping."""
    n = len(poly_xy)
    r0 = [bm.verts.new(Vector((x, y - bot_inset if y > 0.1 else y, z0))) for x, y in poly_xy]
    r1 = [bm.verts.new(Vector((x, y - top_inset if y > 0.1 else y, z1))) for x, y in poly_xy]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


# Main sculpted vertical trapezoidal concrete sun-breaker pier (1.32 m wide on 1.72 m module,
# leaving 0.40 m crisp deep vertical slit windows between adjacent fins!)
# Profile in XY: Y = 0 is the recessed window plane, Y = +0.92 is the forward prow face.
pier_profile = [
    (-0.66, 0.00),
    (0.66, 0.00),
    (0.66, 0.42),
    (0.46, 0.92),
    (-0.46, 0.92),
    (-0.66, 0.42),
]

# Lower canted soffit bracket transition (Z = 0.00 .. 0.34 m)
add_extruded_poly(pier_profile, 0.00, 0.34, top_inset=0.0, bot_inset=0.38)
# Full height vertical trapezoidal folded concrete fin body (Z = 0.34 .. 7.82 m)
add_extruded_poly(pier_profile, 0.34, 7.82)
# Crisp bevelled roof parapet coping cap (Z = 7.82 .. 8.12 m)
add_extruded_poly(pier_profile, 7.82, 8.12, top_inset=0.14, bot_inset=0.0)

# Recessed horizontal spandrel transom spanning across the slit window opening at mid-height
# (divides 3/F and 4/F vertical slit windows exactly as seen in CUHK UniversityLibrary.JPG)
spandrel = [
    (-0.86, -0.08),
    (0.86, -0.08),
    (0.86, 0.28),
    (-0.86, 0.28),
]
add_extruded_poly(spandrel, 3.68, 4.38)
# Top and bottom slit-window head/sill lintels connecting adjacent fins
add_extruded_poly(spandrel, 0.18, 0.78)
add_extruded_poly(spandrel, 7.12, 7.84)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("LibrarySunFin")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("LibrarySunFin", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("ConcreteChamfer", "BEVEL")
bevel.width = 0.025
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
    "CUHK University Library (W. Szeto 1972) trapezoidal cantilevered concrete fin module, Blender 5.2, 0.1 mm units.",
)
