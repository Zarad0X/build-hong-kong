"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkia/aerobridge.py -- src/landmarks/hkia/close/aerobridge.js
Sculpted HKIA articulated passenger boarding bridge (aerobridge / 登機橋) with cylindrical rotunda drum,
pedestal column, telescoping chamfered tunnel sections, hydraulic dual-leg wheel bogie, service stair, and docking cab bellows
(verified from ref_05.jpg, ref_14.jpg, ref_04.jpg).
Three.js output coordinates: origin at rotunda ground (0,0,0), extends along +Z [0..26.0m] (nominal 26m; scale Z to match exact OSM length!), Y up [0..~7.4m].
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

def add_chamfered_tunnel(z0, z1, y_bot0, y_bot1, hw, h, chamfer=0.28):
    """Chamfered octagonal-section boarding tunnel with crisp roof ribs and side reveals."""
    prof = [
        (-hw + chamfer, 0.0),
        ( hw - chamfer, 0.0),
        ( hw, chamfer),
        ( hw, h - chamfer),
        ( hw - chamfer, h),
        (-hw + chamfer, h),
        (-hw, h - chamfer),
        (-hw, chamfer),
    ]
    r0 = [bm.verts.new(to_bl(px, y_bot0 + py, z0)) for px, py in prof]
    r1 = [bm.verts.new(to_bl(px, y_bot1 + py, z1)) for px, py in prof]
    n = len(prof)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r1[i], r1[j], r0[j]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

def add_box(cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    vs = [bm.verts.new(to_bl(cx + dx, cy + dy, cz + dz))
          for dy in (-hy, hy) for (dx, dz) in ((-hx,-hz),(hx,-hz),(hx,hz),(-hx,hz))]
    for f in ((0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)):
        bm.faces.new([vs[i] for i in f])

# Standard widebody boarding height at HKIA: rotunda floor at Y=5.2m, gently sloping to Y=4.7m at aircraft cab!
Y_ROT = 5.15
Y_CAB = 4.65

# 1. Rotunda pivot drum & heavy steel pedestal column (at Z = 0)
add_cyl(to_bl(0, 0.0, 0), to_bl(0, 0.45, 0), 0.95, 0.72, 12)             # concrete/steel base plinth
add_cyl(to_bl(0, 0.45, 0), to_bl(0, Y_ROT - 0.1, 0), 0.62, 0.68, 12)     # main pedestal shaft
add_cyl(to_bl(0, Y_ROT - 0.25, 0), to_bl(0, Y_ROT + 0.05, 0), 1.95, 2.05, 16)  # lower rotunda ring
add_cyl(to_bl(0, Y_ROT + 0.05, 0), to_bl(0, Y_ROT + 2.75, 0), 1.92, 1.92, 16)  # cylindrical rotunda body
add_cyl(to_bl(0, Y_ROT + 2.75, 0), to_bl(0, Y_ROT + 3.02, 0), 2.08, 1.88, 16)  # chamfered rotunda roof cap

# 2. Three nested telescoping tunnel sections (A, B, C) stepping progressively narrower toward aircraft!
# Section A (outermost, Z = 1.6..10.2)
add_chamfered_tunnel(1.6, 10.2, Y_ROT, Y_ROT - 0.18, 1.38, 2.68, 0.28)
# Structural rib collars along Section A
for zr in (3.5, 6.2, 8.8, 10.1):
    yr = Y_ROT - 0.18 * ((zr - 1.6) / 8.6)
    add_chamfered_tunnel(zr - 0.12, zr + 0.12, yr - 0.07, yr - 0.07, 1.46, 2.82, 0.30)

# Section B (middle telescoping sleeve, Z = 10.0..17.8)
add_chamfered_tunnel(10.0, 17.8, Y_ROT - 0.14, Y_ROT - 0.34, 1.24, 2.48, 0.25)
for zr in (12.2, 14.8, 17.6):
    yr = (Y_ROT - 0.14) - 0.20 * ((zr - 10.0) / 7.8)
    add_chamfered_tunnel(zr - 0.11, zr + 0.11, yr - 0.06, yr - 0.06, 1.32, 2.60, 0.27)

# Section C (innermost forward tunnel, Z = 17.6..23.2)
add_chamfered_tunnel(17.6, 23.2, Y_ROT - 0.30, Y_CAB, 1.12, 2.30, 0.22)
# Rooftop air-conditioning duct pack mounted cleanly on tunnel C (classic HKIA PCA unit!)
add_box(0.0, Y_CAB + 2.52, 20.4, 1.35, 0.48, 2.6)

# 3. Sculpted accordion-ribbed aircraft docking cab & curved rubber canopy bellows (Z = 23.2..26.0)
# Rotating docking cab
add_chamfered_tunnel(23.1, 24.8, Y_CAB - 0.05, Y_CAB - 0.05, 1.32, 2.48, 0.32)
# Accordion bellows (4 distinct pleated rubber folds projecting to aircraft fuselage at Z = 26.0!)
for ib in range(4):
    zb0 = 24.8 + ib * 0.28
    zb1 = zb0 + 0.14
    zb2 = zb0 + 0.28
    add_chamfered_tunnel(zb0, zb1, Y_CAB - 0.04, Y_CAB - 0.08, 1.34, 2.50, 0.34)
    add_chamfered_tunnel(zb1, zb2, Y_CAB - 0.08, Y_CAB - 0.04, 1.26, 2.40, 0.32)

# 4. Hydraulic dual-leg elevation lift column & twin-wheel drive bogie carriage (at Z = 21.8!)
Z_BOG = 21.8
Y_TOP_BOG = Y_CAB + 0.05
# Transverse cradle yoke beam under tunnel C
add_box(0.0, Y_TOP_BOG - 0.18, Z_BOG, 3.65, 0.38, 0.58)
# Twin hydraulic telescoping lift legs (left & right)
for s in (-1.0, 1.0):
    xleg = s * 1.58
    add_cyl(to_bl(xleg, 1.25, Z_BOG), to_bl(xleg, Y_TOP_BOG - 0.25, Z_BOG), 0.17, 0.21, 8)
    add_cyl(to_bl(xleg, 2.8, Z_BOG), to_bl(xleg, Y_TOP_BOG - 0.25, Z_BOG), 0.23, 0.24, 8)
    # Cross diagonal X-bracing between legs
    add_cyl(to_bl(xleg, 1.4, Z_BOG), to_bl(-xleg, Y_TOP_BOG - 0.5, Z_BOG), 0.055, 0.055, 6)
# Lower wheel carriage axle beam & drive housing
add_box(0.0, 1.05, Z_BOG, 3.60, 0.42, 0.85)
# Twin oversized rubber drive wheels (solid cylinders rotated along X axis!)
for s in (-1.0, 1.0):
    xw = s * 1.25
    add_cyl(to_bl(xw - 0.26, 0.72, Z_BOG), to_bl(xw + 0.26, 0.72, Z_BOG), 0.72, 0.72, 12)
    # Wheel hub boss
    add_cyl(to_bl(xw - 0.32, 0.72, Z_BOG), to_bl(xw + 0.32, 0.72, Z_BOG), 0.32, 0.32, 8)

# 5. External steel apron service staircase descending beside the cab (visible in ref_05.jpg!)
# Side landing platform + angled stair stringer descending from cab (+X side) toward apron!
add_box(1.75, Y_CAB - 0.06, 22.8, 1.05, 0.16, 1.35)
# Stair flight descending from (1.75, Y_CAB, 22.2) down to (1.75, 0.2, 17.6)
add_cyl(to_bl(1.38, Y_CAB - 0.15, 22.2), to_bl(1.38, 0.15, 17.6), 0.10, 0.10, 6)
add_cyl(to_bl(2.12, Y_CAB - 0.15, 22.2), to_bl(2.12, 0.15, 17.6), 0.10, 0.10, 6)
# Stair handrails
add_cyl(to_bl(1.38, Y_CAB + 0.95, 22.2), to_bl(1.38, 1.15, 17.6), 0.04, 0.04, 5)
add_cyl(to_bl(2.12, Y_CAB + 0.95, 22.2), to_bl(2.12, 1.15, 17.6), 0.04, 0.04, 5)
# Stair treads (8 grouped steps to stay lean)
for st in range(8):
    f = (st + 0.5) / 8.0
    add_box(1.75, (Y_CAB - 0.15) * (1.0 - f) + 0.25 * f, 22.2 * (1.0 - f) + 17.6 * f, 0.74, 0.10, 0.45)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKIAAerobridge")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKIAAerobridge", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "hkiaAerobridge",
    sys.argv[sys.argv.index("--") + 1],
    "HKIA Terminal 1 articulated passenger boarding bridge with rotunda, bellows, bogie and stair (Blender 5.2.6, 0.1 mm units).",
)
