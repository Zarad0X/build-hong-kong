"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-park/lakeside_canopy_bay.py -- src/landmarks/science-park/close/lakeside-canopy-bay.js

Sculpt one signature bay of the Hong Kong Science Park Phase 2 Lakeside 1 (8W) & Lakeside 2 (10W)
undulating waterfront canopy along Central Lake, verified against panoramio_egg.jpg,
sp_2026_1.jpg, sp_2026_2.jpg, and lakeside1_2011.jpg.

Local metres, origin at lakeside column foot on ground z = 0:
  Blender +X -> Three.js +X (along lakeside walkway, bay width = 3.8 m)
  Blender +Y -> Three.js -Z (outward toward Central Lake water)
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


def add_tube(bm, p0, p1, r0, r1=None, segs=10):
    if r1 is None:
        r1 = r0
    d = p1 - p0
    if d.length < 1e-4:
        return
    z_dir = d.normalized()
    ref = Vector((1, 0, 0)) if abs(z_dir.x) < 0.8 else Vector((0, 1, 0))
    x_dir = z_dir.cross(ref).normalized()
    y_dir = z_dir.cross(x_dir).normalized()
    ring0 = [bm.verts.new(p0 + (x_dir * math.cos(a) + y_dir * math.sin(a)) * r0)
             for a in (k * math.tau / segs for k in range(segs))]
    ring1 = [bm.verts.new(p1 + (x_dir * math.cos(a) + y_dir * math.sin(a)) * r1)
             for a in (k * math.tau / segs for k in range(segs))]
    for j in range(segs):
        jn = (j + 1) % segs
        bm.faces.new((ring0[j], ring0[jn], ring1[jn], ring1[j]))
    bm.faces.new(list(reversed(ring0)))
    bm.faces.new(ring1)


def add_beam(bm, p0, p1, w, h):
    d = p1 - p0
    L = d.length
    if L < 1e-4:
        return
    z_dir = d.normalized()
    # Keep width along local X
    x_dir = Vector((1, 0, 0))
    if abs(z_dir.x) > 0.9:
        x_dir = Vector((0, 1, 0))
    y_dir = z_dir.cross(x_dir).normalized()
    x_dir = y_dir.cross(z_dir).normalized()
    hw, hh = w * 0.5, h * 0.5
    offsets = [
        -x_dir * hw - y_dir * hh,
         x_dir * hw - y_dir * hh,
         x_dir * hw + y_dir * hh,
        -x_dir * hw + y_dir * hh,
    ]
    r0 = [bm.verts.new(p0 + o) for o in offsets]
    r1 = [bm.verts.new(p1 + o) for o in offsets]
    for j in range(4):
        jn = (j + 1) % 4
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


bm = bmesh.new()

# 1. Iconic outward-raking tapered white cylindrical steel column (leans ~11 deg toward lake +Y!)
col_bot = Vector((0.0, 0.0, 0.0))
col_top = Vector((0.0, 0.98, 4.95))
add_tube(bm, col_bot, col_top, 0.16, 0.125, segs=12)
# Ground steel base flange collar
add_tube(bm, Vector((0.0, 0.0, 0.0)), Vector((0.0, 0.0, 0.18)), 0.23, 0.20, segs=12)

# 2. Sculptural upswept curved boomerang cantilever steel rafter (projects both lakeside & back into retail fascia)
# Matches the iconic scalloped/angled lakeside eaves in panoramio_egg.jpg & sp_2026_1.jpg!
rafter_pts = [
    Vector((0.0, -3.40, 4.68)),  # Rear retail wall tie-back
    Vector((0.0, -1.70, 4.82)),
    Vector((0.0,  0.00, 5.05)),
    Vector((0.0,  1.10, 5.30)),  # Over column pin head
    Vector((0.0,  2.05, 5.68)),  # Dramatic upswept cantilevered wing tip over Central Lake!
]
for i in range(len(rafter_pts) - 1):
    # Taper smoothly toward the cantilevered nose tip
    h_seg = 0.24 - i * 0.032
    add_beam(bm, rafter_pts[i], rafter_pts[i + 1], 0.14, h_seg)

# 3. Diagonal V-strut steel knee braces from column head up to cantilevered rafter (seen in lakeside1_2011.jpg!)
pin_pt = col_bot.lerp(col_top, 0.88)
add_tube(bm, pin_pt, Vector((0.0, -0.55, 4.95)), 0.055, segs=8)
add_tube(bm, pin_pt, Vector((0.0,  1.58, 5.46)), 0.055, segs=8)

# 4. Crisp horizontal aluminum brise-soleil louver blades spanning the bay (width 3.85 m along +-X)
BAY_W = 3.86
louver_ys = [-3.1, -2.55, -2.0, -1.45, -0.9, -0.35, 0.20, 0.72, 1.22, 1.65, 1.98]
def rafter_z_at(y):
    for i in range(len(rafter_pts) - 1):
        y0, y1 = rafter_pts[i].y, rafter_pts[i + 1].y
        if y0 <= y <= y1:
            t = (y - y0) / (y1 - y0)
            return rafter_pts[i].z + t * (rafter_pts[i + 1].z - rafter_pts[i].z)
    return rafter_pts[-1].z

for ly in louver_ys:
    lz = rafter_z_at(ly) + 0.13
    # Slightly angled blade for authentic sunshade shadow rhythm
    p_l = Vector((-BAY_W * 0.5, ly, lz))
    p_r = Vector(( BAY_W * 0.5, ly, lz))
    add_beam(bm, p_l, p_r, 0.06, 0.14)

# Longitudinal edge fascia purlins
for fy in (-3.25, 1.98):
    fz = rafter_z_at(fy) + 0.08
    add_beam(bm, Vector((-BAY_W * 0.5, fy, fz)), Vector((BAY_W * 0.5, fy, fz)), 0.10, 0.11)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("LakesideCanopyBay")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("LakesideCanopyBay", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("CanopySplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeScienceParkLakesideCanopyBay",
    out_path,
    "Hong Kong Science Park Phase 2 Lakeside 1 & 2 scalloped cantilevered steel & louver canopy bay, Blender 5.2, 0.1 mm units.",
)
