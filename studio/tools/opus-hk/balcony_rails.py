"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/opus-hk/balcony_rails.py -- src/landmarks/opus-hk/close/balcony-rails.js
Sculpted dark mahogany/teak rounded top handrails & balustrade stanchions sweeping continuously along
every curved petal balcony, staggered rectangular 'boat-deck' projection, and infinity pool rim of
Opus Hong Kong (傲璇) — matching opus03a.jpg, opus05.jpg, opus06.jpg, opus07.jpg, OPUS-9980.jpg.
Exports window.opusBalconyRails(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from export_mesh import write_mesh
import _opus_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_rail_strip(pts_xz, y_rail, hw=0.056, hh=0.044):
    """Sweep a smooth rounded-profile mahogany/teak top handrail along 2D points at elevation y_rail."""
    n = len(pts_xz)
    if n < 2:
        return
    rings = []
    for i in range(n):
        x, z = pts_xz[i]
        if i == 0:
            tx, tz = pts_xz[1][0] - x, pts_xz[1][1] - z
        elif i == n - 1:
            tx, tz = x - pts_xz[i - 1][0], z - pts_xz[i - 1][1]
        else:
            tx, tz = pts_xz[i + 1][0] - pts_xz[i - 1][0], pts_xz[i + 1][1] - pts_xz[i - 1][1]
        tl = math.hypot(tx, tz) or 1.0
        nx, nz = -tz / tl, tx / tl
        prof = [
            (x - nx * hw, y_rail - hh, z - nz * hw),
            (x + nx * hw, y_rail - hh, z + nz * hw),
            (x + nx * hw, y_rail + hh, z + nz * hw),
            (x - nx * hw, y_rail + hh, z - nz * hw),
        ]
        rings.append([bm.verts.new(to_bl(*p)) for p in prof])
    for i in range(n - 1):
        for j in range(4):
            nj = (j + 1) % 4
            bm.faces.new((rings[i][j], rings[i][nj], rings[i + 1][nj], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_post(x, z, y0, y1, r=0.026):
    offs = [(-r, -r), (r, -r), (r, r), (-r, r)]
    vb = [bm.verts.new(to_bl(x + dx, y0, z + dz)) for dx, dz in offs]
    vt = [bm.verts.new(to_bl(x + dx, y1, z + dz)) for dx, dz in offs]
    for j in range(4):
        nj = (j + 1) % 4
        bm.faces.new((vb[j], vb[nj], vt[nj], vt[j]))


RAIL_H = 1.08

for petal in M.PETALS:
    for k in range(petal["start_k"], M.N_STOREYS + 1):
        y_slab = M.level_y(k)
        y_rail = y_slab + RAIL_H
        n_u = 10
        arc = [M.petal_arc_pt(petal, i / n_u, k, -0.06) for i in range(n_u + 1)]
        add_rail_strip(arc, y_rail, hw=0.056, hh=0.044)
        for i in (0, 5, 10):
            add_post(arc[i][0], arc[i][1], y_slab, y_rail - 0.03, r=0.026)

        if 1 <= k <= M.N_STOREYS - 1:
            q = M.petal_prow_quad(petal, k)
            if q:
                cx = sum(p[0] for p in q) / 4.0
                cz = sum(p[1] for p in q) / 4.0
                qi = []
                for x, z in q:
                    vx, vz = x - cx, z - cz
                    vl = math.hypot(vx, vz) or 1.0
                    qi.append((x - (vx / vl) * 0.08, z - (vz / vl) * 0.08))
                add_rail_strip([qi[0], qi[1], qi[2], qi[3]], y_rail, hw=0.056, hh=0.044)
                for pt in (qi[1], qi[2]):
                    add_post(pt[0], pt[1], y_slab, y_rail - 0.03, r=0.026)

# Garden pool infinity edge teak rails (opus06.jpg!)
for pool in (M.EAST_POOL_POLY, M.WEST_POOL_POLY):
    rim = pool[:3]
    add_rail_strip(rim, M.GARDEN_Y + 1.15, hw=0.060, hh=0.045)
    for pt in rim:
        add_post(pt[0], pt[1], M.GARDEN_Y + 0.08, M.GARDEN_Y + 1.12, r=0.030)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("OpusBalconyRails")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("OpusBalconyRails", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "opusBalconyRails",
    out_path,
    "Original Blender 5.2.6 sculpted Opus Hong Kong mahogany/teak curved balcony, boat-deck & pool handrails.",
)
