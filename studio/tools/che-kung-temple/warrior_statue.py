"""Sha Tin Che Kung Temple courtyard standing stone warrior/general statue (沙田車公廟庭院石雕將軍像).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/warrior_statue.py -- src/landmarks/che-kung-temple/close/warrior-statue.js
Local metres: origin at pedestal base (Z=0), total height ~3.60 m, facing -Y in Blender (+Z in Three.js).
Matches Sha_Tin_Che_Kung_Temple_車公廟_03.jpg & H0575_Che_Kung_Temple,_Sha_Tin_02.JPG (8 courtyard statues).
100% deterministic explicit ring-loft / lathe / sweep construction.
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


def add_chamfer_stack(tiers):
    rings = []
    for hx, hy, ch, z in tiers:
        pts = [
            (hx - ch, -hy), (hx, -hy + ch),
            (hx, hy - ch), (hx - ch, hy),
            (-hx + ch, hy), (-hx, hy - ch),
            (-hx, -hy + ch), (-hx + ch, -hy),
        ]
        rings.append([bm.verts.new((x, y, z)) for x, y in pts])
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        n = len(r0)
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    cap_ring(rings[0], flip=True)
    cap_ring(rings[-1], flip=False)


def add_elliptic_loft(profile, segs=16):
    """Profile entries: (cx, cy, rx, ry, z)."""
    rings = []
    for cx, cy, rx, ry, z in profile:
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            ring.append(bm.verts.new((cx + rx * math.cos(a), cy + ry * math.sin(a), z)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    cap_ring(rings[0], flip=True)
    cap_ring(rings[-1], flip=False)


def add_sweep(path, rx_list, ry_list, segs=10):
    rings = []
    for idx, p in enumerate(path):
        p = Vector(p)
        if idx == 0:
            t = (Vector(path[1]) - p).normalized()
        elif idx == len(path) - 1:
            t = (p - Vector(path[-2])).normalized()
        else:
            t = (Vector(path[idx + 1]) - Vector(path[idx - 1])).normalized()
        ref = Vector((1.0, 0.0, 0.0)) if abs(t.x) < 0.85 else Vector((0.0, 0.0, 1.0))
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


def add_ellipsoid(pos, scale, rot=(0.0, 0.0, 0.0), u=10, v=6):
    M = (
        Matrix.Translation(pos)
        @ Matrix.Rotation(rot[2], 4, "Z")
        @ Matrix.Rotation(rot[1], 4, "Y")
        @ Matrix.Rotation(rot[0], 4, "X")
        @ Matrix.Diagonal((*scale, 1.0))
    )
    rings = []
    for iv in range(1, v):
        phi = math.pi * iv / v
        sp, cp = math.sin(phi), math.cos(phi)
        ring = []
        for iu in range(u):
            th = 2.0 * math.pi * iu / u
            pt = M @ Vector((sp * math.cos(th), sp * math.sin(th), cp))
            ring.append(bm.verts.new(pt))
        rings.append(ring)
    top = bm.verts.new(M @ Vector((0.0, 0.0, 1.0)))
    bot = bm.verts.new(M @ Vector((0.0, 0.0, -1.0)))
    for iu in range(u):
        ju = (iu + 1) % u
        bm.faces.new((top, rings[0][iu], rings[0][ju]))
        bm.faces.new((bot, rings[-1][ju], rings[-1][iu]))
    for iv in range(len(rings) - 1):
        r0, r1 = rings[iv], rings[iv + 1]
        for iu in range(u):
            ju = (iu + 1) % u
            bm.faces.new((r0[iu], r1[iu], r1[ju], r0[ju]))


# 1. Bevelled 3-tier grey-granite courtyard pedestal (Z = 0.0 .. 1.26 m)
add_chamfer_stack([
    (0.64, 0.64, 0.04, 0.00),
    (0.64, 0.64, 0.04, 0.14),
    (0.56, 0.56, 0.03, 0.20),
    (0.54, 0.54, 0.03, 0.30),
    (0.46, 0.46, 0.03, 0.36),
    (0.45, 0.45, 0.03, 1.04),  # square carved granite die
    (0.52, 0.52, 0.04, 1.12),  # moulded cornice cap
    (0.52, 0.52, 0.04, 1.20),
    (0.42, 0.42, 0.05, 1.26),  # statue plinth top
])

# 2. Flowing Song-dynasty warrior / official robes & armored torso (Z = 1.26 .. 3.06 m)
add_elliptic_loft([
    (0.0, 0.00, 0.34, 0.26, 1.26),   # base of robe hem & boots
    (0.0, 0.00, 0.32, 0.24, 1.44),   # lower robe flare
    (0.0, 0.01, 0.30, 0.23, 1.72),   # knee-level armored skirt fold
    (0.0, 0.01, 0.33, 0.25, 1.98),   # layered war-tunic hem
    (0.0, 0.00, 0.30, 0.24, 2.22),   # belted waist
    (0.0, -0.01, 0.34, 0.25, 2.50),  # broad armored chest
    (0.0, -0.01, 0.38, 0.24, 2.80),  # broad pauldrons / court shoulders
    (0.0, 0.00, 0.26, 0.20, 2.98),   # high armored collar
    (0.0, 0.00, 0.14, 0.14, 3.08),   # neck
], segs=16)

#    Boots peeking out from beneath front robe hem (-Y)
for s in (-1.0, 1.0):
    add_ellipsoid((s * 0.13, -0.22, 1.32), (0.095, 0.14, 0.068), u=8, v=5)

#    Ornamental waist sash / ceremonial belt knot hanging down front
add_elliptic_loft([
    (0.0, -0.01, 0.33, 0.265, 2.18),
    (0.0, -0.01, 0.335, 0.270, 2.28),
], segs=16)
add_sweep(
    [(0.0, -0.26, 2.22), (-0.03, -0.28, 1.94), (-0.02, -0.27, 1.62)],
    [0.068, 0.075, 0.082],
    [0.032, 0.030, 0.026],
    segs=6,
)

# 3. Folded draped arms & hands clasped over ceremonial upright sword (-Y front)
for s in (-1.0, 1.0):
    add_sweep(
        [
            (s * 0.34, 0.00, 2.78),
            (s * 0.37, -0.08, 2.52),
            (s * 0.28, -0.22, 2.34),
            (s * 0.09, -0.28, 2.34),
        ],
        [0.125, 0.135, 0.118, 0.078],
        [0.115, 0.125, 0.110, 0.072],
        segs=10,
    )
#    Upright sheathed ceremonial sword held in front of body
add_sweep(
    [(0.0, -0.32, 1.30), (0.0, -0.31, 2.26), (0.0, -0.31, 2.52)],
    [0.044, 0.050, 0.036],
    [0.024, 0.028, 0.026],
    segs=8,
)
add_ellipsoid((0.0, -0.31, 2.32), (0.105, 0.045, 0.036), u=8, v=5)  # sword crossguard

# 4. Dignified sculpted head, full beard & Song-dynasty official/general cap (Z = 3.06 .. 3.60 m)
add_ellipsoid((0.0, -0.03, 3.24), (0.175, 0.185, 0.210), u=12, v=8)       # head
add_ellipsoid((0.0, -0.17, 3.10), (0.115, 0.095, 0.145), u=10, v=6)       # full flowing beard
add_ellipsoid((0.0, -0.20, 3.25), (0.042, 0.045, 0.048), u=8, v=5)        # nose bridge
for s in (-1.0, 1.0):
    add_ellipsoid((s * 0.165, -0.01, 3.24), (0.042, 0.050, 0.068), u=6, v=4)  # ears
#    Song-dynasty official / military topknot cap (幞頭 / 冠帽)
add_elliptic_loft([
    (0.0, -0.02, 0.185, 0.195, 3.36),
    (0.0, -0.01, 0.190, 0.198, 3.48),
    (0.0, 0.02, 0.160, 0.165, 3.57),
    (0.0, 0.03, 0.125, 0.130, 3.60),
], segs=14)

mesh = bpy.data.meshes.new("CheKungWarriorStatue")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "cheKungWarriorStatue",
    out,
    "Sha Tin Che Kung Temple courtyard stone warrior statue (Blender 5.2.6 LTS), 0.1 mm units.",
)
