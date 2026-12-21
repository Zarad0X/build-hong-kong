"""Po Lin Monastery ribbed 8-lobed lotus-bud balustrade post finial (蓮花柱頭).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/po-lin/lotus_finial.py -- src/landmarks/po-lin/close/lotus-finial.js
Local metres: origin at post-cap base (Z=0), total height 0.42 m. Matches Baluster 1.JPG.
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()

# 1. Moulded square neck collar sitting atop granite post (Z = 0.00 .. 0.045 m)
M_base = Matrix.Translation((0.0, 0.0, 0.0225)) @ Matrix.Diagonal((0.23, 0.23, 0.045, 1.0))
bmesh.ops.create_cube(bm, size=1.0, matrix=M_base)

# 2. Eight-lobed lotus calyx & pinched-waist lotus gourd bud (Z = 0.042 .. 0.42 m)
# Reference: Wikimedia Commons Baluster 1.JPG (8 vertical flutes, broad lower bulb, narrow waist, flared petal crown, dome bud)
n_lobes = 8
segs = n_lobes * 4  # 32 circumferential vertices for smooth 8-lobe scallops
# (z, base_radius, flute_amplitude, phase_shift)
levels = [
    (0.042, 0.105, 0.004, 0.0),
    (0.068, 0.128, 0.010, 0.0),       # lotus calyx collar
    (0.115, 0.126, 0.012, 0.0),       # carved calyx petal tips
    (0.132, 0.108, 0.008, 0.0),       # calyx neck groove
    (0.160, 0.130, 0.018, 0.0),       # lower gourd swell
    (0.195, 0.132, 0.020, 0.0),       # widest lower 8-lobe belly
    (0.235, 0.102, 0.015, 0.0),       # tapering toward waist
    (0.272, 0.080, 0.012, 0.0),       # pinched lotus waist
    (0.305, 0.095, 0.014, 0.0),       # flare under upper petals
    (0.328, 0.116, 0.018, 0.0),       # overhanging 8-petal upper crown
    (0.352, 0.096, 0.014, 0.0),       # crown shoulder
    (0.372, 0.072, 0.009, 0.0),       # upper dome base
    (0.398, 0.056, 0.007, 0.0),       # ribbed lotus apex
    (0.415, 0.026, 0.002, 0.0),
]

rings = []
for z, r0, amp, ph in levels:
    ring = []
    for i in range(segs):
        a = 2.0 * math.pi * i / segs
        # Scalloped absolute-sine lobe profile gives crisp inward creases and rounded lobes
        lobe = abs(math.sin(n_lobes * a * 0.5 + ph))
        r = r0 + amp * (lobe ** 0.72 - 0.5)
        ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
    rings.append(ring)

for k in range(len(rings) - 1):
    r0, r1 = rings[k], rings[k + 1]
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))

base_ctr = bm.verts.new((0.0, 0.0, 0.042))
for i in range(segs):
    j = (i + 1) % segs
    bm.faces.new((rings[0][j], rings[0][i], base_ctr))
apex = bm.verts.new((0.0, 0.0, 0.422))
for i in range(segs):
    j = (i + 1) % segs
    bm.faces.new((rings[-1][i], rings[-1][j], apex))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("PoLinLotusFinial")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("PoLinLotusFinial", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = math.radians(58.0)

deps = bpy.context.evaluated_depsgraph_get()
ev = obj.evaluated_get(deps)
out_mesh = ev.to_mesh()

write_mesh(
    out_mesh,
    "poLinLotusFinial",
    sys.argv[sys.argv.index("--") + 1],
    "Po Lin Monastery ribbed 8-lobed lotus-bud balustrade finial, Blender 5.2.6, 0.1 mm units.",
)
ev.to_mesh_clear()
