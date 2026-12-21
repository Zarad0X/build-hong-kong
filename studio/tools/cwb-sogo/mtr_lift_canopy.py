"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/mtr_lift_canopy.py -- src/landmarks/cwb-sogo/close/mtr-lift-canopy.js
MTR Causeway Bay Station Exit D1 (Lockhart Road) brushed stainless-steel curved wing lift canopy
(refs/curated/06.jpg: January 2025 photo of MTR Causeway Bay Station Exit D1 lift pavilion).
Origin at center of lift portal at canopy mounting height (y=0 -> soffit base, extends +Z forward 1.95 m,
spans width X = -2.35..+2.35 m with aerodynamic downward-curved wing camber and underside structural ribs).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, pi, radians
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

HALF_W = 2.35
DEPTH_B = -0.30
DEPTH_F = 1.95
N_Z = 16

def V(x, y_three, z_three):
    return bm.verts.new((x, -z_three, y_three))

# Aerodynamic arched wing profile along depth z (from back z=-0.30 to front bullnose z=+1.95)
def wing_y_top(u):
    # u in [0,1]: rises gently from back (0.58 m), crests around u=0.25 (0.64 m), sweeps down to front lip (0.14 m)
    return 0.58 - 0.44 * (u ** 1.55) + 0.08 * (1.0 - cos(pi * min(u * 2.0, 1.0))) * (1.0 - u)

def wing_y_bot(u):
    # Underside soffit curves smoothly from 0.06 m at back up to 0.14 m at crisp bullnose front edge
    return 0.06 + 0.08 * (u ** 0.85) + 0.05 * (1.0 - (2.0 * u - 1.0) ** 2)

# Build main curved stainless-steel wing shell with subtle transverse crown (higher in center, tapered at tips)
NX = 10
top_grid = []
bot_grid = []
for ix in range(NX + 1):
    s = -1.0 + 2.0 * ix / NX
    x = s * HALF_W
    crown = 0.08 * (1.0 - s * s)
    t_row, b_row = [], []
    for iz in range(N_Z + 1):
        u = iz / N_Z
        z = DEPTH_B + (DEPTH_F - DEPTH_B) * u
        yt = wing_y_top(u) + crown * (1.0 - 0.4 * u)
        yb = wing_y_bot(u) + crown * 0.5 * (1.0 - 0.4 * u)
        if iz == N_Z:
            # Crisp rounded bullnose tip merges top & bottom at front edge
            ym = 0.5 * (yt + yb)
            t_row.append(V(x, ym + 0.035, z))
            b_row.append(V(x, ym - 0.035, z))
        else:
            t_row.append(V(x, yt, z))
            b_row.append(V(x, yb, z))
    top_grid.append(t_row)
    bot_grid.append(b_row)

# Top and bottom surfaces
for ix in range(NX):
    for iz in range(N_Z):
        bm.faces.new((top_grid[ix][iz], top_grid[ix + 1][iz], top_grid[ix + 1][iz + 1], top_grid[ix][iz + 1]))
        bm.faces.new((bot_grid[ix][iz], bot_grid[ix][iz + 1], bot_grid[ix + 1][iz + 1], bot_grid[ix + 1][iz]))

# Front bullnose & back edge caps
for ix in range(NX):
    bm.faces.new((top_grid[ix][N_Z], top_grid[ix + 1][N_Z], bot_grid[ix + 1][N_Z], bot_grid[ix][N_Z]))
    bm.faces.new((bot_grid[ix][0], bot_grid[ix + 1][0], top_grid[ix + 1][0], top_grid[ix][0]))

# Left & right tapered wing-tip cheek plates
for iz in range(N_Z):
    bm.faces.new((bot_grid[0][iz], top_grid[0][iz], top_grid[0][iz + 1], bot_grid[0][iz + 1]))
    bm.faces.new((top_grid[NX][iz], bot_grid[NX][iz], bot_grid[NX][iz + 1], top_grid[NX][iz + 1]))

# Add 4 sculpted curved cantilever structural ribs underneath (visible in curated/06.jpg)
for rx in (-1.85, -0.70, 0.70, 1.85):
    hw = 0.045
    rib_top_l, rib_top_r, rib_bot_l, rib_bot_r = [], [], [], []
    for iz in range(0, N_Z - 1, 2):
        u = iz / N_Z
        z = DEPTH_B + (DEPTH_F - DEPTH_B) * u
        yb = wing_y_bot(u) + 0.02
        drop = 0.24 * (1.0 - u) + 0.04
        rib_top_l.append(V(rx - hw, yb, z))
        rib_top_r.append(V(rx + hw, yb, z))
        rib_bot_l.append(V(rx - hw, yb - drop, z))
        rib_bot_r.append(V(rx + hw, yb - drop, z))
    m = len(rib_top_l)
    for k in range(m - 1):
        bm.faces.new((rib_bot_l[k], rib_bot_r[k], rib_bot_r[k + 1], rib_bot_l[k + 1]))
        bm.faces.new((rib_top_r[k], rib_bot_r[k], rib_bot_r[k + 1], rib_top_r[k + 1]))
        bm.faces.new((rib_bot_l[k], rib_top_l[k], rib_top_l[k + 1], rib_bot_l[k + 1]))
    bm.faces.new((rib_top_l[0], rib_bot_l[0], rib_bot_r[0], rib_top_r[0]))
    bm.faces.new((rib_top_r[-1], rib_bot_r[-1], rib_bot_l[-1], rib_top_l[-1]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > radians(36.0)]
bmesh.ops.split_edges(bm, edges=sharp)
bmesh.ops.triangulate(bm, faces=bm.faces)

me = bpy.data.meshes.new("SogoMtrLiftCanopy")
bm.to_mesh(me)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(me, "sogoMtrLiftCanopy", out, "MTR Causeway Bay Station Exit D1 curved steel lift canopy (Blender 5.2).")
