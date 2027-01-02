"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/times-square/arch_frame.py -- src/landmarks/times-square/close/arch-frame.js
Times Square (時代廣場) monumental Semicircular Palladian Granite Architrave & Stepped Impost Brackets
framing the giant arched glass atrium window above the Main Entrance (extra/01.jpg, curated/11.jpg, extra/10.jpg).
Span: inner clear opening width 12.80 m (R_in = 6.40 m), outer architrave width 15.80 m (R_out = 7.90 m),
vertical jambs y = 0 .. 11.40 m, semicircular crown arching from y = 11.40 m to y = 19.30 m!
Local Three.js coords: origin at base centerline (x=0, y=0 at top of entrance colonnade y=14.5 m, z=0 at wall plane).
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()


def pt(x, y, z):
    return (x, -z, y)


def add_box(x0, y0, z0, w, h, d):
    hw, hh, hd = w / 2.0, h / 2.0, d / 2.0
    vs = [
        bm.verts.new(pt(x0 - hw, y0 - hh, z0 - hd)),
        bm.verts.new(pt(x0 + hw, y0 - hh, z0 - hd)),
        bm.verts.new(pt(x0 + hw, y0 + hh, z0 - hd)),
        bm.verts.new(pt(x0 - hw, y0 + hh, z0 - hd)),
        bm.verts.new(pt(x0 - hw, y0 - hh, z0 + hd)),
        bm.verts.new(pt(x0 + hw, y0 - hh, z0 + hd)),
        bm.verts.new(pt(x0 + hw, y0 + hh, z0 + hd)),
        bm.verts.new(pt(x0 - hw, y0 + hh, z0 + hd)),
    ]
    for f in (
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7),
    ):
        bm.faces.new([vs[i] for i in f])


# Sweep a 3-step classical granite architrave cross-section along the full U-shaped arch path:
# Left jamb (y=0 -> Y_SPRING) -> Semicircle (angle pi -> 0) -> Right jamb (Y_SPRING -> 0)
R_IN = 6.20
Y_SPRING = 11.40

# Cross-section in (dr outward from R_IN, dz outward from facade wall z=0):
# Forms a deep reveal (z = -0.85 .. +0.72) with two crisp stepped granite moldings (extra/01.jpg!)
section_rz = [
    (0.00, -0.85),
    (0.00,  0.22),
    (0.42,  0.22),
    (0.42,  0.48),
    (0.95,  0.48),
    (1.02,  0.66),
    (1.48,  0.66),
    (1.56,  0.42),
    (1.56, -0.85),
]
nsec = len(section_rz)

# Build ordered list of (center_x, center_y, nx, ny) path frames along the arch
frames = []
# Left vertical jamb (outward normal = (-1, 0))
for fy in (0.0, 4.2, 8.2, Y_SPRING):
    frames.append((-R_IN, fy, -1.0, 0.0))
# Semicircular arch head (angle from pi down to 0, 28 crisp segments -> zero visible faceting!)
n_arc = 28
for i in range(1, n_arc):
    ang = pi * (1.0 - i / n_arc)
    ca, sa = cos(ang), sin(ang)
    frames.append((R_IN * ca, Y_SPRING + R_IN * sa, ca, sa))
# Right vertical jamb (outward normal = (+1, 0))
for fy in (Y_SPRING, 8.2, 4.2, 0.0):
    frames.append((R_IN, fy, 1.0, 0.0))

rings = []
for cx, cy, nx, ny in frames:
    ring = []
    for dr, dz in section_rz:
        ring.append(bm.verts.new(pt(cx + nx * dr, cy + ny * dr, dz)))
    rings.append(ring)

for i in range(len(rings) - 1):
    r0, r1 = rings[i], rings[i + 1]
    for k in range(nsec):
        kn = (k + 1) % nsec
        bm.faces.new([r0[k], r0[kn], r1[kn], r1[k]])
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# Stepped classical granite impost / bracket ledges on left & right sides (extra/01.jpg!)
# In extra/01.jpg, notice the bold stepped stone brackets jutting inward under the outer glazed side bays at y ≈ 5.8 m!
for s in (-1.0, 1.0):
    # Inner side-wing shoulder wall + stepped double granite bracket ledges (y = 5.2 .. 6.2 m)
    add_box(s * 5.15, 2.75, -0.10, 2.35, 5.50, 0.72)
    add_box(s * 5.25, 5.72,  0.18, 2.68, 0.42, 1.06)
    add_box(s * 5.25, 6.10,  0.26, 2.86, 0.36, 1.24)
    # Outer vertical jamb impost cap molding at springline
    add_box(s * 7.05, Y_SPRING, 0.28, 1.85, 0.56, 1.08)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

mesh = bpy.data.meshes.new("TimesSquareArchFrame")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TimesSquareArchFrame", mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.55

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "tsArchFrame",
    out_path,
    "Times Square semicircular granite arch frame. Generated from studio/tools/times-square/arch_frame.py",
)
