"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tsz-shan/tower-finial.py -- src/landmarks/tsz-shan/close/tower-finial.js
Tang ceramic/stone lotus-stupa roof finial (寶頂) crowning the Bell Tower & Drum Tower pyramidal roofs.
Reference: Wikimedia Commons lower_23.jpg, upper_25.jpg, lower_04.jpg.
Height = 1.48 m above pyramidal roof apex; origin at apex centre, Z up.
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


# 1. Square stepped roof saddle (露盤, z = 0.0 .. 0.34 m)
sq_rings = []
for z, hw in [(0.00, 0.56), (0.14, 0.52), (0.18, 0.44), (0.34, 0.42)]:
    sq_rings.append([
        Vector((-hw, -hw, z)), Vector((hw, -hw, z)),
        Vector((hw, hw, z)), Vector((-hw, hw, z)),
    ])
add_loft(sq_rings)

# 2. Turned lotus cushion + ringed stupa collar + upturned lotus cup + spherical jewel (寶珠, z = 0.32 .. 1.48 m)
n_seg = 20
lathe_profile = [
    (0.32, 0.42, 0.00),
    (0.42, 0.45, 0.03),  # inverted lotus petals
    (0.54, 0.36, 0.02),
    (0.62, 0.30, 0.00),
    (0.70, 0.37, 0.00),  # projecting ring moulding
    (0.78, 0.27, 0.00),  # waisted neck
    (0.86, 0.34, 0.02),  # upturned lotus cup
    (0.95, 0.26, 0.00),
    (1.04, 0.32, 0.00),  # spherical baozhu jewel
    (1.16, 0.34, 0.00),
    (1.28, 0.28, 0.00),
    (1.38, 0.16, 0.00),
    (1.45, 0.06, 0.00),
    (1.48, 0.01, 0.00),
]
rings = []
for z, r, flute in lathe_profile:
    ring = []
    for k in range(n_seg):
        a = 2 * math.pi * k / n_seg
        rr = r + flute * abs(math.cos(5.0 * a))
        ring.append(Vector((rr * math.cos(a), rr * math.sin(a), z)))
    rings.append(ring)
add_loft(rings)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.78]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("TszShanTowerFinial")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "tszShanTowerFinial", sys.argv[sys.argv.index("--") + 1],
           "Tsz Shan Monastery Bell & Drum Tower Tang stupa roof finial, Blender 5.2.6 LTS, 0.1 mm units.")
