"""Blender 5.2.6 LTS recipe: Langham Place Shopping Mall sweeping barrel-vault silver roof canopy
with louvered mechanical skylight bays and longitudinal standing-seam ribs.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/mall_vault.py -- src/landmarks/langham-place/close/mall-vault.js

Matches 15_birdview.jpg, 22.jpg (2005-07-06) & ortho_z19.png:
  - Sweeping arched silver metallic barrel-vault roof shell with standing-seam longitudinal ribs.
  - Southern 5x2 pergola well cleanly screened by sloped louvered metal decks & transverse skylight ribs
    (NO exposed bare grey cylinders sticking out of an open hole!).
Local origin: (Three.js: x=-23.50, y=66.8, z=-18.0).
Blender (X, Y, Z_up) -> Three.js (X, Z, -Y), so local Three.js z maps to Blender y = -z.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def vault_z(x, tz):
    u = max(-1.0, min(1.0, x / 18.7))
    arch_x = 4.35 * (1.0 - u * u)
    s = (tz + 58.8) / 121.6
    long_z = 2.6 + 9.2 * math.sin(math.pi * (0.12 + 0.72 * s)) - 1.4 * (1.0 - s)
    return arch_x + long_z


def build_shell_patch(xs, tzs, thickness=1.05, z_off=0.0):
    nx, nz = len(xs), len(tzs)
    top_grid, bot_grid = [], []
    for tz in tzs:
        by = -tz
        t_row, b_row = [], []
        for ix, x in enumerate(xs):
            zt = vault_z(x, tz) + z_off
            edge_k = min(ix, nx - 1 - ix)
            th = thickness * (0.52 if edge_k == 0 else 1.0)
            t_row.append(bm.verts.new((x, by, zt)))
            b_row.append(bm.verts.new((x, by, zt - th)))
        top_grid.append(t_row)
        bot_grid.append(b_row)
    for iz in range(nz - 1):
        for ix in range(nx - 1):
            bm.faces.new((top_grid[iz][ix], top_grid[iz][ix + 1], top_grid[iz + 1][ix + 1], top_grid[iz + 1][ix]))
            bm.faces.new((bot_grid[iz][ix], bot_grid[iz + 1][ix], bot_grid[iz + 1][ix + 1], bot_grid[iz][ix + 1]))
    for ix in range(nx - 1):
        bm.faces.new((bot_grid[0][ix], bot_grid[0][ix + 1], top_grid[0][ix + 1], top_grid[0][ix]))
        bm.faces.new((top_grid[-1][ix], top_grid[-1][ix + 1], bot_grid[-1][ix + 1], bot_grid[-1][ix]))
    for iz in range(nz - 1):
        bm.faces.new((top_grid[iz][0], top_grid[iz + 1][0], bot_grid[iz + 1][0], bot_grid[iz][0]))
        bm.faces.new((bot_grid[iz][-1], bot_grid[iz + 1][-1], top_grid[iz + 1][-1], top_grid[iz][-1]))


def add_curved_beam_x(x0, x1, tz, width_z=1.35, depth_h=1.15, z_off=0.05, segs=12):
    frames = []
    for i in range(segs + 1):
        x = x0 + (x1 - x0) * (i / segs)
        zt = vault_z(x, tz) + z_off
        zb = zt - depth_h
        y0 = -(tz - width_z * 0.5)
        y1 = -(tz + width_z * 0.5)
        frames.append((
            bm.verts.new((x, y0, zb)),
            bm.verts.new((x, y1, zb)),
            bm.verts.new((x, y1, zt)),
            bm.verts.new((x, y0, zt)),
        ))
    for i in range(segs):
        f0, f1 = frames[i], frames[i + 1]
        for j in range(4):
            j2 = (j + 1) % 4
            bm.faces.new((f0[j], f0[j2], f1[j2], f1[j]))
    bm.faces.new((frames[0][3], frames[0][2], frames[0][1], frames[0][0]))
    bm.faces.new(frames[-1])


def add_curved_beam_z(x, tz0, tz1, width_x=1.40, depth_h=1.15, z_off=0.08, segs=18):
    frames = []
    for i in range(segs + 1):
        tz = tz0 + (tz1 - tz0) * (i / segs)
        by = -tz
        zt = vault_z(x, tz) + z_off
        zb = zt - depth_h
        frames.append((
            bm.verts.new((x - width_x * 0.5, by, zb)),
            bm.verts.new((x + width_x * 0.5, by, zb)),
            bm.verts.new((x + width_x * 0.5, by, zt)),
            bm.verts.new((x - width_x * 0.5, by, zt)),
        ))
    for i in range(segs):
        f0, f1 = frames[i], frames[i + 1]
        for j in range(4):
            j2 = (j + 1) % 4
            bm.faces.new((f0[j], f0[j2], f1[j2], f1[j]))
    bm.faces.new((frames[0][3], frames[0][2], frames[0][1], frames[0][0]))
    bm.faces.new(frames[-1])


# 1. Main Northern Sweeping Grand Atrium Roof Canopy (solid smooth barrel vault, tz = +4.5 .. +62.8)
xs_full = [-18.7 + 37.4 * i / 18 for i in range(19)]
tzs_north = [4.5 + (62.8 - 4.5) * i / 18 for i in range(19)]
build_shell_patch(xs_full, tzs_north, thickness=1.10)

# 2. Southern Perimeter Framing Aprons around the 5x2 Recessed Louvered Skylight Well (tz = -58.8 .. +4.5)
xs_west = [-18.7 + (-10.8 - (-18.7)) * i / 5 for i in range(6)]
xs_east = [10.8 + (18.7 - 10.8) * i / 5 for i in range(6)]
tzs_south_side = [-58.8 + (4.5 - (-58.8)) * i / 16 for i in range(17)]
build_shell_patch(xs_west, tzs_south_side, thickness=1.05)
build_shell_patch(xs_east, tzs_south_side, thickness=1.05)

# South end closing apron
xs_mid = [-10.8 + 21.6 * i / 8 for i in range(9)]
tzs_cap = [-58.8, -55.15, -51.5]
build_shell_patch(xs_mid, tzs_cap, thickness=1.05)

# Recessed louvered roof deck screening the 5x2 well cleanly (no exposed bare barrels!)
tzs_well = [-51.5 + 56.0 * i / 10 for i in range(11)]
build_shell_patch(xs_mid, tzs_well, thickness=0.45, z_off=-1.25)

# 3. White Architectural Pergola Grid + Fine Skylight Louver Slats over the 5x2 Recessed Well
add_curved_beam_z(0.0, -51.8, 4.8, width_x=1.45, depth_h=1.15, z_off=0.14, segs=16)
add_curved_beam_z(-10.8, -51.8, 4.8, width_x=1.20, depth_h=1.22, z_off=0.16, segs=16)
add_curved_beam_z(10.8, -51.8, 4.8, width_x=1.20, depth_h=1.22, z_off=0.16, segs=16)
for k in range(6):
    tz_rib = -51.5 + k * (56.0 / 5.0)
    add_curved_beam_x(-11.2, 11.2, tz_rib, width_z=1.55, depth_h=1.10, z_off=0.16, segs=10)
# Fine secondary architectural louver slats screening each of the 5 recessed bays
for k in range(5):
    for sub in (0.28, 0.50, 0.72):
        tz_slat = -51.5 + (k + sub) * (56.0 / 5.0)
        add_curved_beam_x(-10.5, 10.5, tz_slat, width_z=0.38, depth_h=0.38, z_off=-0.38, segs=8)

# 4. Crisp longitudinal architectural standing-seam ribs & bullnose eaves across the vault (22.jpg!)
for rx in (-18.55, -13.0, -6.5, 0.0, 6.5, 13.0, 18.55):
    w_r = 0.55 if abs(rx) > 18 else 0.24
    h_r = 0.65 if abs(rx) > 18 else 0.28
    tz0_r = -58.8 if abs(rx) > 11.0 else 4.5
    add_curved_beam_z(rx, tz0_r, 62.8, width_x=w_r, depth_h=h_r, z_off=0.14, segs=22)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("LanghamMallVault")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("MallVault", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(42.0)
deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
eval_mesh = eval_obj.to_mesh()

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_mesh,
    "lpMallVault",
    out_path,
    "Langham Place Shopping Mall sweeping barrel-vault silver roof canopy & louvered skylight pergola (Blender 5.2.6 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
