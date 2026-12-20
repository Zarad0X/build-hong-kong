"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkia/vault_rib.py -- src/landmarks/hkia/close/vault-rib.js
Sculpted 36m-span interior barrel-vault steel diagrid arch truss & suspended double-wing daylight reflector baffle
(Foster + Partners / Ove Arup & Partners, verified from ref_09/10/11/16).
Three.js output coordinates: X across 36m span [-18..+18], Y up from valley base [0..~6.2], Z along vault [-9..+9] (18m bay).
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

SPAN_HALF = 18.0
R_VAULT = 30.0
Y_OFFSET = 24.0
BAY_HALF = 9.0  # 18m module along Z

def arch_y(u):
    uc = max(-SPAN_HALF, min(SPAN_HALF, u))
    return math.sqrt(max(0.0, R_VAULT * R_VAULT - uc * uc)) - Y_OFFSET

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

def add_strut(p0, p1, rad=0.14, segs=6):
    d = p1 - p0
    L = d.length
    if L < 0.08:
        return
    d.normalize()
    ref = Vector((0, 0, 1)) if abs(d.z) < 0.9 else Vector((1, 0, 0))
    u = d.cross(ref).normalized()
    v = d.cross(u).normalized()
    r0, r1 = [], []
    for i in range(segs):
        a = (2.0 * math.pi * i) / segs
        off = (u * math.cos(a) + v * math.sin(a)) * rad
        r0.append(bm.verts.new(p0 + off))
        r1.append(bm.verts.new(p1 + off))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

# 1. Curved main tubular steel tie-arch rib (visible spanning across vault interior in ref_10.jpg & ref_16.jpg!)
N_ARC = 18
for i in range(N_ARC):
    u0 = -SPAN_HALF + (2.0 * SPAN_HALF) * (i / N_ARC)
    u1 = -SPAN_HALF + (2.0 * SPAN_HALF) * ((i + 1) / N_ARC)
    # Upper curved steel arch chord seated right beneath roof soffit
    add_strut(to_bl(u0, arch_y(u0) - 0.16, 0.0), to_bl(u1, arch_y(u1) - 0.16, 0.0), 0.17, 6)
    # Slender horizontal/curved lower tie chord spanning between column haunches (visible in ref_10.jpg!)
    y_tie0 = 0.25 + 1.35 * (1.0 - (u0 / SPAN_HALF) ** 2)
    y_tie1 = 0.25 + 1.35 * (1.0 - (u1 / SPAN_HALF) ** 2)
    if i >= 1 and i < N_ARC - 1:
        add_strut(to_bl(u0, y_tie0, 0.0), to_bl(u1, y_tie1, 0.0), 0.085, 6)

# 2. Diagonal steel lattice diagrid ribs across the 18m x 36m bay (equilateral triangular ceiling web)
u_nodes = [-18.0, -12.0, -6.0, 0.0, 6.0, 12.0, 18.0]
for iu in range(len(u_nodes) - 1):
    u0, u1 = u_nodes[iu], u_nodes[iu + 1]
    um = (u0 + u1) * 0.5
    p_a0 = to_bl(u0, arch_y(u0) - 0.12, -BAY_HALF)
    p_a1 = to_bl(u1, arch_y(u1) - 0.12, -BAY_HALF)
    p_m  = to_bl(um, arch_y(um) - 0.12, 0.0)
    p_b0 = to_bl(u0, arch_y(u0) - 0.12,  BAY_HALF)
    p_b1 = to_bl(u1, arch_y(u1) - 0.12,  BAY_HALF)
    # Diamond / triangular diagrid ribs
    add_strut(p_a0, p_m, 0.11, 5)
    add_strut(p_a1, p_m, 0.11, 5)
    add_strut(p_b0, p_m, 0.11, 5)
    add_strut(p_b1, p_m, 0.11, 5)

# Longitudinal valley gutter chords at u = +-18m
for s in (-1.0, 1.0):
    add_strut(to_bl(s * SPAN_HALF, -0.18, -BAY_HALF), to_bl(s * SPAN_HALF, -0.18, BAY_HALF), 0.22, 6)

# Vertical suspender rods connecting tie chord to upper arch at u = +-12, +-6
for u in (-12.0, -6.0, 6.0, 12.0):
    yt = 0.25 + 1.35 * (1.0 - (u / SPAN_HALF) ** 2)
    add_strut(to_bl(u, yt, 0.0), to_bl(u, arch_y(u) - 0.18, 0.0), 0.065, 5)

# 3. Sculpted suspended double-wing curved aluminum daylight reflector baffle (ref_10.jpg, ref_11.jpg!)
# Runs the full 18m length beneath the central skylight spine with folded triangular faceted underside
N_BAFF = 6
for side_s in (-1.0, 1.0):
    for iz in range(N_BAFF):
        z0 = -BAY_HALF + (2.0 * BAY_HALF) * (iz / N_BAFF)
        z1 = -BAY_HALF + (2.0 * BAY_HALF) * ((iz + 1) / N_BAFF)
        zm = (z0 + z1) * 0.5
        # Sculpted faceted wing extending from u = +-0.32m out to u = +-2.85m
        u_in = side_s * 0.32
        u_mid = side_s * 1.45
        u_out = side_s * 2.85
        y_in = arch_y(0.0) - 1.18
        y_mid = arch_y(u_mid) - 0.88
        y_out = arch_y(u_out) - 0.52
        # Build top and bottom faceted plates (0.10m thick)
        for sign_t, dy in ((1, 0.05), (-1, -0.05)):
            va = bm.verts.new(to_bl(u_in,  y_in  + dy, z0))
            vb = bm.verts.new(to_bl(u_out, y_out + dy, z0))
            vc = bm.verts.new(to_bl(u_out, y_out + dy, z1))
            vd = bm.verts.new(to_bl(u_in,  y_in  + dy, z1))
            vm = bm.verts.new(to_bl(u_mid, y_mid + dy - 0.08, zm))
            tris = [(va, vb, vm), (vb, vc, vm), (vc, vd, vm), (vd, va, vm)]
            for t0, t1, t2 in tris:
                if (side_s > 0) == (sign_t > 0):
                    bm.faces.new((t0, t1, t2))
                else:
                    bm.faces.new((t2, t1, t0))
        # Outer sharp wingtip edge strip
        e0 = bm.verts.new(to_bl(u_out, y_out + 0.05, z0))
        e1 = bm.verts.new(to_bl(u_out, y_out - 0.05, z0))
        e2 = bm.verts.new(to_bl(u_out, y_out - 0.05, z1))
        e3 = bm.verts.new(to_bl(u_out, y_out + 0.05, z1))
        if side_s > 0:
            bm.faces.new((e0, e1, e2, e3))
        else:
            bm.faces.new((e3, e2, e1, e0))

    # Hanger struts suspending baffle from skylight edges
    for zh in (-6.0, 0.0, 6.0):
        add_strut(
            to_bl(side_s * 2.4, arch_y(2.4) - 0.15, zh),
            to_bl(side_s * 1.8, arch_y(1.8) - 0.80, zh),
            0.055, 5
        )

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKIAVaultRib")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKIAVaultRib", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "hkiaVaultRib",
    sys.argv[sys.argv.index("--") + 1],
    "HKIA Terminal 1 36m barrel-vault diagrid arch rib and suspended skylight reflector baffle (Blender 5.2.6, 0.1 mm units).",
)
