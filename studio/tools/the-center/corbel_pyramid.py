"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-center/corbel_pyramid.py -- src/landmarks/the-center/close/corbel-pyramid.js
Sculpted cantilevered 45-degree inverted faceted soffit corbel beneath each of the 4 protruding triangular
bays of The Center (中環中心, 99 Queen's Road Central, DLN Architects 1998).
Verified from File:The Center, Hong Kong (54182354570).jpg & File:The Centre, Hong Kong - 中環中心 (5234982554).jpg:
- Projects 8.84 m outward along +Z from the main curtain wall (z = 0) and spans +-8.84 m along X
- Drops 9.0 m vertically from full bay base (y = 9.0 m) down to sharp point at (0, 0, 0) flush with lower louver band
- Two flat facets of black mirror glass with slim edge trims, as in the 2022-08-06 photograph
  (HK 中環 Central 皇后大道中 99 Queen's Road Central 中環中心 The Center August 2022 Px3 10.jpg)
Three.js output coordinates: apex origin (0, 0, 0) mounted at wall face (0, 21.0, +21.35) and rotated 0/90/180/270 deg.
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

W = 8.84   # half-width along X and full projection along +Z
H = 9.00   # vertical drop from bay base down to apex tip

def add_prism_bar(p0, p1, half_w, half_h):
    d = p1 - p0
    if d.length < 0.01:
        return
    dn = d.normalized()
    ref = Vector((0.0, 0.0, 1.0)) if abs(dn.z) < 0.92 else Vector((1.0, 0.0, 0.0))
    u = dn.cross(ref).normalized() * half_w
    v = dn.cross(u).normalized() * half_h
    offs = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
    r0 = [bm.verts.new(p0 + u * sx + v * sy) for sx, sy in offs]
    r1 = [bm.verts.new(p1 + u * sx + v * sy) for sx, sy in offs]
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

# 1. Two flat glass facets and the closing faces against the wall (z = 0) and the bay base (y = H).
# The 2022-08-06 photograph from the plaza shows plain mirror glass: joints, louvre zones and the
# warped reflections are drawn by the material in the-center.js, so the facets stay two triangles.
apex = bm.verts.new(to_bl(0.0, 0.0, 0.0))
left = bm.verts.new(to_bl(-W, H, 0.0))
front = bm.verts.new(to_bl(0.0, H, W))
right = bm.verts.new(to_bl(W, H, 0.0))
bm.faces.new((apex, front, left))
bm.faces.new((apex, right, front))
bm.faces.new((apex, left, right))
bm.faces.new((left, front, right))

# 2. Slim edge trims, 30 to 50 mm proud: wall edges, ridge, and the lip under the bay curtain wall.
p_apex = to_bl(0.0, 0.0, 0.0)
p_left = to_bl(-W, H, 0.0)
p_front = to_bl(0.0, H, W)
p_right = to_bl(W, H, 0.0)
add_prism_bar(p_apex, p_left, 0.05, 0.05)
add_prism_bar(p_apex, p_front, 0.03, 0.03)
add_prism_bar(p_apex, p_right, 0.05, 0.05)
add_prism_bar(p_left, p_front, 0.05, 0.07)
add_prism_bar(p_front, p_right, 0.05, 0.07)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TheCenterCorbelPyramid")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TheCenterCorbelPyramid", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "theCenterCorbelPyramid",
    sys.argv[sys.argv.index("--") + 1],
    "The Center cantilevered 45-deg inverted corbel, flat mirror-glass facets (Blender 5.2.6, 0.1 mm units).",
)
