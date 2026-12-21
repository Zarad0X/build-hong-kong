"""Blender 5.2.6 LTS recipe: Langham Place Office Tower ribbed glass-hat dome crown.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/tower_crown.py -- src/landmarks/langham-place/close/tower-crown.js

Local origin: center of SE highest tower drum at base of glass dome (Three.js: x=-35.30, y=245.0, z=53.59).
Blender Z-up -> Three.js Y-up (X, Z, -Y). Metres.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_ring(r_in, r_out, z0, z1, segs=40, bevel=0.04):
    """Add a beveled circular louver / collar ring."""
    # Profile in (r, z) CCW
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
        rings.append([bm.verts.new((r * ca, r * sa, z)) for (r, z) in prof])
    for s in range(segs):
        s2 = (s + 1) % segs
        for j in range(n_p):
            j2 = (j + 1) % n_p
            bm.faces.new((rings[s][j], rings[s2][j], rings[s2][j2], rings[s][j2]))


def add_rib(angle, r_base, h_dome, segs=12, half_w=0.14, depth=0.34, phi_start=0.0, phi_end=math.pi * 0.43):
    """Add a radial structural meridian rib hugging the oblate glass dome."""
    ca, sa = math.cos(angle), math.sin(angle)
    tx, ty = -sa, ca  # tangent
    frames = []
    for i in range(segs + 1):
        t = i / segs
        phi = phi_start + (phi_end - phi_start) * t
        r = r_base * math.cos(phi)
        z = h_dome * math.sin(phi)
        # Outward normal of oblate dome
        nr = math.cos(phi) / r_base
        nz = math.sin(phi) / h_dome
        nlen = math.hypot(nr, nz)
        nr /= nlen
        nz /= nlen
        # 4 corners of rib cross section
        c0 = Vector((r * ca, r * sa, z))
        out = Vector((nr * ca, nr * sa, nz)) * depth
        side = Vector((tx, ty, 0.0)) * half_w
        v0 = bm.verts.new(c0 - side)
        v1 = bm.verts.new(c0 + side)
        v2 = bm.verts.new(c0 + side + out)
        v3 = bm.verts.new(c0 - side + out)
        frames.append((v0, v1, v2, v3))
    for i in range(segs):
        f0, f1 = frames[i], frames[i + 1]
        for j in range(4):
            j2 = (j + 1) % 4
            bm.faces.new((f0[j], f0[j2], f1[j2], f1[j]))
    bm.faces.new((frames[0][3], frames[0][2], frames[0][1], frames[0][0]))
    bm.faces.new(frames[-1])


def add_cylinder_part(r0, r1, z0, z1, segs=16):
    bot = [bm.verts.new((r0 * math.cos(2 * math.pi * i / segs), r0 * math.sin(2 * math.pi * i / segs), z0)) for i in range(segs)]
    top = [bm.verts.new((r1 * math.cos(2 * math.pi * i / segs), r1 * math.sin(2 * math.pi * i / segs), z1)) for i in range(segs)]
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((bot[i], bot[j], top[j], top[i]))
    bm.faces.new(list(reversed(bot)))
    bm.faces.new(top)


R_DOME = 10.88
H_DOME = 9.70

# 1. Sculpted base cornice & stepped parapet rim at dome transition (z = -0.85..+0.45 m)
add_ring(R_DOME - 0.55, R_DOME + 0.36, -0.85, -0.20, segs=40, bevel=0.06)
add_ring(R_DOME - 0.45, R_DOME + 0.24, -0.15, 0.42, segs=40, bevel=0.05)

# 2. Twelve sculpted horizontal metallic/glass louver fins wrapping the dome (matches Langham.jpg dusk photo!)
for k in range(12):
    phi = (k + 0.65) / 13.0 * (math.pi * 0.455)
    r_here = R_DOME * math.cos(phi)
    z_here = H_DOME * math.sin(phi) + 0.20
    fin_proj = 0.34 if k % 3 == 0 else 0.24
    fin_h = 0.20 if k % 3 == 0 else 0.14
    add_ring(r_here - 0.22, r_here + fin_proj, z_here - fin_h * 0.5, z_here + fin_h * 0.5, segs=36, bevel=0.025)

# 3. Sixteen radial meridian ribs (visible in LandsD orthophoto!)
for i in range(16):
    ang = 2.0 * math.pi * i / 16.0
    add_rib(ang, R_DOME - 0.02, H_DOME, segs=10, half_w=0.14 if i % 2 == 0 else 0.09, depth=0.32, phi_start=0.02, phi_end=math.pi * 0.435)

# 4. Upper oculus ring & lantern cap at dome apex (visible in LandsD orthophoto!)
r_oc = R_DOME * math.cos(math.pi * 0.435)
z_oc = H_DOME * math.sin(math.pi * 0.435) + 0.15
add_ring(r_oc - 0.35, r_oc + 0.28, z_oc - 0.22, z_oc + 0.22, segs=28, bevel=0.04)
# Inner 8 radial spokes meeting central apex hub
for i in range(8):
    ang = 2.0 * math.pi * i / 8.0
    add_rib(ang, R_DOME - 0.04, H_DOME + 0.08, segs=4, half_w=0.11, depth=0.22, phi_start=math.pi * 0.43, phi_end=math.pi * 0.495)

# Central apex hub & lightning finial spire (reaches +11.6 m -> 256.6 m absolute)
add_cylinder_part(0.85, 0.55, H_DOME - 0.10, H_DOME + 0.42, segs=16)
add_cylinder_part(0.18, 0.03, H_DOME + 0.40, H_DOME + 1.95, segs=10)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("LanghamTowerCrown")
bm.to_mesh(mesh)
bm.free()

# Edge split for crisp louver & rib shading without bloating smooth rings
obj = bpy.data.objects.new("TowerCrown", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(48.0)
deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpTowerCrown",
    out_path,
    "Langham Place Office Tower ribbed glass-hat dome crown (Blender 5.2.6 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
