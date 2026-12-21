"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/midlevels-escalator/canopy_arch.py -- src/landmarks/midlevels-escalator/close/canopy-arch.js
Sculpted barrel-vault steel canopy arch rib with end haunch brackets and central lighting spine saddle
for the Central-Mid-Levels Escalator viaduct. Local metres: X across deck (-1.96..+1.96), Y along viaduct, Z up from eaves.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

def add_swept_profile(bm_obj, profile_2d, frames, cap_ends=True):
    """Sweep a 2D (u, v) profile along a list of (origin, tangent_u, tangent_v) 3D frames."""
    rings = []
    n = len(profile_2d)
    for (ox, oy, oz), (ux, uy, uz), (vx, vy, vz) in frames:
        ring = []
        for u, v in profile_2d:
            px = ox + u * ux + v * vx
            py = oy + u * uy + v * vy
            pz = oz + u * uz + v * vz
            ring.append(bm_obj.verts.new((px, py, pz)))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(n):
            jn = (j + 1) % n
            bm_obj.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    if cap_ends and len(rings) >= 2:
        bm_obj.faces.new(list(reversed(rings[0])))
        bm_obj.faces.new(rings[-1])

def add_box(bm_obj, cx, cy, cz, sx, sy, sz):
    ret = bmesh.ops.create_cube(bm_obj, size=1.0)
    for v in ret["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz

# 1. Main curved barrel-vault I/box steel arch rib spanning X = -1.94..+1.94, crown rise 0.52 m
half_span = 1.94
rise = 0.52
# Circular arc passing through (-half_span, 0), (0, rise), (+half_span, 0)
R = (half_span * half_span + rise * rise) / (2.0 * rise)
zc = rise - R
half_ang = math.asin(half_span / R)

# Rebated I/box cross-section: u along Y (width), v along radial normal (depth)
rib_profile = [
    (-0.056, -0.085), ( 0.056, -0.085),
    ( 0.056, -0.056), ( 0.036, -0.056),
    ( 0.036,  0.056), ( 0.056,  0.056),
    ( 0.056,  0.085), (-0.056,  0.085),
    (-0.056,  0.056), (-0.036,  0.056),
    (-0.036, -0.056), (-0.056, -0.056),
]

segs = 20
frames = []
for i in range(segs + 1):
    a = -half_ang + (2.0 * half_ang) * (i / segs)
    px = R * math.sin(a)
    pz = zc + R * math.cos(a)
    # Outward radial unit vector in XZ plane: (sin a, 0, cos a)
    # Tangent along Y is (0, 1, 0)
    frames.append(((px, 0.0, pz), (0.0, 1.0, 0.0), (math.sin(a), 0.0, math.cos(a))))

add_swept_profile(bm, rib_profile, frames, cap_ends=True)

# 2. Sculpted end haunch knee-brackets mating cleanly into longitudinal eaves beams at X = +-1.92
for side in (-1.0, 1.0):
    # Tapered knee haunch wedge from eaves beam (-0.22 m) up into arch soffit
    hx0 = side * 1.93
    hx1 = side * 1.56
    # Outer vertical flange plate
    add_box(bm, side * 1.91, 0.0, -0.10, 0.06, 0.145, 0.30)
    # Diagonal stiffened haunch gusset (swept trapezoid)
    g_frames = [
        ((hx0, -0.038, -0.22), (0.0, 0.0, 1.0), (0.0, 1.0, 0.0)),
        ((hx0,  0.038, -0.22), (0.0, 0.0, 1.0), (0.0, 1.0, 0.0)),
    ]
    # Build explicit clean wedge prism for haunch gusset
    ya, yb = -0.036, 0.036
    z_eave_bot = -0.22
    z_eave_top = 0.03
    z_inner_top = zc + math.sqrt(max(0.01, R * R - hx1 * hx1)) - 0.04
    z_inner_bot = z_inner_top - 0.10
    p0 = bm.verts.new((hx0, ya, z_eave_bot))
    p1 = bm.verts.new((hx0, ya, z_eave_top))
    p2 = bm.verts.new((hx1, ya, z_inner_top))
    p3 = bm.verts.new((hx1, ya, z_inner_bot))
    q0 = bm.verts.new((hx0, yb, z_eave_bot))
    q1 = bm.verts.new((hx0, yb, z_eave_top))
    q2 = bm.verts.new((hx1, yb, z_inner_top))
    q3 = bm.verts.new((hx1, yb, z_inner_bot))
    if side < 0:
        bm.faces.new((p0, p1, p2, p3))
        bm.faces.new((q3, q2, q1, q0))
        bm.faces.new((p0, q0, q1, p1))
        bm.faces.new((p1, q1, q2, p2))
        bm.faces.new((p2, q2, q3, p3))
        bm.faces.new((p3, q3, q0, p0))
    else:
        bm.faces.new((p3, p2, p1, p0))
        bm.faces.new((q0, q1, q2, q3))
        bm.faces.new((p1, q1, q0, p0))
        bm.faces.new((p2, q2, q1, p1))
        bm.faces.new((p3, q3, q2, p2))
        bm.faces.new((p0, q0, q3, p3))

# 3. Central longitudinal lighting/CCTV spine hanger saddle at crown (X = 0, Z = rise - 0.14)
add_box(bm, 0.0, 0.0, rise - 0.08, 0.34, 0.14, 0.07)
for sx in (-0.145, 0.145):
    add_box(bm, sx, 0.0, rise - 0.155, 0.045, 0.135, 0.13)
# Curved underside retention cradle lip
add_box(bm, 0.0, 0.0, rise - 0.205, 0.34, 0.12, 0.03)

# 4. Twin intermediate purlin clip lugs at X = +-0.96
for sx in (-0.96, 0.96):
    az = math.asin(sx / R)
    pz = zc + R * math.cos(az) + 0.085
    add_box(bm, sx, 0.0, pz, 0.08, 0.15, 0.032)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("MLECanopyArch")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("MLECanopyArch", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Split sharp edges so curved arch barrel stays smooth while rebated flanges stay crisp
split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "mleCanopyArch",
    sys.argv[sys.argv.index("--") + 1],
    "Central-Mid-Levels Escalator barrel-vault steel canopy arch rib with haunches, 0.1 mm units."
)
