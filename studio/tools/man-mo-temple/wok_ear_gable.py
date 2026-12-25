"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/man-mo-temple/wok_ear_gable.py -- src/landmarks/man-mo-temple/close/wok-ear-gable.js
Sculpted Lingnan / Cantonese curvilinear wok-ear gable wall coping & crowning ear (鑊耳山牆)
characteristic of Man Mo Temple's front and rear main halls.
UV-mapped in two bands so the gable wall core shows authentic Cantonese Qing grey brick courses
(v in [0.02..0.46]) while the projecting curved coping rim & scroll terminals show weathered
aged grey-ochre limestone/lime coping (v in [0.54..0.98]).
Ref: 02_facade_2022_01.jpg, 05_facade_2025.jpg, 12_roofs_2011.jpg.
Local coords: d along roof depth (-4.35..+4.35 m), y up from eave base (0..4.05 m), u wall thickness (-0.28..+0.28 m).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parent))
from craft import Craft
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

c = Craft()

HALF_D = 4.35
Y_RIDGE = 3.30
Y_EAR_TOP = 3.92


def gable_top_y(d):
    """Curvilinear Lingnan gable profile with rounded bell/wok-ear crest & flanking S-scroll shoulders."""
    ad = abs(d)
    if ad <= 1.25:
        t = ad / 1.25
        return Y_RIDGE + 0.14 + (Y_EAR_TOP - Y_RIDGE - 0.14) * cos(t * pi * 0.5) ** 0.72
    elif ad <= 2.35:
        t = (ad - 1.25) / 1.10
        base = Y_RIDGE * (1.0 - (ad / HALF_D) * 0.92) + 0.30
        wave = 0.28 * sin(t * pi)
        return base + wave
    else:
        t = (ad - 2.35) / (HALF_D - 2.35)
        slope = (Y_RIDGE * (1.0 - (ad / HALF_D) * 0.95) + 0.30)
        curl = 0.18 * (t ** 3) if t > 0.6 else 0.0
        return max(0.32, slope + curl)


N_SEGS = 34
ds = [-HALF_D + 2 * HALF_D * i / N_SEGS for i in range(N_SEGS + 1)]
top_pts = [(d, gable_top_y(d)) for d in ds]

# 1. Main Qing grey brick gable wall core (zone 0: v in [0.02..0.46])
c.uv_box = (0.02, 0.02, 0.98, 0.46)
poly_wall = [(-HALF_D, 0.0)] + top_pts + [(HALF_D, 0.0)]
c.prism_u(poly_wall, -0.19, 0.19)

# 2. Projecting moulded weathered limestone/lime coping rim (zone 1: v in [0.54..0.98])
c.uv_box = (0.02, 0.54, 0.98, 0.98)
for i in range(N_SEGS):
    d0, y0 = top_pts[i]
    d1, y1 = top_pts[i + 1]
    dd, dy = d1 - d0, y1 - y0
    ln = (dd * dd + dy * dy) ** 0.5 or 1.0
    nd, ny = -dy / ln, dd / ln
    if ny < 0:
        nd, ny = -nd, -ny
    p_lo = [
        (d0 - nd * 0.12, y0 - ny * 0.12),
        (d1 - nd * 0.12, y1 - ny * 0.12),
        (d1 + nd * 0.02, y1 + ny * 0.02),
        (d0 + nd * 0.02, y0 + ny * 0.02),
    ]
    c.prism_u(p_lo, -0.24, 0.24)
    p_hi = [
        (d0 + nd * 0.01, y0 + ny * 0.01),
        (d1 + nd * 0.01, y1 + ny * 0.01),
        (d1 + nd * 0.13, y1 + ny * 0.13),
        (d0 + nd * 0.13, y0 + ny * 0.13),
    ]
    c.prism_u(p_hi, -0.28, 0.28)

# 3. Sculpted Lingnan front & rear eave-end scroll terminals (草尾 / 捲雲墀頭)
for sd in (-1, 1):
    c.ellipsoid(0.0, 0.54, sd * (HALF_D + 0.06), 0.26, 0.24, 0.24, segs=10, rings=6)
    c.box(0.0, 0.26, sd * (HALF_D - 0.10), 0.50, 0.52, 0.32)

# 4. Recessed moulded stone stringcourses just under the wok-ear dome
c.box(0.0, Y_RIDGE - 0.15, 0.0, 0.44, 0.12, 2.20)
c.box(0.0, Y_RIDGE - 0.48, 0.0, 0.44, 0.10, 2.50)

# Export with clean planar (d, y) UVs mapped neatly into the wall/coping bands (no seam duplication)
bpy.ops.wm.read_factory_settings(use_empty=True)
mesh = bpy.data.meshes.new("WokEarGable")
mesh.from_pydata(c.verts, [], c.faces)
uv_layer = mesh.uv_layers.new(name="UVMap")
for poly_idx, poly in enumerate(mesh.polygons):
    u0, v0, u1, v1 = c.face_uvs[poly_idx]
    for li in poly.loop_indices:
        co = mesh.vertices[mesh.loops[li].vertex_index].co
        # In Blender coords: co.y = -d, co.z = y_up
        d_val = -co.y
        y_val = co.z
        fu = max(0.0, min(1.0, (d_val + HALF_D + 0.35) / (2 * HALF_D + 0.70)))
        fv = max(0.0, min(1.0, y_val / 4.20))
        uv_layer.data[li].uv = (u0 + (u1 - u0) * fu, v0 + (v1 - v0) * fv)

bm = bmesh.new()
bm.from_mesh(mesh)
bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-5)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WokEarGable", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58
deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "manMoWokEarGable",
    out_path,
    "Man Mo Temple Compound. Generated from studio/tools/man-mo-temple/wok_ear_gable.py",
    uv=True,
)
