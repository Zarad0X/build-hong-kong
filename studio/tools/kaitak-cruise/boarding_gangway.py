"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/boarding_gangway.py -- src/landmarks/kaitak-cruise/close/boarding-gangway.js
Articulated rail-mounted Cruise Passenger Boarding Gangway Bridge (PBB) gantry for Kai Tak Cruise Terminal Berth 1 & 2.
Origin in Three.js local metres:
  Mounted at (x_gantry, y=0.0, z=32.7) right against SW terminal boarding face, extending across concrete quay apron along +Z (0..+26.8m).
  Width along X in [-11.5..+11.5] (~23m wide folded switchback ramp gantry, matching LandsD Z18 orthophoto landsd_strip_se.png & ref_04!).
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

def add_box(cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    corners = [
        (cx - hx, cy - hy, cz - hz), (cx + hx, cy - hy, cz - hz),
        (cx + hx, cy - hy, cz + hz), (cx - hx, cy - hy, cz + hz),
        (cx - hx, cy + hy, cz - hz), (cx + hx, cy + hy, cz - hz),
        (cx + hx, cy + hy, cz + hz), (cx - hx, cy + hy, cz + hz),
    ]
    v = [bm.verts.new(to_bl(*p)) for p in corners]
    bm.faces.new((v[3], v[2], v[1], v[0]))  # bottom
    bm.faces.new((v[4], v[5], v[6], v[7]))  # top
    bm.faces.new((v[0], v[1], v[5], v[4]))  # -z
    bm.faces.new((v[2], v[3], v[7], v[6]))  # +z
    bm.faces.new((v[3], v[0], v[4], v[7]))  # -x
    bm.faces.new((v[1], v[2], v[6], v[5]))  # +x

def add_beam(p0, p1, w=0.38, h=0.38):
    v0 = to_bl(*p0)
    v1 = to_bl(*p1)
    d = v1 - v0
    if d.length < 0.05:
        return
    d.normalize()
    up = Vector((0, 0, 1))
    side = d.cross(up)
    if side.length < 1e-4:
        side = Vector((1, 0, 0))
    else:
        side.normalize()
    nrm = side.cross(d).normalized()
    hw, hh = w * 0.5, h * 0.5
    offs = [(-hw, -hh), (hw, -hh), (hw, hh), (-hw, hh)]
    r0 = [bm.verts.new(v0 + side * sx + nrm * sy) for sx, sy in offs]
    r1 = [bm.verts.new(v1 + side * sx + nrm * sy) for sx, sy in offs]
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new((r0[3], r0[2], r0[1], r0[0]))
    bm.faces.new((r1[0], r1[1], r1[2], r1[3]))

def add_cyl_y(cx, cz, y0, y1, rad, segs=16):
    r0 = [bm.verts.new(to_bl(cx + rad * math.cos(2*math.pi*k/segs), y0, cz + rad * math.sin(2*math.pi*k/segs))) for k in range(segs)]
    r1 = [bm.verts.new(to_bl(cx + rad * math.cos(2*math.pi*k/segs), y1, cz + rad * math.sin(2*math.pi*k/segs))) for k in range(segs)]
    for k in range(segs):
        kn = (k + 1) % segs
        bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

# 1. Twin Rail-Mounted Wheeled Bogie Beams (riding on quay crane rails at z=3.2m & z=22.6m)
for rz in (3.2, 22.6):
    # Main longitudinal rail-riding bogie sill beam
    add_box(0.0, 0.95, rz, 23.0, 0.95, 1.35)
    # 4 bogie wheel housings along each rail
    for wx in (-9.6, -3.2, 3.2, 9.6):
        add_box(wx, 0.42, rz, 2.6, 0.84, 1.55)

# 2. Portal Steel Gantry Columns & Transverse Overhead Portal Beams (clears apron service vehicles y=0..6.2m!)
col_xs = (-10.0, -3.4, 3.4, 10.0)
for cx in col_xs:
    # Terminal-side and quay-side portal legs
    add_beam((cx, 1.35, 3.2), (cx, 13.6, 3.2), 0.62, 0.62)
    add_beam((cx, 1.35, 22.6), (cx, 13.8, 22.6), 0.62, 0.62)
    # Transverse spanning gantry girders at y=6.5m (deck level) and y=13.5m (roof truss tie)
    add_beam((cx, 6.5, 2.5), (cx, 6.5, 23.4), 0.56, 0.68)
    add_beam((cx, 13.5, 2.5), (cx, 13.5, 23.4), 0.48, 0.56)
    # Diagonal wind knee-braces clearing the 5.5m service road below!
    add_beam((cx, 4.4, 3.2), (cx, 6.5, 6.4), 0.34, 0.34)
    add_beam((cx, 4.4, 22.6), (cx, 6.5, 19.4), 0.34, 0.34)

# Longitudinal truss ties connecting the 4 portal bays
for rz in (3.2, 22.6):
    add_beam((-10.3, 6.5, rz), (10.3, 6.5, rz), 0.52, 0.62)
    add_beam((-10.3, 13.5, rz), (10.3, 13.5, rz), 0.44, 0.52)

# 3. Terminal-Side Docking Vestibule Connector (connects to L2 boarding concourse y=11.6m at z=0..3.4m)
add_box(-8.0, 12.6, 1.6, 4.6, 3.3, 3.4)

# 4. 4-Run Articulated Folded Switchback Covered Boarding Ramps (iconic plan signature in landsd_strip_se.png!)
# Each ramp run is a sleek enclosed aluminum-roofed & glazed-sided tunnel (width 3.0m, height 3.1m)
# zig-zagging gently from L2 terminal dock (y=11.8) across the gantry down/up to the ship boarding rotunda!
def add_covered_ramp(p0, p1, w=2.9, h=3.1):
    # Floor deck & curved-edge roof deck + side structural mullions
    add_beam((p0[0], p0[1] - h*0.42, p0[2]), (p1[0], p1[1] - h*0.42, p1[2]), w, 0.45)
    add_beam((p0[0], p0[1] + h*0.45, p0[2]), (p1[0], p1[1] + h*0.45, p1[2]), w + 0.32, 0.38)
    # Side enclosed parapet walls + windowed steel mullion cage
    dx, dy, dz = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
    L = math.hypot(dx, dz) or 1.0
    nx, nz = -dz / L, dx / L  # horizontal perpendicular
    for sgn in (-1.0, 1.0):
        ox, oz = sgn * (w * 0.46) * nx, sgn * (w * 0.46) * nz
        # Lower solid aluminum kick panel
        add_beam((p0[0]+ox, p0[1]-h*0.18, p0[2]+oz), (p1[0]+ox, p1[1]-h*0.18, p1[2]+oz), 0.16, 0.92)
        # Upper fascia rail
        add_beam((p0[0]+ox, p0[1]+h*0.32, p0[2]+oz), (p1[0]+ox, p1[1]+h*0.32, p1[2]+oz), 0.16, 0.34)
        # Vertical window mullions along ramp
        steps = 6
        for k in range(steps + 1):
            f = k / steps
            mx = p0[0] + dx * f + ox
            my = p0[1] + dy * f
            mz = p0[2] + dz * f + oz
            add_beam((mx, my - h*0.35, mz), (mx, my + h*0.38, mz), 0.14, 0.14)

# 4 parallel folded switchback runs spanning z=4.5..21.5 (visible in LandsD aerial!)
# Run 1 (z=5.6): X=-8.2 -> +8.2, descending slightly 12.2 -> 10.9
add_covered_ramp((-8.4, 12.2, 5.6), (8.4, 10.9, 5.6))
# Turnaround landing 1 at X=+9.2, z=5.6..10.2
add_box(9.2, 10.7, 7.9, 3.6, 3.2, 7.8)
# Run 2 (z=10.2): X=+8.4 -> -8.4, descending 10.9 -> 9.6
add_covered_ramp((8.4, 10.9, 10.2), (-8.4, 9.6, 10.2))
# Turnaround landing 2 at X=-9.2, z=10.2..14.8
add_box(-9.2, 9.5, 12.5, 3.6, 3.2, 7.8)
# Run 3 (z=14.8): X=-8.4 -> +8.4, ascending 9.6 -> 10.8
add_covered_ramp((-8.4, 9.6, 14.8), (8.4, 10.8, 14.8))
# Turnaround landing 3 at X=+9.2, z=14.8..19.4
add_box(9.2, 10.9, 17.1, 3.6, 3.2, 7.8)
# Run 4 (z=19.4): X=+8.4 -> 0.0, arriving at seaward boarding rotunda cab!
add_covered_ramp((8.4, 10.8, 19.4), (0.0, 11.4, 19.4))

# 5. Seaward Articulated Turntable Rotunda Cab & Telescoping Ship-Boarding Gangway Arm (z=19.4..27.0)
# Cylindrical steel rotunda turntable + hydraulic lift column
add_cyl_y(0.0, 21.8, 6.2, 9.6, 1.35, 14)
add_cyl_y(0.0, 21.8, 9.6, 13.4, 2.45, 18)
# Telescoping articulated boarding tunnel projecting slightly toward ship berth (+Z) with rubber accordion collar
add_covered_ramp((0.0, 11.5, 22.8), (0.0, 11.8, 26.8), w=2.5, h=2.9)
# Ship-docking accordion canopy collar at outer tip (z=26.9)
add_box(0.0, 11.8, 27.0, 2.95, 3.25, 0.55)
# Operator control console cabin on side of boarding head
add_box(1.75, 12.2, 24.4, 1.15, 1.85, 1.65)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("KTCTBoardingGangway")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("KTCTBoardingGangway", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "ktctBoardingGangway",
    sys.argv[sys.argv.index("--") + 1],
    "Kai Tak Cruise Terminal articulated rail-mounted cruise passenger boarding gangway gantry (Blender 5.2.6, 0.1 mm units).",
)
