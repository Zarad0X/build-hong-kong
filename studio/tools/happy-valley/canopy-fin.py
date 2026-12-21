"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/happy-valley/canopy-fin.py -- src/landmarks/happy-valley/close/canopy-fin.js
Sculpted cantilevered aluminum glass-canopy bracket fin for Happy Valley Members' Entrance.
Metres. Wall plate at Y=0; projects outward along -Y (Three.js +Z toward Wong Nai Chung Rd) to 3.4 m.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

# Sculpted tapered cantilevered fin profile in (y, z) extruded along X (-0.07 to +0.07)
# Projects along -Y (Three.js +Z) to -3.4 m, arched slightly upward to match curved glass canopy (03.jpg)
n_pts = 12
top_pts = []
bot_pts = []
for i in range(n_pts + 1):
    t = i / n_pts
    y = -t * 3.40
    z_top = 0.08 + 0.22 * math.sin(t * math.pi * 0.72) - 0.14 * t
    depth = 0.56 * ((1.0 - t) ** 1.15) + 0.14
    top_pts.append((y, z_top))
    bot_pts.append((y, z_top - depth))

outline = top_pts + list(reversed(bot_pts))
half_w = 0.075
ring_l = [bm.verts.new((-half_w, y, z)) for y, z in outline]
ring_r = [bm.verts.new((half_w, y, z)) for y, z in outline]
n_out = len(outline)
for i in range(n_out):
    inext = (i + 1) % n_out
    bm.faces.new((ring_l[i], ring_l[inext], ring_r[inext], ring_r[i]))
bm.faces.new(list(reversed(ring_l)))
bm.faces.new(ring_r)

# Wall anchor mounting flange plate at Y=0
bmesh.ops.create_cube(
    bm,
    size=1.0,
    matrix=Matrix.Translation((0.0, -0.04, -0.22)) @ Matrix.Diagonal((0.28, 0.08, 0.82, 1.0)),
)

# Three cylindrical glass-clamp standoff spider bosses along upper spine
for frac in (0.22, 0.56, 0.88):
    y = -frac * 3.40
    z_top = 0.08 + 0.22 * math.sin(frac * math.pi * 0.72) - 0.14 * frac
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=10,
        radius1=0.055,
        radius2=0.048,
        depth=0.22,
        matrix=Matrix.Translation((0.0, y, z_top + 0.10)),
    )
    # Spider cap disc
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=10,
        radius1=0.085,
        radius2=0.085,
        depth=0.035,
        matrix=Matrix.Translation((0.0, y, z_top + 0.21)),
    )

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HVCanopyFin")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HVCanopyFin", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("FinBevel", "BEVEL")
bevel.width = 0.014
bevel.segments = 1
bevel.angle_limit = 0.55
bpy.ops.object.modifier_apply(modifier=bevel.name)

edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(38)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(obj.data, "hvCanopyFin", out_path,
           "Happy Valley Members' Entrance sculpted aluminum canopy fin-bracket. Blender 5.2.6 LTS, 0.1 mm units.")
