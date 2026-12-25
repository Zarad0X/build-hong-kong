"""King Yin Lei carved Chinese-Western cloud-scroll column bracket (雀替 / 捲雲托架).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/king-yin-lei/scroll_bracket.py -- src/landmarks/king-yin-lei/close/scroll-bracket.js
Local metres: origin at top corner where column meets lintel soffit,
extends along +X (0.58 m along beam) and -Z (0.50 m down column shaft), thickness 0.16 m in Y.
Explicit deterministic extruded profile + carved relief volutes (100% byte-for-byte reproducible).
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_extruded_poly(pts_xz, half_y, bevel=0.015):
    """Extrude a closed 2D polygon in X-Z along Y with crisp chamfered front/back bevels."""
    n = len(pts_xz)
    # Centroid for inward chamfer scaling
    cx = sum(p[0] for p in pts_xz) / n
    cz = sum(p[1] for p in pts_xz) / n
    # 4 slices along Y: -half_y (beveled), -(half_y-bevel), +(half_y-bevel), +half_y (beveled)
    slices = [
        (-half_y, 0.91),
        (-(half_y - bevel), 1.0),
        ( (half_y - bevel), 1.0),
        ( half_y, 0.91),
    ]
    rings = []
    for y, sc in slices:
        ring = []
        for x, z in pts_xz:
            px = cx + (x - cx) * sc
            pz = cz + (z - cz) * sc
            ring.append(bm.verts.new(Vector((px, y, pz))))
        rings.append(ring)
    # Side strips between slices
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(n):
            i2 = (i + 1) % n
            bm.faces.new((r0[i], r0[i2], r1[i2], r1[i]))
    # Front/back triangulated caps via interior anchor
    c_neg = bm.verts.new(Vector((cx, -half_y, cz)))
    c_pos = bm.verts.new(Vector((cx,  half_y, cz)))
    for i in range(n):
        i2 = (i + 1) % n
        bm.faces.new((c_neg, rings[0][i2], rings[0][i]))
        bm.faces.new((c_pos, rings[-1][i], rings[-1][i2]))


def add_rosette(cx, cz, r, y_pos, height, segs=12):
    """Add a sculpted circular cloud-scroll volute boss on face side."""
    # Two concentric stepped rings
    r0 = [bm.verts.new(Vector((cx + r * math.cos(2*math.pi*i/segs), y_pos, cz + r * math.sin(2*math.pi*i/segs)))) for i in range(segs)]
    r1 = [bm.verts.new(Vector((cx + r * 0.72 * math.cos(2*math.pi*i/segs), y_pos + height, cz + r * 0.72 * math.sin(2*math.pi*i/segs)))) for i in range(segs)]
    c = bm.verts.new(Vector((cx, y_pos + height * 1.18, cz)))
    sgn = 1 if height > 0 else -1
    for i in range(segs):
        i2 = (i + 1) % segs
        if sgn > 0:
            bm.faces.new((r0[i], r0[i2], r1[i2], r1[i]))
            bm.faces.new((c, r1[i], r1[i2]))
        else:
            bm.faces.new((r0[i2], r0[i], r1[i], r1[i2]))
            bm.faces.new((c, r1[i2], r1[i]))


# 1. Main sweeping Lingnan S-curve Que-ti (雀替) spandrel silhouette (05_Main_Building, 10_160)
# Convex-concave ogee scroll from (0, -0.50) sweeping up to (0.58, 0.0)
body_pts = [
    (0.00,  0.00),
    (0.58,  0.00),
    (0.58, -0.09),
    (0.51, -0.15),
    (0.43, -0.15),
    (0.36, -0.20),
    (0.28, -0.27),
    (0.21, -0.30),
    (0.16, -0.37),
    (0.11, -0.45),
    (0.06, -0.50),
    (0.00, -0.50),
]
add_extruded_poly(body_pts, half_y=0.078, bevel=0.014)

# 2. Top stepped capital collar plate meeting beam soffit
cap_pts = [
    (-0.02,  0.01),
    ( 0.62,  0.01),
    ( 0.62, -0.055),
    (-0.02, -0.055),
]
add_extruded_poly(cap_pts, half_y=0.095, bevel=0.010)

# 3. Sculpted twin volute scroll bosses & carved cloud-leaf rib on BOTH visible faces
for sy in (-1.0, 1.0):
    y_face = sy * 0.074
    dh = sy * 0.024
    # Outer upper volute spiral boss
    add_rosette(0.44, -0.095, 0.052, y_face, dh, segs=12)
    # Central main scroll boss
    add_rosette(0.24, -0.175, 0.068, y_face, dh * 1.15, segs=12)
    # Lower column-side scroll boss
    add_rosette(0.09, -0.345, 0.048, y_face, dh, segs=12)

mesh = bpy.data.meshes.new("KylScrollBracket")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "kylScrollBracket",
    sys.argv[sys.argv.index("--") + 1],
    "King Yin Lei carved cloud-scroll column bracket (Que-ti), Blender 5.2.6 deterministic, 0.1 mm units.",
)
