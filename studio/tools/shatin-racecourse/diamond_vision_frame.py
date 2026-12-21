"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/shatin-racecourse/diamond_vision_frame.py -- src/landmarks/shatin-racecourse/close/diamond-vision-frame.js

Sculpt the monumental 70.4 m Mitsubishi Diamond Vision Infield Tote Scoreboard architectural
housing (unveiled Aug 2003, Guinness World Record longest video screen) at Sha Tin Racecourse.
Verified against Sha_Tin_Racecourse_Display_2014.jpg, HKIR_20231210_Sha_Tin_Racecourse_Hong_Kong_Cup.jpg,
Southeast_Panorama_over_the_Sha_Tin_Horse_Race_course_Hong_Kong.JPG, and LandsD Z19 orthophoto.

Local metres, origin at ground center of the scoreboard along the inner AWT rail (world X=77.0, Z=127.0):
  Blender +X -> Three.js +X (74.0 m total width, recessed 62.0 m x 8.0 m LED display opening)
  Blender +Y -> Three.js -Z (front display face looking NW toward Grandstand I)
  Blender +Z -> Three.js +Y (Up: piers 0..2.8 m, monolith casing 2.8..12.6 m)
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


def add_ring_disc(cx, cy, cz, r_in, r_out, depth, segs=24):
    """Sculpted circular bezel ring protruding on the front (+Y) cheek for the HKJC emblem."""
    f_in, f_out, b_in, b_out = [], [], [], []
    for i in range(segs):
        a = 2.0 * math.pi * i / segs
        ca, sa = math.cos(a), math.sin(a)
        f_in.append(bm.verts.new(Vector((cx + r_in * ca, cy + depth, cz + r_in * sa))))
        f_out.append(bm.verts.new(Vector((cx + r_out * ca, cy + depth, cz + r_out * sa))))
        b_in.append(bm.verts.new(Vector((cx + r_in * ca, cy, cz + r_in * sa))))
        b_out.append(bm.verts.new(Vector((cx + r_out * ca, cy, cz + r_out * sa))))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((f_in[i], f_out[i], f_out[j], f_in[j]))
        bm.faces.new((b_out[i], b_in[i], b_in[j], b_out[j]))
        bm.faces.new((f_out[i], b_out[i], b_out[j], f_out[j]))
        bm.faces.new((b_in[i], f_in[i], f_in[j], b_in[j]))


W_TOTAL = 74.0
W_SCREEN = 61.6
Z_BOT = 2.60
Z_TOP = 12.60
H_BOX = Z_TOP - Z_BOT
D_BOX = 3.20

# 1. Rear solid structural casing spine behind the recessed LED screen
add_box(0.0, -0.45, Z_BOT + 0.5 * H_BOX, W_TOTAL, D_BOX - 0.90, H_BOX)

# 2. Iconic wide white left & right architectural side cheeks flanking the screen (each 6.2 m wide)
cheek_w = 0.5 * (W_TOTAL - W_SCREEN)  # 6.2 m
for sx in (-1.0, 1.0):
    cx = sx * (0.5 * W_SCREEN + 0.5 * cheek_w)
    add_box(cx, 0.0, Z_BOT + 0.5 * H_BOX, cheek_w, D_BOX, H_BOX)
    # Recessed cladding vertical panel reveal pilasters at outer edge (seen in HKIR_2023.jpg!)
    add_box(sx * (0.5 * W_TOTAL + 0.14), -0.05, Z_BOT + 0.5 * H_BOX, 0.28, D_BOX + 0.16, H_BOX + 0.22)
    # Sculpted circular bezel ring framing the blue-and-gold HKJC medallion on BOTH front cheeks
    add_ring_disc(cx, 0.5 * D_BOX, Z_BOT + 0.52 * H_BOX, 1.88, 2.18, 0.22, 24)

# 3. Crisp top hood cornice & bottom apron sill creating a deep architectural shadow recess around the 61.6 m LED screen
add_box(0.0, 0.12, Z_TOP - 0.52, W_TOTAL + 0.36, D_BOX + 0.48, 1.04)  # projecting top visor fascia
add_box(0.0, 0.08, Z_BOT + 0.44, W_TOTAL + 0.24, D_BOX + 0.34, 0.88)  # lower sill beam
add_box(0.0, 0.0, Z_TOP + 0.18, W_TOTAL + 0.56, D_BOX + 0.62, 0.28)   # stepped roof coping parapet

# 4. Seven tapered concrete support piers grounding the 74 m housing cleanly onto the infield plinth
for i in range(7):
    px = -33.0 + i * 11.0
    add_box(px, -0.10, 1.30, 1.45, 2.30, 2.60)
    add_box(px, -0.10, 0.24, 1.95, 2.85, 0.48)

# 5. Rear structural steel maintenance walkway & vertical gantry stiffener ribs (visible from Penfold Park side!)
add_box(0.0, -0.5 * D_BOX - 0.55, Z_BOT + 1.20, W_TOTAL - 3.0, 1.10, 0.24)  # lower catwalk
add_box(0.0, -0.5 * D_BOX - 0.55, Z_BOT + 5.20, W_TOTAL - 3.0, 1.10, 0.24)  # upper catwalk
for i in range(11):
    rx = -32.5 + i * 6.5
    add_box(rx, -0.5 * D_BOX - 0.22, Z_BOT + 0.5 * H_BOX, 0.36, 0.65, H_BOX - 0.4)

# 6. Top international ceremonial flagpoles (5 slender masts along the top coping, seen in Display_2014.jpg & HKIR_2023.jpg)
for fx in (-18.0, -9.0, 0.0, 9.0, 18.0):
    add_box(fx, -0.4, Z_TOP + 3.6, 0.14, 0.14, 7.0)
    add_box(fx, -0.4, Z_TOP + 7.15, 0.28, 0.28, 0.28)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ShatinToteFrame")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ShatinToteFrame", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("ToteBevel", "BEVEL")
bevel.width = 0.04
bevel.segments = 1
bevel.angle_limit = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=bevel.name)

split = obj.modifiers.new("ToteSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeShatinToteFrame",
    out_path,
    "Sha Tin Racecourse 70.4 m Diamond Vision architectural tote scoreboard monolith, Blender 5.2, 0.1 mm units.",
)
