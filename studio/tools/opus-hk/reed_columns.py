"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/opus-hk/reed_columns.py -- src/landmarks/opus-hk/close/reed-columns.js
Sculpted swaying exterior structural steel reed columns of Opus Hong Kong (傲璇):
- 21 continuous helical/S-curving structural steel columns (r=0.20m) rising around the 5 glass petals
  like reeds swaying in the wind (Petal 3's 5 columns launch cleanly from the cantilevered Level 2
  transfer slab at y=10.60m, matching opus01a.jpg & Opus_Hong_Kong.jpg).
- Stainless-steel spider-clamp collar rings at each storey along the outer glass-jacket radius
  (matching opus03a.jpg, OPUS-9581.jpg, opus11.jpg) plus horizontal floor-edge tie-back struts
  connecting every column cleanly back into each concrete balcony slab edge (opus16b.jpg & opus05.jpg).
Exports window.opusReedColumns(T) in Three.js local metres.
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


def frame_from_tangent(tang):
    t = tang.normalized()
    ref = Vector((1.0, 0.0, 0.0)) if abs(t.x) < 0.85 else Vector((0.0, 1.0, 0.0))
    u = t.cross(ref).normalized()
    v = t.cross(u).normalized()
    return u, v


def add_swept_tube(pts, radius, n_sides=10, cap=True):
    bpts = [to_bl(*p) for p in pts]
    ns = len(bpts)
    rings = []
    for i in range(ns):
        if i == 0:
            tang = bpts[1] - bpts[0]
        elif i == ns - 1:
            tang = bpts[-1] - bpts[-2]
        else:
            tang = bpts[i + 1] - bpts[i - 1]
        u, v = frame_from_tangent(tang)
        ring = []
        for j in range(n_sides):
            ang = 2.0 * math.pi * j / n_sides
            p = bpts[i] + (u * math.cos(ang) + v * math.sin(ang)) * radius
            ring.append(bm.verts.new(p))
        rings.append(ring)
    for i in range(ns - 1):
        for j in range(n_sides):
            nj = (j + 1) % n_sides
            bm.faces.new((rings[i][j], rings[i][nj], rings[i + 1][nj], rings[i + 1][j]))
    if cap:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def add_collar_band(center, tang, r_out, half_h, n_sides=8):
    """Add a sleek stainless spider clamping ring around the glass-jacket circumference."""
    c = to_bl(*center)
    t = tang.normalized()
    u, v = frame_from_tangent(t)
    c0 = c - t * half_h
    c1 = c + t * half_h
    r0, r1 = [], []
    for j in range(n_sides):
        ang = 2.0 * math.pi * j / n_sides
        d = (u * math.cos(ang) + v * math.sin(ang)) * r_out
        r0.append(bm.verts.new(c0 + d))
        r1.append(bm.verts.new(c1 + d))
    for j in range(n_sides):
        nj = (j + 1) % n_sides
        bm.faces.new((r0[j], r0[nj], r1[nj], r1[j]))


def add_strut(p0, p1, half_w=0.075, half_h=0.10):
    """Add a compact tie-back structural steel strut connecting reed column to floor slab."""
    a, b = to_bl(*p0), to_bl(*p1)
    d = b - a
    if d.length < 0.05:
        return
    dn = d.normalized()
    up = Vector((0.0, 0.0, 1.0))
    side = dn.cross(up)
    if side.length < 1e-4:
        side = Vector((1.0, 0.0, 0.0))
    side.normalize()
    up = side.cross(dn).normalized()
    offs = [
        -side * half_w - up * half_h,
        side * half_w - up * half_h,
        side * half_w + up * half_h,
        -side * half_w + up * half_h,
    ]
    v0 = [bm.verts.new(a + o) for o in offs]
    v1 = [bm.verts.new(b + o) for o in offs]
    for j in range(4):
        nj = (j + 1) % 4
        bm.faces.new((v0[j], v0[nj], v1[nj], v1[j]))


for petal in M.PETALS:
    cx, cz = petal["cx"], petal["cz"]
    for reed in petal["reeds"]:
        # 1. Main continuous swaying inner brushed-steel structural column
        n_seg = 12
        pts = [M.reed_column_pt(petal, reed, i / n_seg) for i in range(n_seg + 1)]
        add_swept_tube(pts, radius=0.205, n_sides=10, cap=True)

        # 2. Storey-level spider clamping rings + slab tie-back struts
        y0 = pts[0][1]
        y1 = pts[-1][1]
        for k in range(petal["start_k"], M.N_STOREYS + 1):
            yk = M.level_y(k) - 0.28
            if yk < y0 + 0.1 or yk > y1 - 0.35:
                continue
            t = (yk - y0) / (y1 - y0)
            p_m = M.reed_column_pt(petal, reed, t)
            p_p = M.reed_column_pt(petal, reed, min(1.0, t + 0.015))
            p_n = M.reed_column_pt(petal, reed, max(0.0, t - 0.015))
            tang = to_bl(*p_p) - to_bl(*p_n)
            add_collar_band(p_m, tang, r_out=0.392, half_h=0.052, n_sides=8)

            rx, _, rz = p_m
            vx, vz = cx - rx, cz - rz
            vl = math.hypot(vx, vz) or 1.0
            ix, iz = rx + (vx / vl) * 0.90, rz + (vz / vl) * 0.90
            add_strut((rx, yk, rz), (ix, yk, iz), half_w=0.075, half_h=0.10)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("OpusReedColumns")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("OpusReedColumns", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "opusReedColumns",
    out_path,
    "Original Blender 5.2.6 sculpted Opus Hong Kong 21 swaying structural steel reed columns, spider collars & tie-back struts.",
)
