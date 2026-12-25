"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/sogo_emblem.py -- src/landmarks/cwb-sogo/close/sogo-emblem.js
SOGO Causeway Bay iconic 3D Circular Hourglass-Ring Brand Emblem
(verified from 01.jpg 2026-08, 04.jpg 2026-04, 09.jpg 2022-06, 16.jpg 2020-11).
Outer diameter = 2.40 m, centered at (0,0,0) on wall plane z=0 in Three.js:
  - Outer circular blue ring (r = 0.96..1.20)
  - Crisp thin concentric white ring gap (r = 0.84..0.96, backed by luminous white disc in storefronts.js)
  - Sharp-vertex opposing blue hourglass wedges inside r = 0.84 meeting at a crisp pinched center point,
    leaving symmetrical curved white side voids (NOT a thick stubby dumbbell!).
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
BEVEL = 0.020
SEGS = 48
R_OUT = 1.20
R_RING_IN = 0.96   # Crisp outer ring thickness = 0.24 m; inner white ring gap = 0.83..0.96!
R_CORE = 0.83      # Inner hourglass radius leaving crisp concentric white ring all the way around

def to_bl(x, y_three, z_three):
    return (x, -z_three, y_three)

def add_beveled_ring(r_in, r_out, z0, z1, bev, segs):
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

def add_extruded_poly(pts_2d, z0, z1, bev=0.014):
    n = len(pts_2d)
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

# 1. Outer circular SOGO emblem ring
add_beveled_ring(R_RING_IN, R_OUT, STANDOFF, STANDOFF + DEPTH, BEVEL, SEGS)

# 2. Inner sharp-vertex opposing hourglass wedges (top & bottom lobes, leaving full concentric white ring
#    at r = 0.83..0.96 and symmetrical curved white side voids — exact match to 01.jpg, 09.jpg, 16.jpg!)
# Top wedge: circular arc from 42° to 138° (CCW), straight/slightly pinched flanks meeting sharply at (0, +0.025)
top_arc = [radians(a) for a in (42, 54, 66, 78, 90, 102, 114, 126, 138)]
top_wedge = [(R_CORE * cos(a), R_CORE * sin(a)) for a in top_arc]
top_wedge.extend([(-0.075, 0.03), (0.075, 0.03)])
add_extruded_poly(top_wedge, STANDOFF, STANDOFF + DEPTH, 0.012)

# Bottom wedge: circular arc from 222° to 318° (CCW), meeting sharply at (0, -0.025)
bot_arc = [radians(a) for a in (222, 234, 246, 258, 270, 282, 294, 306, 318)]
bot_wedge = [(R_CORE * cos(a), R_CORE * sin(a)) for a in bot_arc]
bot_wedge.extend([(0.075, -0.03), (-0.075, -0.03)])
add_extruded_poly(bot_wedge, STANDOFF, STANDOFF + DEPTH, 0.012)

# Crisp narrow center pin linking the opposing hourglass tips cleanly
add_extruded_poly([(-0.075, 0.045), (-0.075, -0.045), (0.075, -0.045), (0.075, 0.045)],
                  STANDOFF, STANDOFF + DEPTH, 0.008)

# 4 rear standoff mounting pins to wall plane z=0
for deg in (45, 135, 225, 315):
    a = radians(deg)
    px, py = 1.08 * cos(a), 1.08 * sin(a)
    ret = bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=8,
        radius1=0.034, radius2=0.034, depth=STANDOFF + 0.04,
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
