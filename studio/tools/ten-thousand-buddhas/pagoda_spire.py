"""Ten Thousand Buddhas Monastery sculpted hexagonal pavilion finial & pagoda lotus spire crown (六角寶頂與佛塔塔剎).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/pagoda_spire.py -- src/landmarks/ten-thousand-buddhas/close/pagoda-spire.js
Local metres: origin at spire base (Z=0), total height ~3.45 m.
Explicit vertex-loop lathe loft with triangle fan caps for 100% deterministic rebuilds.
Mounted crowning the 9-storey Ten Thousand Buddhas Pagoda and scaled (0.32x) on Skanda/Guanyin Pavilion.
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_lathe(profile, segs=24, hex_lobes=0.0, z_shift=0.0):
    rings = []
    for r, z in profile:
        ring = []
        for i in range(segs):
            a = (i / segs) * math.tau
            lobe = 1.0 + hex_lobes * math.cos(6.0 * a)
            rr = r * lobe
            ring.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), z + z_shift)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    cb = bm.verts.new((0.0, 0.0, profile[0][1] + z_shift))
    ct = bm.verts.new((0.0, 0.0, profile[-1][1] + z_shift))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((cb, rings[0][j], rings[0][i]))
        bm.faces.new((ct, rings[-1][i], rings[-1][j]))


# 1. Six-petal gilded lotus collar base (Z = 0.0 .. 0.42 m)
lotus_base = [
    (0.56, 0.00),
    (0.64, 0.12),
    (0.58, 0.24),
    (0.42, 0.34),
    (0.32, 0.42),
]
add_lathe(lotus_base, segs=24, hex_lobes=0.08)

# 2. Stepped sacred jewel gourd & wheel rings (寶珠相輪, Z = 0.40 .. 1.24 m)
jewel_rings = [
    (0.30, 0.40),
    (0.44, 0.54),
    (0.42, 0.66),
    (0.24, 0.78),
    (0.36, 0.88),
    (0.34, 0.96),
    (0.20, 1.04),
    (0.30, 1.12),
    (0.26, 1.20),
    (0.16, 1.28),
]
add_lathe(jewel_rings, segs=24, hex_lobes=0.0)

# 3. Slender tapered golden spire shaft (剎桿, Z = 1.24 .. 3.45 m, matches pagoda-h0991-01.jpg)
spire_shaft = [
    (0.17, 1.24),
    (0.145, 1.65),
    (0.122, 2.15),
    (0.098, 2.65),
    (0.074, 3.15),
    (0.056, 3.36),
    (0.020, 3.45),
]
add_lathe(spire_shaft, segs=18, hex_lobes=0.0)

# 4. Six sculpted upward lotus petals hugging the collar (explicit deterministic loft)
for k in range(6):
    a0 = k * (math.tau / 6.0)
    ca, sa = math.cos(a0), math.sin(a0)
    tx, ty = -sa, ca
    # 4-ring curved petal lobe
    p_rings = []
    for t, w, rad, z in (
        (0.0, 0.16, 0.48, 0.04),
        (0.35, 0.20, 0.62, 0.16),
        (0.75, 0.15, 0.56, 0.32),
        (1.0, 0.03, 0.38, 0.46),
    ):
        pts = [
            bm.verts.new(((rad - 0.04) * ca - w * tx, (rad - 0.04) * sa - w * ty, z)),
            bm.verts.new(((rad + 0.05) * ca, (rad + 0.05) * sa, z)),
            bm.verts.new(((rad - 0.04) * ca + w * tx, (rad - 0.04) * sa + w * ty, z)),
            bm.verts.new(((rad - 0.12) * ca, (rad - 0.12) * sa, z)),
        ]
        p_rings.append(pts)
    for r_i in range(len(p_rings) - 1):
        q0, q1 = p_rings[r_i], p_rings[r_i + 1]
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((q0[j], q0[jn], q1[jn], q1[j]))
    bm.faces.new((p_rings[-1][0], p_rings[-1][1], p_rings[-1][2], p_rings[-1][3]))

mesh = bpy.data.meshes.new("TTBPagodaSpire")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "ttbPagodaSpire",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery lotus pagoda spire & pavilion finial, Blender 5.2.6 lofted, 0.1 mm units.",
)
