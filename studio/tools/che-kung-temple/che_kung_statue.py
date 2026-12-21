"""Sha Tin Che Kung Temple monumental gilded General Che Kung statue (沙田車公大元帥金身立像).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/che_kung_statue.py -- src/landmarks/che-kung-temple/close/che-kung-statue.js
Local metres: origin at statue boot sole (Z=0, placed atop altar plinth), height ~6.60 m, facing -Y in Blender (+Z in Three.js).
Matches Che_Kung_Temple_Interior_201810.jpg & 202511_Che_Kung_Temple,_Sha_Tin_03.jpg.
100% deterministic explicit ring-loft / sweep / ellipsoid construction.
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


def add_elliptic_loft(profile, segs=18):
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


def add_ellipsoid(pos, scale, rot=(0.0, 0.0, 0.0), u=12, v=7):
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


# 1. Moulded lotus-pedestal foot block & sturdy wide-stance armored boots (Z = 0.0 .. 1.65 m)
add_elliptic_loft([
    (0.0, 0.0, 1.12, 0.92, 0.00),
    (0.0, 0.0, 1.05, 0.85, 0.22),
    (0.0, 0.0, 0.95, 0.78, 0.34),
], segs=16)
for s in (-1.0, 1.0):
    add_sweep(
        [(s * 0.42, -0.08, 0.34), (s * 0.44, -0.06, 1.10), (s * 0.40, 0.0, 1.85)],
        [0.28, 0.30, 0.36],
        [0.34, 0.30, 0.35],
        segs=10,
    )
    add_ellipsoid((s * 0.44, -0.34, 0.46), (0.24, 0.36, 0.16), u=10, v=5)  # armored boot toes

# 2. Towering layered Song-dynasty lamellar armor war-skirt, belt & broad heroic chest (Z = 1.45 .. 5.20 m)
add_elliptic_loft([
    (0.0, 0.04, 0.96, 0.72, 1.45),   # flaring lower armored skirt
    (0.0, 0.02, 0.92, 0.70, 2.25),   # thigh plates (tassets)
    (0.0, 0.00, 0.98, 0.74, 2.85),   # hip armor skirt flare
    (0.0, -0.04, 0.86, 0.68, 3.45),  # cinch battle belt
    (0.0, -0.06, 1.04, 0.76, 4.15),  # barrel-chested lamellar cuirass
    (0.0, -0.04, 1.18, 0.74, 4.82),  # heroic armored shoulders
    (0.0, 0.00, 0.74, 0.56, 5.14),   # raised armored gorget collar
    (0.0, 0.00, 0.34, 0.34, 5.34),   # strong neck
], segs=18)

#    Sculpted dragon-head beast shoulder pauldrons (獸面護肩) & chest mirror boss (護心鏡)
for s in (-1.0, 1.0):
    add_ellipsoid((s * 1.12, -0.04, 4.74), (0.38, 0.44, 0.42), (0.0, s * 0.25, 0.0), u=10, v=6)
add_ellipsoid((0.0, -0.78, 4.35), (0.34, 0.14, 0.34), u=12, v=6)  # chest mirror plate
#    War-belt buckle & draped front apron panel
add_elliptic_loft([
    (0.0, -0.04, 0.94, 0.74, 3.36),
    (0.0, -0.04, 0.96, 0.76, 3.58),
], segs=18)

# 3. Flowing hero cape sweeping behind back (+Y)
add_elliptic_loft([
    (0.0, 0.52, 0.98, 0.22, 0.65),
    (0.0, 0.56, 1.06, 0.24, 2.40),
    (0.0, 0.50, 1.10, 0.22, 4.45),
    (0.0, 0.42, 0.90, 0.18, 5.05),
], segs=12)

# 4. Massive armored arms clasping the hilt of Che Kung's upright broadsword (-Y front)
for s in (-1.0, 1.0):
    add_sweep(
        [
            (s * 1.10, -0.02, 4.66),
            (s * 1.18, -0.26, 3.92),
            (s * 0.86, -0.74, 3.44),
            (s * 0.24, -0.94, 3.48),
        ],
        [0.34, 0.32, 0.28, 0.20],
        [0.32, 0.30, 0.26, 0.18],
        segs=10,
    )

#    Upright ceremonial broadsword planted directly before General Che Kung (Z = 0.34 .. 3.72 m)
add_sweep(
    [(0.0, -0.96, 0.34), (0.0, -0.96, 3.05), (0.0, -0.96, 3.68)],
    [0.14, 0.16, 0.10],
    [0.06, 0.07, 0.08],
    segs=8,
)
add_ellipsoid((0.0, -0.96, 3.12), (0.34, 0.14, 0.11), u=10, v=5)  # ornate sword crossguard
add_ellipsoid((0.0, -0.96, 3.72), (0.14, 0.14, 0.12), u=10, v=6)  # rounded pommel clasped by hands

# 5. Fierce majestic bearded head & Song military phoenix-crested battle helmet (Z = 5.30 .. 6.62 m)
add_ellipsoid((0.0, -0.06, 5.72), (0.44, 0.46, 0.50), u=14, v=8)       # head
add_ellipsoid((0.0, -0.44, 5.42), (0.28, 0.24, 0.34), u=10, v=6)       # majestic beard
add_ellipsoid((0.0, -0.50, 5.74), (0.09, 0.11, 0.11), u=8, v=5)        # aquiline nose
for s in (-1.0, 1.0):
    add_ellipsoid((s * 0.20, -0.44, 5.88), (0.14, 0.09, 0.08), (0.0, s * 0.22, 0.0), u=8, v=5) # furrowed brows
    add_ellipsoid((s * 0.44, -0.02, 5.66), (0.12, 0.18, 0.26), u=8, v=5) # helmet ear-guards (護耳)

#    Multi-tiered Song General's battle helmet (鳳翅盔) with towering crest plume
add_elliptic_loft([
    (0.0, -0.04, 0.49, 0.50, 5.96),
    (0.0, -0.02, 0.52, 0.52, 6.14),
    (0.0, 0.00, 0.44, 0.45, 6.32),
    (0.0, 0.02, 0.26, 0.28, 6.46),
    (0.0, 0.02, 0.12, 0.12, 6.56),
    (0.0, 0.02, 0.04, 0.04, 6.64),
], segs=16)
#    Helmet wing-crest flares on +/-X
for s in (-1.0, 1.0):
    add_sweep(
        [(s * 0.46, 0.04, 6.06), (s * 0.62, 0.12, 6.26), (s * 0.54, 0.18, 6.46)],
        [0.09, 0.08, 0.04],
        [0.04, 0.04, 0.03],
        segs=6,
    )

mesh = bpy.data.meshes.new("CheKungDeityStatue")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "cheKungDeityStatue",
    out,
    "Sha Tin Che Kung Temple monumental gilded General Che Kung statue (Blender 5.2.6 LTS), 0.1 mm units.",
)
