"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hk-stadium/raker-fin.py -- src/landmarks/hk-stadium/close/raker-fin.js
Sculptural curved fair-faced architectural concrete closed Y-shaped raker buttress with a single smooth
rounded-triangle pierced cutout supporting the cantilevered upper grandstand bowl and continuous outer
roof eaves box beam of Hong Kong Stadium (verified from File:HongKongStadium_WestPlatform.jpg).
Origin at outer concourse beam pier top (0,0,0); sweeps outward along +X and upward along +Z (Three.js +Y).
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


def lerp(a, b, t):
    return a + (b - a) * t


def sample_polyline(pts, count):
    """Resample a polyline of 2D points into `count` evenly-spaced points (endpoints inclusive)."""
    if count <= 1:
        return [pts[0]]
    dists = [0.0]
    for i in range(1, len(pts)):
        dists.append(dists[-1] + math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
    total = dists[-1] or 1.0
    out = []
    for k in range(count):
        target = total * (k / (count - 1))
        seg = 0
        while seg < len(dists) - 2 and dists[seg + 1] < target:
            seg += 1
        d0, d1 = dists[seg], dists[seg + 1]
        u = (target - d0) / (d1 - d0) if d1 > d0 else 0.0
        out.append((lerp(pts[seg][0], pts[seg + 1][0], u), lerp(pts[seg][1], pts[seg + 1][1], u)))
    return out


def rounded_polygon(verts, radii, segs_per_corner=6):
    """Return a smooth CCW closed loop of 2D points for a polygon with circular corner fillets."""
    n = len(verts)
    pts = []
    for i in range(n):
        p_prev = verts[(i - 1) % n]
        p_curr = verts[i]
        p_next = verts[(i + 1) % n]
        v1x, v1y = p_prev[0] - p_curr[0], p_prev[1] - p_curr[1]
        v2x, v2y = p_next[0] - p_curr[0], p_next[1] - p_curr[1]
        l1 = math.hypot(v1x, v1y) or 1.0
        l2 = math.hypot(v2x, v2y) or 1.0
        u1x, u1y = v1x / l1, v1y / l1
        u2x, u2y = v2x / l2, v2y / l2
        dot = max(-0.999, min(0.999, u1x * u2x + u1y * u2y))
        half_ang = 0.5 * math.acos(dot)
        r = radii[i]
        tan_dist = min(r / math.tan(half_ang), 0.42 * min(l1, l2))
        r_eff = tan_dist * math.tan(half_ang)
        t1 = (p_curr[0] + u1x * tan_dist, p_curr[1] + u1y * tan_dist)
        t2 = (p_curr[0] + u2x * tan_dist, p_curr[1] + u2y * tan_dist)
        bx, by = u1x + u2x, u1y + u2y
        bl = math.hypot(bx, by) or 1.0
        center_dist = r_eff / math.sin(half_ang)
        cx = p_curr[0] + (bx / bl) * center_dist
        cy = p_curr[1] + (by / bl) * center_dist
        a1 = math.atan2(t1[1] - cy, t1[0] - cx)
        a2 = math.atan2(t2[1] - cy, t2[0] - cx)
        da = a2 - a1
        while da <= -math.pi:
            da += 2.0 * math.pi
        while da > math.pi:
            da -= 2.0 * math.pi
        for s in range(segs_per_corner):
            a = a1 + da * (s / segs_per_corner)
            pts.append((cx + math.cos(a) * r_eff, cy + math.sin(a) * r_eff))
    return pts


def resample_closed_by_angle(pts, center, angles):
    """Intersect rays from `center` at each angle in `angles` with a convex closed 2D polygon."""
    cx, cy = center
    n = len(pts)
    out = []
    for ang in angles:
        dx, dy = math.cos(ang), math.sin(ang)
        best_t = None
        for i in range(n):
            ax, ay = pts[i]
            bx, by = pts[(i + 1) % n]
            ex, ey = bx - ax, by - ay
            denom = dx * ey - dy * ex
            if abs(denom) < 1e-9:
                continue
            rx, ry = ax - cx, ay - cy
            t = (rx * ey - ry * ex) / denom
            u = (rx * dy - ry * dx) / denom
            if t > 0.0 and -1e-6 <= u <= 1.0 + 1e-6:
                if best_t is None or t < best_t:
                    best_t = t
        if best_t is None:
            best_t = 1.0
        out.append((cx + dx * best_t, cy + dy * best_t))
    return out


bm = bmesh.new()

# ---- 1. Define the clean outer silhouette of the Closed Y-Ring (CCW in Blender X-Z plane) ----
# Strictly respects upper-tier concrete soffit clearance across ALL bays (zero seat/rim protrusion!)
# and sweeps gracefully outward to merge seamlessly into the solid curved upper neck.
outer_arm_raw = [
    (1.35, 0.00),
    (1.90, 1.85),
    (2.85, 3.95),
    (4.15, 6.20),
    (5.75, 8.35),
    (7.45, 10.15),
    (8.35, 10.95),
]
neck_junc_raw = [
    (8.35, 10.95),
    (7.85, 11.42),
    (7.30, 11.78),
]
inner_soffit_raw = [
    (7.30, 11.78),
    (5.85, 11.12),
    (4.35, 10.42),
    (2.85, 9.65),
    (1.65, 8.85),
    (0.80, 7.65),
]
inner_leg_raw = [
    (0.80, 7.65),
    (0.15, 5.95),
    (-0.35, 4.05),
    (-0.75, 2.05),
    (-1.05, 0.00),
]
base_junc_raw = [
    (-1.05, 0.00),
    (1.35, 0.00),
]

seg_outer = sample_polyline(outer_arm_raw, 11)[:-1]       # 10 edges: idx 0..9 -> 10
seg_neck = sample_polyline(neck_junc_raw, 3)[:-1]         # 2 edges:  idx 10..11 -> 12
seg_soffit = sample_polyline(inner_soffit_raw, 9)[:-1]    # 8 edges:  idx 12..19 -> 20
seg_inleg = sample_polyline(inner_leg_raw, 9)[:-1]        # 8 edges:  idx 20..27 -> 28
seg_base = sample_polyline(base_junc_raw, 5)[:-1]         # 4 edges:  idx 28..31 -> 0

outer_loop = seg_outer + seg_neck + seg_soffit + seg_inleg + seg_base
N = len(outer_loop)  # 32 vertices

# ---- 2. Define the single bold smooth rounded-triangle pierced cutout (35.jpg!) ----
# Generous cast-concrete fillets at all 3 vertices; ~1.15-1.35 m concrete rib walls all around.
hole_tri = [
    (1.05, 2.15),   # bottom haunch above concourse deck
    (5.85, 9.65),   # upper-right Y-merge haunch
    (1.15, 7.55),   # upper-left soffit haunch
]
hole_poly = rounded_polygon(hole_tri, [0.75, 0.65, 0.80], segs_per_corner=8)
hole_center = (2.35, 6.45)

outer_angles = [math.atan2(z - hole_center[1], x - hole_center[0]) for x, z in outer_loop]
hole_loop = resample_closed_by_angle(hole_poly, hole_center, outer_angles)

# ---- 3. Build watertight pure-quad Closed Y-Ring extruded symmetrically in +-Y ----
HALF_Y = 0.44  # 0.88 m wide fair-faced architectural concrete rib

o_front = [bm.verts.new((x, -HALF_Y, z)) for x, z in outer_loop]
o_back = [bm.verts.new((x, HALF_Y, z)) for x, z in outer_loop]
h_front = [bm.verts.new((x, -HALF_Y, z)) for x, z in hole_loop]
h_back = [bm.verts.new((x, HALF_Y, z)) for x, z in hole_loop]

NECK_IDX = (10, 11)               # open seam edges where Region 2 (solid curved neck) attaches
BASE_IDX = (28, 29, 30, 31)       # open seam edges where Region 3 (pedestal foot) attaches

for i in range(N):
    ni = (i + 1) % N
    # Front (-Y) & back (+Y) flat sculpted concrete ring faces
    bm.faces.new((o_front[i], o_front[ni], h_front[ni], h_front[i]))
    bm.faces.new((h_back[i], h_back[ni], o_back[ni], o_back[i]))
    # Smooth inner pierced rounded-triangle soffit/reveal wall
    bm.faces.new((h_front[i], h_front[ni], h_back[ni], h_back[i]))
    # Outer perimeter wall (skip seams that continue into neck and foot)
    if i not in NECK_IDX and i not in BASE_IDX:
        bm.faces.new((o_front[ni], o_front[i], o_back[i], o_back[ni]))

# ---- 4. Region 2: Solid Sculpted Curved Upper Neck sweeping to eave box beam corbel ----
# Starts seamlessly on exact shared vertices [o_front/back[10], [11], [12]] — ZERO notch, ZERO step!
neck_outer = [
    (8.35, 10.95),
    (9.45, 12.05),
    (10.65, 13.15),
    (11.85, 14.22),
    (13.00, 15.22),
    (14.05, 16.12),
    (14.95, 16.95),
    (15.12, 17.45),
]
neck_inner = [
    (7.30, 11.78),
    (8.55, 12.28),
    (9.80, 12.84),
    (10.95, 13.48),
    (11.92, 14.32),
    (12.62, 15.32),
    (13.08, 16.40),
    (13.35, 17.45),
]

neck_rows_f = [[o_front[10], o_front[11], o_front[12]]]
neck_rows_b = [[o_back[10], o_back[11], o_back[12]]]

for k in range(1, len(neck_outer)):
    ox, oz = neck_outer[k]
    ix, iz = neck_inner[k]
    mx, mz = 0.5 * (ox + ix), 0.5 * (oz + iz)
    hy = HALF_Y + (0.04 if k == len(neck_outer) - 1 else 0.0)
    neck_rows_f.append([
        bm.verts.new((ox, -hy, oz)),
        bm.verts.new((mx, -hy, mz)),
        bm.verts.new((ix, -hy, iz)),
    ])
    neck_rows_b.append([
        bm.verts.new((ox, hy, oz)),
        bm.verts.new((mx, hy, mz)),
        bm.verts.new((ix, hy, iz)),
    ])

for k in range(len(neck_rows_f) - 1):
    rf0, rf1 = neck_rows_f[k], neck_rows_f[k + 1]
    rb0, rb1 = neck_rows_b[k], neck_rows_b[k + 1]
    for j in range(2):
        bm.faces.new((rf0[j], rf1[j], rf1[j + 1], rf0[j + 1]))
        bm.faces.new((rb0[j + 1], rb1[j + 1], rb1[j], rb0[j]))
    # Outer underside curved spine & inner upper soffit edge
    bm.faces.new((rf0[0], rb0[0], rb1[0], rf1[0]))
    bm.faces.new((rf1[2], rb1[2], rb0[2], rf0[2]))

# Flat top cap seated cleanly into underside of continuous white outer eaves box beam
rf_top, rb_top = neck_rows_f[-1], neck_rows_b[-1]
for j in range(2):
    bm.faces.new((rf_top[j], rb_top[j], rb_top[j + 1], rf_top[j + 1]))

# ---- 5. Region 3: Deep Grounded Concrete Pedestal Foot anchored cleanly into deck & pier ----
foot_row_top_f = [o_front[28], o_front[29], o_front[30], o_front[31], o_front[0]]
foot_row_top_b = [o_back[28], o_back[29], o_back[30], o_back[31], o_back[0]]
foot_xs = [-1.15, -0.52, 0.12, 0.76, 1.40]
FOOT_HY = 0.52
foot_row_bot_f = [bm.verts.new((fx, -FOOT_HY, -2.40)) for fx in foot_xs]
foot_row_bot_b = [bm.verts.new((fx, FOOT_HY, -2.40)) for fx in foot_xs]

for j in range(4):
    bm.faces.new((foot_row_top_f[j], foot_row_bot_f[j], foot_row_bot_f[j + 1], foot_row_top_f[j + 1]))
    bm.faces.new((foot_row_top_b[j + 1], foot_row_bot_b[j + 1], foot_row_bot_b[j], foot_row_top_b[j]))
    bm.faces.new((foot_row_bot_f[j], foot_row_bot_b[j], foot_row_bot_b[j + 1], foot_row_bot_f[j + 1]))
bm.faces.new((foot_row_top_f[0], foot_row_top_b[0], foot_row_bot_b[0], foot_row_bot_f[0]))
bm.faces.new((foot_row_bot_f[4], foot_row_bot_b[4], foot_row_top_b[4], foot_row_top_f[4]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKStadiumRakerFin")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKStadiumRakerFin", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("ConcreteChamfer", "BEVEL")
bevel.width = 0.055
bevel.segments = 1
bevel.angle_limit = math.radians(38)
bpy.ops.object.modifier_apply(modifier=bevel.name)

edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(42)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "hkStadiumRakerFin",
    out_path,
    "Hong Kong Stadium sculpted closed Y-shaped curved concrete raker fin with smooth rounded-triangle cutout. Blender 5.2.6 LTS, 0.1 mm units.",
)
