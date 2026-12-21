import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: AFCD 495 m Lion Rock summit wooden elevation lectern plaque.

Models the exact three-plank tilted hardwood lectern plaque on twin cylindrical timber
posts with cross-bar and rock-anchored concrete collars documented in Wikimedia Commons
File:Lion Rock Summit.jpg (2019) and File:Lion Rock Plate.JPG (2006).
Origin at ground level center between posts (0, 0, 0); front plaque face slopes toward +Z.
"""
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Matrix, Vector

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))
from dtm_util import to_blender, finalize_and_export  # noqa: E402

OUTPUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else str(
    HERE.parents[2] / "src" / "landmarks" / "lion-rock" / "close" / "summit-plaque.js"
)

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_beveled_box(cx, cy, cz, sx, sy, sz, rot_x=0.0, bevel=0.008):
    ret = bmesh.ops.create_cube(bm, size=1.0)
    verts = ret["verts"]
    edges = list({e for v in verts for e in v.link_edges})
    mat_scale = Matrix.Diagonal((sx, sy, sz, 1.0))
    bmesh.ops.transform(bm, matrix=mat_scale, verts=verts)
    if bevel > 0.0:
        bmesh.ops.bevel(bm, geom=edges, offset=bevel, segments=2, affect="EDGES", clamp_overlap=True)
    # Collect all verts connected to this piece by translating after creating in temp bmesh instead
    return verts


def add_part_box(cx, cy, cz, sx, sy, sz, rot_x=0.0, bevel=0.008):
    sub = bmesh.new()
    bmesh.ops.create_cube(sub, size=1.0)
    bmesh.ops.transform(sub, matrix=Matrix.Diagonal((sx, sy, sz, 1.0)), verts=sub.verts)
    if bevel > 0.0:
        bmesh.ops.bevel(sub, geom=list(sub.edges), offset=bevel, segments=2, affect="EDGES", clamp_overlap=True)
    rx = Matrix.Rotation(rot_x, 4, "X")
    for v in sub.verts:
        p = rx @ v.co
        v.co = Vector(to_blender(cx + p.x, cy + p.y, cz + p.z))
    me = bpy.data.meshes.new("_tmp")
    sub.to_mesh(me)
    sub.free()
    bm.from_mesh(me)
    bpy.data.meshes.remove(me)


def add_part_cyl(p0, p1, r0, r1, segs=16, cap_bevel=0.006):
    a = Vector(p0)
    b = Vector(p1)
    d = b - a
    length = d.length
    sub = bmesh.new()
    bmesh.ops.create_cone(
        sub, cap_ends=True, cap_tris=False, segments=segs,
        radius1=r0, radius2=r1, depth=length,
    )
    if cap_bevel > 0.0:
        cap_edges = [e for e in sub.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-4]
        bmesh.ops.bevel(sub, geom=cap_edges, offset=cap_bevel, segments=2, affect="EDGES", clamp_overlap=True)
    # In sub, cylinder axis is local +Z; rotate local +Z to d.normalized() in Three.js coords!
    z_axis = Vector((0.0, 0.0, 1.0))
    quat = z_axis.rotation_difference(d.normalized())
    mid = 0.5 * (a + b)
    for v in sub.verts:
        p = mid + (quat @ v.co)
        v.co = Vector(to_blender(p.x, p.y, p.z))
    me = bpy.data.meshes.new("_tmp")
    sub.to_mesh(me)
    sub.free()
    bm.from_mesh(me)
    bpy.data.meshes.remove(me)


# Dimensions verified from File:Lion Rock Summit.jpg (2019) & File:Lion Rock Plate.JPG (2006)
# Board tilted back by 42 deg from vertical (i.e. normal tilts +42 deg up toward sky & +Z Kowloon)
TILT = math.radians(-42.0)  # around X axis: top leans toward -Z, front (+Z) faces up & +Z
BOARD_W = 1.24
BOARD_H = 0.70
BOARD_T = 0.068
BOARD_CY = 1.18
BOARD_CZ = 0.02

# 1. Twin vertical dark hardwood posts + tapered concrete footings embedded into summit rock
for sx in (-0.42, 0.42):
    # Concrete rock-anchored footing collar (sinks -0.20 m into rock so zero floating on sloped crest!)
    add_part_cyl((sx, -0.22, -0.02), (sx, 0.14, -0.02), 0.115, 0.088, segs=12, cap_bevel=0.008)
    # Cylindrical main support timber post rising to angled board back
    add_part_cyl((sx, 0.12, -0.02), (sx, 1.16, -0.02), 0.056, 0.054, segs=16, cap_bevel=0.006)
    # Rear angled timber mounting cradle block under board
    add_part_box(sx, BOARD_CY - 0.055, BOARD_CZ - 0.055, 0.095, 0.56, 0.055, rot_x=TILT, bevel=0.006)

# 2. Horizontal cylindrical timber cross-brace between posts (clearly visible in File:Lion Rock Plate.JPG!)
add_part_cyl((-0.42, 0.72, -0.02), (0.42, 0.72, -0.02), 0.036, 0.036, segs=12, cap_bevel=0.0)

# 3. Three-plank heavy weathered timber lectern board with authentic horizontal V-groove plank seams
#    (Top plank: 獅子山, middle plank: LION ROCK, bottom plank: AFCD emblem + 高度 Altitude 495 米 M)
plank_heights = (0.245, 0.215, 0.225)
offsets_y = (0.232, 0.002, -0.222)
cos_t, sin_t = math.cos(TILT), math.sin(TILT)
for ph, dy in zip(plank_heights, offsets_y):
    # Offset along board plane's local Y axis (rotated by TILT around X)
    py = BOARD_CY + dy * cos_t
    pz = BOARD_CZ + dy * sin_t
    add_part_box(0.0, py, pz, BOARD_W, ph, BOARD_T, rot_x=TILT, bevel=0.009)

# 4. Subtle backing cleat strips tying the three planks cleanly from behind
for sx in (-0.42, 0.42):
    for dy in (-0.18, 0.18):
        py = BOARD_CY + dy * cos_t - 0.042 * (-sin_t)
        pz = BOARD_CZ + dy * sin_t - 0.042 * cos_t
        add_part_box(sx, py, pz, 0.075, 0.10, 0.026, rot_x=TILT, bevel=0.004)

finalize_and_export(
    bpy, bm, bmesh,
    "SummitPlaque", "lrSummitPlaque", OUTPUT,
    "AFCD 495 m Lion Rock summit wooden elevation lectern plaque (Blender 5.2.6 LTS, 0.1 mm units).",
    split_angle_deg=32.0,
)
