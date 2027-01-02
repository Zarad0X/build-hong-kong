"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cuhk/science_fan.py -- src/landmarks/cuhk/close/science-fan.js

Sculpt the iconic radial folded-plate butterfly/fan lecture theatre roof ("飯煲") of the
CUHK University Science Centre (科學館, W. Szeto, 1972), matched to HK LandsD Z20 orthophoto
and OSM way/134410450. Local metres, origin at the lecture-theatre cluster hub at base deck level:
  Blender +X -> Three.js +X (East)
  Blender +Y -> Three.js -Z (North)
  Blender +Z -> Three.js +Y (Up)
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


def add_pleated_fan(a_start_deg, a_end_deg, num_bays, r_in, r_out, z_in_low, z_in_high, z_out_low, z_out_high, slab_t=0.45):
    """Build a solid radial folded-plate concrete fan roof wing with deep structural pleats."""
    # Alternating valley (even index) and ridge (odd index) radial rays
    steps = num_bays * 2
    angles = [math.radians(a_start_deg + (a_end_deg - a_start_deg) * (i / steps)) for i in range(steps + 1)]

    top_in, top_out = [], []
    bot_in, bot_out = [], []
    for i, a in enumerate(angles):
        is_ridge = (i % 2 == 1)
        ca, sa = math.cos(a), math.sin(a)
        zi = z_in_high if is_ridge else z_in_low
        zo = z_out_high if is_ridge else z_out_low
        # Subtle radial flare at ridge tips matching Z20 scalloped outer edge
        ro = r_out + (0.38 if is_ridge else 0.0)
        top_in.append(bm.verts.new(Vector((ca * r_in, sa * r_in, zi))))
        top_out.append(bm.verts.new(Vector((ca * ro, sa * ro, zo))))
        bot_in.append(bm.verts.new(Vector((ca * r_in, sa * r_in, zi - slab_t))))
        bot_out.append(bm.verts.new(Vector((ca * ro, sa * ro, zo - slab_t))))

    # Top pleated shell & bottom soffit shell
    for i in range(steps):
        bm.faces.new((top_in[i], top_out[i], top_out[i + 1], top_in[i + 1]))
        bm.faces.new((bot_in[i + 1], bot_out[i + 1], bot_out[i], bot_in[i]))
        # Outer cantilevered fascia rim
        bm.faces.new((top_out[i], bot_out[i], bot_out[i + 1], top_out[i + 1]))
        # Inner hub rim
        bm.faces.new((top_in[i + 1], bot_in[i + 1], bot_in[i], top_in[i]))

    # Side end-caps closing the folded concrete shell
    bm.faces.new((top_in[0], bot_in[0], bot_out[0], top_out[0]))
    bm.faces.new((top_in[-1], top_out[-1], bot_out[-1], bot_in[-1]))

    # Add tapered sloping concrete auditorium enclosure walls beneath each outer edge
    wall_in_z = z_in_low - 3.6
    wall_out_z = z_out_low - 4.2
    w_bot_in, w_bot_out = [], []
    r_wall_in = r_in + 0.6
    r_wall_out = r_out - 1.15
    for i, a in enumerate(angles):
        ca, sa = math.cos(a), math.sin(a)
        w_bot_in.append(bm.verts.new(Vector((ca * r_wall_in, sa * r_wall_in, wall_in_z))))
        w_bot_out.append(bm.verts.new(Vector((ca * r_wall_out, sa * r_wall_out, wall_out_z))))

    # Outer raked auditorium wall & bottom floor closure (stepped auditorium bowl!)
    for i in range(steps):
        bm.faces.new((bot_out[i], w_bot_out[i], w_bot_out[i + 1], bot_out[i + 1]))
        bm.faces.new((w_bot_out[i], w_bot_in[i], w_bot_in[i + 1], w_bot_out[i + 1]))
    # Close side walls of auditorium bowl
    bm.faces.new((bot_in[0], w_bot_in[0], w_bot_out[0], bot_out[0]))
    bm.faces.new((bot_in[-1], bot_out[-1], w_bot_out[-1], w_bot_in[-1]))


# 1. WEST PRIMARY FAN (facing straight West down University Mall, angles 138° .. 224° in Blender XY!)
#    Wait: Blender +X = 0° (East), +Y = 90° (North), -X = 180° (West), -Y = 270° (South).
#    In ortho-mall-z20.png: the largest fan opens WEST (134°..226°, 6 pleats),
#    while TWO symmetrical eastern fans open NE (14°..64°, 4 pleats) and SE (-64°..-14°, 4 pleats)!
add_pleated_fan(
    a_start_deg=132.0,
    a_end_deg=228.0,
    num_bays=6,
    r_in=3.4,
    r_out=16.8,
    z_in_low=8.6,
    z_in_high=9.5,
    z_out_low=11.0,
    z_out_high=12.3,
    slab_t=0.52,
)

# 2. NORTHEAST RADIAL PLEATED FAN (angles 12° .. 68°, 4 pleats)
add_pleated_fan(
    a_start_deg=12.0,
    a_end_deg=68.0,
    num_bays=4,
    r_in=3.4,
    r_out=15.6,
    z_in_low=8.6,
    z_in_high=9.4,
    z_out_low=10.8,
    z_out_high=12.0,
    slab_t=0.48,
)

# 3. SOUTHEAST RADIAL PLEATED FAN (angles -68° .. -12°, 4 pleats)
add_pleated_fan(
    a_start_deg=-68.0,
    a_end_deg=-12.0,
    num_bays=4,
    r_in=3.4,
    r_out=15.6,
    z_in_low=8.6,
    z_in_high=9.4,
    z_out_low=10.8,
    z_out_high=12.0,
    slab_t=0.48,
)

# 4. CENTRAL CIRCULAR/12-SIDED AUDITORIUM HUB DRUM tying the three radial fans together
hub_n = 12
r_hub = 4.2
h_bot = [bm.verts.new(Vector((math.cos(2 * math.pi * i / hub_n) * r_hub, math.sin(2 * math.pi * i / hub_n) * r_hub, 4.6))) for i in range(hub_n)]
h_top = [bm.verts.new(Vector((math.cos(2 * math.pi * i / hub_n) * (r_hub + 0.5), math.sin(2 * math.pi * i / hub_n) * (r_hub + 0.5), 10.2))) for i in range(hub_n)]
for i in range(hub_n):
    j = (i + 1) % hub_n
    bm.faces.new((h_bot[i], h_bot[j], h_top[j], h_top[i]))
bm.faces.new(h_top)
bm.faces.new(list(reversed(h_bot)))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ScienceFanRoof")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ScienceFanRoof", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("PleatEdges", "EDGE_SPLIT")
split.split_angle = math.radians(24.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeCuhkScienceFan",
    out_path,
    "CUHK Science Centre (W. Szeto 1972) radial folded-plate lecture theatre fan roof shell, Blender 5.2, 0.1 mm units.",
)
