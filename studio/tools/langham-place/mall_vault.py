"""Blender 5.2.6 LTS recipe: Langham Place Shopping Mall sweeping barrel-vault silver roof canopy
with southern cooling-tower pergola frame.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/mall_vault.py -- src/landmarks/langham-place/close/mall-vault.js

Local origin: (Three.js: x=-23.50, y=68.0, z=-18.0).
Spans Three.js X in [-42.2, -4.8] (width 37.4 m across mall & overhanging atrium eaves)
and Three.js Z in [-76.8, +44.8] (length 121.6 m from south cube to north atrium edge).
Recall Blender (X, Y, Z_up) -> Three.js (X, Z, -Y), so local Three.js z maps to Blender y = -z.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from pathlib import Path
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def vault_z(x, tz):
    """Height (m above local y=68 m) of the sweeping arched mall roof shell.
    tz is local Three.js z in [-58.8 (south), +62.8 (north)].
    Matches 15_birdview.jpg and 10_cordis_day_rgb.jpg:
      - Transverse camber across X (half-width 18.7 m): arches +4.2 m higher at centerline.
      - Longitudinal rise toward North Grand Atrium (tz = +15..+40): crests +11.5 m,
        sloping down gently to +2.8 m at south cube and curving smoothly to +7.8 m at north lip.
    """
    u = max(-1.0, min(1.0, x / 18.7))
    # Smooth transverse barrel arch
    arch_x = 4.35 * (1.0 - u * u)
    # Longitudinal profile (south tz=-58.8 .. north tz=+62.8)
    s = (tz + 58.8) / 121.6  # 0 at south, 1 at north
    # Gentle arch peaking near s = 0.68 (over the 9-storey Grand Atrium)
    long_z = 2.6 + 9.2 * math.sin(math.pi * (0.12 + 0.72 * s)) - 1.4 * (1.0 - s)
    return arch_x + long_z


def build_shell_patch(xs, tzs, thickness=1.05):
    """Create a solid curved roof shell grid over x in xs and Three.js z in tzs."""
    nx, nz = len(xs), len(tzs)
    top_grid = []
    bot_grid = []
    for iz, tz in enumerate(tzs):
        by = -tz  # Blender Y = -Three.js Z
        t_row, b_row = [], []
        for ix, x in enumerate(xs):
            zt = vault_z(x, tz)
            # Tapered bullnose eaves at outer edges
            edge_k = min(ix, nx - 1 - ix)
            th = thickness * (0.48 if edge_k == 0 else 1.0)
            t_row.append(bm.verts.new((x, by, zt)))
            b_row.append(bm.verts.new((x, by, zt - th)))
        top_grid.append(t_row)
        bot_grid.append(b_row)

    for iz in range(nz - 1):
        for ix in range(nx - 1):
            # Top face (+Z normal)
            bm.faces.new((top_grid[iz][ix], top_grid[iz][ix + 1], top_grid[iz + 1][ix + 1], top_grid[iz + 1][ix]))
            # Bottom face (-Z normal)
            bm.faces.new((bot_grid[iz][ix], bot_grid[iz + 1][ix], bot_grid[iz + 1][ix + 1], bot_grid[iz][ix + 1]))

    # Perimeter fascia sides
    for ix in range(nx - 1):
        bm.faces.new((bot_grid[0][ix], bot_grid[0][ix + 1], top_grid[0][ix + 1], top_grid[0][ix]))
        bm.faces.new((top_grid[-1][ix], top_grid[-1][ix + 1], bot_grid[-1][ix + 1], bot_grid[-1][ix]))
    for iz in range(nz - 1):
        bm.faces.new((top_grid[iz][0], top_grid[iz + 1][0], bot_grid[iz + 1][0], bot_grid[iz][0]))
        bm.faces.new((bot_grid[iz][-1], bot_grid[iz + 1][-1], top_grid[iz + 1][-1], top_grid[iz][-1]))


def add_curved_beam_x(x0, x1, tz, width_z=1.35, depth_h=1.15, z_off=0.05, segs=12):
    """Curved transverse pergola girder following the barrel vault arch across X."""
    frames = []
    for i in range(segs + 1):
        x = x0 + (x1 - x0) * (i / segs)
        zt = vault_z(x, tz) + z_off
        zb = zt - depth_h
        y0 = -(tz - width_z * 0.5)
        y1 = -(tz + width_z * 0.5)
        v0 = bm.verts.new((x, y0, zb))
        v1 = bm.verts.new((x, y1, zb))
        v2 = bm.verts.new((x, y1, zt))
        v3 = bm.verts.new((x, y0, zt))
        frames.append((v0, v1, v2, v3))
    for i in range(segs):
        f0, f1 = frames[i], frames[i + 1]
        for j in range(4):
            j2 = (j + 1) % 4
            bm.faces.new((f0[j], f0[j2], f1[j2], f1[j]))
    bm.faces.new((frames[0][3], frames[0][2], frames[0][1], frames[0][0]))
    bm.faces.new(frames[-1])


def add_curved_beam_z(x, tz0, tz1, width_x=1.40, depth_h=1.15, z_off=0.08, segs=18):
    """Curved longitudinal pergola spine/edge beam following vault profile along Z."""
    frames = []
    for i in range(segs + 1):
        tz = tz0 + (tz1 - tz0) * (i / segs)
        by = -tz
        zt = vault_z(x, tz) + z_off
        zb = zt - depth_h
        v0 = bm.verts.new((x - width_x * 0.5, by, zb))
        v1 = bm.verts.new((x + width_x * 0.5, by, zb))
        v2 = bm.verts.new((x + width_x * 0.5, by, zt))
        v3 = bm.verts.new((x - width_x * 0.5, by, zt))
        frames.append((v0, v1, v2, v3))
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

# 2. Southern Perimeter Framing Aprons around the 5x2 Recessed Cooling-Tower Well (tz = -58.8 .. +4.5)
#    Opening spans X in [-10.8, +10.8], tz in [-51.5, +4.5] (matching LandsD orthophoto & 15_birdview.jpg!)
xs_west = [-18.7 + (-10.8 - (-18.7)) * i / 5 for i in range(6)]
xs_east = [10.8 + (18.7 - 10.8) * i / 5 for i in range(6)]
tzs_south_side = [-58.8 + (4.5 - (-58.8)) * i / 16 for i in range(17)]
build_shell_patch(xs_west, tzs_south_side, thickness=1.05)
build_shell_patch(xs_east, tzs_south_side, thickness=1.05)

# South end closing apron (tz = -58.8 .. -51.5 across middle opening)
xs_mid = [-10.8 + 21.6 * i / 8 for i in range(9)]
tzs_cap = [-58.8, -55.15, -51.5]
build_shell_patch(xs_mid, tzs_cap, thickness=1.05)

# 3. Iconic White Architectural Pergola Grid over the 5x2 Cooling-Tower Well (matches ortho_z19.png!)
#    Central spine + 6 transverse ribs forming 5 twin-bays across the well
add_curved_beam_z(0.0, -51.8, 4.8, width_x=1.45, depth_h=1.10, z_off=0.12, segs=16)
add_curved_beam_z(-10.8, -51.8, 4.8, width_x=1.20, depth_h=1.18, z_off=0.15, segs=16)
add_curved_beam_z(10.8, -51.8, 4.8, width_x=1.20, depth_h=1.18, z_off=0.15, segs=16)
for k in range(6):
    tz_rib = -51.5 + k * (56.0 / 5.0)
    add_curved_beam_x(-11.2, 11.2, tz_rib, width_z=1.55, depth_h=1.05, z_off=0.14, segs=10)

# 4. Crisp longitudinal architectural standing-seam / bullnose trim ribs along both eaves
add_curved_beam_z(-18.55, -58.8, 62.8, width_x=0.55, depth_h=0.65, z_off=0.10, segs=28)
add_curved_beam_z(18.55, -58.8, 62.8, width_x=0.55, depth_h=0.65, z_off=0.10, segs=28)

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
    "Langham Place Shopping Mall sweeping barrel-vault roof canopy & pergola grid (Blender 5.2.6 LTS, 0.1 mm units).",
)
eval_obj.to_mesh_clear()
