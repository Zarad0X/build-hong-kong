"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/piazza-sculpture.py -- src/landmarks/science-museum/close/piazza-sculpture.js
Kinetic copper-bronze outdoor leaf-disc sculpture on the landscaped Piazza Stairs slope
(evidenced in Wikimedia Commons 2022 Piazza Stairs photo).
Local metres: origin at top-center of its square plinth, Z up in Blender.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

# Base circular flange + tall central cylindrical bronze column (H = 3.15 m)
bmesh.ops.create_cone(
    bm, cap_ends=True, cap_tris=False, segments=24,
    radius1=0.38, radius2=0.32, depth=0.14,
    matrix=Matrix.Translation((0.0, 0.0, 0.07))
)
bmesh.ops.create_cone(
    bm, cap_ends=True, cap_tris=False, segments=20,
    radius1=0.115, radius2=0.105, depth=3.05,
    matrix=Matrix.Translation((0.0, 0.0, 1.62))
)
# Crossbar bracket near top
bmesh.ops.create_cone(
    bm, cap_ends=True, cap_tris=False, segments=16,
    radius1=0.055, radius2=0.055, depth=0.90,
    matrix=Matrix.Translation((0.0, 0.0, 2.75)) @ Matrix.Rotation(math.pi / 2, 4, "Y")
)


def add_petal_paddle(z_mid, reach, length, width, thick, yaw_deg, tilt_deg):
    """Sculpted teardrop/paddle bronze vane cantilevered from the central shaft."""
    segs = 22
    top_v = []
    bot_v = []
    mat = (
        Matrix.Translation((0.0, 0.0, z_mid))
        @ Matrix.Rotation(math.radians(yaw_deg), 4, "Z")
        @ Matrix.Rotation(math.radians(tilt_deg), 4, "X")
    )
    for i in range(segs):
        t = 2.0 * math.pi * i / segs
        # Teardrop/paddle contour: narrow stem at shaft, broad rounded lobe outward
        ct = math.cos(t)
        st = math.sin(t)
        px = reach * 0.15 + length * (0.5 + 0.5 * ct)
        bulge = 0.35 + 0.65 * (0.5 + 0.5 * ct) ** 0.7
        pz = width * 0.5 * st * bulge
        # Slight sculptural saucer curve across the paddle
        curve_y = 0.06 * (ct ** 2)
        p1 = mat @ Vector((px, curve_y - thick * 0.5, pz))
        p2 = mat @ Vector((px, curve_y + thick * 0.5, pz))
        top_v.append(bm.verts.new(p2))
        bot_v.append(bm.verts.new(p1))
    bm.faces.new(top_v)
    bm.faces.new(list(reversed(bot_v)))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((bot_v[i], bot_v[j], top_v[j], top_v[i]))
    # Collar sleeve attaching paddle to vertical pole
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=16,
        radius1=0.16, radius2=0.16, depth=0.18,
        matrix=Matrix.Translation((0.0, 0.0, z_mid))
    )


# Three tiered sculptural bronze paddles + lower swooping counterbalance arc
# matching the silhouette seen in 11.jpg
add_petal_paddle(z_mid=2.55, reach=0.25, length=1.18, width=0.68, thick=0.075, yaw_deg=18, tilt_deg=12)
add_petal_paddle(z_mid=1.92, reach=0.22, length=0.92, width=0.58, thick=0.070, yaw_deg=-32, tilt_deg=-10)
add_petal_paddle(z_mid=1.35, reach=0.20, length=0.82, width=0.52, thick=0.068, yaw_deg=42, tilt_deg=18)
add_petal_paddle(z_mid=0.88, reach=-0.95, length=0.90, width=0.34, thick=0.065, yaw_deg=165, tilt_deg=-24)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("SciencePiazzaSculpture")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("SciencePiazzaSculpture", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.use_edge_angle = True
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "makeSciencePiazzaSculpture",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong Science Museum Piazza slope kinetic bronze sculpture, Blender 5.2, 0.1 mm units.",
)
