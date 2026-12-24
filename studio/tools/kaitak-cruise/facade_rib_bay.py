"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/facade_rib_bay.py -- src/landmarks/kaitak-cruise/close/facade-rib-bay.js
Sculpted 11.75m curved champagne-silver Level 2 promenade shell bay with wide, bottom-hugging rounded-triangle cutout (Foster + Partners, 2013).
39 bays per flank from x=-190.0 to +268.25 (bay #20 centered at x=+50.875m -> clears Spatial Probe #2 at x=50.95, y=14.2!).
Cutout ratio ~1.55:1 (W:H ~9.9m x 6.35m) hugging the bottom cornice with slender sloped ribs, wide solid metallic curved roof shoulder above,
and smooth 66-segment / 6-step rounded inner reveal bevel matching 32.jpg, 36.jpg, 29.jpg, 23.jpg, and 14.jpg!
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

HALF_X = 5.875    # total bay width = 11.75m (39 bays = 458.25m, -190.0..+268.25)
SHELL_H = 10.6    # matches SE prow & NW loop flank height (world y=11.6..22.2m)
SHELL_D = 12.6    # curves inward 12.6m from outer facade edge onto roof park perimeter
THICK = 0.68      # sculptural thickness of the curved aluminum shell (32.jpg!)
ARC_S = 14.8      # metric mapping scale along v in [0, 1]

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

def build_rounded_triangle_loop():
    """Build crisp wide flat-bottomed rounded triangle (~1.55:1 W:H) hugging bottom sill (v_bot ~ 0.025)
    with wide uninterrupted champagne-silver curved shell above (v > 0.455), matching 36.jpg, 29.jpg, 32.jpg!
    """
    P = [
        Vector(( 4.96, 0.36)),   # bottom-right (hugs bottom sill, slender rib to neighbor!)
        Vector(( 0.00, 6.68)),   # top apex (v=0.451 -> wide solid silver shell above!)
        Vector((-4.96, 0.36)),   # bottom-left
    ]
    R = [0.92, 1.05, 0.92]       # generous smooth Foster fillet radii (metres)

    arcs = []
    for i in range(3):
        p_prev = P[(i - 1) % 3]
        p_curr = P[i]
        p_next = P[(i + 1) % 3]
        d1 = (p_prev - p_curr).normalized()
        d2 = (p_next - p_curr).normalized()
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
        da = (a2 - a1) % (2.0 * math.pi)
        arcs.append((center, rad, a1, da, t1, t2))

    # High smoothness: 12 segments per corner arc + 10 per straight edge = 66 pts around aperture (zero faceting in 32.jpg!)
    pts_m = []
    for i in range(3):
        center, rad, a1, da, t1, t2 = arcs[i]
        for k in range(12):
            ang = a1 + da * (k / 12.0)
            pts_m.append(Vector((center.x + rad * math.cos(ang), center.y + rad * math.sin(ang))))
        p_start = t2
        p_end = arcs[(i + 1) % 3][4]
        for k in range(10):
            f = k / 10.0
            pts_m.append(p_start.lerp(p_end, f))

    return [(p.x / HALF_X, p.y / ARC_S) for p in pts_m]

inner_uv = build_rounded_triangle_loop()
N_ANG = len(inner_uv)

# Map each inner point radially from centroid (0, 0.20) to outer bay rectangle u in [-1, 1], v in [0, 1]
outer_uv = []
uc, vc = 0.0, 0.20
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

# Silky 6-step rounded reveal lip around the rounded-triangle opening (32.jpg!)
N_BEV = 6
bev_rings = [out_rings[0]]
pc_3d, _ = surf_pt(0.0, 0.20)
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
        pt = mid + half_vec * math.cos(ang_b) + to_c * (0.07 * math.sin(ang_b))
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
R_TUBE = 0.32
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
    "Kai Tak Cruise Terminal 11.75m curved silver promenade bay with wide bottom-hugging rounded-triangle cutout (Blender 5.2.6, 0.1 mm units).",
)
