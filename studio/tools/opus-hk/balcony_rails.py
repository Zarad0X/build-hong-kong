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


def add_rail_strip(pts_xz, y_rail, hw=0.056, hh=0.042):
    """Sweep a smooth 6-sided mitered rounded mahogany/teak top handrail along 2D points at elevation y_rail.
    Uses exact corner miter bisectors so 90° boat-deck turns keep crisp constant hardwood width with zero twisting.
    """
    n = len(pts_xz)
    if n < 2:
        return
    rings = []
    for i in range(n):
        x, z = pts_xz[i]
        if i == 0:
            tx, tz = pts_xz[1][0] - x, pts_xz[1][1] - z
            tl = math.hypot(tx, tz) or 1.0
            nx, nz, miter = -tz / tl, tx / tl, 1.0
        elif i == n - 1:
            tx, tz = x - pts_xz[i - 1][0], z - pts_xz[i - 1][1]
            tl = math.hypot(tx, tz) or 1.0
            nx, nz, miter = -tz / tl, tx / tl, 1.0
        else:
            t0x, t0z = x - pts_xz[i - 1][0], z - pts_xz[i - 1][1]
            t1x, t1z = pts_xz[i + 1][0] - x, pts_xz[i + 1][1] - z
            l0 = math.hypot(t0x, t0z) or 1.0
            l1 = math.hypot(t1x, t1z) or 1.0
            n0x, n0z = -t0z / l0, t0x / l0
            n1x, n1z = -t1z / l1, t1x / l1
            bx, bz = n0x + n1x, n0z + n1z
            bl = math.hypot(bx, bz)
            if bl < 1e-5:
                nx, nz, miter = n0x, n0z, 1.0
            else:
                nx, nz = bx / bl, bz / bl
                dot = max(0.50, nx * n0x + nz * n0z)
                miter = min(1.85, 1.0 / dot)
        mw = hw * miter
        # Smooth oval-crowned hardwood profile matching opus03a, opus06, opus16b & OPUS-9980
        prof = [
            (x - nx * mw * 0.72, y_rail - hh,        z - nz * mw * 0.72),
            (x + nx * mw * 0.72, y_rail - hh,        z + nz * mw * 0.72),
            (x + nx * mw,        y_rail + hh * 0.10, z + nz * mw),
            (x + nx * mw * 0.56, y_rail + hh,        z + nz * mw * 0.56),
            (x - nx * mw * 0.56, y_rail + hh,        z - nz * mw * 0.56),
            (x - nx * mw,        y_rail + hh * 0.10, z - nz * mw),
        ]
        rings.append([bm.verts.new(to_bl(*p)) for p in prof])
    nv = 6
    for i in range(n - 1):
        for j in range(nv):
            nj = (j + 1) % nv
            bm.faces.new((rings[i][j], rings[i][nj], rings[i + 1][nj], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


RAIL_H = 1.09

for petal in M.PETALS:
    for k in range(petal["start_k"], M.N_STOREYS + 1):
        y_slab = M.level_y(k)
        y_rail = y_slab + RAIL_H
        perim = M.petal_balcony_perimeter(petal, k, arc_off=-0.05, prow_inset=0.08)
        add_rail_strip(perim, y_rail, hw=0.048, hh=0.036)

# Garden pool infinity edge teak rails (opus06.jpg!) — stainless posts built separately in details.js
for pool in (M.EAST_POOL_POLY, M.WEST_POOL_POLY):
    rim = pool[:3]
    add_rail_strip(rim, M.GARDEN_Y + 1.48, hw=0.055, hh=0.040)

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
