"""Blender 5.2.6 LTS recipe: Cordis, Hong Kong aerodynamic oval sky-frame roof canopy,
diagonal V-struts, rooftop pool pergola ribs, and matching SE corner ribbed glass dome cage.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/cordis_canopy.py -- src/landmarks/langham-place/close/cordis-canopy.js

Local origin: Cordis roof datum (Three.js: x=29.63, y=162.0, z=0.0).
Recall Blender (X, Y, Z_up) -> Three.js (X, Z, -Y), so Three.js z -> Blender y = -z.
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
    """Rectangular beam from p0 to p1 with horizontal width w and vertical height h."""
    a, b = Vector(p0), Vector(p1)
    d = (b - a)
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


# ----------------------------------------------------------------------------
# 1. Aerodynamic Cantilevered Oval Sky-Frame Canopy over Cordis Rooftop Pool
#    Matches CDHKG_Exterior_Day_hires.jpg & ortho_z19.png!
#    Three.js span: X in [-10.0, +10.0] (around Cordis centerline x=29.63),
#                   Z in [-22.0, +39.0] -> Blender Y in [-39.0 (North tip), +22.0 (South join)]
#    Elevation: gently arched longitudinal canopy peaking around z_b = +6.8 m at middle,
#    dipping gracefully to +5.6 m at overhanging North airfoil nose!
# ----------------------------------------------------------------------------
def canopy_z(by):
    # by in [-39.0 (north), +22.0 (south)]
    t = (by - (-39.0)) / 61.0
    return 5.45 + 1.55 * math.sin(math.pi * (0.10 + 0.80 * t))


# Build continuous rounded-stadium outer rim loop (airfoil cross-section!)
# North semicircle centered at by = -29.2, radius rx=9.8, ry=9.8; straight flanks to by = +22.0; south gentle cap
loop_pts = []
# East flank going south->north (+X is west in Three.js, -X is east)
for i in range(10):
    by = 20.0 - i * (49.2 / 9.0)
    loop_pts.append((-9.6, by))
# North semicircular overhanging nose (by = -29.2 .. -39.0)
for i in range(1, 16):
    a = math.pi * (i / 16.0)
    loop_pts.append((-9.6 * math.cos(a), -29.2 - 9.8 * math.sin(a)))
# West flank going north->south
for i in range(10):
    by = -29.2 + i * (49.2 / 9.0)
    loop_pts.append((9.6, by))
# South closing curve joining SE wing
for i in range(1, 8):
    a = math.pi * (i / 8.0)
    loop_pts.append((9.6 * math.cos(a), 20.0 + 3.2 * math.sin(a)))

# Sweep sleek beveled airfoil cross-section around the oval canopy loop
# Profile in (inward_offset, dz)
airfoil = [
    (-0.75,  0.00),  # crisp outer aerodynamic nose
    (-0.20,  0.46),  # upper outer bevel
    ( 1.95,  0.58),  # inner top deck edge
    ( 2.15,  0.00),  # inner fascia
    ( 1.95, -0.48),  # inner bottom
    (-0.20, -0.36),  # lower outer bevel
]
n_loop = len(loop_pts)
n_prof = len(airfoil)
sweep_rings = []
for i in range(n_loop):
    p_prev = Vector((loop_pts[(i - 1) % n_loop][0], loop_pts[(i - 1) % n_loop][1], 0.0))
    p_curr = Vector((loop_pts[i][0], loop_pts[i][1], 0.0))
    p_next = Vector((loop_pts[(i + 1) % n_loop][0], loop_pts[(i + 1) % n_loop][1], 0.0))
    tang = (p_next - p_prev).normalized()
    # Loop runs CCW in XY? Wait: (-9.6, 20)->(-9.6, -29)->(+9.6, -29)->(+9.6, 20) is CW in XY -> inward normal is (-tang.y, tang.x)
    # Verify inward points toward (0, -5): at (-9.6, 0), tang=(0, -1) -> (-tang.y, tang.x) = (+1, 0) = INWARD!
    inward = Vector((-tang.y, tang.x, 0.0))
    cz = canopy_z(p_curr.y)
    ring_v = [bm.verts.new(Vector((p_curr.x, p_curr.y, cz)) + inward * d_in + Vector((0, 0, dz))) for (d_in, dz) in airfoil]
    sweep_rings.append(ring_v)

for i in range(n_loop):
    i2 = (i + 1) % n_loop
    for j in range(n_prof):
        j2 = (j + 1) % n_prof
        bm.faces.new((sweep_rings[i][j], sweep_rings[i2][j], sweep_rings[i2][j2], sweep_rings[i][j2]))

# Transverse sky-frame pergola ribs spanning across the open pool skylight (visible in ortho_z19.png!)
for by in (-29.2, -23.0, -16.8, -10.6, -4.4, 1.8, 8.0, 14.2):
    cz = canopy_z(by)
    add_box_beam((-7.8, by, cz + 0.05), (7.8, by, cz + 0.05), 0.72, 0.56)
# Twin longitudinal inner pool-frame rails
for lx in (-3.2, 3.2):
    add_box_beam((lx, -34.0, canopy_z(-34.0) + 0.05), (lx, 18.0, canopy_z(18.0) + 0.05), 0.56, 0.48)

# 2. Iconic Diagonal V-Shaped Tubular Steel Struts supporting the oval canopy (matches CDHKG_Exterior_Day_hires.jpg!)
for side in (-1.0, 1.0):
    x_parapet = side * 7.65
    x_ring = side * 8.45
    # 5 crisp V-trusses along each side from north to south
    v_stations = [-27.0, -18.0, -9.0, 0.0, 9.0, 17.0]
    for y_bot in v_stations:
        cz_l = canopy_z(y_bot - 3.6) - 0.25
        cz_r = canopy_z(y_bot + 3.6) - 0.25
        add_tube((x_parapet, y_bot, 0.0), (x_ring, y_bot - 3.6, cz_l), 0.24, 0.22, segs=10)
        add_tube((x_parapet, y_bot, 0.0), (x_ring, y_bot + 3.6, cz_r), 0.24, 0.22, segs=10)
# Front North curving V-struts beneath overhanging nose
for ang in (-0.55, 0.0, 0.55):
    bx = 7.4 * math.sin(ang)
    by = -29.2 - 6.8 * math.cos(ang)
    tx = 8.4 * math.sin(ang)
    ty = -29.2 - 8.6 * math.cos(ang)
    add_tube((bx, by, 0.0), (tx, ty, canopy_z(ty) - 0.22), 0.24, 0.20, segs=10)

# ----------------------------------------------------------------------------
# 3. Matching Miniature Ribbed Glass Dome Cage on Cordis SW-Corner Cylindrical Drum
#    Absolute Three.js center: (39.14, 165.0, -37.81) -> relative to (29.63, 162.0, 0.0):
#    local Three.js = (+9.51, +3.0, -37.81) -> Blender (x=+9.51, y=+37.81, z=+3.0)
#    Matches ortho_z19.png, CDHKG_Exterior_Day_hires.jpg, and Langham.jpg dusk photo!
# ----------------------------------------------------------------------------
DCX, DCY, DCZ = 9.51, 37.81, 3.00
R_CD = 6.32
H_CD = 5.95

# Base cornice collar
add_ring_at(DCX, DCY, R_CD - 0.45, R_CD + 0.25, DCZ - 0.45, DCZ + 0.28, segs=32, bevel=0.04)

# 9 horizontal glowing-frame louver rings around the miniature glass dome
for k in range(9):
    phi = (k + 0.65) / 10.0 * (math.pi * 0.45)
    r_here = R_CD * math.cos(phi)
    z_here = DCZ + H_CD * math.sin(phi) + 0.12
    add_ring_at(DCX, DCY, r_here - 0.16, r_here + 0.20, z_here - 0.075, z_here + 0.075, segs=28, bevel=0.02)

# 12 radial meridian ribs converging on the top oculus ring
for i in range(12):
    ang = 2.0 * math.pi * i / 12.0
    ca, sa = math.cos(ang), math.sin(ang)
    prev = None
    for s in range(7):
        phi = (s / 6.0) * (math.pi * 0.44)
        p = (DCX + (R_CD + 0.06) * math.cos(phi) * ca, DCY + (R_CD + 0.06) * math.cos(phi) * sa, DCZ + H_CD * math.sin(phi) + 0.12)
        if prev is not None:
            add_tube(prev, p, 0.095, 0.085, segs=6)
        prev = p

# Top oculus ring
r_coc = R_CD * math.cos(math.pi * 0.44)
z_coc = DCZ + H_CD * math.sin(math.pi * 0.44) + 0.12
add_ring_at(DCX, DCY, r_coc - 0.22, r_coc + 0.18, z_coc - 0.14, z_coc + 0.14, segs=24, bevel=0.03)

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
    "Cordis Hong Kong aerodynamic oval sky-frame canopy, V-struts & SE ribbed dome cage (Blender 5.2.6 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
