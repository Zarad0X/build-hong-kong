"""Blender 5.2.6 LTS recipe: Cordis, Hong Kong bold solid-rimmed oval halo wing canopy,
thick diagonal V-struts, rooftop pool pergola ribs, and OPAQUE ribbed silver-grey metal turret dome.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/cordis_canopy.py -- src/landmarks/langham-place/close/cordis-canopy.js

Matches 22.jpg (2005-07-06), 23.jpg (2006-05), 05.jpg-06.jpg (2016-05-16) & ortho_z19.png:
  - Bold, sleek, solid-rimmed aerodynamic silver-white halo oval canopy wing overhanging roof.
  - Substantial diagonal tubular steel V-struts supporting the cantilevered halo wing.
  - Solid OPAQUE horizontally-ribbed silver-grey metallic dome cap on the SW cylindrical turret
    (NO transparent wire birdcage!).
Local origin: Cordis roof datum (Three.js: x=29.63, y=162.0, z=0.0).
Blender (X, Y, Z_up) -> Three.js (X, Z, -Y), so Three.js z -> Blender y = -z.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_tube(p0, p1, r0, r1=None, segs=10):
    if r1 is None:
        r1 = r0
    a, b = Vector(p0), Vector(p1)
    axis = b - a
    if axis.length < 1e-5:
        return
    z_dir = axis.normalized()
    ref = Vector((0, 0, 1)) if abs(z_dir.z) < 0.9 else Vector((1, 0, 0))
    x_dir = ref.cross(z_dir).normalized()
    y_dir = z_dir.cross(x_dir).normalized()
    v_bot = [bm.verts.new(a + (x_dir * math.cos(2 * math.pi * i / segs) + y_dir * math.sin(2 * math.pi * i / segs)) * r0) for i in range(segs)]
    v_top = [bm.verts.new(b + (x_dir * math.cos(2 * math.pi * i / segs) + y_dir * math.sin(2 * math.pi * i / segs)) * r1) for i in range(segs)]
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((v_bot[i], v_bot[j], v_top[j], v_top[i]))
    bm.faces.new(list(reversed(v_bot)))
    bm.faces.new(v_top)


def add_box_beam(p0, p1, w, h):
    a, b = Vector(p0), Vector(p1)
    d = b - a
    if d.length < 1e-5:
        return
    fwd = d.normalized()
    up = Vector((0, 0, 1))
    side = fwd.cross(up)
    if side.length < 1e-5:
        side = Vector((1, 0, 0))
    else:
        side.normalize()
    up = side.cross(fwd).normalized()
    hw, hh = w * 0.5, h * 0.5
    c_a = [
        bm.verts.new(a - side * hw - up * hh),
        bm.verts.new(a + side * hw - up * hh),
        bm.verts.new(a + side * hw + up * hh),
        bm.verts.new(a - side * hw + up * hh),
    ]
    c_b = [
        bm.verts.new(b - side * hw - up * hh),
        bm.verts.new(b + side * hw - up * hh),
        bm.verts.new(b + side * hw + up * hh),
        bm.verts.new(b - side * hw + up * hh),
    ]
    for j in range(4):
        j2 = (j + 1) % 4
        bm.faces.new((c_a[j], c_a[j2], c_b[j2], c_b[j]))
    bm.faces.new((c_a[3], c_a[2], c_a[1], c_a[0]))
    bm.faces.new(c_b)


def add_ring_at(cx, cy, r_in, r_out, z0, z1, segs=32, bevel=0.03):
    prof = [
        (r_in, z0),
        (r_out - bevel, z0),
        (r_out, z0 + bevel),
        (r_out, z1 - bevel),
        (r_out - bevel, z1),
        (r_in, z1),
    ]
    n_p = len(prof)
    rings = []
    for s in range(segs):
        a = 2.0 * math.pi * s / segs
        ca, sa = math.cos(a), math.sin(a)
        rings.append([bm.verts.new((cx + r * ca, cy + r * sa, z)) for (r, z) in prof])
    for s in range(segs):
        s2 = (s + 1) % segs
        for j in range(n_p):
            j2 = (j + 1) % n_p
            bm.faces.new((rings[s][j], rings[s2][j], rings[s2][j2], rings[s][j2]))


def add_solid_dome(cx, cy, cz, r_base, h_dome, rings_phi=10, segs=32):
    """Solid opaque ribbed metallic dome cap for the SW cylindrical turret."""
    rows = []
    for ir in range(rings_phi):
        phi = (ir / rings_phi) * (math.pi * 0.48)
        r = r_base * math.cos(phi)
        z = cz + h_dome * math.sin(phi)
        rows.append([
            bm.verts.new((cx + r * math.cos(2 * math.pi * s / segs), cy + r * math.sin(2 * math.pi * s / segs), z))
            for s in range(segs)
        ])
    apex = bm.verts.new((cx, cy, cz + h_dome))
    for ir in range(rings_phi - 1):
        for s in range(segs):
            s2 = (s + 1) % segs
            bm.faces.new((rows[ir][s], rows[ir][s2], rows[ir + 1][s2], rows[ir + 1][s]))
    for s in range(segs):
        s2 = (s + 1) % segs
        bm.faces.new((rows[-1][s], rows[-1][s2], apex))


# 1. Bold Solid-Rimmed Aerodynamic Oval Halo Wing Canopy over Cordis Rooftop Pool
def canopy_z(by):
    t = (by - (-39.5)) / 62.0
    # Low over the north drum, highest past the middle, lower again where it closes on the dome (2016 photograph).
    return 3.75 + 1.55 * t + 3.1 * math.sin(math.pi * min(1.0, max(0.0, t)) ** 1.15)


loop_pts = []
for i in range(10):
    by = 20.0 - i * (49.4 / 9.0)
    loop_pts.append((-9.9, by))
for i in range(1, 16):
    a = math.pi * (i / 16.0)
    loop_pts.append((-9.9 * math.cos(a), -29.4 - 10.2 * math.sin(a)))
for i in range(10):
    by = -29.4 + i * (49.4 / 9.0)
    loop_pts.append((9.9, by))
for i in range(1, 8):
    a = math.pi * (i / 8.0)
    loop_pts.append((9.9 * math.cos(a), 20.0 + 3.4 * math.sin(a)))

# Substantially thicker, sleek solid-rimmed airfoil wing profile matching 22.jpg & 23.jpg!
airfoil = [
    (-1.95,  0.00),  # drawn-out nose
    (-1.20,  0.26),
    ( 0.60,  0.52),
    ( 2.45,  0.50),  # deck behind the rim
    ( 2.75,  0.00),  # inner fascia
    ( 2.45, -0.42),
    (-0.40, -0.36),
]
n_loop = len(loop_pts)
n_prof = len(airfoil)
sweep_rings = []
for i in range(n_loop):
    p_prev = Vector((loop_pts[(i - 1) % n_loop][0], loop_pts[(i - 1) % n_loop][1], 0.0))
    p_curr = Vector((loop_pts[i][0], loop_pts[i][1], 0.0))
    p_next = Vector((loop_pts[(i + 1) % n_loop][0], loop_pts[(i + 1) % n_loop][1], 0.0))
    tang = (p_next - p_prev).normalized()
    inward = Vector((-tang.y, tang.x, 0.0))
    cz = canopy_z(p_curr.y)
    sweep_rings.append([
        bm.verts.new(Vector((p_curr.x, p_curr.y, cz)) + inward * d_in + Vector((0, 0, dz)))
        for (d_in, dz) in airfoil
    ])
for i in range(n_loop):
    i2 = (i + 1) % n_loop
    for j in range(n_prof):
        j2 = (j + 1) % n_prof
        bm.faces.new((sweep_rings[i][j], sweep_rings[i2][j], sweep_rings[i2][j2], sweep_rings[i][j2]))

# Transverse sky-frame pergola beams across pool skylight
for by in (-29.4, -23.0, -16.6, -10.2, -3.8, 2.6, 9.0, 15.4):
    cz = canopy_z(by)
    add_box_beam((-7.8, by, cz + 0.06), (7.8, by, cz + 0.06), 0.85, 0.72)
for lx in (-3.2, 3.2):
    add_box_beam((lx, -34.5, canopy_z(-34.5) + 0.06), (lx, 18.0, canopy_z(18.0) + 0.06), 0.68, 0.62)

# 2. Bold Diagonal V-Shaped Tubular Steel Struts supporting the oval halo wing (22.jpg & 23.jpg!)
for side in (-1.0, 1.0):
    x_parapet = side * 7.65
    x_ring = side * 8.65
    for y_bot in [-27.0, -18.0, -9.0, 0.0, 9.0, 17.0]:
        cz_l = canopy_z(y_bot - 3.8) - 0.35
        cz_r = canopy_z(y_bot + 3.8) - 0.35
        add_tube((x_parapet, y_bot, 0.0), (x_ring, y_bot - 3.8, cz_l), 0.36, 0.32, segs=10)
        add_tube((x_parapet, y_bot, 0.0), (x_ring, y_bot + 3.8, cz_r), 0.36, 0.32, segs=10)
for ang in (-0.58, 0.0, 0.58):
    bx = 7.4 * math.sin(ang)
    by = -29.4 - 6.8 * math.cos(ang)
    tx = 8.6 * math.sin(ang)
    ty = -29.4 - 8.9 * math.cos(ang)
    add_tube((bx, by, 0.0), (tx, ty, canopy_z(ty) - 0.32), 0.36, 0.30, segs=10)

# 3. Solid OPAQUE Horizontally-Ribbed Silver-Grey Metallic Dome on SW Corner Turret (22.jpg & 23.jpg!)
DCX, DCY, DCZ = 9.51, 37.81, 3.00
R_CD = 6.32
H_CD = 4.95  # sleek low rounded metal dome matching 22.jpg & 23.jpg!

add_ring_at(DCX, DCY, R_CD - 0.45, R_CD + 0.28, DCZ - 0.55, DCZ + 0.30, segs=32, bevel=0.04)
# Continuous OPAQUE metal dome shell (completely eliminates transparent wire birdcage look!)
add_solid_dome(DCX, DCY, DCZ, R_CD - 0.08, H_CD, rings_phi=10, segs=32)
# 10 crisp horizontal metallic louver ribs wrapping the opaque dome surface
for k in range(10):
    phi = (k + 0.55) / 10.6 * (math.pi * 0.45)
    r_here = R_CD * math.cos(phi)
    z_here = DCZ + H_CD * math.sin(phi) + 0.06
    add_ring_at(DCX, DCY, max(0.30, r_here - 0.22), r_here + 0.16, z_here - 0.075, z_here + 0.075, segs=28, bevel=0.02)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("CordisCanopy")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("CordisCanopy", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(45.0)
deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpCordisCanopy",
    out_path,
    "Cordis Hong Kong solid-rimmed oval halo wing canopy, V-struts & opaque ribbed metal SW turret dome (Blender 5.2.3 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
