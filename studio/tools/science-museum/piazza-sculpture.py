"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/piazza-sculpture.py -- src/landmarks/science-museum/close/piazza-sculpture.js
Slender dark-bronze 3-blade kinetic wind sculpture on the landscaped Piazza Stairs slope
(evidenced in Wikimedia Commons 2022 Piazza Stairs photo 11.jpg).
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

# Low circular base flange + slender cylindrical bronze mast (radius 0.082 m, H = 3.18 m)
bmesh.ops.create_cone(
    bm, cap_ends=True, cap_tris=False, segments=24,
    radius1=0.28, radius2=0.22, depth=0.10,
    matrix=Matrix.Translation((0.0, 0.0, 0.05))
)
bmesh.ops.create_cone(
    bm, cap_ends=True, cap_tris=False, segments=20,
    radius1=0.084, radius2=0.076, depth=3.12,
    matrix=Matrix.Translation((0.0, 0.0, 1.62))
)
# Slim horizontal upper pivot rod near top (seen in 11.jpg!)
bmesh.ops.create_cone(
    bm, cap_ends=True, cap_tris=False, segments=14,
    radius1=0.032, radius2=0.032, depth=0.88,
    matrix=Matrix.Translation((0.0, 0.0, 2.86)) @ Matrix.Rotation(math.pi / 2, 4, "Y")
)


def add_wind_blade(z_mid, reach, length, width, thick, yaw_deg, tilt_deg):
    """Slender thin curved bronze teardrop wind-vane blade cantilevered from the mast."""
    segs = 26
    top_v = []
    bot_v = []
    mat = (
        Matrix.Translation((0.0, 0.0, z_mid))
        @ Matrix.Rotation(math.radians(yaw_deg), 4, "Z")
        @ Matrix.Rotation(math.radians(tilt_deg), 4, "X")
    )
    for i in range(segs):
        t = 2.0 * math.pi * i / segs
        ct = math.cos(t)
        st = math.sin(t)
        u = 0.5 + 0.5 * ct  # 0 at stem -> 1 at outer rounded tip
        px = reach * 0.14 + length * u
        bulge = 0.22 + 0.78 * (u ** 0.75)
        pz = width * 0.5 * st * bulge
        # Graceful subtle airfoil dish curve across blade
        curve_y = 0.055 * (u ** 1.6) * (1.0 - 0.35 * st * st)
        p1 = mat @ Vector((px, curve_y - thick * 0.5, pz))
        p2 = mat @ Vector((px, curve_y + thick * 0.5, pz))
        top_v.append(bm.verts.new(p2))
        bot_v.append(bm.verts.new(p1))
    bm.faces.new(top_v)
    bm.faces.new(list(reversed(bot_v)))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((bot_v[i], bot_v[j], top_v[j], top_v[i]))
    # Slim pivot collar & connecting neck bar
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=16,
        radius1=0.105, radius2=0.105, depth=0.12,
        matrix=Matrix.Translation((0.0, 0.0, z_mid))
    )


# Three slim sculpted bronze wind-vane blades stacked along upper shaft + lower sweeping curved rib (11.jpg!)
add_wind_blade(z_mid=2.66, reach=0.18, length=1.18, width=0.58, thick=0.036, yaw_deg=14, tilt_deg=10)
add_wind_blade(z_mid=2.04, reach=0.16, length=0.90, width=0.48, thick=0.034, yaw_deg=-26, tilt_deg=-8)
add_wind_blade(z_mid=1.48, reach=0.15, length=0.78, width=0.42, thick=0.032, yaw_deg=34, tilt_deg=14)
add_wind_blade(z_mid=0.98, reach=-0.88, length=0.92, width=0.22, thick=0.032, yaw_deg=168, tilt_deg=-26)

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
    "Hong Kong Science Museum Piazza slope slender dark-bronze 3-blade kinetic wind sculpture, Blender 5.2, 0.1 mm units.",
    stable=True,
)
