"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-henderson/cloud39_crown.py -- src/landmarks/the-henderson/close/cloud39-crown.js
Sculpted Cloud 39 triple-lobed arched steel-and-glass ballroom skylight rib cage,
central skylight trough spine with diagonal roof bridge rib, and East green-roof rounded silver parapet collar
of The Henderson (Zaha Hadid Architects, 2024), calibrated 1:1 to HK LandsD Z19 aerial & 22.jpg.
Exports window.hendersonCloud39Crown(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from export_mesh import write_mesh
import _henderson_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_swept_tube(pts, w, h, closed=False):
    """Sweep a 4-point chamfered rectangular steel rib along 3D Three.js polyline `pts`."""
    n = len(pts)
    if n < 2:
        return
    rings = []
    for i in range(n):
        p = pts[i]
        p_prev = pts[(i - 1) % n] if closed else pts[max(0, i - 1)]
        p_next = pts[(i + 1) % n] if closed else pts[min(n - 1, i + 1)]
        t = Vector((p_next[0] - p_prev[0], p_next[1] - p_prev[1], p_next[2] - p_prev[2]))
        if t.length < 1e-6:
            t = Vector((1.0, 0.0, 0.0))
        t.normalize()
        up = Vector((0.0, 1.0, 0.0))
        side = t.cross(up)
        if side.length < 1e-4:
            side = Vector((1.0, 0.0, 0.0))
        side.normalize()
        nrm = side.cross(t).normalized()
        # 4 corners in Three.js coords
        hw, hh = 0.5 * w, 0.5 * h
        c = Vector(p)
        verts = []
        for sx, sy in [(-hw, -hh), (hw, -hh), (hw, hh), (-hw, hh)]:
            q = c + side * sx + nrm * sy
            verts.append(bm.verts.new(to_bl(q.x, q.y, q.z)))
        rings.append(verts)

    segs = n if closed else n - 1
    for i in range(segs):
        ni = (i + 1) % n
        r0, r1 = rings[i], rings[ni]
        for j in range(4):
            nj = (j + 1) % 4
            bm.faces.new((r0[j], r1[j], r1[nj], r0[nj]))
    if not closed:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


# Helper: find outer Tier 3 West x-boundary at a given z near crown
def west_rim_x_at_z(z_target):
    best_x = 13.5
    best_d = 999.0
    for k in range(180):
        u = 0.42 + 0.56 * k / 179.0
        _, _, _, _, ct = M.lobe_stagger_levels(u)
        x, z = M.tier_surface_xy(3, u, ct - 1.2, -0.15)
        d = abs(z - z_target)
        if d < best_d:
            best_d = d
            best_x = x
    return best_x


# 1) 13 Sculpted Transverse Arched Skylight Ribs across Cloud 39 West Dome (strictly inside West rim!)
z_ribs = [-15.2, -12.8, -10.4, -8.0, -5.2, -2.5, 0.2, 2.9, 5.6, 8.2, 10.6, 13.0, 15.2]
for zr in z_ribs:
    x_max = west_rim_x_at_z(zr) - 0.45
    x_min = -1.6
    if x_max <= x_min + 1.5:
        continue
    is_crease = abs(zr - 8.2) < 0.3 or abs(zr + 8.0) < 0.3
    pts = []
    steps = 12
    for s in range(steps + 1):
        t = s / steps
        x = x_min + (x_max - x_min) * t
        y = M.cloud39_dome_y(x, zr) + (0.14 if is_crease else 0.08)
        pts.append((x, y, zr))
    add_swept_tube(pts, 0.50 if is_crease else 0.30, 0.46 if is_crease else 0.32, closed=False)

# 2) 5 Curved Longitudinal Skylight Purlin Spines running North-South cleanly inside Cloud 39 West dome
for frac in [0.04, 0.27, 0.52, 0.76, 0.93]:
    pts = []
    n_z = 26
    for s in range(n_z + 1):
        zr = -15.2 + 30.4 * (s / n_z)
        x_max = west_rim_x_at_z(zr) - 0.55
        x = -1.6 + (x_max + 1.6) * frac
        y = M.cloud39_dome_y(x, zr) + 0.10
        pts.append((x, y, zr))
    is_edge = frac < 0.06
    add_swept_tube(pts, 0.52 if is_edge else 0.24, 0.48 if is_edge else 0.26, closed=False)

# 3) Sculpted Continuous Perimeter Crown Coping Ring around the ENTIRE roof (West Cloud 39 rim + East Green Roof parapet!)
N_PERIM = 110
parapet_rings = []
for i in range(N_PERIM):
    u = i / N_PERIM
    _, _, _, _, ct = M.lobe_stagger_levels(u)
    x_ref, z_ref = M.tier_surface_xy(3, u, ct, 0.0)
    is_west_dome = x_ref > -1.0
    # East half (x <= -1.0) forms the bold 1.55m thick rounded silver-white parapet collar visible in aerial_z19.png!
    if is_west_dome:
        # Sleek metallic dome eaves trim wrapping around the 3 West Cloud 39 glass petals
        prof = [
            (-0.45, -0.55),
            (+0.22, -0.55),
            (+0.30, -0.05),
            (+0.06, +0.28),
            (-0.45, +0.22),
        ]
    else:
        # Bold sculpted rounded silver East parapet wall framing the green roof terrace (aerial_z19.png!)
        prof = [
            (-1.60, -1.25),
            (+0.22, -1.25),
            (+0.34, +0.10),
            (-0.18, +0.72),
            (-1.32, +0.68),
            (-1.60, +0.15),
        ]
    ring = []
    for oo, dy in prof:
        y_base = M.cloud39_dome_y(x_ref, z_ref) if is_west_dome else ct
        y_eval = min(ct, y_base + min(0.0, dy))
        xp, zp = M.tier_surface_xy(3, u, y_eval, oo)
        ring.append(bm.verts.new(to_bl(xp, y_base + dy, zp)))
    parapet_rings.append(ring)

# Connect West & East halves cleanly using unified 6-point rings (pad West prof to 6 points so ring indices match!)
parapet_rings.clear()
for i in range(N_PERIM):
    u = i / N_PERIM
    _, _, _, _, ct = M.lobe_stagger_levels(u)
    x_ref, z_ref = M.tier_surface_xy(3, u, ct, 0.0)
    w_east = M.smoothstep(-0.5, -2.2, x_ref)
    w_dome = 1.0 - w_east
    y_dome = M.cloud39_dome_y(x_ref, z_ref)
    y_base = y_dome * w_dome + ct * w_east
    in_w = 0.50 * w_dome + 1.58 * w_east
    top_h = 0.24 * w_dome + 0.72 * w_east
    bot_d = 0.55 * w_dome + 1.25 * w_east
    prof = [
        (-in_w, -bot_d),
        (+0.22, -bot_d),
        (+0.32, +0.04),
        (-0.12 * in_w, +top_h),
        (-0.84 * in_w, +top_h * 0.94),
        (-in_w, +top_h * 0.25),
    ]
    ring = []
    for oo, dy in prof:
        xp, zp = M.tier_surface_xy(3, u, min(ct, y_base + min(0.0, dy)), oo)
        ring.append(bm.verts.new(to_bl(xp, y_base + dy, zp)))
    parapet_rings.append(ring)

for i in range(N_PERIM):
    ni = (i + 1) % N_PERIM
    ra, rb = parapet_rings[i], parapet_rings[ni]
    for j in range(6):
        nj = (j + 1) % 6
        bm.faces.new((ra[j], rb[j], rb[nj], ra[nj]))

# 4) Central Skylight Spine Curb & Iconic Diagonal Structural Bridge Rib (strictly inside East roof parapet!)
diag_pts = []
for s in range(11):
    t = s / 10.0
    dx = -4.8 + (-12.4 + 4.8) * t
    dz = +1.4 + (-12.6 - 1.4) * t
    dy = 179.45 - 0.28 * t + 0.25 * math.sin(math.pi * t)
    diag_pts.append((dx, dy, dz))
add_swept_tube(diag_pts, 0.80, 0.52, closed=False)

# Central spine coaming beam separating West Cloud 39 dome from East green roof terrace (strictly inside z in [-14.8,+14.8]!)
spine_pts = [(-4.8, 179.35, -14.8 + 29.6 * s / 12.0) for s in range(13)]
add_swept_tube(spine_pts, 1.00, 0.85, closed=False)

bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(48)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("HendersonCloud39Crown")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(mesh, "hendersonCloud39Crown", out,
           "The Henderson Cloud 39 curved skylight rib cage & East parapet collar (Blender 5.2.6 LTS, 0.1 mm units).")
