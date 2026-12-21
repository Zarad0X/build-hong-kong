import sys; sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

bpy.ops.wm.read_factory_settings(use_empty=True)
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

# Slender 11 m corner minaret of Kowloon Mosque (4 corner instances on main roof terrace).
# Calibrated from 01_east_2026.jpg, 08_east_1.jpg, 09_east_2.jpg, 20_nathan_3024.jpg, 30_zh.jpg:
#   - Origin (0,0,0) at minaret center on top of main roof cornice (y = 14.35 m in Three.js)
#   - Sweeping concave quarter-circle parapet haunches extending in -X and +Y (Three.js -Z)
#   - Slightly tapering smooth cylindrical white marble shaft (r = 0.84 -> 0.72 m)
#   - Curved corbel bracket & circular cantilevered balcony (sherefe, r = 1.38 m)
#   - Open 4-pier square lantern kiosk (chhatri) with 4 Mughal pointed-arch openings
#   - Projecting sloped square chhajja eave & white marble peach-shaped cupola dome (apex z = 10.75 m)

bm = bmesh.new()


def add_revolve(profile, n_seg=32, cap_bot=True, cap_top=True):
    rings = []
    for r, z in profile:
        ring = []
        for s in range(n_seg):
            a = 2.0 * math.pi * s / n_seg
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(n_seg):
            s2 = (s + 1) % n_seg
            bm.faces.new((r0[s], r0[s2], r1[s2], r1[s]))
    if cap_bot:
        c = bm.verts.new((0.0, 0.0, profile[0][1]))
        for s in range(n_seg):
            bm.faces.new((rings[0][(s + 1) % n_seg], rings[0][s], c))
    if cap_top:
        c = bm.verts.new((0.0, 0.0, profile[-1][1]))
        for s in range(n_seg):
            bm.faces.new((rings[-1][s], rings[-1][(s + 1) % n_seg], c))


def add_box(cx, cy, cz, wx, wy, wz):
    hx, hy, hz = wx * 0.5, wy * 0.5, wz * 0.5
    pts = [
        (cx - hx, cy - hy, cz - hz), (cx + hx, cy - hy, cz - hz),
        (cx + hx, cy + hy, cz - hz), (cx - hx, cy + hy, cz - hz),
        (cx - hx, cy - hy, cz + hz), (cx + hx, cy - hy, cz + hz),
        (cx + hx, cy + hy, cz + hz), (cx - hx, cy + hy, cz + hz),
    ]
    vs = [bm.verts.new(p) for p in pts]
    for f in [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (2, 3, 7, 6),
        (1, 2, 6, 5), (3, 0, 4, 7),
    ]:
        bm.faces.new([vs[k] for k in f])


def add_extruded_poly_x(pts_yz, x0, x1):
    """Extrude 2D polygon in (y, z) plane along X from x0 to x1."""
    n = len(pts_yz)
    v0 = [bm.verts.new((x0, y, z)) for (y, z) in pts_yz]
    v1 = [bm.verts.new((x1, y, z)) for (y, z) in pts_yz]
    bm.faces.new(list(reversed(v0)))
    bm.faces.new(v1)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((v0[i], v0[j], v1[j], v1[i]))


def add_extruded_poly_y(pts_xz, y0, y1):
    """Extrude 2D polygon in (x, z) plane along Y from y0 to y1."""
    n = len(pts_xz)
    v0 = [bm.verts.new((x, y0, z)) for (x, z) in pts_xz]
    v1 = [bm.verts.new((x, y1, z)) for (x, z) in pts_xz]
    bm.faces.new(v0)
    bm.faces.new(list(reversed(v1)))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((v0[i], v1[i], v1[j], v0[j]))


# 1. Sweeping concave quarter-circle parapet haunches (I.M. Kadri signature!)
# Placed flush with outer roof parapet centerline (offset 0.84 m from minaret center):
#   - along -X at y = -0.98..-0.70 (Three.js z = +0.70..+0.98)
#   - along +Y (Three.js -Z) at x = +0.70..+0.98
# When minaret sits at (±16.45, ±16.02), outer parapet wall aligns seamlessly at (±17.29, ±16.86)!
haunch_n = 14
haunch_pts_x = [(-3.00, 0.0), (0.0, 0.0), (0.0, 2.40)]
for i in range(1, haunch_n + 1):
    t = i / haunch_n
    u = 0.0 - (0.68 + 2.32 * (1.0 - math.cos(t * math.pi * 0.5)))
    z = 0.75 + 1.65 * (1.0 - math.sin(t * math.pi * 0.5))
    haunch_pts_x.append((u, z))
haunch_pts_x.append((-3.00, 0.75))
add_extruded_poly_y(haunch_pts_x, -0.98, -0.70)

haunch_pts_y = [(3.00, 0.0), (0.0, 0.0), (0.0, 2.40)]
for i in range(1, haunch_n + 1):
    t = i / haunch_n
    v = 0.68 + 2.32 * (1.0 - math.cos(t * math.pi * 0.5))
    z = 0.75 + 1.65 * (1.0 - math.sin(t * math.pi * 0.5))
    haunch_pts_y.append((v, z))
haunch_pts_y.append((3.00, 0.75))
add_extruded_poly_x(haunch_pts_y, 0.70, 0.98)

# 2. Tapering cylindrical shaft + curved corbel + circular balcony (sherefe)
shaft_profile = [
    (0.92, -0.05),
    (0.92, 0.16),
    (0.84, 0.24),
    (0.82, 1.50),
    (0.79, 3.20),
    (0.75, 4.90),
    (0.72, 6.18),
    # Neck ring
    (0.77, 6.24),
    (0.77, 6.32),
    # Smooth flared corbel underside
    (0.84, 6.42),
    (0.98, 6.54),
    (1.18, 6.66),
    (1.36, 6.76),
    # Circular balcony outer parapet drum
    (1.40, 6.84),
    (1.40, 7.46),
    (1.34, 7.56),
    (1.16, 7.56),
    (1.14, 7.48),
    # Recessed balcony floor
    (1.14, 6.96),
]
add_revolve(shaft_profile, n_seg=32, cap_bot=True, cap_top=True)

# 3. Open 4-pier square lantern kiosk (chhatri) with 4 sculpted Mughal pointed-arch spandrels
# Square outer dimension: 1.66 x 1.66 m (half = 0.83 m), thickness = 0.24 m, z = 6.96 .. 9.04 m
K_H = 0.83
K_IN = 0.59
K_Z0 = 6.96
K_SPRING = 8.10
K_APEX = 8.76
K_TOP = 9.04
PIER_W = 0.30

# 4 corner piers
for sx in (-1, 1):
    for sy in (-1, 1):
        px = sx * (K_H - PIER_W * 0.5)
        py = sy * (K_H - PIER_W * 0.5)
        add_box(px, py, (K_Z0 + K_TOP) * 0.5, PIER_W, PIER_W, K_TOP - K_Z0)
        # Molded pier base plinth & capital band
        add_box(px, py, K_Z0 + 0.16, PIER_W + 0.06, PIER_W + 0.06, 0.32)
        add_box(px, py, K_SPRING - 0.04, PIER_W + 0.05, PIER_W + 0.05, 0.09)

# 4 sculpted pointed-arch spandrels connecting the 4 corner piers (open beneath!)
half_span = K_H - PIER_W  # 0.53 m
arch_steps = 10
spandrel_2d = [(-half_span - 0.04, K_TOP), (half_span + 0.04, K_TOP), (half_span + 0.04, K_SPRING)]
# Right-to-left Mughal shouldered pointed arch curve
for i in range(arch_steps + 1):
    t = i / arch_steps
    # Right half (0..0.5) -> apex -> Left half (0.5..1.0)
    if t <= 0.5:
        u = t * 2.0  # 0 at right spring, 1 at apex
        # Slight shoulder pinch then graceful ogival point
        x = half_span * (1.0 - u) ** 0.78 * (1.0 - 0.08 * math.sin(u * math.pi))
        z = K_SPRING + (K_APEX - K_SPRING) * (math.sin(u * math.pi * 0.5) ** 0.85)
    else:
        u = (1.0 - t) * 2.0
        x = -half_span * (1.0 - u) ** 0.78 * (1.0 - 0.08 * math.sin(u * math.pi))
        z = K_SPRING + (K_APEX - K_SPRING) * (math.sin(u * math.pi * 0.5) ** 0.85)
    spandrel_2d.append((x, z))
spandrel_2d.append((-half_span - 0.04, K_SPRING))

# Place on all 4 faces of square kiosk
add_extruded_poly_y(spandrel_2d, -K_H, -K_IN)
add_extruded_poly_y(spandrel_2d, K_IN, K_H)
add_extruded_poly_x(spandrel_2d, -K_H, -K_IN)
add_extruded_poly_x(spandrel_2d, K_IN, K_H)

# 4. Flared sloped square chhajja cornice eave & square roof cap above kiosk
def add_frustum_square(w0, z0, w1, z1):
    h0, h1 = w0 * 0.5, w1 * 0.5
    v0 = [bm.verts.new((-h0, -h0, z0)), bm.verts.new((h0, -h0, z0)),
          bm.verts.new((h0, h0, z0)), bm.verts.new((-h0, h0, z0))]
    v1 = [bm.verts.new((-h1, -h1, z1)), bm.verts.new((h1, -h1, z1)),
          bm.verts.new((h1, h1, z1)), bm.verts.new((-h1, h1, z1))]
    bm.faces.new(list(reversed(v0)))
    bm.faces.new(v1)
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((v0[i], v0[j], v1[j], v1[i]))

add_frustum_square(1.70, 9.00, 2.22, 9.22)
add_box(0.0, 0.0, 9.30, 2.22, 2.22, 0.16)
add_frustum_square(2.22, 9.38, 1.72, 9.54)

# 5. Sculpted white marble peach-shaped cupola dome crowning the minaret
cupola = [
    (0.74, 9.52),
    (0.74, 9.66),
    (0.68, 9.72),
    (0.68, 9.94),
]
c_z0, c_z1 = 9.94, 10.74
c_steps = 12
for i in range(1, c_steps + 1):
    t = i / c_steps
    z = c_z0 + (c_z1 - c_z0) * t
    if t < 0.25:
        r = 0.68 + 0.05 * math.sin((t / 0.25) * math.pi * 0.5)
    else:
        u = (t - 0.25) / 0.75
        r = 0.73 * (0.55 * math.cos(u * math.pi * 0.5) + 0.45 * ((1.0 - u) ** 0.74))
        r = max(0.02, r)
    cupola.append((r, z))
cupola.append((0.015, 10.78))
add_revolve(cupola, n_seg=24, cap_bot=True, cap_top=True)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

# Split crisp edges while keeping cylindrical shaft, corbel, balcony & cupola silky smooth
sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(38.0)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("KowloonMosqueMinaret")
bm.to_mesh(mesh)
bm.free()

out_path = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "shots/kowloon-mosque/minaret.js"
write_mesh(
    mesh,
    "kowloonMosqueMinaret",
    out_path,
    "Kowloon Mosque 11 m sculpted corner minaret with parapet haunches, circular sherefe balcony, 4-arch chhatri kiosk and peach cupola (Blender 5.2.6 LTS).",
)
