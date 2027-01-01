"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-museum/wave-sculpture.py -- src/landmarks/science-museum/close/wave-sculpture.js
Sculpted white curved-ribbed wave shell at the foot of the Piazza Stairs slope
(evidenced in Wikimedia Commons 2022 11.jpg bottom-left & 25.jpg right):
continuous concave curved white backing shell carrying 17 bold sculpted parallel white ribs.
Local metres: origin at ground center of base pad, Z up in Blender.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

# 1) Continuous solid doubly-curved white backing scoop shell (3.45 m long, sweeping up to 1.38 m crest)
nu = 34
nv = 14
span_x = 3.45


def shell_point(u, v):
    x = (u - 0.5) * span_x
    env = math.sin(math.pi * (0.10 + 0.80 * (u ** 0.88)))
    crest_h = 0.44 + 0.96 * (env ** 0.82)
    chord_y = 0.86 + 0.78 * (env ** 0.65)
    y_loc = (v - 0.5) * chord_y
    # Pronounced concave scoop curve rising toward rear crest (v=1)
    z_base = 0.16 + crest_h * (v ** 1.45) - 0.18 * math.sin(math.pi * v) * env
    return x, y_loc, z_base, env


top_grid = []
bot_grid = []
for iu in range(nu + 1):
    u = iu / nu
    top_row = []
    bot_row = []
    for iv in range(nv + 1):
        v = iv / nv
        x, y, z, env = shell_point(u, v)
        thick = 0.08 + 0.04 * math.sin(math.pi * v) * env
        top_row.append(bm.verts.new((x, y, z)))
        bot_row.append(bm.verts.new((x, y, max(0.05, z - thick))))
    top_grid.append(top_row)
    bot_grid.append(bot_row)

for iu in range(nu):
    for iv in range(nv):
        bm.faces.new((top_grid[iu][iv], top_grid[iu + 1][iv], top_grid[iu + 1][iv + 1], top_grid[iu][iv + 1]))
        bm.faces.new((bot_grid[iu][iv + 1], bot_grid[iu + 1][iv + 1], bot_grid[iu + 1][iv], bot_grid[iu][iv]))
for iu in range(nu):
    bm.faces.new((bot_grid[iu][0], bot_grid[iu + 1][0], top_grid[iu + 1][0], top_grid[iu][0]))
    bm.faces.new((top_grid[iu][nv], top_grid[iu + 1][nv], bot_grid[iu + 1][nv], bot_grid[iu][nv]))
for iv in range(nv):
    bm.faces.new((top_grid[0][iv], top_grid[0][iv + 1], bot_grid[0][iv + 1], bot_grid[0][iv]))
    bm.faces.new((bot_grid[nu][iv], bot_grid[nu][iv + 1], top_grid[nu][iv + 1], top_grid[nu][iv]))

# 2) 17 bold sculpted parallel curved white louver ribs rising cleanly 0.11 m proud of the concave shell
#    creating unmistakable rhythmic architectural rib shadows (matching 11.jpg & 25.jpg!)
num_ribs = 17
rib_w = 0.052
rib_segs = 12
for k in range(num_ribs):
    u = (k + 0.5) / num_ribs
    pts_bot = []
    pts_top = []
    for s in range(rib_segs + 1):
        v = s / rib_segs
        x, y, z, env = shell_point(u, v)
        # Bold sculpted fin profile rising 0.11 m proud above the backing shell along the scoop
        lift = 0.035 + 0.105 * math.sin(math.pi * (0.08 + 0.84 * v)) * (0.65 + 0.35 * env)
        pts_bot.append((x, y, z - 0.02))
        pts_top.append((x, y, z + lift))
    # Build closed fin prism along the curve
    vL = [bm.verts.new((x - rib_w * 0.5, y, z)) for (x, y, z) in pts_top] + [
        bm.verts.new((x - rib_w * 0.5, y, z)) for (x, y, z) in reversed(pts_bot)
    ]
    vR = [bm.verts.new((x + rib_w * 0.5, y, z)) for (x, y, z) in pts_top] + [
        bm.verts.new((x + rib_w * 0.5, y, z)) for (x, y, z) in reversed(pts_bot)
    ]
    bm.faces.new(list(reversed(vL)))
    bm.faces.new(vR)
    m = len(vL)
    for i in range(m):
        j = (i + 1) % m
        bm.faces.new((vL[i], vL[j], vR[j], vR[i]))

# 3) Two recessed pedestal supports anchoring the curved ribbed shell onto its plinth
for sx in (-0.95, 0.95):
    bmesh.ops.create_cube(
        bm, size=1.0,
        matrix=Matrix.Translation((sx, 0.04, 0.20)) @ Matrix.Diagonal((0.24, 0.58, 0.40, 1.0))
    )

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("ScienceWaveSculpture")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("ScienceWaveSculpture", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.use_edge_angle = True
split.split_angle = math.radians(36.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "makeScienceWaveSculpture",
    sys.argv[sys.argv.index("--") + 1],
    "Hong Kong Science Museum Lower Piazza sculpted curved-ribbed white wave sculpture, Blender 5.2, 0.1 mm units.",
    stable=True,
)
