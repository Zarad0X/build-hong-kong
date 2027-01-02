"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tamar-cgc/legco_canopy.py -- src/landmarks/tamar-cgc/close/legco-canopy.js
Sculpted floating cantilevered elliptical saucer roof canopy of the Hong Kong Legislative Council Chamber
(verified from 09.jpg 2020-04-11, 20.jpg 2011-11-22, 25.jpg 2011-11-05, 30.jpg 2011-10-21).
Deep concave cantilevered dark-charcoal underside soffit, razor-sleek outer metallic bullnose overhang
(outer radius ~27.8m X x 29.8m Z), low recessed upper crown, and 24-rib central skylight oculus.
Three.js local metres: origin at canopy soffit center (0, 0, 0), mounted at y=21.6m above Tamar ground.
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

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

# Sweeping, dramatic cantilevered oval saucer canopy matching 09.jpg, 20.jpg, 25.jpg & 30.jpg:
# Deep concave dark-grey vaulted soffit rising gently toward the razor-thin overhanging rim,
# clean crisp metallic fascia edge, and recessed upper drum crown + glazed oculus ring.
SEGS = 72
EX = 1.00   # X radius factor (outer radius ~27.8m -> wide 4.1m cantilever beyond R=23.7m glass drum!)
EZ = 1.07   # Z radius factor (slight N-S oval elongation ~29.7m)

profile = [
    (9.0,  2.35),   # inner oculus soffit lip (deep concave vault center)
    (12.2, 1.55),   # inner curved concave vault
    (16.0, 0.85),   # mid soffit concave sweep
    (20.2, 0.36),   # outer soffit curve above drum wall
    (23.8, 0.14),   # cantilevered underside start
    (26.4, 0.38),   # sweeping upward-tapering cantilevered belly (matches 09.jpg & 20.jpg!)
    (27.7, 0.86),   # razor-sleek outer bullnose metallic rim bottom
    (27.8, 1.32),   # crisp outer metallic fascia top edge (0.46m sleek lip)
    (26.8, 1.66),   # fascia top bevel
    (24.6, 1.92),   # outer roof gutter deck
    (22.0, 2.28),   # stepped upper drum parapet rise
    (21.0, 3.45),   # upper curved crown fascia outer
    (20.2, 3.72),   # upper crown parapet top outer
    (18.8, 3.72),   # upper crown parapet top inner
    (18.5, 3.18),   # recessed roof terrace floor
    (12.4, 3.28),   # inner skylight curb slope
    (11.4, 3.92),   # central skylight collar top outer
    (9.5,  3.92),   # central skylight collar top inner
    (9.1,  2.80),   # inner skylight well wall
]

rings = []
for i in range(SEGS):
    ang = 2.0 * math.pi * i / SEGS
    ca, sa = math.cos(ang), math.sin(ang)
    ring = [bm.verts.new(to_bl(r * EX * ca, y, r * EZ * sa)) for r, y in profile]
    rings.append(ring)

np = len(profile)
for i in range(SEGS):
    inext = (i + 1) % SEGS
    for j in range(np):
        jnext = (j + 1) % np
        bm.faces.new((rings[i][j], rings[inext][j], rings[inext][jnext], rings[i][jnext]))

def add_beam(p0, p1, w, h):
    d = p1 - p0
    L = d.length
    if L < 0.01:
        return
    u = d / L
    up = Vector((0.0, 0.0, 1.0))
    if abs(u.dot(up)) > 0.96:
        up = Vector((1.0, 0.0, 0.0))
    side = u.cross(up).normalized()
    vup = side.cross(u).normalized()
    hw, hh = w * 0.5, h * 0.5
    c0 = [
        bm.verts.new(p0 - side * hw - vup * hh),
        bm.verts.new(p0 + side * hw - vup * hh),
        bm.verts.new(p0 + side * hw + vup * hh),
        bm.verts.new(p0 - side * hw + vup * hh),
    ]
    c1 = [
        bm.verts.new(p1 - side * hw - vup * hh),
        bm.verts.new(p1 + side * hw - vup * hh),
        bm.verts.new(p1 + side * hw + vup * hh),
        bm.verts.new(p1 - side * hw + vup * hh),
    ]
    for k in range(4):
        kn = (k + 1) % 4
        bm.faces.new((c0[k], c0[kn], c1[kn], c1[k]))
    bm.faces.new((c0[3], c0[2], c0[1], c0[0]))
    bm.faces.new((c1[0], c1[1], c1[2], c1[3]))

# 24 radial structural skylight ribs spanning the central oculus
N_RAYS = 24
for i in range(N_RAYS):
    ang = 2.0 * math.pi * i / N_RAYS
    ca, sa = math.cos(ang), math.sin(ang)
    p_in = to_bl(2.1 * EX * ca, 4.35, 2.1 * EZ * sa)
    p_out = to_bl(9.6 * EX * ca, 3.68, 9.6 * EZ * sa)
    add_beam(p_in, p_out, 0.24, 0.36)
    # Recessed shadow clerestory structural struts tying canopy to upper chamber ring
    if i % 2 == 0:
        s0 = to_bl(19.6 * EX * ca, -1.15, 19.6 * EZ * sa)
        s1 = to_bl(21.4 * EX * ca, 0.42, 21.4 * EZ * sa)
        add_beam(s0, s1, 0.24, 0.28)

# Concentric skylight compression rings
for r_ring, y_ring, rw, rh in [(2.1, 4.35, 0.30, 0.38), (5.7, 4.04, 0.20, 0.28)]:
    for i in range(N_RAYS):
        a0 = 2.0 * math.pi * i / N_RAYS
        a1 = 2.0 * math.pi * ((i + 1) % N_RAYS) / N_RAYS
        p0 = to_bl(r_ring * EX * math.cos(a0), y_ring, r_ring * EZ * math.sin(a0))
        p1 = to_bl(r_ring * EX * math.cos(a1), y_ring, r_ring * EZ * math.sin(a1))
        add_beam(p0, p1, rw, rh)

# Central lantern cap hub
hub_pts_bot, hub_pts_top = [], []
for i in range(16):
    a = 2.0 * math.pi * i / 16
    hub_pts_bot.append(bm.verts.new(to_bl(2.2 * EX * math.cos(a), 4.14, 2.2 * EZ * math.sin(a))))
    hub_pts_top.append(bm.verts.new(to_bl(1.9 * EX * math.cos(a), 4.58, 1.9 * EZ * math.sin(a))))
for i in range(16):
    j = (i + 1) % 16
    bm.faces.new((hub_pts_bot[i], hub_pts_bot[j], hub_pts_top[j], hub_pts_top[i]))
bm.faces.new(hub_pts_top)
bm.faces.new(list(reversed(hub_pts_bot)))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TamarLegcoCanopy")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TamarLegcoCanopy", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "tamarLegcoCanopy",
    sys.argv[sys.argv.index("--") + 1],
    "LegCo Complex cantilevered floating oval saucer roof canopy with deep concave soffit. Blender 5.2.6, 0.1 mm units.",
    stable=True,
)
