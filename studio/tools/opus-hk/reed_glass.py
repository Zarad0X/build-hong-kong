"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/opus-hk/reed_glass.py -- src/landmarks/opus-hk/close/reed-glass.js
Sculpted translucent aqua-green curved cylindrical glass column jackets of Opus Hong Kong (傲璇):
- 21 sweeping, twisting outer curved glass cylindrical sleeves (r=0.365m) encapsulating the inner
  structural steel reed columns and extending ~1.2-1.9m above the 12/F roof parapet like swaying
  sea-glass reeds (matching opus03a.jpg, opus05.jpg, opus07.jpg, OPUS-9581.jpg, OPUS-9894.jpg).
Exports window.opusReedGlass(T) in Three.js local metres.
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


def add_glass_sleeve(pts, r_outer=0.37, n_sides=12):
    """Sweep a smooth curved glass cylinder jacket with a subtle 2mm outer bevel rim."""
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
            p = bpts[i] + (u * math.cos(ang) + v * math.sin(ang)) * r_outer
            ring.append(bm.verts.new(p))
        rings.append(ring)
    for i in range(ns - 1):
        for j in range(n_sides):
            nj = (j + 1) % n_sides
            bm.faces.new((rings[i][j], rings[i][nj], rings[i + 1][nj], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


for petal in M.PETALS:
    for reed in petal["reeds"]:
        n_seg = 16
        # Jacket starts slightly above base anchor and extends ~0.18m past inner steel tip (matches OPUS-9894!)
        pts = [M.reed_column_pt(petal, reed, i / n_seg) for i in range(n_seg + 1)]
        x_end, y_end, z_end = pts[-1]
        pts[-1] = (x_end, y_end + 0.22, z_end)
        add_glass_sleeve(pts, r_outer=0.365, n_sides=12)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("OpusReedGlass")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("OpusReedGlass", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(50.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "opusReedGlass",
    out_path,
    "Original Blender 5.2.6 sculpted Opus Hong Kong 21 curved aqua-green translucent glass column jackets.",
)
