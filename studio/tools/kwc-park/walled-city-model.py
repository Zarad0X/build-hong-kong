"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/walled-city-model.py -- src/landmarks/kwc-park/close/walled-city-model.js
1:200 Cast Bronze Scale Model of the historic Kowloon Walled City (九龍寨城銅鑄模型)
displayed on the 45-degree sloped-wing granite pedestal in South Gate Plaza.
Metres, origin at base center of the cast bronze relief (~1.72 m × 1.24 m × 0.34 m tall), Z up.
Features the dense interlocking 10-14 storey tenement city blocks (~150 towers), curved Tung Tau Tsuen Road
perimeter, stepped penthouses/water tanks/balcony ledges, and the prominent sunken central Yamen courtyard!
Ref: Kowloon Walled City Statue.jpg (43.jpg) & Main Entrance Exhibit.jpg (48.jpg).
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


# Cast bronze contoured street-relief plinth plate
add_box(0.0, 0.0, 0.0, 1.70, 1.22, 0.016)

# Dense interlocking 15 × 10 grid of slender irregular tenement blocks with prominent open Yamen courtyard (43.jpg!)
cols, rows = 15, 10
w_tot, d_tot = 1.62, 1.12
cw, cd = w_tot / cols, d_tot / rows

for ix in range(cols):
    for iy in range(rows):
        cx = -w_tot * 0.5 + (ix + 0.5) * cw
        cy = -d_tot * 0.5 + (iy + 0.5) * cd
        # Historic curved perimeter along Tung Tau Tsuen Road (-Y edge in Blender -> +Z in Three.js)
        curve_shift = -0.070 * (1.0 - (cx / (w_tot * 0.5)) ** 2)
        cy += curve_shift * (0.85 if iy < 3 else 0.30)

        # Prominent open rectangular sunken Yamen courtyard right of left-center matching 43.jpg!
        if 4 <= ix <= 6 and 3 <= iy <= 5:
            continue

        # Slight clipped corner on historic NW corner (ix=0, iy=9)
        if ix == 0 and iy == 9:
            continue

        h_r = det_hash(ix, iy, 1)
        w_r = det_hash(ix, iy, 2)
        d_r = det_hash(ix, iy, 3)
        a_r = det_hash(ix, iy, 4)

        edge_factor = 1.0 - 0.14 * max(0.0, abs(cx) / 0.85 - 0.62)
        # Slightly lower right around the Yamen courtyard so the courtyard void reads vividly from above!
        near_yamen = 0.88 if (3 <= ix <= 7 and 2 <= iy <= 6) else 1.0
        bh = (0.145 + 0.135 * h_r) * edge_factor * near_yamen
        bw = cw * (0.84 + 0.14 * w_r)
        bd = cd * (0.84 + 0.14 * d_r)
        yaw = (a_r - 0.5) * 0.09

        # Main tenement shaft + recessed upper setback tier (casts crisp highlights on rooftops!)
        add_box(cx, cy, 0.014, bw, bd, bh, yaw)
        if det_hash(ix, iy, 5) > 0.30:
            parapet_h = 0.010 + 0.012 * det_hash(ix, iy, 6)
            add_box(cx, cy, 0.014 + bh, bw * 0.90, bd * 0.90, parapet_h, yaw)

        # Protruding stairwell / rooftop illegal penthouse shack (天台屋)
        if det_hash(ix, iy, 9) > 0.22:
            ph = 0.016 + 0.026 * det_hash(ix, iy, 10)
            pw = bw * (0.38 + 0.30 * det_hash(ix, iy, 11))
            pd = bd * (0.38 + 0.30 * det_hash(ix, iy, 12))
            px = cx + (det_hash(ix, iy, 13) - 0.5) * (bw - pw) * 0.65
            py = cy + (det_hash(ix, iy, 14) - 0.5) * (bd - pd) * 0.65
            add_box(px, py, 0.014 + bh, pw, pd, ph, yaw)

        # Tiny rooftop water tank / lift motor room
        if det_hash(ix, iy, 15) > 0.48:
            tx = cx + (det_hash(ix, iy, 16) - 0.5) * bw * 0.48
            ty = cy + (det_hash(ix, iy, 17) - 0.5) * bd * 0.48
            add_box(tx, ty, 0.014 + bh, 0.024, 0.020, 0.022, yaw)

# Miniature 3-hall pitched Yamen nestled visibly inside the deep sunken central courtyard!
yx, yy = -0.22, -0.05
add_box(yx, yy - 0.105, 0.016, 0.13, 0.042, 0.044)  # front hall
add_box(yx, yy, 0.016, 0.14, 0.044, 0.048)          # middle hall
add_box(yx, yy + 0.105, 0.016, 0.13, 0.042, 0.044)  # rear hall
add_box(yx - 0.062, yy, 0.016, 0.024, 0.22, 0.036)  # west wing
add_box(yx + 0.062, yy, 0.016, 0.024, 0.22, 0.036)  # east wing

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bmesh.ops.split_edges(bm, edges=bm.edges[:])

mesh = bpy.data.meshes.new("KwcParkBronzeModel")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkBronzeModel", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park 1:200 cast bronze Walled City scale model with central Yamen courtyard, Blender 5.2.6 LTS, 0.1 mm units.")
