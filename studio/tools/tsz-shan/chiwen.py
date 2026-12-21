"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tsz-shan/chiwen.py -- src/landmarks/tsz-shan/close/chiwen.js
Tsz Shan Monastery austere silver-grey ceramic Tang chiwen (鴟尾) roof ridge finial.
Reference: Wikimedia Commons upper_01.jpg, upper_12.jpg, lower_02.jpg, tingkok.jpg.
Smooth bold sweeping S-crescent owl-tail silhouette with raised rim mouldings & inward curled horn tip.
Metres, origin at base centre on ridge; +X faces inward along ridge, Z up. Unit height ~1.0 m.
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
bm = bmesh.new()


def add_loft(rings, cap_start=True, cap_end=True):
    vr = [[bm.verts.new(p) for p in ring] for ring in rings]
    n = len(rings[0])
    for i in range(len(vr) - 1):
        r0, r1 = vr[i], vr[i + 1]
        for j in range(n):
            jn = (j + 1) % n
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    if cap_start:
        bm.faces.new(list(reversed(vr[0])))
    if cap_end:
        bm.faces.new(vr[-1])


# 1. Stepped ridge saddle straddling the main ceramic roof ridge (z = 0.0 .. 0.16 m)
base_rings = []
for z, x0, x1, yw in [
    (0.00, -0.34, 0.38, 0.165),
    (0.08, -0.32, 0.35, 0.155),
    (0.16, -0.28, 0.26, 0.132),
]:
    base_rings.append([
        Vector((x0, -yw, z)), Vector((x1, -yw, z)),
        Vector((x1 + 0.02, -yw * 0.55, z)), Vector((x1 + 0.02, yw * 0.55, z)),
        Vector((x1, yw, z)), Vector((x0, yw, z)),
        Vector((x0 - 0.02, yw * 0.55, z)), Vector((x0 - 0.02, -yw * 0.55, z)),
    ])
add_loft(base_rings)

# 2. Bold sweeping Tang crescent body curving steeply upward then curling cleanly inward (+X)
steps = 22
prof_n = 14
body_rings = []
for i in range(steps + 1):
    t = i / steps
    ang = t * math.pi * 0.62
    # Outer back spine rises steeply then sweeps sharply inward toward ridge (+X)
    xb = -0.28 + 0.42 * (1.0 - math.cos(ang)) + 0.24 * (t ** 2.6)
    zb = 0.12 + 0.80 * math.sin(ang) + 0.08 * t
    # Inner concave throat sweeps smoothly inward then curls down slightly at beak tip
    xf = 0.26 * ((1.0 - t) ** 1.8) - 0.06 * math.sin(t * math.pi * 0.90) + 0.40 * (t ** 2.2)
    zf = 0.12 + 0.58 * t + 0.22 * (t ** 2.0)
    if t > 0.82:
        u = (t - 0.82) / 0.18
        xb += 0.12 * u * u
        xf += 0.10 * u
        zb -= 0.05 * u * u
        zf -= 0.08 * u * u
    hy = 0.130 * (1.0 - 0.48 * t) + 0.012 * math.sin(t * math.pi)
    cx, cz = 0.5 * (xb + xf), 0.5 * (zb + zf)
    dx, dz = xf - xb, zf - zb
    ring = []
    for k in range(prof_n):
        a = 2.0 * math.pi * k / prof_n
        ca, sa = math.cos(a), math.sin(a)
        # Concave side cheek grooves + thickened outer & inner border rims (authentic Tsz Shan ceramic moulding)
        rim = 1.0 + 0.22 * (ca * ca) - 0.18 * (sa * sa)
        px = cx + dx * 0.5 * ca
        pz = cz + dz * 0.5 * ca
        py = hy * sa * rim
        ring.append(Vector((px, py, pz)))
    body_rings.append(ring)
add_loft(body_rings)

# 3. Continuous sculpted raised outer spine rib crest & recessed side scroll bead
rib_rings = []
for i in range(steps + 1):
    t = i / steps
    ang = t * math.pi * 0.62
    xb = -0.28 + 0.42 * (1.0 - math.cos(ang)) + 0.24 * (t ** 2.6)
    zb = 0.12 + 0.80 * math.sin(ang) + 0.08 * t
    if t > 0.82:
        u = (t - 0.82) / 0.18
        xb += 0.12 * u * u
        zb -= 0.05 * u * u
    # Tangent & outward normal
    rad = 0.044 * (1.0 - 0.35 * t)
    nx = -math.cos(ang * 0.9)
    nz = math.sin(ang * 0.9)
    cx = xb + nx * rad * 0.85
    cz = zb + nz * rad * 0.85
    ring = []
    for k in range(8):
        a = 2.0 * math.pi * k / 8
        ca, sa = math.cos(a), math.sin(a)
        ring.append(Vector((cx + nx * rad * 0.7 * ca, rad * 0.95 * sa, cz + nz * rad * 0.7 * ca)))
    rib_rings.append(ring)
add_loft(rib_rings)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.72]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("TszShanChiwen")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "tszShanChiwen", sys.argv[sys.argv.index("--") + 1],
           "Tsz Shan Monastery ceramic Tang chiwen ridge finial, Blender 5.2.6 LTS, 0.1 mm units.")
