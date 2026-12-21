import sys; sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

bpy.ops.wm.read_factory_settings(use_empty=True)
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

# Sculpted Islamic trefoil / onion-bud merlon (kangura crenellation) of Kowloon Mosque.
# Verified against close-ups 06_facade_2017.jpg & 30_zh.jpg:
#   - Repeating pitch 0.92 m, total height 1.04 m, thickness 0.22 m
#   - Base coping plinth, pinched keyhole neck creating scalloped arched voids between merlons,
#     bulbous lotus/trefoil head with sculpted side lobes & pointed finial crown,
#     beveled front/back edges catching crisp sunlight & shadow!

bm = bmesh.new()

# Right-half silhouette contour (x >= 0, z from 0 to 1.04 m)
right_contour = [
    (0.46, 0.00),
    (0.46, 0.20),
    (0.32, 0.24),
    (0.22, 0.34),  # pinched keyhole waist
    (0.21, 0.44),
    (0.31, 0.54),  # lower swell of lotus/trefoil head
    (0.36, 0.66),  # widest trefoil bulb
    (0.32, 0.78),
    (0.21, 0.88),
    (0.09, 0.96),
    (0.00, 1.04),  # crisp pointed crown tip
]

# Full closed CCW polygon in (x, z)
poly = []
for x, z in right_contour:
    poly.append((x, z))
for x, z in reversed(right_contour[:-1]):
    if x > 1e-5:
        poly.append((-x, z))

# Extrude with subtle front & back bevel chamfers for crisp architectural sunlight catch!
# 4 Y-slices: y = +0.11 (back), y = +0.08 (back shoulder), y = -0.08 (front shoulder), y = -0.11 (front face)
slices = [
    ( 0.11, 0.92),
    ( 0.08, 1.00),
    (-0.08, 1.00),
    (-0.11, 0.92),
]

cx, cz = 0.0, 0.52
rings = []
for y, sc in slices:
    ring = []
    for x, z in poly:
        # Keep bottom edge fixed at z=0 and full width at plinth base so adjacent merlons seam tightly!
        if z <= 0.21:
            px, pz = x, z
        else:
            px = cx + (x - cx) * sc
            pz = cz + (z - cz) * sc
        ring.append(bm.verts.new((px, y, pz)))
    rings.append(ring)

n = len(poly)
# Connect side strips between slices
for s in range(len(rings) - 1):
    r0, r1 = rings[s], rings[s + 1]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))

# Cap front and back faces cleanly via triangle fan to interior center point (0, y, 0.48)
back_ctr = bm.verts.new((0.0, 0.11, 0.48))
front_ctr = bm.verts.new((0.0, -0.11, 0.48))
for i in range(n):
    j = (i + 1) % n
    bm.faces.new((rings[0][j], rings[0][i], back_ctr))
    bm.faces.new((rings[-1][i], rings[-1][j], front_ctr))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(32.0)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("KowloonMosqueMerlon")
bm.to_mesh(mesh)
bm.free()

out_path = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "shots/kowloon-mosque/merlon.js"
write_mesh(
    mesh,
    "kowloonMosqueMerlon",
    out_path,
    "Kowloon Mosque sculpted Islamic trefoil/onion kangura parapet merlon (Blender 5.2.6 LTS).",
)
