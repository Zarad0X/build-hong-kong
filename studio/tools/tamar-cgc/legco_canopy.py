"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tamar-cgc/legco_canopy.py -- src/landmarks/tamar-cgc/close/legco-canopy.js
Sculpted floating cantilevered elliptical saucer roof canopy of the Hong Kong Legislative Council Chamber
(verified from ref_02, ref_03, ref_08, ref_10, ref_12, and Lands Dept Z18 aerial_tamar.png).
Three.js local metres: origin at canopy soffit center (0, 0, 0), mounted at y=22.4m above Tamar ground
(33.3 mPD - 5.5 mPD ground datum = ~27.8m total height), outer radius ~25.8m.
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

# Sleek low-profile floating elliptical saucer canopy (revolved around Y with gentle N-S elongation)
# Matches ref_03, ref_08 & ref_10: vaulted curved underside soffit, sharp overhanging metallic nose lip,
# low stepped upper crown ring, and recessed circular central skylight oculus (r = 9.0m).
SEGS = 64
EX = 1.00   # X radius factor (outer radius ~25.8m)
EZ = 1.08   # Z radius factor (slight N-S oval elongation seen in ref_08 & aerial_tamar.png)

profile = [
    (8.8,  1.85),   # inner oculus soffit lip
    (11.6, 1.25),   # inner curved vault
    (15.4, 0.72),   # mid soffit vault
    (19.8, 0.30),   # outer soffit curve
    (23.6, 0.10),   # cantilevered underside near perimeter
    (25.3, 0.24),   # sweeping tapered fascia underside
    (25.8, 0.62),   # crisp outer bullnose metallic fascia bottom
    (25.8, 1.18),   # outer metallic fascia top edge
    (25.1, 1.44),   # fascia top bevel
    (23.6, 1.66),   # outer roof gutter deck
    (21.4, 2.04),   # stepped upper drum parapet rise
    (20.6, 3.22),   # upper curved crown fascia outer
    (19.9, 3.48),   # upper crown parapet top outer
    (18.6, 3.48),   # upper crown parapet top inner
    (18.4, 3.00),   # recessed roof terrace floor
    (12.2, 3.12),   # inner skylight curb slope
    (11.2, 3.72),   # central skylight collar top outer
    (9.4,  3.72),   # central skylight collar top inner
    (9.0,  2.55),   # inner skylight well wall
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

# 24 radial structural skylight ribs spanning the central oculus (visible in aerial_tamar.png & ref_09)
N_RAYS = 24
for i in range(N_RAYS):
    ang = 2.0 * math.pi * i / N_RAYS
    ca, sa = math.cos(ang), math.sin(ang)
    p_in = to_bl(2.1 * EX * ca, 4.18, 2.1 * EZ * sa)
    p_out = to_bl(9.5 * EX * ca, 3.50, 9.5 * EZ * sa)
    add_beam(p_in, p_out, 0.24, 0.38)
    # Clerestory structural support struts linking canopy underside to glazed drum top (y_local = -1.4..0.35)
    if i % 2 == 0:
        s0 = to_bl(19.6 * EX * ca, -1.45, 19.6 * EZ * sa)
        s1 = to_bl(21.4 * EX * ca, 0.32, 21.4 * EZ * sa)
        add_beam(s0, s1, 0.28, 0.32)

# Concentric skylight compression rings (r=2.1m and r=5.6m)
for r_ring, y_ring, rw, rh in [(2.1, 4.18, 0.30, 0.40), (5.6, 3.88, 0.20, 0.30)]:
    for i in range(N_RAYS):
        a0 = 2.0 * math.pi * i / N_RAYS
        a1 = 2.0 * math.pi * ((i + 1) % N_RAYS) / N_RAYS
        p0 = to_bl(r_ring * EX * math.cos(a0), y_ring, r_ring * EZ * math.sin(a0))
        p1 = to_bl(r_ring * EX * math.cos(a1), y_ring, r_ring * EZ * math.sin(a1))
        add_beam(p0, p1, rw, rh)

# Central lantern cap hub
hub_pts_bot = []
hub_pts_top = []
for i in range(16):
    a = 2.0 * math.pi * i / 16
    hub_pts_bot.append(bm.verts.new(to_bl(2.2 * EX * math.cos(a), 3.96, 2.2 * EZ * math.sin(a))))
    hub_pts_top.append(bm.verts.new(to_bl(1.9 * EX * math.cos(a), 4.42, 1.9 * EZ * math.sin(a))))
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
    "LegCo Complex cantilevered floating elliptical roof canopy. Blender 5.2.6, 0.1 mm units.",
)
