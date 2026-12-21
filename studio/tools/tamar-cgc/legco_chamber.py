"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tamar-cgc/legco_chamber.py -- src/landmarks/tamar-cgc/close/legco-chamber.js
Sculpted conical timber-clad Legislative Council Chamber inner drum with recessed public viewing gallery
band, cantilevered gallery rim, and inclined V-strut ties visible through the glazed outer cylinder
(verified from ref_03, ref_08, ref_09, ref_10, ref_12).
Three.js local metres: origin at Chamber drum base (mounted at y=5.65m above Tamar ground), Y up [0..14.8m].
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

SEGS = 48
# Sleek conical wood-panelled Chamber shell matching 27.8m above-ground Council Block proportion (ref_08, ref_10)
# Slightly flaring upward (r=16.8m at base -> r=18.4m at top) with recessed public viewing gallery band (y=7.5..10.6m)
profile = [
    (16.80,  0.00),
    (17.15,  3.60),
    (17.48,  7.35),   # lower solid wood wall top
    (17.70,  7.55),   # gallery sill lip
    (15.40,  7.55),   # recessed gallery walkway floor
    (15.55, 10.65),   # recessed gallery back wall
    (17.95, 10.65),   # gallery soffit cantilever
    (18.08, 10.90),   # upper wood fascia lip
    (18.45, 14.80),   # upper acoustic drum rim
    (17.40, 14.80),   # rim top thickness
    (16.20, 13.40),   # inner chamber ceiling acoustic collar
    (15.20, 13.40),   # inner chamber top wall
    (14.80,  0.20),   # inner chamber wall down to floor
    (16.80,  0.00),
]
pts_prof = profile[:-1]
np = len(pts_prof)
rings = []
for i in range(SEGS):
    ang = 2.0 * math.pi * i / SEGS
    ca, sa = math.cos(ang), math.sin(ang)
    ring = [bm.verts.new(to_bl(r * ca, y, r * sa)) for r, y in pts_prof]
    rings.append(ring)

for i in range(SEGS):
    inext = (i + 1) % SEGS
    for j in range(np):
        jnext = (j + 1) % np
        bm.faces.new((rings[i][j], rings[inext][j], rings[inext][jnext], rings[i][jnext]))

def add_strut(p0, p1, r=0.14):
    d = p1 - p0
    L = d.length
    if L < 0.02:
        return
    u = d / L
    ref = Vector((0.0, 0.0, 1.0)) if abs(u.z) < 0.92 else Vector((1.0, 0.0, 0.0))
    s1 = u.cross(ref).normalized()
    s2 = u.cross(s1).normalized()
    c0, c1 = [], []
    for k in range(6):
        a = 2.0 * math.pi * k / 6
        off = s1 * math.cos(a) + s2 * math.sin(a)
        c0.append(bm.verts.new(p0 + off * r))
        c1.append(bm.verts.new(p1 + off * r))
    for k in range(6):
        kn = (k + 1) % 6
        bm.faces.new((c0[k], c0[kn], c1[kn], c1[k]))
    bm.faces.new(list(reversed(c0)))
    bm.faces.new(c1)

# Inclined V-shaped structural steel tension ties linking the timber cone to outer glass curtain (ref_08, ref_10)
N_V = 24
for i in range(N_V):
    a0 = 2.0 * math.pi * i / N_V
    am = 2.0 * math.pi * (i + 0.5) / N_V
    a1 = 2.0 * math.pi * ((i + 1) % N_V) / N_V
    p_top = to_bl(18.25 * math.cos(am), 12.20, 18.25 * math.sin(am))
    p_l = to_bl(21.6 * math.cos(a0), 10.75, 21.6 * math.sin(a0))
    p_r = to_bl(21.6 * math.cos(a1), 10.75, 21.6 * math.sin(a1))
    add_strut(p_l, p_top, 0.09)
    add_strut(p_r, p_top, 0.09)
    b0 = to_bl(17.45 * math.cos(a0), 7.45, 17.45 * math.sin(a0))
    b1 = to_bl(22.10 * math.cos(a0), 7.45, 22.10 * math.sin(a0))
    add_strut(b0, b1, 0.11)

# Recessed acoustic timber baffle ring hanging inside top of chamber (ref_09)
for i in range(36):
    a = 2.0 * math.pi * i / 36
    p0 = to_bl(11.0 * math.cos(a), 14.2, 11.0 * math.sin(a))
    p1 = to_bl(14.8 * math.cos(a), 13.8, 14.8 * math.sin(a))
    add_strut(p0, p1, 0.12)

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
    "LegCo conical wood-clad Chamber drum with viewing gallery and V-struts. Blender 5.2.6, 0.1 mm units.",
)
