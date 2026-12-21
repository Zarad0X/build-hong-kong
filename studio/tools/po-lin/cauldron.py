"""Po Lin Monastery covered bronze tripod incense cauldron (寶蓮禪寺銅寶鼎香爐).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/po-lin/cauldron.py -- src/landmarks/po-lin/close/cauldron.js
Local metres: origin at stone base bottom (Z=0), total height ~3.65 m, ears along +/-X.
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def cap_ring(ring, flip=False):
    pts = [v.co.copy() for v in ring]
    ctr = sum(pts, Vector((0.0, 0.0, 0.0))) / len(pts)
    cv = bm.verts.new(ctr)
    vs = [bm.verts.new(p) for p in pts]
    n = len(vs)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((cv, vs[j], vs[i]) if flip else (cv, vs[i], vs[j]))


def add_lathe(profile, segs=24, z_offset=0.0):
    rings = []
    for r, z in profile:
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z + z_offset)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    cap_ring(rings[0], flip=True)
    cap_ring(rings[-1], flip=False)


def add_sweep(path, rx_list, ry_list, segs=8):
    rings = []
    for idx, p in enumerate(path):
        p = Vector(p)
        if idx == 0:
            t = (Vector(path[1]) - p).normalized()
        elif idx == len(path) - 1:
            t = (p - Vector(path[-2])).normalized()
        else:
            t = (Vector(path[idx + 1]) - Vector(path[idx - 1])).normalized()
        ref = Vector((0.0, 1.0, 0.0)) if abs(t.y) < 0.9 else Vector((1.0, 0.0, 0.0))
        u = ref.cross(t).normalized()
        v = t.cross(u).normalized()
        rx, ry = rx_list[idx], ry_list[idx]
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            pt = p + u * (rx * math.cos(a)) + v * (ry * math.sin(a))
            ring.append(bm.verts.new(pt))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    cap_ring(rings[0], flip=True)
    cap_ring(rings[-1], flip=False)


# 1. Stepped round lotus pedestal base (Z = 0.0 .. 0.34 m)
add_lathe(
    [
        (1.16, 0.00),
        (1.16, 0.09),
        (1.09, 0.14),
        (1.04, 0.21),
        (0.95, 0.25),
        (0.93, 0.33),
        (0.84, 0.35),
    ],
    segs=24,
)

# 2. Three curved lion-mask cabriole tripod legs (Z = 0.32 .. 1.08 m)
for k in range(3):
    ang = k * 2.0 * math.pi / 3.0 + math.pi / 6.0
    ca, sa = math.cos(ang), math.sin(ang)
    leg_path = [
        (0.62 * ca, 0.62 * sa, 0.31),
        (0.66 * ca, 0.66 * sa, 0.44),
        (0.60 * ca, 0.60 * sa, 0.62),
        (0.56 * ca, 0.56 * sa, 0.80),
        (0.59 * ca, 0.59 * sa, 0.96),
        (0.52 * ca, 0.52 * sa, 1.08),
    ]
    leg_r = [0.16, 0.125, 0.115, 0.145, 0.175, 0.14]
    add_sweep(leg_path, leg_r, leg_r, segs=10)

# 3. Bulbous relief-banded bronze cauldron body & inscribed collar (Z = 0.86 .. 1.96 m)
add_lathe(
    [
        (0.28, 0.86),
        (0.56, 0.93),
        (0.79, 1.07),
        (0.89, 1.24),
        (0.88, 1.40),
        (0.76, 1.54),
        (0.60, 1.63),
        (0.62, 1.72),
        (0.62, 1.84),
        (0.70, 1.89),
        (0.68, 1.95),
        (0.56, 1.95),
    ],
    segs=24,
)

# Decorative waist relief beads around cauldron belly (explicit deterministic mesh)
for i in range(12):
    a = 2.0 * math.pi * i / 12.0
    ca, sa = math.cos(a), math.sin(a)
    bead_p = [
        (0.85 * ca, 0.85 * sa, 1.30),
        (0.93 * ca, 0.93 * sa, 1.30),
        (0.96 * ca, 0.96 * sa, 1.30),
    ]
    add_sweep(bead_p, [0.06, 0.085, 0.03], [0.095, 0.11, 0.04], segs=8)

# 4. Sweeping S-curved dragon-scroll wing ears (雙耳) along +/-X
for s in (-1.0, 1.0):
    ear_path = [
        (s * 0.72, 0.0, 1.44),
        (s * 0.92, 0.0, 1.47),
        (s * 1.03, 0.0, 1.62),
        (s * 1.04, 0.0, 1.84),
        (s * 1.09, 0.0, 2.05),
        (s * 1.18, 0.0, 2.20),
        (s * 1.12, 0.0, 2.31),
        (s * 0.98, 0.0, 2.27),
    ]
    ear_rx = [0.095, 0.095, 0.09, 0.088, 0.095, 0.105, 0.09, 0.065]
    ear_ry = [0.11, 0.10, 0.09, 0.085, 0.085, 0.09, 0.08, 0.06]
    add_sweep(ear_path, ear_rx, ear_ry, segs=8)

# 5. Open hexagonal burner cage (6 pillars + top ring beam, Z = 1.92 .. 2.58 m)
for k in range(6):
    a = k * math.pi / 3.0
    px, py = 0.53 * math.cos(a), 0.53 * math.sin(a)
    add_sweep([(px, py, 1.91), (px, py, 2.58)], [0.065, 0.060], [0.065, 0.060], segs=8)
add_lathe([(0.58, 2.48), (0.61, 2.53), (0.58, 2.59), (0.48, 2.59)], segs=6)

# 6. Concave curved hexagonal bronze pagoda canopy roof with upturned flying eaves (Z = 2.54 .. 3.24 m)
canopy_levels = [
    (1.22, 2.61, 0.075),  # upturned flying corner tips
    (1.06, 2.58, 0.03),
    (0.84, 2.69, 0.015),
    (0.62, 2.86, 0.01),
    (0.42, 3.04, 0.005),
    (0.28, 3.20, 0.0),
]
n_sub = 18  # 6 hexagonal sides x 3 subdivisions for smooth upturned eaves
roof_rings = []
for r_base, z_base, lift in canopy_levels:
    ring = []
    for i in range(n_sub):
        a = 2.0 * math.pi * i / n_sub
        # Hexagonal radius factor peaking at the 6 corners (i % 3 == 0)
        frac = (i % 3) / 3.0
        corner_bias = 1.0 - 0.13 * math.sin(math.pi * frac)
        r = r_base * corner_bias
        z = z_base + lift * (1.0 - math.sin(math.pi * frac))
        ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), z)))
    roof_rings.append(ring)

for k in range(len(roof_rings) - 1):
    r0, r1 = roof_rings[k], roof_rings[k + 1]
    for i in range(n_sub):
        j = (i + 1) % n_sub
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
# Underside soffit + top cap
inner_ring = [
    bm.verts.new((0.58 * math.cos(2 * math.pi * i / n_sub), 0.58 * math.sin(2 * math.pi * i / n_sub), 2.55))
    for i in range(n_sub)
]
for i in range(n_sub):
    j = (i + 1) % n_sub
    bm.faces.new((inner_ring[i], inner_ring[j], roof_rings[0][j], roof_rings[0][i]))
cap_ring(roof_rings[-1], flip=False)

# 6 raised hip ridge ribs + corner dragon scrolls on pagoda roof
for k in range(6):
    a = k * math.pi / 3.0
    ca, sa = math.cos(a), math.sin(a)
    rib_path = [
        (0.27 * ca, 0.27 * sa, 3.22),
        (0.48 * ca, 0.48 * sa, 3.01),
        (0.78 * ca, 0.78 * sa, 2.74),
        (1.08 * ca, 1.08 * sa, 2.63),
        (1.25 * ca, 1.25 * sa, 2.72),
    ]
    add_sweep(rib_path, [0.032, 0.034, 0.036, 0.038, 0.044], [0.032, 0.034, 0.036, 0.038, 0.044], segs=6)

# 7. Tiered lotus-bud pagoda finial (Z = 3.18 .. 3.66 m)
add_lathe(
    [
        (0.30, 3.18),
        (0.32, 3.26),
        (0.24, 3.31),
        (0.28, 3.40),
        (0.27, 3.53),
        (0.21, 3.62),
        (0.10, 3.66),
        (0.01, 3.67),
    ],
    segs=16,
)

mesh = bpy.data.meshes.new("PoLinCauldron")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("PoLinCauldron", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "poLinCauldron",
    sys.argv[sys.argv.index("--") + 1],
    "Po Lin Monastery covered bronze tripod incense cauldron, Blender 5.2.6, 0.1 mm units.",
)
