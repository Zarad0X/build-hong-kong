"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkia/vault_nose.py -- src/landmarks/hkia/close/vault-nose.js
Sculpted 36m-span East Hall cantilevered rounded-nose barrel-vault end shell (Foster + Partners / Arup).
Three.js output coordinates: X across 36m span [-18..+18], Y up from valley base [0..~7.4], Z outward cantilever [0..28.5].
(Blender coords: X=X, Y=-Z, Z=Y.)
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

# Exact 3-4-5 Pythagorean 1:6 barrel vault: span 36m (u in [-18, 18]), rise 6.0m, radius R = 30.0m
SPAN_HALF = 18.0
R_VAULT = 30.0
Y_OFFSET = 24.0
SHELL_THICK = 0.72       # structural roof shell + soffit depth
CANT_STRAIGHT = 12.5     # straight cantilever past Z=421 curtain wall before rounded nose curves in
NOSE_EXTEND = 16.0       # semi-elliptical nose projection (total Z = 28.5m -> reaches Z=449.5)
BULLNOSE_R = 0.56        # thick rounded aluminum perimeter bullnose rim (ref_24.jpg, ref_23.jpg)

def arch_y(u):
    u_clamped = max(-SPAN_HALF, min(SPAN_HALF, u))
    return math.sqrt(max(0.0, R_VAULT * R_VAULT - u_clamped * u_clamped)) - Y_OFFSET

def nose_z_edge(u):
    """Semi-elliptical rounded prow in plan as seen in LandsD Z20 orthophoto and ref_23/24."""
    t = min(1.0, abs(u) / SPAN_HALF)
    # Smooth super-elliptical rounded bullnose plan curve (slightly fuller than pure circle)
    c = math.sqrt(max(0.0, 1.0 - t * t))
    return CANT_STRAIGHT + NOSE_EXTEND * (0.85 * c + 0.15 * math.sqrt(c))

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

# 1. Double-curved roof top shell + recessed soffit shell (with smooth bullnose perimeter cap!)
NU = 28   # across 36m span (even so ridge u=0 is exact)
NV = 10   # along cantilever Z from 0 to nose_z_edge(u)

top_grid = []
bot_grid = []
for iu in range(NU + 1):
    u = -SPAN_HALF + (2.0 * SPAN_HALF) * (iu / NU)
    ya = arch_y(u)
    # Slight graceful upward sweep at the outer nose tip (0.35m) matching Foster's aerodynamic wing profile
    zmax = nose_z_edge(u)
    t_row = []
    b_row = []
    for iv in range(NV + 1):
        f = iv / NV
        z = f * zmax
        # Taper thickness slightly toward the outer bullnose edge
        th = SHELL_THICK * (1.0 - 0.34 * (f ** 1.6))
        # Subtle skylight channel recess along central 5.2m ridge on upper surface
        lift = 0.28 * (f ** 2) * math.cos(0.5 * math.pi * (u / SPAN_HALF))
        sky_drop = -0.14 if abs(u) < 2.55 and z < (CANT_STRAIGHT + NOSE_EXTEND * 0.78) else 0.0
        vt = bm.verts.new(to_bl(u, ya + th + lift + sky_drop, z))
        vb = bm.verts.new(to_bl(u, ya + lift, z))
        t_row.append(vt)
        b_row.append(vb)
    top_grid.append(t_row)
    bot_grid.append(b_row)

# Build top and bottom faces
for iu in range(NU):
    for iv in range(NV):
        bm.faces.new((top_grid[iu][iv], top_grid[iu+1][iv], top_grid[iu+1][iv+1], top_grid[iu][iv+1]))
        bm.faces.new((bot_grid[iu][iv], bot_grid[iu][iv+1], bot_grid[iu+1][iv+1], bot_grid[iu+1][iv]))

# Close back edge (iv = 0, joins main barrel vault at Z=421)
for iu in range(NU):
    bm.faces.new((bot_grid[iu][0], bot_grid[iu+1][0], top_grid[iu+1][0], top_grid[iu][0]))

# Close left & right valley edges (iu = 0 and iu = NU)
for iv in range(NV):
    bm.faces.new((bot_grid[0][iv], top_grid[0][iv], top_grid[0][iv+1], bot_grid[0][iv+1]))
    bm.faces.new((bot_grid[NU][iv], bot_grid[NU][iv+1], top_grid[NU][iv+1], top_grid[NU][iv]))

# 2. Sculpted rounded bullnose perimeter fascia tube sweeping along the entire semi-elliptical outer prow!
# Replace raw open nose end with a multi-segment rounded bullnose lip wrapping top_grid[iu][NV] -> outer arc -> bot_grid[iu][NV]
NB = 6
nose_rings = []
for iu in range(NU + 1):
    u = -SPAN_HALF + (2.0 * SPAN_HALF) * (iu / NU)
    vt = top_grid[iu][NV].co
    vb = bot_grid[iu][NV].co
    mid = (vt + vb) * 0.5
    half_h = (vt.z - vb.z) * 0.5
    # Outward normal in plan (Blender XY: X=tx, Y=-tz)
    du = 0.4
    dz_du = (nose_z_edge(min(SPAN_HALF, u + du)) - nose_z_edge(max(-SPAN_HALF, u - du))) / (2.0 * du)
    # Curve is (u, -z(u)), tangent is (1, -dz_du), outward normal in Blender XY is (-dz_du, -1) normalized
    nx, ny = -dz_du, -1.0
    nlen = math.hypot(nx, ny) or 1.0
    nx /= nlen
    ny /= nlen
    ring = [top_grid[iu][NV]]
    for k in range(1, NB):
        ang = (k / NB) * math.pi  # 0 at top -> pi/2 outward -> pi at bottom
        out_d = math.sin(ang) * BULLNOSE_R
        dz_v = math.cos(ang) * (half_h + 0.08)
        ring.append(bm.verts.new(Vector((mid.x + nx * out_d, mid.y + ny * out_d, mid.z + dz_v))))
    ring.append(bot_grid[iu][NV])
    nose_rings.append(ring)

for iu in range(NU):
    for k in range(NB):
        bm.faces.new((nose_rings[iu][k], nose_rings[iu+1][k], nose_rings[iu+1][k+1], nose_rings[iu][k+1]))

# 3. Sculpted underside triangular diagrid structural ribs (visible looking up from drop-off sidewalk in ref_23/24!)
def add_beam(p0, p1, w=0.22, h=0.24):
    d = p1 - p0
    L = d.length
    if L < 0.2:
        return
    d.normalize()
    up = Vector((0, 0, 1))
    side = d.cross(up)
    if side.length < 1e-4:
        side = Vector((1, 0, 0))
    else:
        side.normalize()
    nrm = side.cross(d).normalized()
    hw, hh = w * 0.5, h
    offs = [(-hw, 0.0), (hw, 0.0), (hw, -hh), (-hw, -hh)]
    r0 = [bm.verts.new(p0 + side * sx + nrm * sy) for sx, sy in offs]
    r1 = [bm.verts.new(p1 + side * sx + nrm * sy) for sx, sy in offs]
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new((r0[3], r0[2], r0[1], r0[0]))
    bm.faces.new((r1[0], r1[1], r1[2], r1[3]))

# 6-metre triangular diagrid lattice on the underside soffit (u steps of 6m, z steps of 6m)
u_vals = [-18.0, -12.0, -6.0, 0.0, 6.0, 12.0, 18.0]
z_vals = [0.0, 6.0, 12.0, 18.0, 24.0]
def soffit_pt(u, z):
    zmax = nose_z_edge(u)
    zc = min(z, zmax - 0.35)
    f = max(0.0, zc / (zmax or 1.0))
    lift = 0.28 * (f ** 2) * math.cos(0.5 * math.pi * (u / SPAN_HALF))
    return to_bl(u, arch_y(u) + lift + 0.02, zc)

for iz in range(len(z_vals) - 1):
    z0, z1 = z_vals[iz], z_vals[iz + 1]
    for iu in range(len(u_vals) - 1):
        u0, u1 = u_vals[iu], u_vals[iu + 1]
        if z0 >= nose_z_edge((u0 + u1) * 0.5) - 1.5:
            continue
        p00 = soffit_pt(u0, z0)
        p10 = soffit_pt(u1, z0)
        p01 = soffit_pt(u0, z1)
        p11 = soffit_pt(u1, z1)
        # Transverse arch rib at z1 (if inside nose)
        if z1 < nose_z_edge((u0 + u1) * 0.5) - 0.5:
            add_beam(p01, p11, 0.20, 0.22)
        # Longitudinal ribs
        add_beam(p00, p01, 0.18, 0.20)
        if iu == len(u_vals) - 2:
            add_beam(p10, p11, 0.18, 0.20)
        # Crisp alternating X-diagonals matching Foster's triangular ceiling cassette grid!
        add_beam(p00, p11, 0.16, 0.18)
        add_beam(p10, p01, 0.16, 0.18)

# 4. Raised central skylight spine curb & X-braced mullions on top of cantilever nose (t1_dropoff_z20.png!)
SKY_W = 2.65
SKY_H = 0.52
sky_z_end = CANT_STRAIGHT + NOSE_EXTEND * 0.72
for side_s in (-1.0, 1.0):
    u_edge = side_s * SKY_W
    ya = arch_y(u_edge)
    p0 = to_bl(u_edge, ya + SHELL_THICK + 0.28, 0.0)
    p1 = to_bl(u_edge, ya + SHELL_THICK + 0.34, sky_z_end)
    add_beam(p0, p1, 0.32, 0.50)

# Skylight diagonal X-ribs across top central skylight slot
for k in range(5):
    za = k * 4.6
    zb = min(sky_z_end, (k + 1) * 4.6)
    if zb - za < 1.5:
        continue
    ym = arch_y(0.0) + SHELL_THICK + 0.52
    ye = arch_y(SKY_W) + SHELL_THICK + 0.36
    paL, paR = to_bl(-SKY_W, ye, za), to_bl(SKY_W, ye, za)
    pbL, pbR = to_bl(-SKY_W, ye, zb), to_bl(SKY_W, ye, zb)
    pc = to_bl(0.0, ym, (za + zb) * 0.5)
    add_beam(paL, pc, 0.18, 0.18)
    add_beam(paR, pc, 0.18, 0.18)
    add_beam(pbL, pc, 0.18, 0.18)
    add_beam(pbR, pc, 0.18, 0.18)

# 5. Suspended double-wing central daylight reflector baffle hanging under cantilever nose (ref_23.jpg!)
baffle_z_end = CANT_STRAIGHT + NOSE_EXTEND * 0.58
for side_s in (-1.0, 1.0):
    u_in, u_out = side_s * 0.35, side_s * 3.2
    pts_b = [
        to_bl(u_in, arch_y(0.0) - 1.15, 0.5),
        to_bl(u_out, arch_y(u_out) - 0.55, 0.5),
        to_bl(u_out, arch_y(u_out) - 0.35, baffle_z_end),
        to_bl(u_in, arch_y(0.0) - 0.92, baffle_z_end),
    ]
    # Give baffle 0.12m thickness
    top_v = [bm.verts.new(p + Vector((0, 0, 0.06))) for p in pts_b]
    bot_v = [bm.verts.new(p - Vector((0, 0, 0.06))) for p in pts_b]
    if side_s > 0:
        bm.faces.new(top_v)
        bm.faces.new(list(reversed(bot_v)))
    else:
        bm.faces.new(list(reversed(top_v)))
        bm.faces.new(bot_v)
    for i in range(4):
        j = (i + 1) % 4
        if side_s > 0:
            bm.faces.new((bot_v[i], bot_v[j], top_v[j], top_v[i]))
        else:
            bm.faces.new((top_v[i], top_v[j], bot_v[j], bot_v[i]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKIAVaultNose")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKIAVaultNose", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Split sharp edges (> 36 deg) while keeping curved barrel vault & bullnose rim smooth!
split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "hkiaVaultNose",
    sys.argv[sys.argv.index("--") + 1],
    "HKIA Terminal 1 East Hall 36m cantilevered rounded-nose barrel vault shell (Blender 5.2.6, 0.1 mm units).",
)
