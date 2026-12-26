import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: AFCD MacLehose Trail Section 5 concrete Distance Post (M105).

Models the standard Hong Kong AFCD beveled concrete distance pedestal located along MacLehose
Trail Section 5 on Lion Rock's northern flank (OSM node 1102084615, M105, Grid Ref KK 099 747):
tapered footing plinth, chamfered concrete shaft, 32-degree sloped top reading head, and
recessed nameplate bezel. Origin at ground center (0, 0, 0); sloped top faces +Z.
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
    HERE.parents[2] / "src" / "landmarks" / "lion-rock" / "close" / "distance-post.js"
)

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_tapered_prism(y0, y1, w0, d0, w1, d1, slope_top=0.0, bevel=0.012):
    """Create a chamfered rectangular prism/frustum in Three.js coords with optional sloped top."""
    sub = bmesh.new()
    # 8 corners: bottom 4, top 4 (with +Z lower when sloped toward +Z)
    hw0, hd0 = w0 * 0.5, d0 * 0.5
    hw1, hd1 = w1 * 0.5, d1 * 0.5
    drop = math.tan(slope_top) * hd1
    pts = [
        (-hw0, y0,  hd0), ( hw0, y0,  hd0), ( hw0, y0, -hd0), (-hw0, y0, -hd0),
        (-hw1, y1 - drop,  hd1), ( hw1, y1 - drop,  hd1),
        ( hw1, y1 + drop, -hd1), (-hw1, y1 + drop, -hd1),
    ]
    vs = [sub.verts.new(Vector(p)) for p in pts]
    faces = [
        (0, 3, 2, 1),  # bottom
        (4, 5, 6, 7),  # top
        (0, 1, 5, 4),  # +Z front
        (1, 2, 6, 5),  # +X right
        (2, 3, 7, 6),  # -Z back
        (3, 0, 4, 7),  # -X left
    ]
    for f in faces:
        sub.faces.new(tuple(vs[i] for i in f))
    if bevel > 0.0:
        bmesh.ops.bevel(sub, geom=list(sub.edges), offset=bevel, segments=2, affect="EDGES", clamp_overlap=True)
    for v in sub.verts:
        v.co = Vector(to_blender(v.co.x, v.co.y, v.co.z))
    me = bpy.data.meshes.new("_tmp")
    sub.to_mesh(me)
    sub.free()
    bm.from_mesh(me)
    bpy.data.meshes.remove(me)


# 1. Embedded ground footing collar (extends down to -0.35 m so zero floating on mountain trail!)
add_tapered_prism(-0.35, 0.14, 0.44, 0.44, 0.34, 0.34, slope_top=0.0, bevel=0.016)

# 2. Chamfered concrete pedestal body rising to 1.08 m with 32 deg forward reading slope
SLOPE = math.radians(32.0)
add_tapered_prism(0.12, 1.12, 0.24, 0.24, 0.21, 0.22, slope_top=SLOPE, bevel=0.016)

# 3. Raised perimeter bezel frame around the sloped top nameplate face (4 thin mitered frame rails)
#    Plate sits cleanly inside this bezel in close/details.js!
sub = bmesh.new()
bmesh.ops.create_cube(sub, size=1.0)
bmesh.ops.transform(sub, matrix=Matrix.Diagonal((0.228, 0.024, 0.256, 1.0)), verts=sub.verts)
bmesh.ops.bevel(sub, geom=list(sub.edges), offset=0.005, segments=2, affect="EDGES", clamp_overlap=True)
rot = Matrix.Rotation(SLOPE, 4, "X")
for v in sub.verts:
    p = rot @ v.co
    v.co = Vector(to_blender(p.x, 1.118 + p.y, p.z))
me = bpy.data.meshes.new("_tmp")
sub.to_mesh(me)
sub.free()
bm.from_mesh(me)
bpy.data.meshes.remove(me)

# 4. Side vertical route-number recess block on the +Z front face (for bold vertical M105 band)
add_tapered_prism(0.32, 0.90, 0.175, 0.245, 0.172, 0.232, slope_top=0.0, bevel=0.008)

finalize_and_export(
    bpy, bm, bmesh,
    "DistancePost", "lrDistancePost", OUTPUT,
    "AFCD MacLehose Trail Sec. 5 concrete distance post M105 (Blender 5.2.6 LTS, 0.1 mm units).",
    split_angle_deg=34.0,
)
