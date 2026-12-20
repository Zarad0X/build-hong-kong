"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cuhk/harmony_pavilion.py -- src/landmarks/cuhk/close/harmony-pavilion.js

Sculpt the modernist cantilevered steel-and-glass shelter pergola frame of CUHK's
Pavilion of Harmony (合一亭, Prof. Freeman Chan Wai-kei, opened Dec 12, 2003),
verified from Wikimedia Commons photos (Aug 2013 ZR2 02, 08, 09).
Local metres, origin at ground-center of the 4-bay open shelter facing +X (East across the pool):
  Blender +X -> Three.js +X (East, cantilevered front edge over seating deck & pool)
  Blender +Y -> Three.js -Z (North, along shelter length ~11.2 m)
  Blender +Z -> Three.js +Y (Up, clear height 3.02 m)
Completely open on the front (+X) and ends (+-Y) for unobstructed sightlines across the pool.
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


def add_box(cx, cy, cz, sx, sy, sz):
    m = bmesh.ops.create_cube(bm, size=1.0)
    for v in m["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz


def add_tapered_cantilever_arm(y_pos):
    """Sculpt one tapered cantilevered steel structural roof arm with bevelled underside."""
    # Profile in XZ plane (X from rear -1.25 m to cantilevered tip +1.55 m; Z rises gently from 2.98 to 3.16)
    prof = [
        (-1.25, 2.94),
        (1.55, 3.12),   # gently upswept overhanging nose
        (1.55, 3.20),   # thin tapered steel tip (8 cm)
        (-1.25, 3.14),  # deeper haunch at rear column (20 cm)
    ]
    hy = 0.055  # 11 cm beam thickness
    r0 = [bm.verts.new(Vector((x, y_pos - hy, z))) for x, z in prof]
    r1 = [bm.verts.new(Vector((x, y_pos + hy, z))) for x, z in prof]
    n = len(prof)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)
    # Top & bottom steel flange plates for crisp architectural detail
    add_box(0.15, y_pos, 3.18, 2.76, 0.16, 0.025)
    add_box(-0.55, y_pos, 2.96, 1.32, 0.15, 0.025)


# 5 structural bays = 5 steel H-columns set along the rear-mid line (X = -0.78 m)
# leaving the front bench and pool edge 100% open & column-free!
col_ys = [-5.20, -2.60, 0.00, 2.60, 5.20]
col_x = -0.78
for y in col_ys:
    # Steel H-column (web + twin flanges + steel base plate anchored to slate deck)
    add_box(col_x, y, 1.50, 0.14, 0.04, 3.00)       # web
    add_box(col_x - 0.075, y, 1.50, 0.03, 0.16, 3.00)  # rear flange
    add_box(col_x + 0.075, y, 1.50, 0.03, 0.16, 3.00)  # front flange
    add_box(col_x, y, 0.03, 0.28, 0.28, 0.06)       # bolted steel baseplate
    # Gusset collar at column head
    add_box(col_x + 0.08, y, 2.90, 0.34, 0.14, 0.16)
    # Tapered cantilevered roof arm
    add_tapered_cantilever_arm(y)

# Longitudinal structural steel header beams & roof purlins spanning the full 11.4 m length
total_len = 11.40
add_box(col_x, 0.0, 3.02, 0.16, total_len, 0.18)    # main rear spine girder
add_box(0.42, 0.0, 3.14, 0.08, total_len, 0.10)     # mid glass-support purlin
add_box(1.52, 0.0, 3.17, 0.07, total_len + 0.16, 0.13)  # slender front cantilevered edge fascia
add_box(-1.22, 0.0, 3.06, 0.07, total_len + 0.16, 0.13) # rear eaves fascia gutter

# Intermediate glass-pane mullion ribs between column bays (at mid-bay positions)
for ym in [-3.90, -1.30, 1.30, 3.90]:
    add_box(0.16, ym, 3.16, 2.74, 0.045, 0.055)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("HarmonyPavilionFrame")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HarmonyPavilionFrame", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("SteelBevel", "BEVEL")
bevel.width = 0.008
bevel.segments = 1
bevel.angle_limit = math.radians(35.0)
bpy.ops.object.modifier_apply(modifier=bevel.name)

split = obj.modifiers.new("SteelSplit", "EDGE_SPLIT")
split.split_angle = math.radians(35.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeCuhkHarmonyPavilion",
    out_path,
    "CUHK Pavilion of Harmony (Freeman Chan 2003) cantilevered steel pergola structural frame, Blender 5.2, 0.1 mm units.",
)
