"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/walled-city-model.py -- src/landmarks/kwc-park/close/walled-city-model.js
1:200 Cast Bronze Scale Model of the historic Kowloon Walled City (九龍寨城銅鑄模型)
displayed on the sloped granite pedestal in South Gate Plaza.
Metres, origin at base center of the cast bronze relief (~1.72 m × 1.24 m × 0.34 m tall), Z up.
Features the dense interlocking 10-14 storey tenement massing, curved Tung Tau Tsuen Road edge,
rooftop penthouses/water tanks, and the iconic sunken central courtyard preserving the miniature Yamen!
Ref: Kowloon Walled City Statue.jpg & The Model Of Kowloon Walled City.jpg.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def det_hash(ix, iy, salt=0):
    n = (ix * 374761393 + iy * 668265263 + salt * 1442695041) & 0xFFFFFFFF
    n = ((n ^ (n >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((n ^ (n >> 16)) & 0xFFFF) / 65535.0


def add_box(cx, cy, z0, sx, sy, sz, yaw=0.0):
    if sx <= 0.002 or sy <= 0.002 or sz <= 0.002:
        return
    m = Matrix.Translation((cx, cy, z0 + sz * 0.5)) @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Diagonal((sx, sy, sz, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=m)


# Thin bronze baseplate conforming to the historic Walled City polygon (slightly curved south/north edge)
add_box(0.0, 0.0, 0.0, 1.66, 1.18, 0.018)

# Dense city grid: 11 columns × 8 rows of irregular multi-storey tenement towers around the hollow Yamen courtyard
cols, rows = 11, 8
w_tot, d_tot = 1.62, 1.14
cw, cd = w_tot / cols, d_tot / rows

for ix in range(cols):
    for iy in range(rows):
        cx = -w_tot * 0.5 + (ix + 0.5) * cw
        cy = -d_tot * 0.5 + (iy + 0.5) * cd
        # Slight historic curve along Tung Tau Tsuen Road (-Y edge in Blender -> +Z in Three.js)
        curve_shift = -0.055 * (1.0 - (cx / (w_tot * 0.5)) ** 2)
        cy += curve_shift * (0.65 if iy < 3 else 0.25)

        # Leave open central rectangular void for the surviving 1847 Yamen courtyard (just like the real statue!)
        if 4 <= ix <= 5 and 3 <= iy <= 4:
            continue

        # Subtle narrow alley gaps and organic building footprints
        h_r = det_hash(ix, iy, 1)
        w_r = det_hash(ix, iy, 2)
        d_r = det_hash(ix, iy, 3)
        a_r = det_hash(ix, iy, 4)

        # Historic Kai Tak height restriction (~12-14 storeys = ~0.22-0.29 m at 1:200, stepping slightly down at corners)
        edge_factor = 1.0 - 0.14 * max(0.0, abs(cx) / 0.85 - 0.65)
        bh = (0.165 + 0.115 * h_r) * edge_factor
        bw = cw * (0.80 + 0.16 * w_r)
        bd = cd * (0.80 + 0.16 * d_r)
        yaw = (a_r - 0.5) * 0.08

        # Main tenement shaft
        add_box(cx, cy, 0.015, bw, bd, bh, yaw)

        # Recessed horizontal floor/balcony bands or protruding annex wing on exterior perimeter blocks
        if det_hash(ix, iy, 5) > 0.38:
            sub_h = bh * (0.55 + 0.38 * det_hash(ix, iy, 6))
            ox = (det_hash(ix, iy, 7) - 0.5) * bw * 0.42
            oy = (det_hash(ix, iy, 8) - 0.5) * bd * 0.42
            add_box(cx + ox, cy + oy, 0.015, bw * 0.58, bd * 0.56, sub_h, yaw)

        # Rooftop illegal penthouse shack / stairwell headhouse (天台屋)
        if det_hash(ix, iy, 9) > 0.25:
            ph = 0.018 + 0.028 * det_hash(ix, iy, 10)
            pw = bw * (0.36 + 0.30 * det_hash(ix, iy, 11))
            pd = bd * (0.36 + 0.30 * det_hash(ix, iy, 12))
            px = cx + (det_hash(ix, iy, 13) - 0.5) * (bw - pw) * 0.6
            py = cy + (det_hash(ix, iy, 14) - 0.5) * (bd - pd) * 0.6
            add_box(px, py, 0.015 + bh, pw, pd, ph, yaw)

        # Tiny rooftop water tank box
        if det_hash(ix, iy, 15) > 0.55:
            tx = cx + (det_hash(ix, iy, 16) - 0.5) * bw * 0.45
            ty = cy + (det_hash(ix, iy, 17) - 0.5) * bd * 0.45
            add_box(tx, ty, 0.015 + bh, 0.026, 0.022, 0.020, yaw)

# Miniature 3-hall Yamen nestled inside the central sunken void!
yx, yy = -0.07, -0.02
add_box(yx, yy - 0.085, 0.015, 0.11, 0.036, 0.042)  # front hall
add_box(yx, yy, 0.015, 0.12, 0.038, 0.046)          # middle hall
add_box(yx, yy + 0.085, 0.015, 0.11, 0.036, 0.042)  # rear hall
add_box(yx - 0.048, yy, 0.015, 0.022, 0.18, 0.034)  # west wing
add_box(yx + 0.048, yy, 0.015, 0.022, 0.18, 0.034)  # east wing

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
# Keep crisp architectural block edges
bmesh.ops.split_edges(bm, edges=bm.edges[:])

mesh = bpy.data.meshes.new("KwcParkBronzeModel")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkBronzeModel", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park 1:200 cast bronze Walled City scale model, Blender 5.2.6 LTS, 0.1 mm units.")
