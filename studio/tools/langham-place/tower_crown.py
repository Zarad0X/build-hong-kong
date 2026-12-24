"""Blender recipe: the slatted dome on Langham Place Office Tower.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/tower_crown.py -- src/landmarks/langham-place/close/tower-crown.js

A full hemisphere of flat horizontal slats (radius 10.4 m) over a short louvred collar and a dark gap, as in the
aerial view, the harbour view and the photograph from the west (refs 22, 29, 43).
Local origin: centre of the south-east lobe at the springing line (Three.js: x=-35.30, y=244.8, z=53.59).
Blender Z-up -> Three.js Y-up (X, Z, -Y). Metres.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

R = 10.4
SLATS = 15

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def lathe(profile, segs):
    """Closed profile [(r, z)] turned about Z."""
    rings = [[bm.verts.new((r * math.cos(2 * math.pi * s / segs), r * math.sin(2 * math.pi * s / segs), z))
              for r, z in profile] for s in range(segs)]
    n = len(profile)
    for s in range(segs):
        a, b = rings[s], rings[(s + 1) % segs]
        for j in range(n):
            k = (j + 1) % n
            bm.faces.new((a[j], b[j], b[k], a[k]))


# Collar under the dome: five louvre blades between two flat rims, then the gap.
for z0, z1, r in [(-1.75, -1.45, R + 0.36), (-0.32, 0.0, R + 0.30)]:
    lathe([(r - 0.9, z0), (r - 0.05, z0), (r, z0 + 0.05), (r, z1 - 0.05), (r - 0.05, z1), (r - 0.9, z1)], 56)
for k in range(5):
    z = -1.30 + k * 0.19
    lathe([(R - 0.25, z + 0.05), (R + 0.12, z - 0.02), (R + 0.12, z + 0.02), (R - 0.25, z + 0.09)], 48)

# The hemisphere: slats at equal steps along the arc, each a flat plank that follows the sphere at its rim.
for k in range(SLATS):
    a0 = math.radians(2.5 + k * 86.0 / SLATS)
    a1 = a0 + math.radians(86.0 / SLATS * 0.62)
    outer = [(R * math.cos(a0 + (a1 - a0) * t), R * math.sin(a0 + (a1 - a0) * t)) for t in (0.0, 0.5, 1.0)]
    inner = [((R - 0.34) * math.cos(a), (R - 0.34) * math.sin(a)) for a in (a1, a0)]
    lathe(outer + inner, max(20, int(48 * math.cos(a0) ** 0.5)))

# Closing disc at the top.
lathe([(0.02, R - 0.12), (0.95, R - 0.16), (0.95, R - 0.02), (0.02, R + 0.05)], 20)

# Twelve ribs behind the slats carry them.
for k in range(12):
    t = 2 * math.pi * (k + 0.5) / 12
    ct, st = math.cos(t), math.sin(t)
    prev = None
    for i in range(9):
        a = math.radians(i * 86 / 8)
        ring = []
        for r, w in ((R - 0.62, -0.09), (R - 0.30, -0.09), (R - 0.30, 0.09), (R - 0.62, 0.09)):
            q = r * math.cos(a)
            ring.append(bm.verts.new((q * ct - w * st, q * st + w * ct, r * math.sin(a))))
        if prev:
            for j in range(4):
                n = (j + 1) % 4
                bm.faces.new((prev[j], prev[n], ring[n], ring[j]))
        prev = ring

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("LanghamTowerCrown")
bm.to_mesh(mesh)
bm.free()
obj = bpy.data.objects.new("TowerCrown", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(40.0)
deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

write_mesh(
    eval_mesh,
    "lpTowerCrown",
    sys.argv[sys.argv.index("--") + 1],
    "Langham Place Office Tower dome of horizontal slats (Blender 5.2.3 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
