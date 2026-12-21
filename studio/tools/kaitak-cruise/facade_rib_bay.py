"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/facade_rib_bay.py -- src/landmarks/kaitak-cruise/close/facade-rib-bay.js
Sculpted 11.3m curved silver-aluminium Level 2 promenade shell bay with crisp rounded-triangle arch cutout (Foster + Partners, 2013).
Origin in Three.js local metres:
  X in [-5.65..+5.65] (11.3m structural bay pitch)
  Y in [0.0..+10.6]   (mounted at L2 cornice y=11.6m -> rises to roof edge y=22.2m!)
  Z in [-12.6..0.0]   (0.0 at outer facade edge, sweeping inward -12.6m onto rooftop park edge; rotate ry=pi for NE flank!)
Verified against ref_09_level2_2016.jpg, ref_05_june_2014.jpg, ref_07_2021_part2.jpg, ref_25_kwun_tong_side.jpg.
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

HALF_X = 5.65     # total bay width = 11.30m
SHELL_H = 10.6    # matches SE prow & NW loop flank height (world y=11.6..22.2m)
SHELL_D = 12.6    # curves inward 12.6m from outer facade edge onto roof park perimeter
THICK = 0.72      # sculptural thickness of the curved aluminum shell (ref_09_level2_2016.jpg!)

def surf_pt(u, v):
    """Map parametric (u in [-1, 1], v in [0, 1]) onto the smooth Foster aerodynamic quarter-ellipse shell."""
    x = u * HALF_X
    theta = v * (math.pi * 0.5)
    z = -SHELL_D * (1.0 - math.cos(theta))
    y = SHELL_H * (math.sin(theta) ** 0.78)
    dz_dv = -SHELL_D * math.sin(theta) * (math.pi * 0.5)
    dy_dv = SHELL_H * 0.78 * (max(1e-4, math.sin(theta)) ** (-0.22)) * math.cos(theta) * (math.pi * 0.5)
    ny = -dz_dv
    nz = dy_dv
    nlen = math.hypot(ny, nz) or 1.0
    nrm = Vector((0.0, ny / nlen, nz / nlen))
    return Vector((x, y, z)), nrm

def build_rounded_triangle_loop(n_total=48):
    """Build exact convex flat-bottomed rounded triangle in (u, v) matching ref_05, ref_09, ref_25!
    Zero bottom dimple, zero pear pinch: straight level sill along v=0.075, crisp gently sloping sides,
    generously rounded bottom corners and apex!
    """
    # Three triangle corners (u, v) before corner filleting:
    # Wide base: (-0.82, 0.075) to (+0.82, 0.075), tall apex at (0.0, 0.72)
    # Build piecewise cubic/quadratic rounded corners around 3 arcs + 3 straight/gently-bowed edges!
    # Arc centers & radii in scaled aspect-normalized space (u_scale = HALF_X=5.65, v_scale = ~12.5m arc len):
    # Work in metric-ish 2D coords (mx = u * 5.65, my = v * 13.5) so fillets are circular & clean!
    P = [
        Vector(( 4.55, 0.90)),   # bottom-right
        Vector(( 0.00, 7.55)),   # top apex (v=0.56 -> stays strictly on curved flank face, leaving roof shoulder sleek & solid like ref_11!)
        Vector((-4.55, 0.90)),   # bottom-left
    ]
    R = [0.95, 0.95, 0.95]       # smooth fillet radii in metres (bottom-R, apex, bottom-L)

    # Compute exact fillet circle centers & tangent start/end angles for each vertex!
    arcs = []
    for i in range(3):
        p_prev = P[(i - 1) % 3]
        p_curr = P[i]
        p_next = P[(i + 1) % 3]
        d1 = (p_prev - p_curr).normalized()
        d2 = (p_next - p_curr).normalized()
        # Interior half-angle
        cos_a = max(-0.99, min(0.99, d1.dot(d2)))
        half_ang = math.acos(cos_a) * 0.5
        rad = R[i]
        dist_tan = rad / math.tan(half_ang)
        t1 = p_curr + d1 * dist_tan
        t2 = p_curr + d2 * dist_tan
        bis = (d1 + d2).normalized()
        center = p_curr + bis * (rad / math.sin(half_ang))
        a1 = math.atan2(t1.y - center.y, t1.x - center.x)
        a2 = math.atan2(t2.y - center.y, t2.x - center.x)
        # Ensure counterclockwise sweep from a1 -> a2
        da = (a2 - a1) % (2.0 * math.pi)
        arcs.append((center, rad, a1, da, t1, t2))

    # Sample perimeter evenly: 3 arcs (8 pts each = 24) + 3 straight sides (8 pts each = 24) = 48 pts total!
    # Start right at bottom-right mid-edge or right corner so angular order matches ray from centroid (0, 3.6)
    pts_m = []
    for i in range(3):
        center, rad, a1, da, t1, t2 = arcs[i]
        # Arc i (8 segments)
        for k in range(8):
            ang = a1 + da * (k / 8.0)
            pts_m.append(Vector((center.x + rad * math.cos(ang), center.y + rad * math.sin(ang))))
        # Straight side from t2 of arc i to t1 of arc (i+1)%3 (8 segments)
        p_start = t2
        p_end = arcs[(i + 1) % 3][4]
        for k in range(8):
            f = k / 8.0
            pts_m.append(p_start.lerp(p_end, f))

    # Convert back to (u, v)
    return [(p.x / HALF_X, p.y / 13.5) for p in pts_m]

inner_uv = build_rounded_triangle_loop(48)
N_ANG = len(inner_uv)

# Map each inner point radially from centroid (0, 0.30) to outer bay rectangle u in [-1, 1], v in [0, 1]
outer_uv = []
uc, vc = 0.0, 0.30
for (u0, v0) in inner_uv:
    du = u0 - uc
    dv = v0 - vc
    tx = ((1.0 - uc) / du) if du > 1e-6 else (((-1.0 - uc) / du) if du < -1e-6 else 1e9)
    ty = ((1.0 - vc) / dv) if dv > 1e-6 else (((0.0 - vc) / dv) if dv < -1e-6 else 1e9)
    d = min(tx, ty)
    u1 = max(-1.0, min(1.0, uc + du * d))
    v1 = max(0.0, min(1.0, vc + dv * d))
    outer_uv.append((u1, v1))

N_RAD = 5
out_rings = []
in_rings = []
for ir in range(N_RAD + 1):
    frac = ir / N_RAD
    o_ring, i_ring = [], []
    for ia in range(N_ANG):
        u0, v0 = inner_uv[ia]
        u1, v1 = outer_uv[ia]
        u = u0 + (u1 - u0) * frac
        v = v0 + (v1 - v0) * frac
        p, nrm = surf_pt(u, v)
        th = THICK * (0.76 + 0.24 * math.sin(max(0.05, min(0.95, v)) * math.pi))
        po = p + nrm * (th * 0.5)
        pi = p - nrm * (th * 0.5)
        o_ring.append(bm.verts.new(to_bl(po.x, po.y, po.z)))
        i_ring.append(bm.verts.new(to_bl(pi.x, pi.y, pi.z)))
    out_rings.append(o_ring)
    in_rings.append(i_ring)

for ir in range(N_RAD):
    for ia in range(N_ANG):
        ian = (ia + 1) % N_ANG
        bm.faces.new((out_rings[ir][ia], out_rings[ir+1][ia], out_rings[ir+1][ian], out_rings[ir][ian]))
        bm.faces.new((in_rings[ir][ia], in_rings[ir][ian], in_rings[ir+1][ian], in_rings[ir+1][ia]))

# Smooth 4-step rounded reveal lip around the crisp rounded-triangle opening (ref_09!)
N_BEV = 4
bev_rings = [out_rings[0]]
pc_3d, _ = surf_pt(0.0, 0.26)
pc_bl = to_bl(pc_3d.x, pc_3d.y, pc_3d.z)
for ib in range(1, N_BEV):
    ang_b = (ib / N_BEV) * math.pi
    ring = []
    for ia in range(N_ANG):
        p_out = out_rings[0][ia].co
        p_in = in_rings[0][ia].co
        mid = (p_out + p_in) * 0.5
        half_vec = (p_out - p_in) * 0.5
        to_c = (pc_bl - mid)
        if to_c.length > 1e-4:
            to_c.normalize()
        pt = mid + half_vec * math.cos(ang_b) + to_c * (0.08 * math.sin(ang_b))
        ring.append(bm.verts.new(pt))
    bev_rings.append(ring)
bev_rings.append(in_rings[0])

for ib in range(N_BEV):
    for ia in range(N_ANG):
        ian = (ia + 1) % N_ANG
        bm.faces.new((bev_rings[ib][ia], bev_rings[ib][ian], bev_rings[ib+1][ian], bev_rings[ib+1][ia]))

# Close outer rectangle rim cleanly
for ia in range(N_ANG):
    ian = (ia + 1) % N_ANG
    bm.faces.new((out_rings[N_RAD][ia], in_rings[N_RAD][ia], in_rings[N_RAD][ian], out_rings[N_RAD][ian]))

# Sleek rounded aluminum roof coping bullnose tube along top edge (v=1, z=-12.6, y=10.6)
R_TUBE = 0.34
NT = 10
tube_l, tube_r = [], []
for k in range(NT):
    ang = (2.0 * math.pi * k) / NT
    ty = SHELL_H + R_TUBE * math.sin(ang)
    tz = -SHELL_D + R_TUBE * math.cos(ang)
    tube_l.append(bm.verts.new(to_bl(-HALF_X, ty, tz)))
    tube_r.append(bm.verts.new(to_bl(HALF_X, ty, tz)))
for k in range(NT):
    kn = (k + 1) % NT
    bm.faces.new((tube_l[k], tube_r[k], tube_r[kn], tube_l[kn]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("KTCTFacadeRibBay")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("KTCTFacadeRibBay", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(40.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "ktctFacadeRibBay",
    sys.argv[sys.argv.index("--") + 1],
    "Kai Tak Cruise Terminal 11.3m curved silver promenade bay with rounded-triangle cutout (Blender 5.2.6, 0.1 mm units).",
)
