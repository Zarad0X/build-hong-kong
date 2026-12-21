"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-center/rotunda_canopy.py -- src/landmarks/the-center/close/rotunda-canopy.js
Sculpted single modular bay of the circular stainless-steel spider-glass rotunda pavilion wrapping the base of
The Center (中環中心, 99 Queen's Road Central, DLN Architects 1998) — instanced 28 times around the 296-deg arc.
Verified from File:The Center Cheung Fat Garden 2015.jpg, File:The Center Access 2015.jpg,
File:HK Central 中環中心 The Center office lobby near garden January 2022 Px3.jpg, and LandsD Z19 orthophoto:
- Polished cylindrical steel column at R = 32.8 m with turned base collar & capital saddle
- Tapered radial steel roof outrigger truss (R = 27.6..34.9 m, y = 9.5..10.65 m) with bowstring underside tie
- Curved tubular outer eaves chord, column ring girder, inner ring chord, and double glazing transom rails
- Vertical spider-glass bowstring cable-truss mullion with 4-point cast-steel spider fitting arms.
Three.js output coordinates: origin at tower center (0, 0, 0), single bay centered on +X (angle 0),
span +-5.286 deg (total 10.571 deg = 296 deg / 28 bays), Y up [0..10.8 m].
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

def add_cyl(p0, p1, r0, r1=None, segs=10):
    if r1 is None:
        r1 = r0
    d = p1 - p0
    if d.length < 0.015:
        return
    dn = d.normalized()
    ref = Vector((0.0, 0.0, 1.0)) if abs(dn.z) < 0.92 else Vector((1.0, 0.0, 0.0))
    u = dn.cross(ref).normalized()
    v = dn.cross(u).normalized()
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

R_OUT = 34.4
R_COL = 32.8
R_IN  = 27.6
Y_TOP_OUT = 9.55
Y_TOP_IN  = 10.65
BAY_ANG = math.radians(296.0 / 28.0)  # 10.5714 deg per modular bay

def pt_arc(rad, ty, ang):
    return to_bl(rad * math.cos(ang), ty, rad * math.sin(ang))

# 1. Main polished cylindrical stainless-steel column at bay angle = -BAY_ANG/2
th_col = -BAY_ANG * 0.5
add_cyl(pt_arc(R_COL, 0.0, th_col), pt_arc(R_COL, 0.45, th_col), 0.36, 0.30, 12)
add_cyl(pt_arc(R_COL, 0.45, th_col), pt_arc(R_COL, Y_TOP_OUT - 0.15, th_col), 0.27, 0.27, 12)
add_cyl(pt_arc(R_COL, Y_TOP_OUT - 0.15, th_col), pt_arc(R_COL, Y_TOP_OUT + 0.25, th_col), 0.34, 0.24, 12)

# 2. Tapered radial tubular roof outrigger truss + bowstring tension chord at th_col
p_in_top  = pt_arc(R_IN, Y_TOP_IN, th_col)
p_col_top = pt_arc(R_COL, Y_TOP_OUT + 0.20, th_col)
p_out_tip = pt_arc(R_OUT + 0.65, Y_TOP_OUT - 0.10, th_col)
add_cyl(p_in_top, p_col_top, 0.19, 0.17, 10)
add_cyl(p_col_top, p_out_tip, 0.16, 0.07, 10)

p_in_bot  = pt_arc(R_IN, Y_TOP_IN - 0.90, th_col)
p_mid_bot = pt_arc((R_IN + R_COL) * 0.5, Y_TOP_OUT - 0.42, th_col)
p_out_bot = pt_arc(R_OUT + 0.10, Y_TOP_OUT - 0.22, th_col)
add_cyl(p_in_bot, p_mid_bot, 0.065, 0.065, 8)
add_cyl(p_mid_bot, p_col_top, 0.065, 0.065, 8)
add_cyl(pt_arc(R_COL, Y_TOP_OUT - 0.45, th_col), p_out_bot, 0.055, 0.055, 6)
add_cyl(pt_arc((R_IN + R_COL) * 0.5, (Y_TOP_IN + Y_TOP_OUT) * 0.5 + 0.08, th_col), p_mid_bot, 0.055, 0.055, 6)

# 3. Curved circumferential tubular ring girders & glazing rails spanning [-BAY_ANG/2 .. +BAY_ANG/2] in 2 smooth chords
for sub in range(2):
    t0 = -BAY_ANG * 0.5 + BAY_ANG * (sub * 0.5)
    t1 = -BAY_ANG * 0.5 + BAY_ANG * ((sub + 1) * 0.5)
    add_cyl(pt_arc(R_OUT, Y_TOP_OUT - 0.04, t0), pt_arc(R_OUT, Y_TOP_OUT - 0.04, t1), 0.15, 0.15, 8)
    add_cyl(pt_arc(R_COL, Y_TOP_OUT + 0.18, t0), pt_arc(R_COL, Y_TOP_OUT + 0.18, t1), 0.23, 0.23, 8)
    add_cyl(pt_arc(R_IN,  Y_TOP_IN,         t0), pt_arc(R_IN,  Y_TOP_IN,         t1), 0.19, 0.19, 8)
    add_cyl(pt_arc(R_COL + 0.42, 6.80, t0), pt_arc(R_COL + 0.42, 6.80, t1), 0.06, 0.06, 6)
    add_cyl(pt_arc(R_COL + 0.42, 3.60, t0), pt_arc(R_COL + 0.42, 3.60, t1), 0.06, 0.06, 6)

# 4. Mid-bay spider-glass vertical X-cable bowstring truss & cast-steel spider arms (ref_14.jpg!)
r_gl = R_COL + 0.44
r_in_t = R_COL - 0.22
for s_ang in (-0.008, 0.008):
    # Twin vertical tension cables & bowstring curve at angle 0
    add_cyl(pt_arc(r_gl, 0.15, s_ang), pt_arc(r_in_t, 4.9, s_ang), 0.032, 0.032, 6)
    add_cyl(pt_arc(r_in_t, 4.9, s_ang), pt_arc(r_gl, Y_TOP_OUT, s_ang), 0.032, 0.032, 6)
# Cast-steel horizontal spreader struts & 4-finger spider clamps at 3 glazing joint heights
for yh, rr in [(2.4, r_in_t + 0.28), (4.9, r_in_t), (7.3, r_in_t + 0.28)]:
    add_cyl(pt_arc(rr, yh, 0.0), pt_arc(r_gl + 0.08, yh, 0.0), 0.055, 0.04, 8)
    # Four diagonal spider-clamp fingers at glazing plane
    for dy, da in [(-0.18, -0.006), (0.18, -0.006), (-0.18, 0.006), (0.18, 0.006)]:
        add_cyl(pt_arc(r_gl - 0.06, yh, 0.0), pt_arc(r_gl + 0.06, yh + dy, da), 0.025, 0.020, 5)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TheCenterRotundaBay")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TheCenterRotundaBay", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "theCenterRotundaBay",
    sys.argv[sys.argv.index("--") + 1],
    "The Center modular circular spider-glass rotunda structural bay with bowstring truss (Blender 5.2.6, 0.1 mm units).",
)
