import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: AFCD 495 m Lion Rock summit wooden elevation lectern plaque.

Round 2 revision verified directly from File:Lion Rock Summit.jpg (2019) & File:Lion Rock Plate.JPG (2006):
  - Authentic TWO-PLANK weathered hardwood lectern board with single horizontal V-groove seam
    (top plank: 獅子山; lower taller plank: LION ROCK + tree emblem + 高度 Altitude 495 米 M)
  - Steeply tilted back 44 degrees (normal angled 44 deg upward toward sky & +Z Kowloon)
  - Supported by slender cylindrical dark posts (r = 0.044 m, embedded cleanly below ground with NO
    bulky flared boots protruding above grass!)
  - Leaves clear twin-post span at y = 0.78 m for the separate glossy dark-painted steel tubular
    horizontal crossbar mounted with metallic specular sheen in close/details.js (per 20.jpg!).
Origin at ground level center between posts (0, 0, 0); front plaque face slopes toward +Z & +Y.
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


def add_part_cyl(p0, p1, r0, r1, segs=16, cap_bevel=0.005):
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


# Board tilted back by 44 deg from vertical (matches File:Lion Rock Plate.JPG 2006 & Summit.jpg 2019!)
TILT = math.radians(-44.0)
BOARD_W = 1.24
BOARD_T = 0.070
BOARD_CY = 1.12
BOARD_CZ = 0.02

# 1. Twin slender dark vertical posts embedded deep into rock/earth (no clunky above-ground collars!)
for sx in (-0.42, 0.42):
    add_part_cyl((sx, -0.35, -0.02), (sx, 1.09, -0.02), 0.045, 0.043, segs=16, cap_bevel=0.004)
    # Compact rear mounting block hidden behind tilted hardwood board
    add_part_box(sx, BOARD_CY - 0.062, BOARD_CZ - 0.062, 0.072, 0.44, 0.044, rot_x=TILT, bevel=0.005)

# 2. Authentic TWO-PLANK chamfered hardwood board with single crisp horizontal seam (refs/21.jpg & 20.jpg!)
#    Upper plank (0.265 m): 獅子山
#    Lower plank (0.435 m): LION ROCK + AFCD pine emblem + 高度 Altitude 495 米 M
plank_specs = (
    (0.265,  0.220),
    (0.435, -0.138),
)
cos_t, sin_t = math.cos(TILT), math.sin(TILT)
for ph, dy in plank_specs:
    py = BOARD_CY + dy * cos_t
    pz = BOARD_CZ + dy * sin_t
    add_part_box(0.0, py, pz, BOARD_W, ph, BOARD_T, rot_x=TILT, bevel=0.009)

# 3. Rear backing cleats tying the two planks cleanly together
for sx in (-0.42, 0.42):
    py = BOARD_CY + 0.04 * cos_t - 0.046 * (-sin_t)
    pz = BOARD_CZ + 0.04 * sin_t - 0.046 * cos_t
    add_part_box(sx, py, pz, 0.068, 0.36, 0.024, rot_x=TILT, bevel=0.004)

finalize_and_export(
    bpy, bm, bmesh,
    "SummitPlaque", "lrSummitPlaque", OUTPUT,
    "AFCD 495 m Lion Rock summit two-plank tilted wooden elevation plaque on slender posts (Blender 5.2.6 LTS, stable).",
    split_angle_deg=30.0,
)
