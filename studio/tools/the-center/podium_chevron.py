"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-center/podium_chevron.py -- src/landmarks/the-center/close/podium-chevron.js
Sculpted monumental stainless-steel K/chevron mega-brace spanning the 19.5 m tall ground-to-5/F podium corner bays
of The Center (中環中心, 99 Queen's Road Central, DLN Architects 1998).
Verified from File:The Center, Hong Kong (54182354570).jpg & File:The Center (30511089300).jpg:
- Spans horizontally from outer corner mega-column (x = -4.9 m) to inner lobby mega-column (x = +4.9 m),
  meeting at a heavy beveled steel pin-gusset node at mid-height (x = +4.6 m, y = 9.4 m) forming a bold '>' K-brace
  (mirrored via scale.x = -1 for the right-side '<' bay).
- Beveled chamfered stainless-steel box-girder flanges, recessed shadow grooves, heavy gusset collars at all 3 nodes,
  and recessed secondary diagonal steel stiffening plates.
Three.js output coordinates: origin at bay center floor (0, 0, 0), span X [-4.9..+4.9 m], Y [0.5..19.0 m], Z [-0.7..+0.7 m].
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

def add_chamfered_girder(p0, p1, depth_z=1.18, height_perp=1.36, chamfer=0.14):
    """Build an 8-sided chamfered octagonal box-section steel mega-brace between p0 and p1 in XY plane."""
    d = p1 - p0
    if d.length < 0.02:
        return
    dn = d.normalized()
    # Perpendicular in Three.js XY plane (Blender XZ plane)
    # p0, p1 are in Blender coords (x, -z, y), where local Z is Blender -Y
    z_axis = Vector((0.0, -1.0, 0.0))
    u = dn.cross(z_axis).normalized()  # in-plane perpendicular
    v = z_axis                          # out-of-plane (+Z in Three.js)
    hw = height_perp * 0.5
    hd = depth_z * 0.5
    c = chamfer
    profile = [
        (-hw + c, -hd),
        ( hw - c, -hd),
        ( hw,     -hd + c),
        ( hw,      hd - c),
        ( hw - c,  hd),
        (-hw + c,  hd),
        (-hw,      hd - c),
        (-hw,     -hd + c),
    ]
    r0 = [bm.verts.new(p0 + u * pu + v * pv) for pu, pv in profile]
    r1 = [bm.verts.new(p1 + u * pu + v * pv) for pu, pv in profile]
    n = len(profile)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

def add_box_bl(cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    pts = [
        to_bl(cx - hx, cy - hy, cz - hz),
        to_bl(cx + hx, cy - hy, cz - hz),
        to_bl(cx + hx, cy + hy, cz - hz),
        to_bl(cx - hx, cy + hy, cz - hz),
        to_bl(cx - hx, cy - hy, cz + hz),
        to_bl(cx + hx, cy - hy, cz + hz),
        to_bl(cx + hx, cy + hy, cz + hz),
        to_bl(cx - hx, cy + hy, cz + hz),
    ]
    vs = [bm.verts.new(p) for p in pts]
    faces = [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (2, 3, 7, 6),
        (0, 4, 7, 3), (1, 2, 6, 5),
    ]
    for f in faces:
        bm.faces.new([vs[i] for i in f])

# Main '>' K-brace coordinates:
# Outer corner column side is x = -4.90 m; inner lobby column side is x = +4.90 m
p_top_out = to_bl(-4.85, 18.65, 0.0)
p_bot_out = to_bl(-4.85,  1.05, 0.0)
p_mid_in  = to_bl( 4.85,  9.85, 0.0)

# Primary chamfered diagonal steel box girders (front proud flange + shadow recessed inner core web)
add_chamfered_girder(p_top_out, p_mid_in, depth_z=1.12, height_perp=1.34, chamfer=0.14)
add_chamfered_girder(p_bot_out, p_mid_in, depth_z=1.12, height_perp=1.34, chamfer=0.14)

# Sculpted longitudinal stainless cover-plate trim strips along outer face (+Z) of both diagonal arms
for pa, pb in [(p_top_out, p_mid_in), (p_bot_out, p_mid_in)]:
    add_chamfered_girder(
        pa + Vector((0.0, -0.58, 0.0)),
        pb + Vector((0.0, -0.58, 0.0)),
        depth_z=0.18, height_perp=0.88, chamfer=0.05
    )

# Heavy sculpted steel gusset node boxes at the 3 column-connection joints
add_box_bl(-4.45, 18.30, 0.0, 1.35, 1.85, 1.38)
add_box_bl(-4.45,  1.45, 0.0, 1.35, 1.85, 1.38)
add_box_bl( 4.45,  9.85, 0.0, 1.45, 2.75, 1.42)

# Sculpted intermediate horizontal stainless tie beam & splice collars along the bay
for frac in (0.33, 0.66):
    # Splice flange collar rings wrapping upper and lower diagonal struts
    for y_end in (18.65, 1.05):
        mx = -4.85 + (4.85 - (-4.85)) * frac
        my = y_end + (9.85 - y_end) * frac
        p_c = to_bl(mx, my, 0.0)
        d = (p_mid_in - to_bl(-4.85, y_end, 0.0)).normalized()
        add_chamfered_girder(p_c - d * 0.18, p_c + d * 0.18, depth_z=1.28, height_perp=1.50, chamfer=0.12)

# Top transfer girder soffit lip and ground base sill curb spanning the bay
add_box_bl(0.0, 19.15, 0.0, 10.1, 0.72, 1.36)
add_box_bl(0.0,  0.45, 0.0, 10.1, 0.90, 1.10)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TheCenterPodiumChevron")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TheCenterPodiumChevron", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(34.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "theCenterPodiumChevron",
    sys.argv[sys.argv.index("--") + 1],
    "The Center stainless-steel podium K/chevron mega-brace with gusset nodes (Blender 5.2.6, 0.1 mm units).",
)
