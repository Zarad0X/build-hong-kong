"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cheung-chau/welcome-sail.py -- src/landmarks/cheung-chau/close/welcome-sail.js
Sculpt the iconic 'Welcome to Cheung Chau' sweeping wave ribbon and stylized double-sail crown beside Cheung Chau Ferry Pier.
Local metres: origin at top-centre of twin pillars (Z=0), X across monument (-1.25..+1.35), -Y front (+Z Three.js), Z up (~2.35 m crown).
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

bm = bmesh.new()


def add_swept_ribbon(bm, steps=28):
    """Build the sweeping upturned crescent wave ribbon bearing WELCOME TO CHEUNG CHAU."""
    rings = []
    for i in range(steps + 1):
        t = i / steps  # 0 = left tip, 1 = sweeping high right crest
        # Asymmetric sweeping smile/wave arc matching File:Cheung_Chau_Ferry_Pier_Sign.jpg
        x = -1.16 + 2.48 * t
        if t < 0.55:
            u = t / 0.55
            z_bot = 0.04 + 0.16 * math.sin(u * math.pi) - 0.06 * u
            h = 0.62 - 0.08 * (1.0 - math.sin(u * math.pi))
        else:
            u = (t - 0.55) / 0.45
            z_bot = -0.02 + 1.12 * (u ** 1.65)
            h = 0.58 - 0.30 * (u ** 1.3)
        # Gentle concave bow in Y (curves slightly forward at tips)
        y_mid = -0.08 * math.cos((t - 0.45) * math.pi * 0.9)
        thick = 0.13 if t < 0.75 else 0.13 * (1.0 - 0.45 * ((t - 0.75) / 0.25))
        # Slightly angled section normal along curve
        pts = [
            Vector((x, y_mid - thick * 0.5, z_bot)),
            Vector((x, y_mid + thick * 0.5, z_bot)),
            Vector((x, y_mid + thick * 0.5, z_bot + h)),
            Vector((x, y_mid - thick * 0.5, z_bot + h)),
        ]
        rings.append([bm.verts.new(p) for p in pts])
    for i in range(steps):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_extruded_poly(bm, poly_xz, y0, y1):
    """Extrude a 2D (x, z) polygon from y0 to y1."""
    n = len(poly_xz)
    front = [bm.verts.new((x, y0, z)) for (x, z) in poly_xz]
    back = [bm.verts.new((x, y1, z)) for (x, z) in poly_xz]
    bm.faces.new(front)
    bm.faces.new(list(reversed(back)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((front[i], back[i], back[j], front[j]))


def add_frame_sail(bm, outer_xz, inner_xz, y0, y1):
    """Build a sculpted triangular sail frame with an open recessed cutout inside."""
    n = len(outer_xz)
    of = [bm.verts.new((x, y0, z)) for (x, z) in outer_xz]
    ob = [bm.verts.new((x, y1, z)) for (x, z) in outer_xz]
    inf = [bm.verts.new((x, y0, z)) for (x, z) in inner_xz]
    inb = [bm.verts.new((x, y1, z)) for (x, z) in inner_xz]
    for i in range(n):
        j = (i + 1) % n
        # Front ring face, back ring face, outer wall, inner cutout wall
        bm.faces.new((of[i], of[j], inf[j], inf[i]))
        bm.faces.new((ob[j], ob[i], inb[i], inb[j]))
        bm.faces.new((of[i], ob[i], ob[j], of[j]))
        bm.faces.new((inf[j], inb[j], inb[i], inf[i]))


add_swept_ribbon(bm)

# Twin rolling stylized wave bars under the sails (matching the green-and-white emblem in photo)
wave1 = [
    (-0.76, 0.72), (-0.42, 0.62), (0.04, 0.60), (0.48, 0.74), (0.76, 0.88),
    (0.76, 1.04), (0.44, 0.90), (0.02, 0.76), (-0.42, 0.78), (-0.76, 0.88),
]
add_extruded_poly(bm, wave1, -0.14, 0.14)

wave2 = [
    (-0.70, 0.96), (-0.32, 0.86), (0.14, 0.88), (0.56, 1.02), (0.76, 1.12),
    (0.76, 1.24), (0.52, 1.14), (0.12, 1.00), (-0.34, 0.98), (-0.70, 1.08),
]
add_extruded_poly(bm, wave2, -0.12, 0.12)

# Left sculpted sail frame (slanted billowing junk/windsurfing sail)
sail_l_out = [(-0.78, 1.18), (-0.06, 1.18), (-0.06, 2.26)]
sail_l_in = [(-0.56, 1.32), (-0.20, 1.32), (-0.20, 1.98)]
add_frame_sail(bm, sail_l_out, sail_l_in, -0.18, 0.16)

# Right overlapping sculpted sail frame (slightly higher, set slightly forward)
sail_r_out = [(0.02, 1.16), (0.78, 1.16), (0.78, 2.34)]
sail_r_in = [(0.22, 1.30), (0.64, 1.30), (0.64, 2.04)]
add_frame_sail(bm, sail_r_out, sail_r_in, -0.22, 0.14)

# Central overlapping accent fin between twin sails
sail_m = [(-0.14, 1.18), (0.34, 1.18), (0.34, 2.42)]
add_extruded_poly(bm, sail_m, 0.04, 0.22)

mesh = bpy.data.meshes.new("WelcomeSailMonument")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WelcomeSailMonument", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

bevel = obj.modifiers.new("CrispBevel", "BEVEL")
bevel.width = 0.014
bevel.segments = 2
bevel.angle_limit = 0.55
bpy.ops.object.modifier_apply(modifier=bevel.name)

write_mesh(
    obj.data,
    "makeWelcomeSailMonument",
    sys.argv[sys.argv.index("--") + 1],
    "Cheung Chau waterfront Welcome to Cheung Chau double-sail wave monument crown. Blender 5.2 LTS, 0.1 mm units.",
)
