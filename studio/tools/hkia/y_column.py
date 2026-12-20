"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkia/y_column.py -- src/landmarks/hkia/close/y-column.js
Sculpted Foster + Partners concrete shaft & cast-steel tapered 4-way tubular Y-strut roof support column
(verified from ref_09.jpg, ref_13.jpg, ref_16.jpg).
Three.js output coordinates: origin at floor base (0,0,0), Y up [0..9.0m] (scale Y for East Hall 8.6m vs Concourse 7.6m).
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

def add_cyl(p0, p1, r0, r1=None, segs=12):
    if r1 is None:
        r1 = r0
    d = p1 - p0
    if d.length < 0.02:
        return
    d.normalize()
    ref = Vector((0, 0, 1)) if abs(d.z) < 0.9 else Vector((1, 0, 0))
    u = d.cross(ref).normalized()
    v = d.cross(u).normalized()
    a0, a1 = [], []
    for i in range(segs):
        ang = 2.0 * math.pi * i / segs
        off = u * math.cos(ang) + v * math.sin(ang)
        a0.append(bm.verts.new(p0 + off * r0))
        a1.append(bm.verts.new(p1 + off * r1))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((a0[i], a0[j], a1[j], a1[i]))
    bm.faces.new(list(reversed(a0)))
    bm.faces.new(a1)

def add_sphere(center, rad, segs=10, rings=6):
    # Pure deterministic UV sphere (no bmesh.ops hash ordering variance)
    top = bm.verts.new(center + Vector((0.0, 0.0, rad)))
    bot = bm.verts.new(center + Vector((0.0, 0.0, -rad)))
    lat_rings = []
    for r in range(1, rings):
        phi = math.pi * r / rings
        sp, cp = math.sin(phi) * rad, math.cos(phi) * rad
        ring = []
        for s in range(segs):
            th = 2.0 * math.pi * s / segs
            ring.append(bm.verts.new(center + Vector((sp * math.cos(th), sp * math.sin(th), cp))))
        lat_rings.append(ring)
    for s in range(segs):
        sn = (s + 1) % segs
        bm.faces.new((top, lat_rings[0][s], lat_rings[0][sn]))
        bm.faces.new((bot, lat_rings[-1][sn], lat_rings[-1][s]))
    for r in range(len(lat_rings) - 1):
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((lat_rings[r][s], lat_rings[r + 1][s], lat_rings[r + 1][sn], lat_rings[r][sn]))

# 1. Brushed stainless steel kick plinth & architectural cylindrical concrete shaft (Y = 0..5.6m)
add_cyl(to_bl(0, 0.0, 0), to_bl(0, 0.55, 0), 0.94, 0.88, 16)
add_cyl(to_bl(0, 0.55, 0), to_bl(0, 5.45, 0), 0.86, 0.84, 16)
# Recessed shadow reveal ring + cast-steel capital collar
add_cyl(to_bl(0, 5.45, 0), to_bl(0, 5.62, 0), 0.78, 0.78, 16)
add_cyl(to_bl(0, 5.62, 0), to_bl(0, 6.08, 0), 0.92, 0.66, 16)
# Central cast-steel spherical knuckle hub
add_sphere(to_bl(0, 6.18, 0), 0.52, 10, 6)

# 2. Four-way branched tapered steel tubular Y-struts rising from Y=6.18 to Y=9.0m (vault valley nodes!)
# Two pairs branching out along +-X (into adjacent barrel vault arches) and +-Z (along valley spine)
branches = [
    ( 1.95, 9.0,  1.65),
    (-1.95, 9.0,  1.65),
    ( 1.95, 9.0, -1.65),
    (-1.95, 9.0, -1.65),
]
p_hub = to_bl(0.0, 6.18, 0.0)
for bx, by, bz in branches:
    p_end = to_bl(bx, by, bz)
    # Tapered conical-tubular steel branch arm with cast-steel spherical clevis pin node at tip
    add_cyl(p_hub, p_end, 0.26, 0.18, 10)
    add_sphere(p_end, 0.25, 8, 5)

# Horizontal perimeter tie collar tying the 4 Y-branch heads together at Y = 8.85m
for i in range(4):
    j = (i + 1) % 4
    # order around perimeter
ring_pts = [
    to_bl( 1.95, 8.95,  1.65),
    to_bl(-1.95, 8.95,  1.65),
    to_bl(-1.95, 8.95, -1.65),
    to_bl( 1.95, 8.95, -1.65),
]
for i in range(4):
    add_cyl(ring_pts[i], ring_pts[(i + 1) % 4], 0.11, 0.11, 6)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKIAYColumn")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKIAYColumn", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "hkiaYColumn",
    sys.argv[sys.argv.index("--") + 1],
    "HKIA Terminal 1 concrete shaft with cast-steel 4-way tubular Y-strut roof capital (Blender 5.2.6, 0.1 mm units).",
)
