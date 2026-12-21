"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/happy-valley/floodlight-head.py -- src/landmarks/happy-valley/close/floodlight-head.js
Sculpted high-mast Musco LED stadium floodlight pylon headframe for Happy Valley Racecourse.
Metres. Origin at top of tubular mast; lamps face +Y (Three.js -Z) angled downward toward turf track.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix, Euler

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

def add_box(cx, cy, cz, sx, sy, sz, rx=0.0, ry=0.0, rz=0.0):
    mat = (
        Matrix.Translation((cx, cy, cz))
        @ Euler((rx, ry, rz), "XYZ").to_matrix().to_4x4()
        @ Matrix.Diagonal((sx, sy, sz, 1.0))
    )
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat)

def add_cyl(p0, p1, r0, r1=None, segs=8):
    if r1 is None:
        r1 = r0
    v0 = __import__("mathutils").Vector(p0)
    v1 = __import__("mathutils").Vector(p1)
    dv = v1 - v0
    length = dv.length
    if length < 1e-5:
        return
    mid = (v0 + v1) * 0.5
    quat = dv.normalized().to_track_quat("Z", "Y")
    mat = Matrix.Translation(mid) @ quat.to_matrix().to_4x4()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=segs,
        radius1=r0,
        radius2=r1,
        depth=length,
        matrix=mat,
    )

# 1. Mast top collar & octagonal maintenance service platform ring
add_cyl((0, 0, -0.35), (0, 0, 0.35), 0.48, 0.44, segs=12)
add_cyl((0, 0, 0.30), (0, 0, 0.46), 0.88, 0.88, segs=8)
# Service platform safety guardrail posts & top rail around rear
for a_deg in (-135, -90, -45, 0, 45, 90, 135):
    a = math.radians(a_deg - 90)
    px, py = 0.80 * math.cos(a), 0.80 * math.sin(a)
    add_cyl((px, py, 0.46), (px, py, 1.32), 0.032, 0.032, segs=6)

# 2. Central structural headframe spine & twin tilted lateral truss uprights
tilt = math.radians(15.0)  # lean slightly forward over track (+Y)
add_cyl((0, 0, 0.35), (0, 1.25, 5.15), 0.16, 0.12, segs=8)
for sx in (-1, 1):
    # Diagonal lower spreader struts from collar out to lower crossbar
    add_cyl((sx * 0.36, 0.0, 0.38), (sx * 1.48, 0.36, 1.35), 0.065, 0.055, segs=6)
    # Outer vertical-tilted frame chords
    add_cyl((sx * 1.48, 0.36, 1.35), (sx * 1.38, 1.32, 4.95), 0.06, 0.055, segs=6)
    # Rear stiffening brace
    add_cyl((sx * 0.36, -0.45, 0.46), (sx * 1.42, 0.82, 3.15), 0.048, 0.048, segs=6)

# 3. Four horizontal lamp crossbars (curved gently concave toward track) + 16 hooded LED floodlight housings
tier_specs = [
    (1.38, 0.40, 3.35, 4),
    (2.54, 0.72, 3.35, 4),
    (3.70, 1.04, 3.20, 4),
    (4.86, 1.36, 2.95, 4),
]
for z_bar, y_bar, span, count in tier_specs:
    # Horizontal tubular crossbar in 3 curved segments
    pts = [
        (-span * 0.5, y_bar + 0.16, z_bar),
        (-span * 0.18, y_bar, z_bar),
        (span * 0.18, y_bar, z_bar),
        (span * 0.5, y_bar + 0.16, z_bar),
    ]
    for k in range(3):
        add_cyl(pts[k], pts[k + 1], 0.065, 0.065, segs=6)

    # Individual deep-hooded luminaire fixtures along each tier
    for i in range(count):
        u = -1.0 + 2.0 * (i + 0.5) / count
        lx = u * (span * 0.46)
        ly = y_bar + 0.24 + 0.12 * (u * u)
        lz = z_bar + 0.16
        # Pitch downward toward turf track & slight yaw inward
        pitch = -math.radians(24.0)
        yaw = -u * math.radians(10.0)
        # Main luminaire housing box + rear cooling fin block + upper glare hood visor
        add_box(lx, ly, lz, 0.58, 0.34, 0.44, rx=pitch, rz=yaw)
        add_box(lx, ly - 0.16, lz + 0.04, 0.46, 0.16, 0.34, rx=pitch, rz=yaw)
        # Upper visor hood projecting forward over lens
        add_box(lx, ly + 0.24, lz + 0.18, 0.62, 0.26, 0.05, rx=pitch - 0.12, rz=yaw)

# Lightning arrestor spire at apex
add_cyl((0, 1.25, 5.15), (0, 1.38, 6.45), 0.045, 0.015, segs=6)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HVFloodlightHead")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HVFloodlightHead", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(36)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(obj.data, "hvFloodlightHead", out_path,
           "Happy Valley Racecourse Musco LED stadium floodlight pylon headframe. Blender 5.2.6 LTS, 0.1 mm units.")
