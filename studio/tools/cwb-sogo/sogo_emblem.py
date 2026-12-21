"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/sogo_emblem.py -- src/landmarks/cwb-sogo/close/sogo-emblem.js
SOGO Causeway Bay iconic 3D Circular Hourglass-Ring Brand Emblem
(refs/33.jpg, 38.jpg, 18.jpg, curated/01.jpg, curated/03.jpg).
Outer diameter = 2.40 m, centered at (0,0,0) on wall plane z=0 in Three.js,
projecting +0.26 m along +Z with crisp beveled ring, sculpted interior hourglass motif,
and standoff mounting pins for warm backlit halo separation.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, radians
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

STANDOFF = 0.08
DEPTH = 0.18
BEVEL = 0.025
SEGS = 48
R_OUT = 1.20
R_IN = 0.94

def to_bl(x, y_three, z_three):
    return (x, -z_three, y_three)

def add_beveled_ring(r_in, r_out, z0, z1, bev, segs):
    """Build a crisp chamfered ring around Three.js Z axis (Blender -Y)."""
    # Profile loops: back_in, back_out, front_out_pre, front_out_bev, front_in_bev, front_in_pre
    prof = [
        (r_in, z0),
        (r_out, z0),
        (r_out, z1 - bev),
        (r_out - bev, z1),
        (r_in + bev, z1),
        (r_in, z1 - bev),
    ]
    rings = []
    for r, zt in prof:
        ring = []
        for i in range(segs):
            a = 2.0 * pi * i / segs
            ring.append(bm.verts.new(to_bl(r * cos(a), r * sin(a), zt)))
        rings.append(ring)
    n_p = len(rings)
    for j in range(n_p):
        r0 = rings[j]
        r1 = rings[(j + 1) % n_p]
        for i in range(segs):
            ni = (i + 1) % segs
            bm.faces.new((r0[i], r0[ni], r1[ni], r1[i]))

# 1. Outer circular SOGO emblem ring
add_beveled_ring(R_IN, R_OUT, STANDOFF, STANDOFF + DEPTH, BEVEL, SEGS)

# 2. Inner sculpted SOGO hourglass / double-trapezoid ribbon motif
# Verified in curated/01.jpg, 38.jpg, 18.jpg:
# Upper & lower flared solid triangular-trapezoidal lobes touching inner ring around ±32° from vertical,
# meeting at a pinched narrow waist in the center, with slim curved crescent voids on left & right.
def add_extruded_poly(pts_2d, z0, z1, bev=0.018):
    n = len(pts_2d)
    # Compute centroid for subtle bevel inset on front face
    cx = sum(p[0] for p in pts_2d) / n
    cy = sum(p[1] for p in pts_2d) / n
    back = [bm.verts.new(to_bl(x, y, z0)) for x, y in pts_2d]
    mid = [bm.verts.new(to_bl(x, y, z1 - bev)) for x, y in pts_2d]
    front = []
    for x, y in pts_2d:
        dx, dy = x - cx, y - cy
        d = max((dx * dx + dy * dy) ** 0.5, 1e-4)
        s = max(0.0, d - bev) / d
        front.append(bm.verts.new(to_bl(cx + dx * s, cy + dy * s, z1)))
    bm.faces.new(list(reversed(back)))
    bm.faces.new(front)
    for i in range(n):
        ni = (i + 1) % n
        bm.faces.new((back[i], back[ni], mid[ni], mid[i]))
        bm.faces.new((mid[i], mid[ni], front[ni], front[i]))

# Classic Sogo ribbon/hourglass outline (CCW in Three.js XY)
R_ARC = R_IN + 0.04  # slightly embeds into inner ring for watertight union
top_angles = [radians(a) for a in (122, 110, 98, 82, 70, 58)]
bot_angles = [radians(a) for a in (-58, -70, -82, -98, -110, -122)]

hourglass = []
# Top arc from right (+58°) to left (+122°) -> CCW
for a in reversed(top_angles):
    hourglass.append((R_ARC * cos(a), R_ARC * sin(a)))
# Left concave waist curve
hourglass.extend([
    (-0.34,  0.34),
    (-0.20,  0.00),
    (-0.34, -0.34),
])
# Bottom arc from left (-122°) to right (-58°) -> CCW
for a in reversed(bot_angles):
    hourglass.append((R_ARC * cos(a), R_ARC * sin(a)))
# Right concave waist curve
hourglass.extend([
    ( 0.34, -0.34),
    ( 0.20,  0.00),
    ( 0.34,  0.34),
])
add_extruded_poly(hourglass, STANDOFF, STANDOFF + DEPTH, BEVEL)

# Subtle recessed inner horizontal crossbar / knot diamond accent in the center (matches 38.jpg)
add_extruded_poly([(-0.46, 0.06), (-0.46, -0.06), (0.46, -0.06), (0.46, 0.06)],
                  STANDOFF + 0.02, STANDOFF + DEPTH * 0.72, 0.01)

# 4 rear standoff mounting pins to wall plane z=0
for deg in (45, 135, 225, 315):
    a = radians(deg)
    px, py = 1.07 * cos(a), 1.07 * sin(a)
    ret = bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=8,
        radius1=0.036, radius2=0.036, depth=STANDOFF + 0.04,
    )
    for v in ret["verts"]:
        x0, y0, z0 = v.co.x, v.co.y, v.co.z
        v.co.x = px + x0
        v.co.y = -(STANDOFF * 0.5) + z0
        v.co.z = py + y0

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > radians(32.0)]
bmesh.ops.split_edges(bm, edges=sharp)
bmesh.ops.triangulate(bm, faces=bm.faces)

me = bpy.data.meshes.new("SogoEmblem")
bm.to_mesh(me)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(me, "sogoEmblem", out, "SOGO Causeway Bay 3D circular hourglass brand emblem (Blender 5.2).")
