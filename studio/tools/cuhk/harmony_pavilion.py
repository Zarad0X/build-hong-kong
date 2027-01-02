"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cuhk/harmony_pavilion.py -- src/landmarks/cuhk/close/harmony-pavilion.js

Sculpt the modernist sloped cantilevered steel-and-glass shelter pergola frame of CUHK's
Pavilion of Harmony (合一亭, Prof. Freeman Chan Wai-kei, opened Dec 12, 2003),
matched directly to Aug 2013 ZR2 08 & ZR2 10 (18.jpg, 20.jpg).
Local metres, origin at ground-center of the 4-bay open shelter facing +X (East across the pool):
  Blender +X -> Three.js +X (East, sloped cantilevered front canopy rising dramatically over bench & pool)
  Blender +Y -> Three.js -Z (North, along shelter length 11.4 m)
  Blender +Z -> Three.js +Y (Up; single-pitch roof slopes up from 2.66 m rear to 3.56 m front tip)
Features 5 slender dark steel H-columns on rear spine, 5 deep tapered upswept steel cantilever rafters,
and 9 closely-spaced parallel longitudinal steel purlins supporting the sloped laminated glass canopy.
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

# Roof plane equation: z_top(x) = Z_MID + SLOPE * x  (x from -1.40 rear eaves to +1.80 front tip -> 3.20 m span)
X_REAR = -1.40
X_FRONT = 1.80
Z_REAR = 2.66
Z_FRONT = 3.56
SLOPE = (Z_FRONT - Z_REAR) / (X_FRONT - X_REAR)


def z_roof(x):
    return Z_REAR + SLOPE * (x - X_REAR)


def add_box(cx, cy, cz, sx, sy, sz, rot_y=0.0):
    m = bmesh.ops.create_cube(bm, size=1.0)
    ca, sa = math.cos(rot_y), math.sin(rot_y)
    for v in m["verts"]:
        lx, ly, lz = v.co.x * sx, v.co.y * sy, v.co.z * sz
        rx = lx * ca + lz * sa
        rz = -lx * sa + lz * ca
        v.co.x = rx + cx
        v.co.y = ly + cy
        v.co.z = rz + cz


def add_sloped_rafter(y_pos):
    """Deep tapered single-pitch cantilevered steel I-beam rafter with crisp top & bottom flanges (20.jpg)."""
    # Recessed web profile (deepest over rear column spine x = -0.85, tapering gracefully to front overhang tip)
    prof = [
        (X_REAR, z_roof(X_REAR) - 0.14),
        (-0.85, z_roof(-0.85) - 0.32),
        (X_FRONT, z_roof(X_FRONT) - 0.11),
        (X_FRONT, z_roof(X_FRONT)),
        (X_REAR, z_roof(X_REAR)),
    ]
    hy = 0.022
    r0 = [bm.verts.new(Vector((x, y_pos - hy, z))) for x, z in prof]
    r1 = [bm.verts.new(Vector((x, y_pos + hy, z))) for x, z in prof]
    n = len(prof)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)
    # Crisp projecting top steel flange along full rafter length
    span = math.hypot(X_FRONT - X_REAR, Z_FRONT - Z_REAR)
    ang = -math.atan2(Z_FRONT - Z_REAR, X_FRONT - X_REAR)
    xm = 0.5 * (X_REAR + X_FRONT)
    zm = 0.5 * (Z_REAR + Z_FRONT)
    add_box(xm, y_pos, zm + 0.012, span, 0.155, 0.024, rot_y=ang)
    # Crisp projecting bottom tapered I-beam flanges (front cantilever arm + rear tail arm)
    f_dx, f_dz = X_FRONT - (-0.85), (z_roof(X_FRONT) - 0.11) - (z_roof(-0.85) - 0.32)
    add_box(0.5 * (-0.85 + X_FRONT), y_pos, 0.5 * (z_roof(-0.85) - 0.32 + z_roof(X_FRONT) - 0.11),
            math.hypot(f_dx, f_dz), 0.145, 0.024, rot_y=-math.atan2(f_dz, f_dx))
    r_dx, r_dz = (-0.85) - X_REAR, (z_roof(-0.85) - 0.32) - (z_roof(X_REAR) - 0.14)
    add_box(0.5 * (X_REAR - 0.85), y_pos, 0.5 * (z_roof(X_REAR) - 0.14 + z_roof(-0.85) - 0.32),
            math.hypot(r_dx, r_dz), 0.145, 0.024, rot_y=-math.atan2(r_dz, r_dx))


# 5 structural bays = 5 slender steel H-columns along rear spine (x = -0.85 m)
col_ys = [-5.20, -2.60, 0.00, 2.60, 5.20]
col_x = -0.85
col_h = z_roof(col_x) - 0.24
for y in col_ys:
    add_box(col_x, y, col_h * 0.5, 0.13, 0.036, col_h)
    add_box(col_x - 0.068, y, col_h * 0.5, 0.028, 0.145, col_h)
    add_box(col_x + 0.068, y, col_h * 0.5, 0.028, 0.145, col_h)
    add_box(col_x, y, 0.03, 0.26, 0.26, 0.06)
    # Diagonal steel knee-brace collar at column-to-rafter joint
    add_box(col_x + 0.10, y, col_h - 0.06, 0.34, 0.12, 0.16)
    add_sloped_rafter(y)

# Main rear longitudinal spine girder connecting all 5 columns
total_len = 11.40
add_box(col_x, 0.0, col_h - 0.04, 0.15, total_len, 0.18)

# 9 closely-spaced parallel longitudinal steel purlin channels under the sloped glass canopy (20.jpg!)
ang_roof = -math.atan2(Z_FRONT - Z_REAR, X_FRONT - X_REAR)
for k in range(9):
    t = k / 8.0
    px = X_REAR + t * (X_FRONT - X_REAR)
    pz = z_roof(px) - (0.045 if k in (0, 8) else 0.055)
    pw = 0.065 if k in (0, 8) else 0.055
    ph = 0.125 if k in (0, 8) else 0.095
    add_box(px, 0.0, pz, pw, total_len + 0.16, ph, rot_y=ang_roof)

# Slim glazing bar battens between main rafters on top of purlins
span_full = math.hypot(X_FRONT - X_REAR, Z_FRONT - Z_REAR)
xm_all = 0.5 * (X_REAR + X_FRONT)
zm_all = 0.5 * (Z_REAR + Z_FRONT)
for ym in [-3.90, -1.30, 1.30, 3.90]:
    add_box(xm_all, ym, zm_all + 0.022, span_full, 0.042, 0.045, rot_y=ang_roof)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("HarmonyPavilionFrame")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HarmonyPavilionFrame", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("SteelBevel", "BEVEL")
bevel.width = 0.006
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
    "CUHK Pavilion of Harmony (Freeman Chan 2003) sloped cantilevered steel pergola & 9 parallel purlins, Blender 5.2, 0.1 mm units.",
    stable=True,
)
