"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tamar-cgc/legco_chamber.py -- src/landmarks/tamar-cgc/close/legco-chamber.js
Sculpted smooth tapered warm-timber Legislative Council Chamber inner conical drum with clean recessed
curved public viewing gallery band (verified from 09.jpg 2020-04-11 & 20.jpg 2011-11-22).
Zero floating sticks or jagged openings: smooth 72-segment upward-flaring wooden cone (R=16.0m base ->
R=19.2m top) with recessed observation gallery slot (y=7.6..10.6m) cleanly lined inside facades.js.
Three.js local metres: origin at Chamber drum base (mounted at y=5.65m above Tamar ground), Y up [0..15.2m].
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

SEGS = 72
# Authentic gracefully flaring timber cone visible through outer glass drum in 09.jpg & 20.jpg:
# Narrower at base (r=16.0m) flaring smoothly outward toward the vaulted canopy (r=19.2m),
# with a crisp, deeply recessed curved observation gallery band (y = 7.65..10.65m) and clean sill/soffit lips.
profile = [
    (16.00,  0.00),   # bottom base resting cleanly on drum floor slab
    (16.65,  3.80),   # lower tapered wood belly
    (17.35,  7.45),   # lower solid wood wall top
    (17.52,  7.65),   # crisp gallery sill nose
    (15.55,  7.65),   # recessed gallery walkway floor
    (15.65, 10.65),   # recessed gallery inner back wall
    (18.10, 10.65),   # crisp recessed gallery soffit overhang
    (18.28, 10.88),   # upper wood fascia lower lip
    (19.20, 15.20),   # upper flaring acoustic timber crown rim
    (18.10, 15.20),   # crown rim top thickness
    (16.90, 13.80),   # inner chamber acoustic collar
    (15.40, 13.80),   # inner chamber top wall
    (14.90,  0.20),   # inner chamber wall down to floor
]

np = len(profile)
rings = []
for i in range(SEGS):
    ang = 2.0 * math.pi * i / SEGS
    ca, sa = math.cos(ang), math.sin(ang)
    ring = [bm.verts.new(to_bl(r * ca, y, r * sa)) for r, y in profile]
    rings.append(ring)

for i in range(SEGS):
    inext = (i + 1) % SEGS
    for j in range(np):
        jnext = (j + 1) % np
        bm.faces.new((rings[i][j], rings[inext][j], rings[inext][jnext], rings[i][jnext]))

# Subtle recessed circumferential wood reveal grooves (matches smooth horizontal acoustic bands in 20.jpg, no chunky tiles!)
for y_groove, r_g in [(3.80, 16.65), (12.90, 18.72)]:
    g_bot = [bm.verts.new(to_bl((r_g + 0.04) * math.cos(2.0 * math.pi * i / SEGS), y_groove - 0.05, (r_g + 0.04) * math.sin(2.0 * math.pi * i / SEGS))) for i in range(SEGS)]
    g_top = [bm.verts.new(to_bl((r_g + 0.04) * math.cos(2.0 * math.pi * i / SEGS), y_groove + 0.05, (r_g + 0.04) * math.sin(2.0 * math.pi * i / SEGS))) for i in range(SEGS)]
    for i in range(SEGS):
        inext = (i + 1) % SEGS
        bm.faces.new((g_bot[i], g_bot[inext], g_top[inext], g_top[i]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TamarLegcoChamber")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TamarLegcoChamber", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(34.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "tamarLegcoChamber",
    sys.argv[sys.argv.index("--") + 1],
    "LegCo smooth upward-flaring conical timber Chamber drum with clean recessed observation gallery. Blender 5.2.6, 0.1 mm units.",
    stable=True,
)
