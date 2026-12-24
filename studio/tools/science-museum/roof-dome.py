"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/roof-dome.py -- src/landmarks/science-museum/close/roof-dome.js
Hemispherical / oculus rooftop tower of the Hong Kong Science Museum.
Local metres: origin at roof deck center (Y=0 in Three.js), Z up in Blender.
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

# Compound hemispherical/ogive dome with stepped base curb, upper oculus collar
# and recessed skylight rim (matching LandsD orthophoto and museum emblem geometry).
profile = [
    (5.22, 0.00),
    (5.22, 0.45),
    (5.08, 0.50),
    (5.05, 0.80),
]

# Smooth compound dome arc from z=0.80 (R=5.05) up to oculus rim at z=5.55 (R=2.25)
arc_steps = 16
for s in range(1, arc_steps + 1):
    t = s / arc_steps
    # Flattened dome curvature blending cylindrical flare into hemispherical top
    theta = t * (math.pi * 0.43)
    r = 2.24 + (5.05 - 2.24) * math.cos(theta) ** 0.88
    z = 0.80 + 4.75 * math.sin(theta) ** 0.92
    profile.append((r, z))

# Raised oculus skylight ring curb & recessed dark glazed bowl lip
profile.extend([
    (2.34, 5.58),
    (2.34, 5.92),
    (2.16, 6.02),
    (1.94, 6.02),
    (1.88, 5.72),
    (1.88, 5.35),
    (0.00, 5.35),
])

segs = 48
bm = bmesh.new()
rings = []
for r, z in profile:
    if r == 0.0:
        rings.append([bm.verts.new((0.0, 0.0, z))])
    else:
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
        rings.append(ring)

bm.faces.new(list(reversed(rings[0])))

for k in range(len(rings) - 1):
    a_ring = rings[k]
    b_ring = rings[k + 1]
    if len(b_ring) == 1:
        tip = b_ring[0]
        for i in range(segs):
            bm.faces.new((a_ring[i], a_ring[(i + 1) % segs], tip))
    else:
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((a_ring[i], a_ring[j], b_ring[j], b_ring[i]))

# Add 12 subtle radial structural ribs hugging the dome shell for crisp aerial & close detail
rib_count = 12
rib_hw = 0.065
for m in range(rib_count):
    ang = 2.0 * math.pi * m / rib_count
    ca, sa = math.cos(ang), math.sin(ang)
    tx, ty = -sa, ca
    prev_quad = None
    for s in range(0, arc_steps + 1):
        t = s / arc_steps
        theta = t * (math.pi * 0.43)
        r_in = 2.24 + (5.05 - 2.24) * math.cos(theta) ** 0.88 - 0.02
        r_out = r_in + 0.12
        z = 0.80 + 4.75 * math.sin(theta) ** 0.92
        q = [
            bm.verts.new((r_in * ca - rib_hw * tx, r_in * sa - rib_hw * ty, z)),
            bm.verts.new((r_out * ca - rib_hw * tx, r_out * sa - rib_hw * ty, z)),
            bm.verts.new((r_out * ca + rib_hw * tx, r_out * sa + rib_hw * ty, z)),
            bm.verts.new((r_in * ca + rib_hw * tx, r_in * sa + rib_hw * ty, z)),
        ]
        if prev_quad is not None:
            for e in range(4):
                en = (e + 1) % 4
                bm.faces.new((prev_quad[e], prev_quad[en], q[en], q[e]))
        else:
            bm.faces.new(list(reversed(q)))
        prev_quad = q
    bm.faces.new(prev_quad)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ScienceRoofDome")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ScienceRoofDome", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.use_edge_angle = True
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "makeScienceRoofDome",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong Science Museum hemispherical oculus roof tower, Blender 5.2, 0.1 mm units.",
    stable=True,
)
