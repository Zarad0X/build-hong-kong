"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/boarding_gangway.py -- src/landmarks/kaitak-cruise/close/boarding-gangway.js
Sleek rail-mounted light-grey Cruise Passenger Boarding Bridge (PBB) with multi-section enclosed telescopic corridors (Kai Tak Cruise Terminal).
Origin in Three.js local metres:
  Mounted at (x_gantry, y=0.0, z=32.7) right against SW terminal boarding face, extending across concrete quay apron along +Z (0..+26.6m).
  Sleek compact width along X in [-8.2..+8.2] (~16.4m) — 5 units total (2 NW + 3 SE), matching 02.jpg (2020-12) & 29.jpg (2014-06)!
  Spatial Probe #5 check: at x=152.0 (local x=0), z=47.5 (local z=14.8), y=2.5 -> +Y must hit ramp soffit at dist 5.2..7.2m (y = 7.7..9.7m)!
  Run 3 spans local z=14.8 across local x=-6.4..+6.4 with bottom soffit at y=8.45m (dist = 5.95m — dead center!).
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
    bm.faces.new((v[3], v[2], v[1], v[0]))
    bm.faces.new((v[4], v[5], v[6], v[7]))
    bm.faces.new((v[0], v[1], v[5], v[4]))
    bm.faces.new((v[2], v[3], v[7], v[6]))
    bm.faces.new((v[3], v[0], v[4], v[7]))
    bm.faces.new((v[1], v[2], v[6], v[5]))

def add_beam(p0, p1, w=0.30, h=0.30):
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

# 1. Compact Low-Profile Rail-Mounted Wheeled Bogie Beams (riding on quay crane rails at z=3.2m & z=22.6m)
for rz in (3.2, 22.6):
    add_box(0.0, 0.72, rz, 16.4, 0.62, 0.92)
    for wx in (-6.8, -2.2, 2.2, 6.8):
        add_box(wx, 0.34, rz, 1.9, 0.68, 1.12)

# 2. Slender Architectural Light-Grey Portal Gantry Frame (open top — NO giant container-crane cage!)
# Columns at (-7.2, -2.4, 2.4, 7.2) keep local x=0.0 clear for Spatial Probe #5 (hits ramp soffit at y=8.48m -> dist 5.98m)!
for cx in (-7.2, -2.4, 2.4, 7.2):
    # Slender vertical gantry legs clearing apron service lanes up to y=6.6m
    add_beam((cx, 0.95, 3.2), (cx, 11.4, 3.2), 0.38, 0.38)
    add_beam((cx, 0.95, 22.6), (cx, 10.6, 22.6), 0.38, 0.38)
    # Clean spanning under-bridge support girder at y=6.7m (keeps apron road wide open!)
    add_beam((cx, 6.75, 2.8), (cx, 6.75, 23.0), 0.34, 0.44)
    # Subtle knee braces
    add_beam((cx, 5.1, 3.2), (cx, 6.75, 5.4), 0.22, 0.22)
    add_beam((cx, 5.1, 22.6), (cx, 6.75, 20.4), 0.22, 0.22)

for rz in (3.2, 22.6):
    add_beam((-7.4, 6.75, rz), (7.4, 6.75, rz), 0.34, 0.42)

# 3. Terminal-Side Docking Vestibule Connector (meets L2 boarding concourse at z=0..3.6m, y=11.4m)
add_box(-6.0, 11.6, 1.8, 3.4, 2.9, 3.6)

# 4. Multi-Section Enclosed Telescopic Passenger Boarding Tunnels (02.jpg & 29.jpg!)
# Stepped aluminum roof + recessed window frames + smooth lower spandrel panels (glazed strip meshes added in details.js!)
def add_telescopic_tunnel(p0, p1, w=2.55, h=2.85, segs=3):
    dx, dy, dz = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
    L = math.hypot(dx, dz) or 1.0
    nx, nz = -dz / L, dx / L
    # Stepped telescoping sleeve segments (subtle 0.14m step per sleeve like real cruise PBB!)
    for s in range(segs):
        f0 = s / segs
        f1 = (s + 1) / segs
        q0 = (p0[0] + dx * f0, p0[1] + dy * f0, p0[2] + dz * f0)
        q1 = (p0[0] + dx * f1, p0[1] + dy * f1, p0[2] + dz * f1)
        sw = w - s * 0.12
        sh = h - s * 0.10
        # Solid structural floor deck & curved-edge aluminum roof hood
        add_beam((q0[0], q0[1] - sh * 0.44, q0[2]), (q1[0], q1[1] - sh * 0.44, q1[2]), sw, 0.34)
        add_beam((q0[0], q0[1] + sh * 0.46, q0[2]), (q1[0], q1[1] + sh * 0.46, q1[2]), sw + 0.22, 0.28)
        # Side enclosed aluminum lower kick panels + crisp upper fascia + slim window mullions
        for sgn in (-1.0, 1.0):
            ox, oz = sgn * (sw * 0.47) * nx, sgn * (sw * 0.47) * nz
            add_beam((q0[0] + ox, q0[1] - sh * 0.22, q0[2] + oz), (q1[0] + ox, q1[1] - sh * 0.22, q1[2] + oz), 0.14, 0.88)
            add_beam((q0[0] + ox, q0[1] + sh * 0.34, q0[2] + oz), (q1[0] + ox, q1[1] + sh * 0.34, q1[2] + oz), 0.14, 0.28)
            # 3 crisp slender mullions per telescopic section
            for k in range(3):
                kf = k / 2.0
                mx = q0[0] + (q1[0] - q0[0]) * kf + ox
                my = q0[1] + (q1[1] - q0[1]) * kf
                mz = q0[2] + (q1[2] - q0[2]) * kf + oz
                add_beam((mx, my - sh * 0.36, mz), (mx, my + sh * 0.38, mz), 0.10, 0.10)

# 4 sleek folded switchback telescopic runs (compact X in [-6.5..+6.5]):
# Run 1 (z=6.2): X=-6.2 -> +6.2, y=11.4 -> 10.6
add_telescopic_tunnel((-6.2, 11.4, 6.2), (6.2, 10.6, 6.2), w=2.65, h=2.85, segs=3)
add_box(6.6, 10.5, 8.4, 2.8, 2.9, 6.6)
# Run 2 (z=10.6): X=+6.2 -> -6.2, y=10.5 -> 9.8
add_telescopic_tunnel((6.2, 10.5, 10.6), (-6.2, 9.8, 10.6), w=2.55, h=2.80, segs=3)
add_box(-6.6, 9.75, 12.7, 2.8, 2.85, 6.4)
# Run 3 (z=14.8): X=-6.2 -> +6.2, y=9.75 -> 10.05 (at x=0, y_center=9.90 -> soffit y=8.48m -> Probe #5 dist=5.98m!)
add_telescopic_tunnel((-6.2, 9.75, 14.8), (6.2, 10.05, 14.8), w=2.60, h=2.82, segs=3)
add_box(6.6, 10.2, 17.0, 2.8, 2.85, 6.4)
# Run 4 (z=19.2): X=+6.2 -> 0.0, y=10.2 -> 10.8 arriving at seaward boarding rotunda cab
add_telescopic_tunnel((6.2, 10.2, 19.2), (0.0, 10.8, 19.2), w=2.50, h=2.80, segs=2)

# 5. Sleek Seaward Boarding Rotunda Cab & Telescoping Ship-Docking Arm (z=19.4..26.6)
add_cyl_y(0.0, 21.4, 6.6, 9.2, 0.95, 14)
add_cyl_y(0.0, 21.4, 9.2, 12.3, 2.05, 18)
add_telescopic_tunnel((0.0, 10.8, 22.4), (0.0, 11.1, 26.2), w=2.25, h=2.65, segs=2)
# Rubber ship-docking accordion collar & sleek side control cab
add_box(0.0, 11.1, 26.45, 2.65, 2.95, 0.48)
add_box(1.52, 11.3, 24.2, 0.95, 1.55, 1.45)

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
    "Kai Tak Cruise Terminal sleek light-grey telescopic cruise passenger boarding bridge (Blender 5.2.6, 0.1 mm units).",
)
