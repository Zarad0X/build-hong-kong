"""King Yin Lei Semicircular Front Garden pedestal flower urn (前院欄杆雕花石缽).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/king-yin-lei/garden_urn.py -- src/landmarks/king-yin-lei/close/garden-urn.js
Local metres: origin at bottom of pedestal resting on parapet pier, +Z up, height = 0.72 m.
Matches 04_King_Yin_Lei_Garden.jpg & 13_景賢里.JPG classical-Chinese fluted chalice urns.
Explicit deterministic lathe geometry (100% byte-for-byte reproducible).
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


def add_lathe(profile, segs=18, flute_amp=0.0, flute_freq=12):
    rings = []
    for r, z, f_scale in profile:
        ring = []
        for i in range(segs):
            th = 2.0 * math.pi * i / segs
            rr = max(0.004, r * (1.0 + flute_amp * f_scale * math.cos(flute_freq * th)))
            ring.append(bm.verts.new(Vector((rr * math.cos(th), rr * math.sin(th), z))))
        rings.append(ring)
    c_bot = bm.verts.new(Vector((0.0, 0.0, profile[0][1])))
    c_top = bm.verts.new(Vector((0.0, 0.0, profile[-1][1])))
    for i in range(segs):
        i2 = (i + 1) % segs
        bm.faces.new((c_bot, rings[0][i2], rings[0][i]))
        bm.faces.new((c_top, rings[-1][i], rings[-1][i2]))
    for j in range(len(rings) - 1):
        r0, r1 = rings[j], rings[j + 1]
        for i in range(segs):
            i2 = (i + 1) % segs
            bm.faces.new((r0[i], r0[i2], r1[i2], r1[i]))


def add_square_plinth(w, z0, z1):
    hw = w * 0.5
    b = [bm.verts.new(Vector((sx * hw, sy * hw, z0))) for sx, sy in ((-1,-1),(1,-1),(1,1),(-1,1))]
    t = [bm.verts.new(Vector((sx * hw, sy * hw, z1))) for sx, sy in ((-1,-1),(1,-1),(1,1),(-1,1))]
    bm.faces.new((b[0], b[3], b[2], b[1]))
    bm.faces.new((t[0], t[1], t[2], t[3]))
    for i in range(4):
        i2 = (i + 1) % 4
        bm.faces.new((b[i], b[i2], t[i2], t[i]))


# Square stepped terrazzo base sitting on parapet pier cap
add_square_plinth(0.36, 0.00, 0.06)
add_square_plinth(0.30, 0.06, 0.11)

# Classical fluted chalice urn profile: (radius, z, flute_weight)
urn_profile = [
    (0.145, 0.11, 0.0),
    (0.125, 0.15, 0.2),
    (0.092, 0.21, 0.4),
    (0.112, 0.25, 0.2),   # central stem collar ring
    (0.090, 0.29, 0.3),
    (0.145, 0.35, 0.8),   # lower gadrooned bowl swell
    (0.215, 0.43, 1.0),   # wide fluted chalice belly
    (0.245, 0.51, 0.9),
    (0.235, 0.57, 0.5),
    (0.275, 0.62, 0.3),   # rolled scalloped rim flare
    (0.282, 0.66, 0.2),
    (0.250, 0.68, 0.0),   # top rim lip
    (0.215, 0.65, 0.0),   # recessed soil basin
    (0.195, 0.58, 0.0),
]
add_lathe(urn_profile, segs=24, flute_amp=0.055, flute_freq=12)

mesh = bpy.data.meshes.new("KylGardenUrn")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "kylGardenUrn",
    sys.argv[sys.argv.index("--") + 1],
    "King Yin Lei fluted classical-Chinese parapet flower urn, Blender 5.2.6 deterministic, 0.1 mm units.",
)
