"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/mtr_lift_canopy.py -- src/landmarks/cwb-sogo/close/mtr-lift-canopy.js
MTR Causeway Bay Station Exit D1 (Lockhart Road) smoothly curved brushed stainless-steel bullnose
lift canopy with integrated horizontal stainless louver fascia beneath (verified from 06.jpg 2025-01 & 08.jpg 2022-11).
Origin at center of lift portal at soffit mounting height (y=0 -> soffit base, extends +Z forward 1.65 m,
spans width X = -2.35..+2.35 m; scaled X by 0.60 when mounted west-facing at Lockhart Rd).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, radians
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

HALF_W = 2.35
DEPTH_B = -0.20
DEPTH_F = 1.68
N_Z = 22
NX = 14

def V(x, y_three, z_three):
    return bm.verts.new((x, -z_three, y_three))

# Smooth aerodynamic curved brushed stainless-steel wing hood matching 06.jpg with sculpted thick rounded bullnose lip!
def wing_y_top(u):
    # Convex downward-sweeping stainless hood from back (0.60 m) curving gracefully down to thick sculpted bullnose (0.20 m)
    return 0.60 - 0.40 * (u ** 1.72) + 0.08 * sin(pi * u)

def wing_y_bot(u):
    # Clean smooth curved soffit arch (0.04 m back -> 0.07 m front, giving a sturdy 13 cm rounded stainless front lip!)
    return 0.04 + 0.03 * (u ** 0.90) + 0.06 * sin(pi * u)

top_grid = []
bot_grid = []
nose_top = []
nose_bot = []
for ix in range(NX + 1):
    s = -1.0 + 2.0 * ix / NX
    x = s * HALF_W
    crown = 0.055 * (1.0 - s * s)
    t_row, b_row = [], []
    for iz in range(N_Z + 1):
        u = iz / N_Z
        z = DEPTH_B + (DEPTH_F - DEPTH_B) * u
        yt = wing_y_top(u) + crown * (1.0 - 0.45 * u)
        yb = wing_y_bot(u) + crown * 0.35 * (1.0 - 0.45 * u)
        if iz == N_Z:
            ym = 0.5 * (yt + yb)
            t_row.append(V(x, ym + 0.068, z))
            b_row.append(V(x, ym - 0.068, z))
            # Rounded front bullnose extension catching metallic specular highlights across the curved lip (06.jpg!)
            nose_top.append(V(x, ym + 0.044, z + 0.048))
            nose_bot.append(V(x, ym - 0.044, z + 0.048))
        else:
            t_row.append(V(x, yt, z))
            b_row.append(V(x, yb, z))
    top_grid.append(t_row)
    bot_grid.append(b_row)

# Main smooth hood shell
for ix in range(NX):
    for iz in range(N_Z):
        bm.faces.new((top_grid[ix][iz], top_grid[ix + 1][iz], top_grid[ix + 1][iz + 1], top_grid[ix][iz + 1]))
        bm.faces.new((bot_grid[ix][iz], bot_grid[ix][iz + 1], bot_grid[ix + 1][iz + 1], bot_grid[ix + 1][iz]))

# Sculpted 3-facet rounded front bullnose lip & back seal
for ix in range(NX):
    bm.faces.new((top_grid[ix][N_Z], top_grid[ix + 1][N_Z], nose_top[ix + 1], nose_top[ix]))
    bm.faces.new((nose_top[ix], nose_top[ix + 1], nose_bot[ix + 1], nose_bot[ix]))
    bm.faces.new((nose_bot[ix], nose_bot[ix + 1], bot_grid[ix + 1][N_Z], bot_grid[ix][N_Z]))
    bm.faces.new((bot_grid[ix][0], bot_grid[ix + 1][0], top_grid[ix + 1][0], top_grid[ix][0]))

# Side cheek caps (including rounded nose cap!)
for iz in range(N_Z):
    bm.faces.new((bot_grid[0][iz], top_grid[0][iz], top_grid[0][iz + 1], bot_grid[0][iz + 1]))
    bm.faces.new((top_grid[NX][iz], bot_grid[NX][iz], bot_grid[NX][iz + 1], top_grid[NX][iz + 1]))
bm.faces.new((bot_grid[0][N_Z], top_grid[0][N_Z], nose_top[0], nose_bot[0]))
bm.faces.new((top_grid[NX][N_Z], bot_grid[NX][N_Z], nose_bot[NX], nose_top[NX]))

# Sleek slim longitudinal seam lines along curved underside (flush architectural joints, matching 06.jpg!)
for rx in (-1.55, 0.0, 1.55):
    hw = 0.018
    for iz in range(0, N_Z - 1, 2):
        u0, u1 = iz / N_Z, (iz + 2) / N_Z
        z0 = DEPTH_B + (DEPTH_F - DEPTH_B) * u0
        z1 = DEPTH_B + (DEPTH_F - DEPTH_B) * u1
        y0, y1 = wing_y_bot(u0), wing_y_bot(u1)
        d0, d1 = 0.045 * (1.0 - 0.5 * u0), 0.045 * (1.0 - 0.5 * u1)
        a0, a1 = V(rx - hw, y0, z0), V(rx + hw, y0, z0)
        b0, b1 = V(rx - hw, y0 - d0, z0), V(rx + hw, y0 - d0, z0)
        c0, c1 = V(rx - hw, y1, z1), V(rx + hw, y1, z1)
        e0, e1 = V(rx - hw, y1 - d1, z1), V(rx + hw, y1 - d1, z1)
        bm.faces.new((b0, b1, e1, e0))
        bm.faces.new((a1, b1, e1, c1))
        bm.faces.new((b0, a0, c0, e0))

# Integrated crisp horizontal stainless-steel louver fascia slats right under the canopy back edge (06.jpg!)
for k in range(5):
    ly = -0.10 - k * 0.14
    z_back, z_front = -0.08, 0.12
    x0, x1 = -HALF_W + 0.08, HALF_W - 0.08
    v0 = V(x0, ly + 0.045, z_back)
    v1 = V(x1, ly + 0.045, z_back)
    v2 = V(x1, ly,         z_front)
    v3 = V(x0, ly,         z_front)
    u0 = V(x0, ly + 0.025, z_back)
    u1 = V(x1, ly + 0.025, z_back)
    u2 = V(x1, ly - 0.020, z_front)
    u3 = V(x0, ly - 0.020, z_front)
    bm.faces.new((v0, v1, v2, v3))
    bm.faces.new((u3, u2, u1, u0))
    bm.faces.new((v3, v2, u2, u3))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > radians(38.0)]
bmesh.ops.split_edges(bm, edges=sharp)
bmesh.ops.triangulate(bm, faces=bm.faces)

me = bpy.data.meshes.new("SogoMtrLiftCanopy")
bm.to_mesh(me)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(me, "sogoMtrLiftCanopy", out, "MTR Causeway Bay Station Exit D1 smoothly curved brushed steel lift canopy with louvers (Blender 5.2).")
