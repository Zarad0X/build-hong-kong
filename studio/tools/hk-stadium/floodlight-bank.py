"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hk-stadium/floodlight-bank.py -- src/landmarks/hk-stadium/close/floodlight-bank.js
Suspended stadium floodlight catwalk rack & dual-row 12-lamp hooded luminaire bank mounted beneath
Hong Kong Stadium's twin PTFE roof arches (verified from Hk_stadium_light.JPG & Hong_Kong_Stadium-1.jpg).
Origin at upper suspension bracket midpoint; spans 8.6 m along Blender Y (Three.js Z), aims toward -X (pitch).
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

SPAN = 8.6  # 8.6 m horizontal luminaire bank width (matches multi-lamp banks in night_light.jpg)


def add_box(cx, cy, cz, sx, sy, sz, rx=0.0, ry=0.0, rz=0.0):
    m = (
        Matrix.Translation((cx, cy, cz))
        @ Matrix.Rotation(rz, 4, "Z")
        @ Matrix.Rotation(ry, 4, "Y")
        @ Matrix.Rotation(rx, 4, "X")
        @ Matrix.Diagonal((sx, sy, sz, 1.0))
    )
    bmesh.ops.create_cube(bm, size=1.0, matrix=m)


# 1. Upper roof-truss suspension hanger arms & longitudinal box-beam catwalk gantry
for sy in (-3.6, 0.0, 3.6):
    # Vertical hanger strut & diagonal sway brace down from roof soffit
    add_box(0.55, sy, -0.75, 0.14, 0.14, 1.55)
    add_box(-0.05, sy, -0.82, 0.12, 0.12, 1.85, ry=math.radians(36.0))
    # Cantilever floor cross-bracket
    add_box(0.05, sy, -1.52, 1.35, 0.14, 0.14)

# Longitudinal catwalk deck & tubular safety handrail along back of bank
add_box(0.28, 0.0, -1.58, 0.82, SPAN, 0.10)
add_box(0.68, 0.0, -0.68, 0.08, SPAN, 0.08)
add_box(0.68, 0.0, -1.12, 0.07, SPAN, 0.07)
for sy in (-4.2, -2.1, 0.0, 2.1, 4.2):
    add_box(0.68, sy, -1.12, 0.08, 0.08, 0.96)

# Tilted front luminaire mounting frame (angled 32 deg downward toward pitch -X)
TILT = math.radians(32.0)
for z_bar in (-0.98, -1.62):
    x_bar = -0.52 + (z_bar + 1.30) * math.tan(TILT)
    add_box(x_bar, 0.0, z_bar, 0.12, SPAN + 0.15, 0.12, ry=TILT)

# 2. Dual-row array of 12 sculpted deep-hooded stadium floodlight projector housings (6 upper + 6 lower)
for row_idx, (dx_r, dz_r) in enumerate(((-0.46, -0.95), (-0.78, -1.52))):
    for col in range(6):
        y_lamp = -3.55 + col * 1.42
        # Rear finned ballast / heat-sink body
        add_box(dx_r + 0.16, y_lamp, dz_r + 0.08, 0.34, 0.62, 0.36, ry=TILT)
        # Flared deep rectangular reflector visor hood (4 crisp thin hood plates for authentic stadium silhouette)
        # Top visor
        add_box(dx_r - 0.18, y_lamp, dz_r + 0.18, 0.44, 0.72, 0.055, ry=TILT)
        # Bottom visor
        add_box(dx_r - 0.10, y_lamp, dz_r - 0.24, 0.34, 0.72, 0.055, ry=TILT)
        # Left & right side cheek visors
        for side_y in (-0.34, 0.34):
            add_box(dx_r - 0.14, y_lamp + side_y, dz_r - 0.03, 0.38, 0.055, 0.46, ry=TILT)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKStadiumFloodBank")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKStadiumFloodBank", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(40)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkStadiumFloodBank",
    out_path,
    "Hong Kong Stadium suspended 12-lamp stadium floodlight bank & catwalk gantry. Blender 5.2.6 LTS, 0.1 mm units.",
)
