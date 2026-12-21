"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tamar-cgc/tamar_lamp.py -- src/landmarks/tamar-cgc/close/tamar-lamp.js
Signature Tamar Park twin-post slotted silver architectural light pylon
(verified directly from ref_06, ref_13, ref_19).
Three.js local metres: origin at ground base center (0, 0, 0), Y up [0..4.6m].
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

def add_box(cx, y0, y1, cz, wx, wz, bevel_top=0.0):
    hx, hz = wx * 0.5, wz * 0.5
    hx1, hz1 = hx - bevel_top, hz - bevel_top
    b = [
        bm.verts.new(to_bl(cx - hx, y0, cz - hz)),
        bm.verts.new(to_bl(cx + hx, y0, cz - hz)),
        bm.verts.new(to_bl(cx + hx, y0, cz + hz)),
        bm.verts.new(to_bl(cx - hx, y0, cz + hz)),
    ]
    t = [
        bm.verts.new(to_bl(cx - hx1, y1, cz - hz1)),
        bm.verts.new(to_bl(cx + hx1, y1, cz - hz1)),
        bm.verts.new(to_bl(cx + hx1, y1, cz + hz1)),
        bm.verts.new(to_bl(cx - hx1, y1, cz + hz1)),
    ]
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((b[i], b[j], t[j], t[i]))
    bm.faces.new(list(reversed(b)))
    bm.faces.new(t)

# 1. Chamfered granite anchor plinth (ref_13)
add_box(0.0, 0.00, 0.14, 0.0, 0.56, 0.34, 0.03)
add_box(0.0, 0.14, 0.24, 0.0, 0.44, 0.24, 0.015)

# 2. Lower solid rectangular aluminium kick collar (y=0.24..0.72m)
add_box(0.0, 0.24, 0.72, 0.0, 0.34, 0.16, 0.008)

# 3. Twin vertical extruded rectangular stanchions framing the iconic open central slot (ref_13)
# Left stanchion (x=-0.125) and right stanchion (x=+0.125), open slot 0.16m wide between them!
for sx in (-0.125, 0.125):
    add_box(sx, 0.72, 4.38, 0.0, 0.09, 0.15, 0.004)
    # Inner chamfered light-guide fin lining the central slot
    add_box(sx * 0.72, 0.78, 4.30, 0.0, 0.025, 0.09, 0.0)

# 4. Sculpted angled luminaire reflector head recessed inside the upper slot (y=3.82..4.28m)
add_box(0.0, 3.84, 3.92, 0.0, 0.18, 0.12, 0.01)
# Angled louver baffle plates inside optical housing
for yb in (3.98, 4.08, 4.18):
    add_box(0.0, yb, yb + 0.03, 0.0, 0.16, 0.11, 0.004)

# 5. Solid architectural top header & beveled weather cap (y=4.38..4.62m)
add_box(0.0, 4.38, 4.56, 0.0, 0.34, 0.16, 0.006)
add_box(0.0, 4.56, 4.63, 0.0, 0.35, 0.17, 0.022)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TamarParkLamp")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TamarParkLamp", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(35.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "tamarLamp",
    sys.argv[sys.argv.index("--") + 1],
    "Tamar Park signature twin-post slotted aluminium light pylon. Blender 5.2.6, 0.1 mm units.",
)
