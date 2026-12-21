"""Sha Tin Che Kung Temple two-tier hexagonal pagoda bronze incense cauldron (沙田車公廟雙層亭頂銅香爐).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/incense_cauldron.py -- src/landmarks/che-kung-temple/close/incense-cauldron.js
Local metres: origin at stone base bottom (Z=0), total height ~3.55 m.
Matches 202511_Che_Kung_Temple,_Sha_Tin_02.jpg & Che_Kung_Temple_201810.jpg courtyard cauldron.
100% deterministic explicit lathe / hexagonal eave loft / sweep construction.
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector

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


def add_lathe(profile, segs=18, z_offset=0.0):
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


def add_hex_eave_roof(z_base, r_outer, r_inner, rise, upturn, thickness=0.055):
    """Build a concave hexagonal Chinese pagoda roof with upturned eaves & hip ridges."""
    sides = 6
    steps = 5
    top_rings = []
    bot_rings = []
    for s in range(steps + 1):
        t = s / steps  # 0 at eave tip, 1 at top collar
        r_mid = r_outer * (1.0 - t) + r_inner * t
        # Concave pagoda pitch
        z_mid = z_base + rise * (t ** 1.35)
        ring_top = []
        ring_bot = []
        for k in range(sides):
            # Add corner points + midpoint per side for genuine flying-eave upturn at vertices!
            for sub in (0, 1):
                ang = (k + sub * 0.5) * 2.0 * math.pi / sides
                is_corner = (sub == 0)
                r_fac = 1.0 if is_corner else math.cos(math.pi / sides)
                r_pt = r_mid * r_fac
                z_up = upturn * ((1.0 - t) ** 1.8) if is_corner else 0.0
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
    # Fascia rim connecting top and bottom at outer edge (s=0) and inner edge (s=steps)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((bot_rings[0][i], bot_rings[0][j], top_rings[0][j], top_rings[0][i]))
        bm.faces.new((top_rings[-1][i], top_rings[-1][j], bot_rings[-1][j], bot_rings[-1][i]))

    # Raised hip ridge ribs along the 6 corners
    for k in range(sides):
        ang = k * 2.0 * math.pi / sides
        ca, sa = math.cos(ang), math.sin(ang)
        pts = [
            ((r_outer + 0.04) * ca, (r_outer + 0.04) * sa, z_base + upturn + 0.04),
            ((r_outer * 0.65 + r_inner * 0.35) * ca, (r_outer * 0.65 + r_inner * 0.35) * sa, z_base + rise * 0.25 + upturn * 0.35 + 0.03),
            ((r_inner + 0.02) * ca, (r_inner + 0.02) * sa, z_base + rise + 0.04),
        ]
        add_sweep(pts, [0.032, 0.026, 0.024], [0.032, 0.026, 0.024], segs=6)


# 1. Moulded hexagonal stone pedestal base (Z = 0.0 .. 0.30 m)
add_lathe(
    [(0.96, 0.00), (0.96, 0.12), (0.86, 0.18), (0.82, 0.28), (0.74, 0.30)],
    segs=6,
)

# 2. Three muscular S-curved beast-claw tripod legs (Z = 0.28 .. 1.05 m)
for k in range(3):
    ang = k * 2.0 * math.pi / 3.0 + math.pi / 6.0
    ca, sa = math.cos(ang), math.sin(ang)
    add_sweep(
        [
            (0.54 * ca, 0.54 * sa, 0.28),
            (0.58 * ca, 0.58 * sa, 0.44),
            (0.50 * ca, 0.50 * sa, 0.68),
            (0.52 * ca, 0.52 * sa, 0.90),
            (0.45 * ca, 0.45 * sa, 1.04),
        ],
        [0.135, 0.105, 0.095, 0.125, 0.110],
        [0.135, 0.105, 0.095, 0.125, 0.110],
        segs=8,
    )

# 3. Bulbous bronze incense basin with moulded rim & relief ribs (Z = 0.85 .. 1.72 m)
add_lathe(
    [
        (0.24, 0.85),
        (0.54, 0.92),
        (0.72, 1.08),
        (0.78, 1.24),
        (0.75, 1.38),
        (0.64, 1.50),
        (0.58, 1.58),
        (0.66, 1.66),
        (0.64, 1.72),
        (0.52, 1.72),
    ],
    segs=18,
)

# 4. Twin arched S-scroll dragon-ear handles on +/-X sides (Z = 1.22 .. 1.98 m)
for s in (-1.0, 1.0):
    add_sweep(
        [
            (s * 0.72, 0.0, 1.24),
            (s * 0.92, 0.0, 1.38),
            (s * 0.98, 0.0, 1.64),
            (s * 0.90, 0.0, 1.88),
            (s * 0.76, 0.0, 1.94),
            (s * 0.64, 0.0, 1.72),
        ],
        [0.068, 0.062, 0.056, 0.058, 0.052, 0.050],
        [0.088, 0.078, 0.072, 0.074, 0.066, 0.064],
        segs=8,
    )

# 5. Six slender bronze columns rising from basin rim to lower hexagonal eave (Z = 1.70 .. 2.38 m)
for k in range(6):
    ang = k * 2.0 * math.pi / 6.0
    cx, cy = 0.58 * math.cos(ang), 0.58 * math.sin(ang)
    add_sweep(
        [(cx, cy, 1.68), (cx, cy, 2.40)],
        [0.040, 0.036],
        [0.040, 0.036],
        segs=6,
    )

# 6. Lower hexagonal upturned pagoda eave (Z = 2.34 .. 2.74 m)
add_hex_eave_roof(z_base=2.34, r_outer=0.98, r_inner=0.46, rise=0.38, upturn=0.14)

# 7. Upper clerestory drum & second-tier hexagonal pavilion roof (Z = 2.70 .. 3.24 m)
add_lathe([(0.44, 2.70), (0.44, 2.94), (0.48, 2.96)], segs=6)
add_hex_eave_roof(z_base=2.92, r_outer=0.68, r_inner=0.16, rise=0.34, upturn=0.11, thickness=0.045)

# 8. Sculpted lotus-bud / flaming jewel pagoda finial (Z = 3.24 .. 3.58 m)
add_lathe(
    [
        (0.16, 3.24),
        (0.18, 3.28),
        (0.10, 3.33),
        (0.12, 3.41),
        (0.08, 3.48),
        (0.03, 3.55),
        (0.01, 3.58),
    ],
    segs=12,
)

mesh = bpy.data.meshes.new("CheKungIncenseCauldron")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "cheKungIncenseCauldron",
    out,
    "Sha Tin Che Kung Temple hexagonal pagoda bronze incense cauldron (Blender 5.2.6 LTS), 0.1 mm units.",
)
