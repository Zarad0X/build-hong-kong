"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-center/corbel_pyramid.py -- src/landmarks/the-center/close/corbel-pyramid.js
Sculpted cantilevered 45-degree inverted faceted soffit corbel beneath each of the 4 protruding triangular
bays of The Center (中環中心, 99 Queen's Road Central, DLN Architects 1998).
Verified from File:The Center, Hong Kong (54182354570).jpg & File:The Centre, Hong Kong - 中環中心 (5234982554).jpg:
- Projects 8.84 m outward along +Z from the main curtain wall (z = 0) and spans +-8.84 m along X
- Drops 9.0 m vertically from full bay base (y = 9.0 m) down to sharp point at (0, 0, 0) flush with lower louver band
- Features sculpted mitered stainless-steel perimeter edge frames, central vertical ridge spine,
  and 7 stepped concentric recessed horizontal structural ribs & soffit louvers across the faceted underside.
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

# 1. Stepped recessed solid backing soffit core (slight inset so ribs stand proud by ~0.18 m)
# Built in 8 concentric horizontal tiers with subtle 0.14 m recessed steps matching photo soffit reflection!
steps = 8
for k in range(steps):
    f0 = k / steps
    f1 = (k + 1) / steps
    y0, y1 = f0 * H, f1 * H
    # Recessed step inset for crisp shadow bands
    s0 = f0 * (W - 0.14)
    s1 = f1 * (W - 0.14)
    # 3 vertices at each horizontal level: left wall (-s, y, 0), front ridge (0, y, s), right wall (+s, y, 0)
    if k == 0:
        v_apex = bm.verts.new(to_bl(0.0, 0.0, 0.05))
        vl1 = bm.verts.new(to_bl(-s1, y1, 0.0))
        vf1 = bm.verts.new(to_bl( 0.0, y1, s1))
        vr1 = bm.verts.new(to_bl( s1, y1, 0.0))
        bm.faces.new((v_apex, vf1, vl1))
        bm.faces.new((v_apex, vr1, vf1))
        # Back closure at z = 0
        bm.faces.new((v_apex, vl1, vr1))
    else:
        vl0 = bm.verts.new(to_bl(-s0, y0, 0.0))
        vf0 = bm.verts.new(to_bl( 0.0, y0, s0))
        vr0 = bm.verts.new(to_bl( s0, y0, 0.0))
        vl1 = bm.verts.new(to_bl(-s1, y1, 0.0))
        vf1 = bm.verts.new(to_bl( 0.0, y1, s1))
        vr1 = bm.verts.new(to_bl( s1, y1, 0.0))
        bm.faces.new((vl0, vf0, vf1, vl1))
        bm.faces.new((vf0, vr0, vr1, vf1))
        bm.faces.new((vl0, vl1, vr1, vr0))

# Top cap closing into tower bay base at y = H
vt_l = bm.verts.new(to_bl(-(W - 0.14), H, 0.0))
vt_f = bm.verts.new(to_bl(0.0, H, W - 0.14))
vt_r = bm.verts.new(to_bl( (W - 0.14), H, 0.0))
bm.faces.new((vt_l, vt_f, vt_r))

# 2. Proud sculpted mitered stainless-steel perimeter frame rails & central ridge spine
p_apex = to_bl(0.0, 0.0, 0.06)
p_top_l = to_bl(-W, H, 0.06)
p_top_f = to_bl( 0.0, H, W)
p_top_r = to_bl( W, H, 0.06)

# 3 primary diagonal edge spines (left wall edge, front ridge crease, right wall edge)
add_prism_bar(p_apex, p_top_l, 0.24, 0.24)
add_prism_bar(p_apex, p_top_f, 0.26, 0.28)
add_prism_bar(p_apex, p_top_r, 0.24, 0.24)

# Upper horizontal mitered perimeter fascia lip at y = H (where vertical bay curtain wall starts)
add_prism_bar(p_top_l, p_top_f, 0.28, 0.34)
add_prism_bar(p_top_f, p_top_r, 0.28, 0.34)

# 3. 7 concentric protruding chevron transom ribs across both sloping underside facets (ref_03.jpg!)
for k in range(1, steps):
    frac = k / steps
    y = frac * H
    s = frac * W
    pl = to_bl(-s, y, 0.06)
    pf = to_bl(0.0, y, s + 0.04)
    pr = to_bl( s, y, 0.06)
    # Bold bevel-edged structural transom rib wrapping the V-chevron
    rib_h = 0.22 if k % 2 == 0 else 0.14
    rib_d = 0.22 if k % 2 == 0 else 0.16
    add_prism_bar(pl, pf, rib_d * 0.5, rib_h * 0.5)
    add_prism_bar(pf, pr, rib_d * 0.5, rib_h * 0.5)

# 4. Secondary diagonal glazing mullions running parallel to the ridge on each triangular soffit face
for m in (0.25, 0.50, 0.75):
    # Left facet mullion from upper edge down to diagonal wall edge
    p_u_l = to_bl(-W * (1.0 - m), H, W * m)
    p_b_l = to_bl(-W * (1.0 - m) * 0.5, H * (1.0 - m) * 0.5, 0.06)
    # Actually lines running parallel to front ridge: from (x = -m*W, y = m*H, z = 0) up to (x = -(1-m)*W? No: constant x or constant (z-x)!)
    # Check ref_03.jpg: glazing seams on the inverted pyramid run strictly vertical in plan -> diagonal up each facet!
    p_start_l = to_bl(-m * W, m * H, 0.06)
    p_end_l   = to_bl(-m * W, H, (1.0 - m) * W)
    add_prism_bar(p_start_l, p_end_l, 0.07, 0.09)
    p_start_r = to_bl( m * W, m * H, 0.06)
    p_end_r   = to_bl( m * W, H, (1.0 - m) * W)
    add_prism_bar(p_start_r, p_end_r, 0.07, 0.09)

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
    "The Center cantilevered 45-deg inverted faceted glass-steel corbel soffit (Blender 5.2.6, 0.1 mm units).",
)
