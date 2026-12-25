"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/shatin-racecourse/grandstand_canopy_rib.py -- src/landmarks/shatin-racecourse/close/grandstand-canopy-rib.js

Sculpt one repeating deep forward-cantilevered steel roof-truss rib & sculpted upswept nose fascia
for Sha Tin Racecourse Grandstands I & II (instanced rhythmically along the 470 m trackside sweep).
Extended in Round 3 to match the far-projecting cantilever overhang and deep truss shadow verified in
Sha_Tin_Racecourse_Public_Platform_2014.jpg and LandsD Z19 orthophoto.

Local metres, origin at the upper rear anchor hinge on the Grandstand top deck (y=0 -> roof anchor level):
  Blender +X -> Three.js +X (thickness along grandstand length, +/- 0.44 m)
  Blender -Y -> Three.js +Z (deep cantilever projection SE out over tiered boxes & seating, 31.5 m span!)
  Blender +Z -> Three.js +Y (Up: deep tapered steel truss haunch tapering cleanly to sleek upturned nose)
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


def add_profile_extrusion(pts_yz, hx):
    """Extrude a 2D polygon in Blender YZ along [-hx, +hx] in X."""
    r0 = [bm.verts.new(Vector((-hx, y, z))) for y, z in pts_yz]
    r1 = [bm.verts.new(Vector((+hx, y, z))) for y, z in pts_yz]
    n = len(pts_yz)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


def add_box(cx, cy, cz, sx, sy, sz):
    m = bmesh.ops.create_cube(bm, size=1.0)
    for v in m["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz


# Upper sloped top chord beam (from rear anchor by=+4.0 m projecting far SE to nose by=-27.5 m)
top_chord = [
    (4.0, 1.40),
    (-27.5, 3.24),
    (-27.8, 3.68),
    (4.0, 2.02),
]
add_profile_extrusion(top_chord, 0.36)

# Sweeping curved lower chord (deep haunch at rear column by=+3.2 m, projecting far out over seating bowl)
bot_pts = []
top_edge = []
steps = 12
for i in range(steps + 1):
    t = i / steps
    by = 3.2 - t * 30.7  # +3.2 -> -27.5
    z_bot = -2.05 + 4.95 * (t ** 0.72)
    bot_pts.append((by, z_bot))
    top_edge.append((by, z_bot + 0.40))

lower_chord_poly = bot_pts + list(reversed(top_edge))
add_profile_extrusion(lower_chord_poly, 0.32)

# Sculpted front cantilevered fascia nose cap (crisp angled profile with lip & roofline light mount)
nose_cap = [
    (-27.0, 2.86),
    (-28.45, 3.04),
    (-28.75, 3.92),
    (-27.45, 3.84),
]
add_profile_extrusion(nose_cap, 0.46)
# Overhead roof-edge stadium floodlight bracket perched atop front fascia lip (Public_Platform_2014.jpg)
add_box(0.0, -28.15, 4.24, 0.58, 0.24, 0.64)
add_box(0.0, -28.40, 4.50, 0.96, 0.36, 0.44)

# Open diagonal & vertical web struts inside the deep tapered cantilever truss
for i in range(steps):
    t0 = i / steps
    t1 = (i + 1) / steps
    y0 = 3.2 - t0 * 30.2
    y1 = 3.2 - t1 * 30.2
    zt0 = 1.65 + t0 * 1.68
    zb0 = -1.85 + 4.78 * (t0 ** 0.72)
    zb1 = -1.85 + 4.78 * (t1 ** 0.72)
    if zt0 - zb0 > 0.48:
        add_box(0.0, y0, 0.5 * (zt0 + zb0), 0.36, 0.24, zt0 - zb0)
    if i < steps - 1 and (zt0 - zb1) > 0.36:
        diag_poly = [
            (y0 - 0.14, zt0),
            (y0 + 0.14, zt0),
            (y1 + 0.14, zb1),
            (y1 - 0.14, zb1),
        ]
        add_profile_extrusion(diag_poly, 0.16)

# Rear vertical structural anchor knee & concrete bearing bracket
add_box(0.0, 3.35, -0.75, 0.78, 1.40, 5.40)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ShatinCanopyRib")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ShatinCanopyRib", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("RibBevel", "BEVEL")
bevel.width = 0.03
bevel.segments = 1
bevel.angle_limit = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=bevel.name)

split = obj.modifiers.new("RibSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeShatinCanopyRib",
    out_path,
    "Sha Tin Racecourse Grandstands I & II deep forward-cantilevered steel roof truss rib, Blender 5.2, 0.1 mm units.",
    stable=True,
)
