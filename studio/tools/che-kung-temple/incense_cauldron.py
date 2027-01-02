"""Sha Tin Che Kung Temple open 4-pillar antique bronze pagoda incense cauldron (沙田車公廟開放式四柱青銅寶塔大香爐).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/incense_cauldron.py -- src/landmarks/che-kung-temple/close/incense-cauldron.js
Local metres: origin at tripod claw feet (Z=0), total height ~3.68 m.
Matches 202511_Che_Kung_Temple,_Sha_Tin_02.jpg (31.jpg) & Che_Kung_Temple_in_Sha_Tin_(1497538814).jpg (11.jpg):
- wide round-bellied antique bronze tripod cauldron (圓腹三獸足銅鼎) standing directly on 3 stout beast-claw legs;
- bold twin arched dragon-ear handles flanking the cauldron belly;
- 4 slender open corner bronze columns leaving the censer chamber completely open and transparent;
- 2 graceful thin upturned concave bronze square/hexagonal pagoda canopy roofs crowned with a lotus-pearl finial.
100% deterministic explicit lathe / pagoda-eave loft / sweep construction.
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


def add_lathe(profile, segs=20, z_offset=0.0):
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
        ref = Vector((0.0, 1.0, 0.0)) if abs(t.y) < 0.85 else Vector((1.0, 0.0, 0.0))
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


def add_pagoda_eave_roof(z_base, r_outer, r_inner, rise, upturn, sides=4, thickness=0.042, rot_off=math.pi / 4):
    """Build a crisp, thin, deeply concave Chinese bronze pagoda canopy roof with soaring corner eaves."""
    steps = 5
    top_rings = []
    bot_rings = []
    for s in range(steps + 1):
        t = s / steps
        r_mid = r_outer * (1.0 - t) + r_inner * t
        z_mid = z_base + rise * (t ** 1.45)
        ring_top = []
        ring_bot = []
        for k in range(sides):
            for sub in (0, 1):
                ang = rot_off + (k + sub * 0.5) * 2.0 * math.pi / sides
                is_corner = (sub == 0)
                r_fac = 1.0 if is_corner else math.cos(math.pi / sides)
                r_pt = r_mid * r_fac
                z_up = upturn * ((1.0 - t) ** 2.0) if is_corner else 0.0
                z_pt = z_mid + z_up
                ring_top.append(bm.verts.new((r_pt * math.cos(ang), r_pt * math.sin(ang), z_pt)))
                ring_bot.append(bm.verts.new((r_pt * math.cos(ang), r_pt * math.sin(ang), z_pt - thickness)))
        top_rings.append(ring_top)
        bot_rings.append(ring_bot)

    n = sides * 2
    for s in range(steps):
        t0, t1 = top_rings[s], top_rings[s + 1]
        b0, b1 = bot_rings[s], bot_rings[s + 1]
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((t0[i], t0[j], t1[j], t1[i]))
            bm.faces.new((b0[j], b0[i], b1[i], b1[j]))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((bot_rings[0][i], bot_rings[0][j], top_rings[0][j], top_rings[0][i]))
        bm.faces.new((top_rings[-1][i], top_rings[-1][j], bot_rings[-1][j], bot_rings[-1][i]))

    # Pronounced upturned bronze hip ridges & corner hooks
    for k in range(sides):
        ang = rot_off + k * 2.0 * math.pi / sides
        ca, sa = math.cos(ang), math.sin(ang)
        pts = [
            ((r_outer + 0.07) * ca, (r_outer + 0.07) * sa, z_base + upturn + 0.06),
            ((r_outer * 0.65 + r_inner * 0.35) * ca, (r_outer * 0.65 + r_inner * 0.35) * sa, z_base + rise * 0.24 + upturn * 0.32 + 0.03),
            ((r_inner + 0.02) * ca, (r_inner + 0.02) * sa, z_base + rise + 0.04),
        ]
        add_sweep(pts, [0.026, 0.022, 0.020], [0.026, 0.022, 0.020], segs=6)


# 1. Three graceful curved cabriole S-curve beast-claw tripod legs with sculpted lion-mask knees (11.jpg, Z = 0.00 .. 0.85 m)
def add_boss(pos, radii, segs=8, rings=5):
    m = Matrix.Translation(Vector(pos)) @ Matrix.Diagonal((*radii, 1.0))
    ret = bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
    for v in ret["verts"]:
        v.co = m @ v.co

for k in range(3):
    ang = k * 2.0 * math.pi / 3.0 + math.pi / 6.0
    ca, sa = math.cos(ang), math.sin(ang)
    # Cabriole S-curve: broad beast paw planted at r=0.66 -> pinched curved ankle r=0.55 -> bold bulging lion-knee r=0.75 -> tucked into belly r=0.50!
    add_sweep(
        [
            (0.66 * ca, 0.66 * sa, 0.00),
            (0.64 * ca, 0.64 * sa, 0.11),
            (0.55 * ca, 0.55 * sa, 0.25),
            (0.66 * ca, 0.66 * sa, 0.42),
            (0.74 * ca, 0.74 * sa, 0.56),
            (0.62 * ca, 0.62 * sa, 0.72),
            (0.49 * ca, 0.49 * sa, 0.84),
        ],
        [0.132, 0.106, 0.082, 0.104, 0.134, 0.116, 0.098],
        [0.128, 0.102, 0.080, 0.102, 0.130, 0.112, 0.095],
        segs=10,
    )
    # Sculpted beast-mask knee relief boss & flared claw toe pads (11.jpg!)
    add_boss((0.77 * ca, 0.77 * sa, 0.56), (0.115, 0.115, 0.105), segs=10, rings=6)
    add_boss((0.69 * ca, 0.69 * sa, 0.065), (0.135, 0.135, 0.065), segs=8, rings=5)

# 2. Wide, round-bellied cast-bronze cauldron basin with raised relief bands & rolled lip (Z = 0.56 .. 1.48 m)
add_lathe(
    [
        (0.28, 0.56),
        (0.65, 0.64),
        (0.86, 0.84),
        (0.92, 0.96),
        (0.95, 1.00),
        (0.92, 1.04),
        (0.89, 1.18),
        (0.91, 1.22),
        (0.84, 1.26),
        (0.72, 1.32),
        (0.67, 1.38),
        (0.79, 1.44),
        (0.77, 1.48),
        (0.58, 1.48),
        (0.54, 1.32),
    ],
    segs=24,
)
# Raised decorative cast-bronze cloud/dragon bosses around belly (11.jpg!)
for k in range(6):
    ang = k * math.pi / 3.0
    add_boss((0.91 * math.cos(ang), 0.91 * math.sin(ang), 1.05), (0.09, 0.09, 0.075), segs=8, rings=5)

# 3. Bold twin arched S-scroll dragon-ear handles flanking the belly (Z = 0.96 .. 1.76 m)
for s in (-1.0, 1.0):
    add_sweep(
        [
            (s * 0.82, 0.0, 0.96),
            (s * 1.04, 0.0, 1.14),
            (s * 1.10, 0.0, 1.42),
            (s * 1.00, 0.0, 1.66),
            (s * 0.84, 0.0, 1.72),
            (s * 0.72, 0.0, 1.48),
        ],
        [0.068, 0.062, 0.056, 0.058, 0.052, 0.050],
        [0.088, 0.078, 0.072, 0.074, 0.066, 0.064],
        segs=8,
    )

# 4. FOUR SLENDER OPEN CORNER COLUMNS (completely open-sided chamber so censer interior is clearly visible, 11/31.jpg!)
#    Z = 1.44 .. 2.42 m
for k in range(4):
    ang = math.pi / 4.0 + k * math.pi / 2.0
    cx, cy = 0.62 * math.cos(ang), 0.62 * math.sin(ang)
    add_sweep(
        [(cx, cy, 1.44), (cx, cy, 2.44)],
        [0.028, 0.025],
        [0.028, 0.025],
        segs=6,
    )
#    Thin openwork top eaves beam ring connecting the 4 corner posts
for k in range(4):
    a0 = math.pi / 4.0 + k * math.pi / 2.0
    a1 = math.pi / 4.0 + (k + 1) * math.pi / 2.0
    add_sweep(
        [(0.62 * math.cos(a0), 0.62 * math.sin(a0), 2.38), (0.62 * math.cos(a1), 0.62 * math.sin(a1), 2.38)],
        [0.022, 0.022],
        [0.026, 0.026],
        segs=4,
    )

# 5. Lower delicate thin upturned 4-sided bronze pagoda canopy roof (Z = 2.38 .. 2.78 m)
add_pagoda_eave_roof(z_base=2.38, r_outer=1.24, r_inner=0.44, rise=0.38, upturn=0.22, sides=4, thickness=0.026)

# 6. Open-sided upper clerestory posts & second-tier thin upturned bronze pagoda canopy roof (Z = 2.74 .. 3.30 m)
for k in range(4):
    ang = math.pi / 4.0 + k * math.pi / 2.0
    cx, cy = 0.38 * math.cos(ang), 0.38 * math.sin(ang)
    add_sweep([(cx, cy, 2.74), (cx, cy, 3.00)], [0.022, 0.020], [0.022, 0.020], segs=6)
add_pagoda_eave_roof(z_base=2.96, r_outer=0.76, r_inner=0.16, rise=0.34, upturn=0.17, sides=4, thickness=0.022)

# 7. Tall sculpted lotus-bud & flaming golden-jewel pagoda spire finial (Z = 3.28 .. 3.74 m)
add_lathe(
    [
        (0.18, 3.28),
        (0.20, 3.33),
        (0.11, 3.39),
        (0.145, 3.49),
        (0.10, 3.58),
        (0.045, 3.67),
        (0.012, 3.74),
    ],
    segs=12,
)

# 8. Bake 16-ray BVH Ambient Occlusion into UV.u + normalized height into UV.v for rich cast-bronze patina!
bm.normal_update()
bvh = BVHTree.FromBMesh(bm)
golden = math.pi * (3.0 - math.sqrt(5.0))
N_RAYS = 16
hemi = []
for i in range(N_RAYS):
    z = (i + 0.5) / N_RAYS
    r = math.sqrt(max(0.0, 1.0 - z * z))
    th = i * golden
    hemi.append((r * math.cos(th), r * math.sin(th), z))
uv_layer = bm.loops.layers.uv.new("UVMap")
v_uv = {}
for v in bm.verts:
    n = Vector((0.0, 0.0, 1.0)) if v.normal.length < 1e-6 else v.normal.normalized()
    ref = Vector((1.0, 0.0, 0.0)) if abs(n.x) < 0.85 else Vector((0.0, 1.0, 0.0))
    t1 = ref.cross(n).normalized()
    t2 = n.cross(t1).normalized()
    orig = v.co + n * 0.010
    occ = 0.0
    for dx, dy, dz in hemi:
        d = (t1 * dx + t2 * dy + n * dz).normalized()
        hit = bvh.ray_cast(orig, d, 0.70)
        if hit[0] is not None:
            occ += 1.0 - 0.55 * (hit[3] / 0.70)
    ao = 1.0 - occ / N_RAYS
    v_uv[v] = (max(0.02, min(0.98, (ao - 0.14) / 0.82)), max(0.02, min(0.98, v.co.z / 3.74)))
for f in bm.faces:
    f.smooth = True
    for loop in f.loops:
        loop[uv_layer].uv = v_uv[loop.vert]

mesh = bpy.data.meshes.new("CheKungIncenseCauldron")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "cheKungIncenseCauldron",
    out,
    "Sha Tin Che Kung Temple open 4-pillar cabriole-leg cast-bronze pagoda cauldron with BVH AO UV (Blender 5.2.6 LTS), 0.1 mm units.",
    uv=True,
    stable=True,
)
