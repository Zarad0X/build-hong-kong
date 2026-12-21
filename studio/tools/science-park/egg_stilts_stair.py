"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-park/egg_stilts_stair.py -- src/landmarks/science-park/close/egg-stilts-stair.js

Sculpt the 6 splayed sculptural cylindrical mega-columns (3 angled pairs) with cast-steel collars,
granite plinth rings, and the cantilevered SE exterior landing/stair core supporting the
Charles K. Kao Auditorium ("Golden Egg") at Hong Kong Science Park Phase 2.

Shares the exact ground-origin coordinate system and Egg pose with golden_egg_shell.py:
  Blender +X -> Three.js +X (SE)
  Blender +Y -> Three.js -Z (NE)
  Blender +Z -> Three.js +Y (Up)
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector, Matrix
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

EGG_CENTER = Vector((-0.8, 0.2, 15.0))
YAW_CW = math.radians(36.4)
PITCH_UP = math.radians(9.5)
SEMI_A = 19.2
SEMI_B = 12.1
SEMI_C = 8.1

u_horiz = Vector((math.sin(YAW_CW), math.cos(YAW_CW), 0.0))
v_axis = Vector((-math.cos(YAW_CW), math.sin(YAW_CW), 0.0))
u_axis = (u_horiz * math.cos(PITCH_UP) + Vector((0.0, 0.0, math.sin(PITCH_UP)))).normalized()
w_axis = u_axis.cross(v_axis).normalized()
if w_axis.z < 0:
    v_axis = -v_axis
    w_axis = u_axis.cross(v_axis).normalized()


def egg_point(theta, phi, dr=0.0):
    cu = -math.cos(theta)
    su = math.sin(theta)
    taper = 1.0 - 0.048 * cu - 0.012 * (cu * cu - 0.5)
    a = SEMI_A + dr
    b = (SEMI_B + dr) * taper
    c = (SEMI_C + dr) * taper
    return (
        EGG_CENTER
        + u_axis * (a * cu)
        + v_axis * (-b * su * math.sin(phi))
        + w_axis * (c * su * math.cos(phi))
    )


def add_cylinder_between(bm, p0, p1, r0, r1, segs=16, collar=True):
    """Build a smoothly tapered inclined mega-column from ground p0 to embedded socket p1."""
    axis = p1 - p0
    length = axis.length
    z_dir = axis.normalized()
    ref = Vector((1, 0, 0)) if abs(z_dir.x) < 0.8 else Vector((0, 1, 0))
    x_dir = z_dir.cross(ref).normalized()
    y_dir = z_dir.cross(x_dir).normalized()

    # Profile stations along length: plinth collar, shaft, upper steel sleeve collar
    if collar:
        stations = [
            (0.00, r0 * 1.18),
            (0.04, r0 * 1.18),
            (0.055, r0 * 1.04),
            (0.14, r0),
            (0.84, r1),
            (0.87, r1 * 1.12),
            (0.93, r1 * 1.12),
            (1.00, r1 * 0.96),
        ]
    else:
        stations = [(0.0, r0), (1.0, r1)]

    rings = []
    for t, rad in stations:
        # Keep the bottom plinth ring strictly horizontal on plaza z = 0.0!
        if t == 0.0:
            c = Vector((p0.x, p0.y, 0.0))
            rx = Vector((1, 0, 0))
            ry = Vector((0, 1, 0))
            ring = [bm.verts.new(c + (rx * math.cos(a) + ry * math.sin(a)) * rad)
                    for a in (k * math.tau / segs for k in range(segs))]
        else:
            c = p0 + z_dir * (t * length)
            ring = [bm.verts.new(c + (x_dir * math.cos(a) + y_dir * math.sin(a)) * rad)
                    for a in (k * math.tau / segs for k in range(segs))]
        rings.append(ring)

    for i in range(len(rings) - 1):
        ra, rb = rings[i], rings[i + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((ra[j], ra[jn], rb[jn], rb[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_box(bm, cx, cy, cz, sx, sy, sz, rot_z=0.0):
    """Add an oriented box centered at (cx, cy, cz)."""
    mat = Matrix.Translation((cx, cy, cz)) @ Matrix.Rotation(rot_z, 4, "Z") @ Matrix.Diagonal((sx, sy, sz, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat)


bm = bmesh.new()

# -------------------------------------------------------------------------
# 1. SIX SPLAYED SCULPTURAL MEGA-COLUMNS (verified 1:1 from sp_2026_1.jpg & auditorium_2016.jpg)
#    Pair A (ENE Nose high stilts), Pair B (Mid-Belly primary piers), Pair C (NW/WSW ~45 deg raking struts)
# -------------------------------------------------------------------------
column_specs = [
    # (top_theta, top_phi, ground_offset_xy_from_top_proj, r_base, r_top)
    # Pair A: ENE Nose stilts (high lakeside side, splayed gently outward toward NE/E)
    (2.12, math.pi - 0.36, Vector((1.2, 1.6, 0.0)), 0.72, 0.64),   # A1: Front-NE nose pier (SE-ish)
    (2.12, math.pi + 0.36, Vector((-0.6, 2.0, 0.0)), 0.72, 0.64),  # A2: Front-NE nose pier (NW-ish)

    # Pair B: Central Belly massive twin piers (leaning subtly outward to form sculptural V-frame)
    (1.56, math.pi - 0.44, Vector((1.5, -0.5, 0.0)), 0.82, 0.74),  # B1: Main SE belly pier
    (1.56, math.pi + 0.44, Vector((-1.4, 0.7, 0.0)), 0.82, 0.74),  # B2: Main NW belly pier

    # Pair C: Dramatic WSW/NW ~45 deg diagonal raking struts (signature right-side pair in sp_2026_1.jpg!)
    (1.12, math.pi + 0.38, Vector((-6.8, -1.8, 0.0)), 0.68, 0.60), # C1: NW diagonal thrust strut
    (0.96, math.pi - 0.32, Vector((-5.6, -4.6, 0.0)), 0.68, 0.60), # C2: WSW diagonal thrust strut
]

for th, phi, goff, rb, rt in column_specs:
    # Embed top endpoint 0.95 m cleanly INSIDE the egg shell so zero daylight gap can ever appear!
    p_top = egg_point(th, phi, dr=-0.95)
    p_bot = Vector((p_top.x + goff.x, p_top.y + goff.y, 0.0))
    add_cylinder_between(bm, p_bot, p_top, rb, rt, segs=16, collar=True)

# -------------------------------------------------------------------------
# 2. SCULPTURAL CANTILEVERED SE CONCRETE STAIR CORE & LANDING BOX
#    Visible clearly on the right flank of the Egg in auditorium_2016.jpg & auditorium_2007.jpg
# -------------------------------------------------------------------------
# Attach firmly to the SE flank of the Egg (phi ~ pi/2) around u ~ -0.10..+0.20
stair_rot = -YAW_CW  # Aligned neatly with Egg flank!
# Center of stair tower in Blender world coords (SE side of Egg, hugging the belly)
st_base = EGG_CENTER + u_axis * 1.2 - v_axis * 10.6
sx0, sy0 = st_base.x, st_base.y

# Central solid structural concrete stair shaft / core pier (grounded solidly to z = 0)
add_box(bm, sx0 + 0.2, sy0 - 0.6, 4.6, 3.6, 3.8, 9.2, rot_z=stair_rot)

# Upper cantilevered concrete landing balcony emerging directly from SE Egg door (z = 7.9 .. 9.9 m)
upper_c = EGG_CENTER + u_axis * 1.0 - v_axis * 9.8
add_box(bm, upper_c.x, upper_c.y, 8.92, 7.6, 4.6, 2.0, rot_z=stair_rot)

# Cantilevered mid-height switchback landing (z = 5.05 .. 5.77 m) projecting slightly SW
mid_c = EGG_CENTER + u_axis * (-0.8) - v_axis * 11.4
add_box(bm, mid_c.x, mid_c.y, 5.40, 5.4, 3.2, 0.72, rot_z=stair_rot)

# Sloping concrete stair flight #1 (upper landing -> mid landing)
dir_u = Vector((u_horiz.x, u_horiz.y, 0.0)).normalized()
dir_se = Vector((v_axis.x, v_axis.y, 0.0)).normalized() * -1.0  # SE outward

def add_stair_flight(bm, p_start, p_end, width, steps=12):
    """Build a crisp stepped solid concrete stair stringer & treads."""
    d = p_end - p_start
    horiz = Vector((d.x, d.y, 0.0))
    h_len = horiz.length
    h_dir = horiz.normalized()
    side = Vector((-h_dir.y, h_dir.x, 0.0))
    dz = d.z / steps
    dh = h_len / steps
    # Solid sloped soffit stringer slab
    for k in range(steps):
        p_a = p_start + h_dir * (k * dh) + Vector((0, 0, k * dz))
        # Each step tread + solid underside wedge
        cx = p_a.x + h_dir.x * (dh * 0.5)
        cy = p_a.y + h_dir.y * (dh * 0.5)
        cz = p_a.z + dz * 0.5 - 0.16
        rot = math.atan2(h_dir.y, h_dir.x)
        add_box(bm, cx, cy, cz, dh + 0.06, width, abs(dz) + 0.34, rot_z=rot)

# Upper flight descending from upper balcony (+u) toward mid landing (-u)
f1_start = Vector((upper_c.x, upper_c.y, 8.12)) + dir_u * 2.2 + dir_se * 1.4
f1_end = Vector((mid_c.x, mid_c.y, 5.65)) + dir_u * (-1.6) + dir_se * 0.4
add_stair_flight(bm, f1_start, f1_end, width=2.0, steps=10)

# Lower flight descending from mid landing back toward ENE down to plaza z = 0.0
f2_start = Vector((mid_c.x, mid_c.y, 5.32)) + dir_u * 1.2 + dir_se * 1.2
f2_end = f2_start + dir_u * 6.5 + Vector((0, 0, -5.32))
add_stair_flight(bm, f2_start, f2_end, width=2.1, steps=16)

# Ground arrival landing plinth
add_box(bm, f2_end.x + dir_u.x * 0.9, f2_end.y + dir_u.y * 0.9, 0.14, 2.2, 2.4, 0.28, rot_z=stair_rot)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("EggStiltsStair")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("EggStiltsStair", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("StiltEdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(34.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeScienceParkEggStilts",
    out_path,
    "Charles K. Kao Auditorium 6 splayed mega-columns and SE cantilevered concrete stair core, Blender 5.2, 0.1 mm units.",
)
