"""Sha Tin Che Kung Temple ceramic roof ridge dragon (沙田車公廟雙龍戲珠龍飾).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/ridge_dragon.py -- src/landmarks/che-kung-temple/close/ridge-dragon.js
Local metres: origin at ridge saddle base (Z=0), +X faces inward toward central flaming pearl, +Z up.
100% deterministic explicit ring-loft / triangle-fan construction for byte-identical rebuilds.
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_meshes

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def bake_ao_uv(bmesh_obj, h_max):
    bmesh_obj.normal_update()
    bvh = BVHTree.FromBMesh(bmesh_obj)
    golden = math.pi * (3.0 - math.sqrt(5.0))
    N_RAYS = 14
    hemi = []
    for i in range(N_RAYS):
        z = (i + 0.5) / N_RAYS
        r = math.sqrt(max(0.0, 1.0 - z * z))
        th = i * golden
        hemi.append((r * math.cos(th), r * math.sin(th), z))
    uv_layer = bmesh_obj.loops.layers.uv.new("UVMap")
    v_uv = {}
    for v in bmesh_obj.verts:
        n = Vector((0.0, 0.0, 1.0)) if v.normal.length < 1e-6 else v.normal.normalized()
        ref = Vector((1.0, 0.0, 0.0)) if abs(n.x) < 0.85 else Vector((0.0, 1.0, 0.0))
        t1 = ref.cross(n).normalized()
        t2 = n.cross(t1).normalized()
        orig = v.co + n * 0.010
        occ = 0.0
        for dx, dy, dz in hemi:
            d = (t1 * dx + t2 * dy + n * dz).normalized()
            hit = bvh.ray_cast(orig, d, 0.55)
            if hit[0] is not None:
                occ += 1.0 - 0.55 * (hit[3] / 0.55)
        ao = 1.0 - occ / N_RAYS
        v_uv[v] = (max(0.02, min(0.98, (ao - 0.14) / 0.82)), max(0.02, min(0.98, v.co.z / h_max)))
    for f in bmesh_obj.faces:
        for loop in f.loops:
            loop[uv_layer].uv = v_uv[loop.vert]


def cap_ring(ring, flip=False):
    pts = [v.co.copy() for v in ring]
    ctr = sum(pts, Vector((0.0, 0.0, 0.0))) / len(pts)
    cv = bm.verts.new(ctr)
    vs = [bm.verts.new(p) for p in pts]
    n = len(vs)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((cv, vs[j], vs[i]) if flip else (cv, vs[i], vs[j]))


def add_sweep(path, rx_list, ry_list, segs=10, ridge_bump=0.0):
    rings = []
    for idx, p in enumerate(path):
        p = Vector(p)
        if idx == 0:
            t = (Vector(path[1]) - p).normalized()
        elif idx == len(path) - 1:
            t = (p - Vector(path[-2])).normalized()
        else:
            t = (Vector(path[idx + 1]) - Vector(path[idx - 1])).normalized()
        ref = Vector((0.0, 1.0, 0.0)) if abs(t.y) < 0.85 else Vector((0.0, 0.0, 1.0))
        u = ref.cross(t).normalized()
        v = t.cross(u).normalized()
        rx, ry = rx_list[idx], ry_list[idx]
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            ca, sa = math.cos(a), math.sin(a)
            # Subtle dorsal crest ridge along top of tube when requested
            bump = ridge_bump * max(0.0, ca) ** 3 if ridge_bump > 0.0 else 0.0
            pt = p + u * ((rx + bump) * ca) + v * (ry * sa)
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


# 1. Undulating S-curved serpentine dragon body (total length ~2.65 m along X, height ~1.05 m)
#    Tail starts at x=-1.45 curving up, dipping down onto ridge, arching boldly up to roaring head at x=+1.15
spine = [
    (-1.42, 0.00, 0.86),  # upturned tail tip
    (-1.26, 0.02, 0.62),
    (-1.02, 0.05, 0.36),  # rear trough near ridge
    (-0.74, 0.04, 0.24),
    (-0.42, -0.02, 0.44), # mid-body arch
    (-0.10, -0.05, 0.62), # high dorsal hump
    (0.24, -0.03, 0.48),  # front trough dipping before chest
    (0.54, 0.00, 0.34),   # chest resting low over forelegs
    (0.76, 0.02, 0.56),   # rising S-neck
    (0.92, 0.01, 0.82),   # upper neck crest
    (1.06, 0.00, 0.86),   # skull / brow base
]
rx_body = [0.045, 0.070, 0.095, 0.118, 0.135, 0.145, 0.140, 0.150, 0.128, 0.112, 0.125]
ry_body = [0.040, 0.062, 0.088, 0.108, 0.122, 0.130, 0.126, 0.138, 0.115, 0.102, 0.118]
add_sweep(spine, rx_body, ry_body, segs=12, ridge_bump=0.032)

# 2. Expressive sculpted dragon head facing +X toward the flaming pearl
#    Upper snout, flared nostrils, roaring open lower jaw, cheek whiskers, brow ridges & swept antlers
add_ellipsoid((1.18, 0.0, 0.90), (0.17, 0.12, 0.10), (0.0, -0.15, 0.0))  # cranium
add_ellipsoid((1.33, 0.0, 0.88), (0.14, 0.095, 0.075), (0.0, 0.18, 0.0)) # upturned snout bridge
add_ellipsoid((1.42, 0.0, 0.92), (0.065, 0.092, 0.055), (0.0, 0.35, 0.0)) # flared nose tip
add_ellipsoid((1.24, 0.0, 0.72), (0.15, 0.085, 0.052), (0.0, 0.28, 0.0))  # open lower jaw
add_ellipsoid((1.14, 0.0, 0.65), (0.10, 0.070, 0.055), (0.0, -0.35, 0.0)) # goatee beard tuft

for s in (-1.0, 1.0):
    # Bulging eyes & fierce overhanging brow
    add_ellipsoid((1.16, s * 0.105, 0.96), (0.052, 0.042, 0.045))
    add_ellipsoid((1.11, s * 0.115, 1.00), (0.072, 0.036, 0.032), (0.0, 0.25, s * 0.2))
    # Flowing cheek mane tufts
    add_ellipsoid((1.03, s * 0.125, 0.84), (0.095, 0.042, 0.065), (0.0, -0.3, s * 0.25))
    # Long swept dragon antlers curving back over neck
    add_sweep(
        [
            (1.06, s * 0.075, 0.96),
            (0.92, s * 0.115, 1.12),
            (0.72, s * 0.130, 1.22),
            (0.56, s * 0.115, 1.24),
        ],
        [0.034, 0.026, 0.020, 0.012],
        [0.030, 0.024, 0.018, 0.012],
        segs=8,
    )
    # Flowing long whiskers sweeping out from snout
    add_sweep(
        [
            (1.36, s * 0.085, 0.86),
            (1.42, s * 0.165, 0.82),
            (1.30, s * 0.215, 0.72),
        ],
        [0.022, 0.016, 0.010],
        [0.022, 0.016, 0.010],
        segs=6,
    )

# 3. Four muscular clawed dragon legs gripping the roof ridge & outstretched forepaw toward pearl
#    Front legs (one planted on ridge, one reaching boldly forward toward pearl)
add_sweep(
    [(0.64, -0.10, 0.38), (0.78, -0.14, 0.24), (0.94, -0.12, 0.08), (1.08, -0.11, 0.04)],
    [0.078, 0.062, 0.052, 0.062],
    [0.068, 0.055, 0.048, 0.058],
    segs=8,
)
add_sweep(
    [(0.64, 0.10, 0.42), (0.86, 0.14, 0.46), (1.06, 0.12, 0.56), (1.20, 0.09, 0.62)],
    [0.078, 0.060, 0.050, 0.058],
    [0.068, 0.054, 0.046, 0.054],
    segs=8,
)
#    Hind legs planted firmly on ridge saddle
for s in (-1.0, 1.0):
    add_sweep(
        [(-0.56, s * 0.09, 0.34), (-0.48, s * 0.14, 0.20), (-0.34, s * 0.12, 0.07), (-0.20, s * 0.11, 0.03)],
        [0.074, 0.058, 0.048, 0.056],
        [0.064, 0.052, 0.044, 0.052],
        segs=8,
    )

# 4. Dense serrated flame-like dorsal spines & scale ribs along the undulating back
for i in range(1, len(spine) - 1):
    px, py, pz = spine[i]
    h_fin = 0.125 + 0.038 * math.sin(i * 0.9)
    add_ellipsoid((px - 0.03, py, pz + rx_body[i] + 0.045), (0.048, 0.024, h_fin), (0.0, -0.45, 0.0), u=7, v=5)
    # Mid-segment dorsal crest tooth between spine nodes for fine Shiwan ceramic ridge texture
    nx, ny, nz = spine[i + 1]
    mx, my, mz = (px + nx) * 0.5, (py + ny) * 0.5, (pz + nz) * 0.5
    add_ellipsoid((mx - 0.02, my, mz + rx_body[i] + 0.035), (0.036, 0.020, h_fin * 0.80), (0.0, -0.42, 0.0), u=6, v=4)

# 5. Flared bifurcated fishtail / flame-scroll tail crest at x=-1.45
add_sweep(
    [(-1.38, 0.0, 0.80), (-1.52, 0.0, 0.98), (-1.66, 0.0, 1.04), (-1.72, 0.0, 0.94)],
    [0.062, 0.078, 0.060, 0.030],
    [0.028, 0.034, 0.026, 0.016],
    segs=8,
)
add_sweep(
    [(-1.36, 0.0, 0.78), (-1.54, 0.0, 0.74), (-1.66, 0.0, 0.62)],
    [0.052, 0.060, 0.032],
    [0.026, 0.028, 0.018],
    segs=8,
)

# 6. Moulded ceramic ridge saddle mounting plinths beneath contact points (Z=0..0.14)
for sx in (-0.42, 0.86):
    add_ellipsoid((sx, 0.0, 0.07), (0.28, 0.14, 0.08), u=10, v=5)

bake_ao_uv(bm, 1.28)
dragon_mesh = bpy.data.meshes.new("CheKungRidgeDragon")
bm.to_mesh(dragon_mesh)
bm.free()

# =========================================================================
# 7. SCULPTED CURLED-TAIL SHIWAN CERAMIC CHIWEN ROOF-END FINIAL (捲尾石灣陶螭吻)
#    Origin at ridge end top (Z=0), +X points inward along roof ridge, -X curls boldly outward/upward!
# =========================================================================
bm = bmesh.new()
# Carved lotus-cloud base gripping ridge (+X inward)
add_sweep(
    [(0.48, 0.0, 0.10), (0.22, 0.0, 0.14), (-0.06, 0.0, 0.16), (-0.34, 0.0, 0.12)],
    [0.14, 0.18, 0.19, 0.15],
    [0.14, 0.16, 0.17, 0.13],
    segs=10,
)
# Open-mouthed dragon-fish head biting ridge (+X) arching boldly up and curling backward into bifurcated tail!
chiwen_spine = [
    (0.32, 0.0, 0.22),    # jaw biting main ridge
    (0.16, 0.0, 0.36),    # thick arched scaly neck
    (-0.04, 0.0, 0.56),   # rising dorsal chest
    (-0.18, 0.0, 0.80),   # high curving body
    (-0.12, 0.0, 1.06),   # sweeping backward curl
    (0.08, 0.0, 1.22),    # dramatic inward-curled tail crest
    (0.24, 0.0, 1.12),    # scrolled tail curl tip
]
add_sweep(
    chiwen_spine,
    [0.18, 0.20, 0.19, 0.16, 0.13, 0.10, 0.06],
    [0.14, 0.15, 0.13, 0.11, 0.085, 0.065, 0.045],
    segs=10,
    ridge_bump=0.04,
)
# Flared outward-sweeping dorsal fin scroll & secondary curled tail plume
add_sweep(
    [(-0.14, 0.0, 0.72), (-0.32, 0.0, 0.92), (-0.38, 0.0, 1.14), (-0.26, 0.0, 1.26)],
    [0.09, 0.10, 0.075, 0.04],
    [0.055, 0.055, 0.042, 0.028],
    segs=8,
)
# Expressive sculpted brows, eyes & roaring snout on Chiwen head biting the ridge
add_ellipsoid((0.36, 0.0, 0.32), (0.14, 0.11, 0.095), (0.0, 0.25, 0.0), u=8, v=5)
add_ellipsoid((0.40, 0.0, 0.14), (0.13, 0.10, 0.06), (0.0, -0.2, 0.0), u=8, v=4)
for s in (-1.0, 1.0):
    add_ellipsoid((0.26, s * 0.13, 0.38), (0.06, 0.045, 0.05), u=7, v=4)
    add_ellipsoid((0.18, s * 0.14, 0.44), (0.08, 0.04, 0.04), (0.0, 0.3, s * 0.2), u=7, v=4)
# Serrated dorsal crest teeth along the curled spine
for i in range(1, len(chiwen_spine) - 1):
    px, py, pz = chiwen_spine[i]
    add_ellipsoid((px - 0.12, py, pz + 0.04), (0.065, 0.030, 0.075), (0.0, -0.5, 0.0), u=6, v=4)

bake_ao_uv(bm, 1.28)
chiwen_mesh = bpy.data.meshes.new("CheKungRidgeChiwen")
bm.to_mesh(chiwen_mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_meshes(
    [
        (dragon_mesh, "cheKungRidgeDragon", True, False),
        (chiwen_mesh, "cheKungRidgeChiwen", True, False),
    ],
    out,
    "Sha Tin Che Kung Temple Shiwan ceramic roof ridge dragons & curled chiwen finials (Blender 5.2.6 LTS), 0.1 mm units.",
)
