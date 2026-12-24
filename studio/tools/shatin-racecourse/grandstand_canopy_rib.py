"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/shatin-racecourse/grandstand_canopy_rib.py -- src/landmarks/shatin-racecourse/close/grandstand-canopy-rib.js

Sculpt one repeating cantilevered steel roof-truss rib & sculpted upswept nose fascia
for Sha Tin Racecourse Grandstands I & II (instanced rhythmically along the 470 m trackside sweep).
Verified against Sha_Tin_Racecourse_Public_Platform_2014.jpg, Royal_Ascot.JPG, and LandsD Z19 orthophoto.

Local metres, origin at the upper rear anchor hinge on the Grandstand top deck (y=0 -> roof anchor level):
  Blender +X -> Three.js +X (thickness along grandstand length, +/- 0.42 m)
  Blender -Y -> Three.js +Z (cantilever projection SE out over tiered seating decks, 23.5 m deep!)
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


# Upper sloped top chord beam (from rear anchor by=+4.0 m projecting SE to nose by=-19.5 m)
# Rises gently from z=1.55 m at rear to z=2.95 m at cantilevered nose
top_chord = [
    (4.0, 1.40),
    (-19.6, 2.72),
    (-19.9, 3.12),
    (4.0, 1.98),
]
add_profile_extrusion(top_chord, 0.34)

# Sweeping curved lower chord (deep haunch at rear column by=+3.2 m, tapering smoothly to slender cantilevered nose)
bot_pts = []
top_edge = []
steps = 10
for i in range(steps + 1):
    t = i / steps
    by = 3.2 - t * 22.8  # +3.2 -> -19.6
    # Curved concave soffit profile seen clearly in Public_Platform_2014.jpg
    z_bot = -1.65 + 4.05 * (t ** 0.72)
    bot_pts.append((by, z_bot))
    top_edge.append((by, z_bot + 0.38))

lower_chord_poly = bot_pts + list(reversed(top_edge))
add_profile_extrusion(lower_chord_poly, 0.30)

# Sculpted front cantilevered fascia nose cap (crisp angled profile with lip & roofline light mount)
nose_cap = [
    (-19.2, 2.36),
    (-20.45, 2.52),
    (-20.75, 3.36),
    (-19.55, 3.28),
]
add_profile_extrusion(nose_cap, 0.44)
# Overhead roof-edge stadium floodlight bracket perched atop front fascia lip (Public_Platform_2014.jpg)
add_box(0.0, -20.15, 3.68, 0.56, 0.24, 0.62)
add_box(0.0, -20.38, 3.92, 0.92, 0.34, 0.42)

# Open diagonal & vertical web struts inside the tapered cantilever truss depth
for i in range(steps):
    t0 = i / steps
    t1 = (i + 1) / steps
    y0 = 3.2 - t0 * 22.4
    y1 = 3.2 - t1 * 22.4
    zt0 = 1.65 + t0 * 1.25
    zb0 = -1.45 + 3.90 * (t0 ** 0.72)
    zb1 = -1.45 + 3.90 * (t1 ** 0.72)
    # Vertical web post
    if zt0 - zb0 > 0.45:
        add_box(0.0, y0, 0.5 * (zt0 + zb0), 0.36, 0.24, zt0 - zb0)
    # Diagonal truss brace
    if i < steps - 1 and (zt0 - zb1) > 0.35:
        diag_poly = [
            (y0 - 0.14, zt0),
            (y0 + 0.14, zt0),
            (y1 + 0.14, zb1),
            (y1 - 0.14, zb1),
        ]
        add_profile_extrusion(diag_poly, 0.16)

# Rear vertical structural anchor knee & concrete bearing bracket
add_box(0.0, 3.35, -0.55, 0.76, 1.35, 4.90)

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
    "Sha Tin Racecourse Grandstands I & II tapered cantilevered steel roof truss rib, Blender 5.2, 0.1 mm units.",
    stable=True,
)
