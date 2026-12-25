"""Ten Thousand Buddhas Monastery slender golden pagoda needle spire (萬佛塔金屬針狀塔剎).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ten-thousand-buddhas/pagoda_spire.py -- src/landmarks/ten-thousand-buddhas/close/pagoda-spire.js
Local metres: origin at spire base (Z=0), total height ~2.58 m.
Explicit vertex-loop lathe loft with triangle fan caps for 100% deterministic rebuilds.
Mounted atop the compact stepped crimson hexagonal cap of the 9-storey Ten Thousand Buddhas Pagoda
(matches 2008-07-12 25.jpg, 2013-09-22 28.jpg, and 2006 H0991_Man_Fat_Tsz_Pagoda_01.JPG).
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


def add_lathe(profile, segs=20, hex_lobes=0.0, z_shift=0.0):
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


# 1. Compact gilded hexagonal base flange & bead ring (Z = 0.0 .. 0.34 m)
base_collar = [
    (0.24, 0.00),
    (0.26, 0.06),
    (0.20, 0.14),
    (0.14, 0.22),
    (0.17, 0.28),
    (0.12, 0.34),
]
add_lathe(base_collar, segs=24, hex_lobes=0.05)

# 2. Slender smoothly tapered metallic needle spire shaft (Z = 0.32 .. 2.58 m)
needle_shaft = [
    (0.105, 0.32),
    (0.092, 0.72),
    (0.078, 1.18),
    (0.064, 1.66),
    (0.048, 2.12),
    (0.032, 2.46),
    (0.014, 2.58),
]
add_lathe(needle_shaft, segs=18, hex_lobes=0.0)

mesh = bpy.data.meshes.new("TTBPagodaSpire")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "ttbPagodaSpire",
    sys.argv[sys.argv.index("--") + 1],
    "Ten Thousand Buddhas Monastery slender metallic pagoda needle spire, Blender 5.2.6 lofted, 0.1 mm units.",
)
