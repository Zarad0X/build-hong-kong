"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tamar-cgc/legco_emblem.py -- src/landmarks/tamar-cgc/close/legco-emblem.js
Sculpted 3D brushed-metallic flowing calligraphic seal-script "立" (intertwined LC ribbon) Legislative Council
emblem mounted at the lower-right corner of the cantilevered white south vertical louver box (verified from
24.jpg LEGCO_Complex_2011_OfficeBlock.JPG).
Three.js local metres: origin at emblem center (0, 0, 0), ~4.4m W x 4.8m H, extruded +Z [0..0.38m] with
flowing brush-tapered variable stroke widths, crisp chamfered metallic ridges, and interlocking LC loops.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

def add_calligraphic_ribbon(pts_xyw, base_width, z0=0.0, z1=0.36, bevel=0.048):
    """Extrude a smooth variable-width calligraphic brush ribbon with chamfered 3D metallic face."""
    n = len(pts_xyw)
    if n < 2:
        return
    lb, rb, lm, rm, lf, rf = [], [], [], [], [], []
    for i, (x, y, ws) in enumerate(pts_xyw):
        hw = max(0.055, base_width * 0.5 * ws)
        hwf = max(0.018, hw - bevel)
        if i == 0:
            dx, dy = pts_xyw[1][0] - x, pts_xyw[1][1] - y
        elif i == n - 1:
            dx, dy = x - pts_xyw[i - 1][0], y - pts_xyw[i - 1][1]
        else:
            dx = pts_xyw[i + 1][0] - pts_xyw[i - 1][0]
            dy = pts_xyw[i + 1][1] - pts_xyw[i - 1][1]
        L = math.hypot(dx, dy) or 1.0
        nx, ny = -dy / L, dx / L
        zb = z1 - bevel
        lb.append(bm.verts.new(to_bl(x + nx * hw, y + ny * hw, z0)))
        rb.append(bm.verts.new(to_bl(x - nx * hw, y - ny * hw, z0)))
        lm.append(bm.verts.new(to_bl(x + nx * hw, y + ny * hw, zb)))
        rm.append(bm.verts.new(to_bl(x - nx * hw, y - ny * hw, zb)))
        lf.append(bm.verts.new(to_bl(x + nx * hwf, y + ny * hwf, z1)))
        rf.append(bm.verts.new(to_bl(x - nx * hwf, y - ny * hwf, z1)))

    for i in range(n - 1):
        bm.faces.new((lb[i], rb[i], rb[i + 1], lb[i + 1]))
        bm.faces.new((lb[i], lb[i + 1], lm[i + 1], lm[i]))
        bm.faces.new((lm[i], lm[i + 1], lf[i + 1], lf[i]))
        bm.faces.new((rb[i + 1], rb[i], rm[i], rm[i + 1]))
        bm.faces.new((rm[i + 1], rm[i], rf[i], rf[i + 1]))
        bm.faces.new((lf[i], lf[i + 1], rf[i + 1], rf[i]))

    bm.faces.new((lb[0], lm[0], rm[0], rb[0]))
    bm.faces.new((lm[0], lf[0], rf[0], rm[0]))
    bm.faces.new((rb[-1], rm[-1], lm[-1], lb[-1]))
    bm.faces.new((rm[-1], rf[-1], lf[-1], lm[-1]))

def cubic(p0, p1, p2, p3, steps=16, w_fn=None):
    pts = []
    for i in range(steps + 1):
        t = i / steps
        mt = 1.0 - t
        x = mt**3 * p0[0] + 3 * mt**2 * t * p1[0] + 3 * mt * t**2 * p2[0] + t**3 * p3[0]
        y = mt**3 * p0[1] + 3 * mt**2 * t * p1[1] + 3 * mt * t**2 * p2[1] + t**3 * p3[1]
        w = w_fn(t) if w_fn else 1.0
        pts.append((x, y, w))
    return pts

# Authentic HKSAR Legislative Council calligraphic seal-script "立" (combining stylized L & C curves, verified from 24.jpg):
# 1. Crown brush-drop dot (點) curving gracefully at top-center
add_calligraphic_ribbon(
    cubic((-0.26, 2.34), (0.04, 2.22), (0.26, 1.98), (0.34, 1.62), 10, lambda t: 0.72 + 0.55 * math.sin(t * math.pi * 0.75)),
    0.34, 0.0, 0.36, 0.042
)

# 2. Upper sweeping arched stroke (上橫) flaring cleanly at left and tapering upward-right
add_calligraphic_ribbon(
    cubic((-1.52, 1.06), (-0.55, 1.24), (0.48, 1.30), (1.58, 1.46), 16, lambda t: 0.85 + 0.32 * math.sin(t * math.pi)),
    0.30, 0.0, 0.36, 0.040
)

# 3. Left flowing vertical-S "L" ribbon: descends from upper-left, bows inward, then curls smoothly into the wide lower-left embrace!
left_l = (
    cubic((-0.82, 1.10), (-1.12, 0.45), (-1.18, -0.35), (-0.76, -1.06), 14, lambda t: 0.82 + 0.25 * t)
    + cubic((-0.76, -1.06), (-0.42, -1.58), (0.46, -1.72), (1.76, -1.32), 16, lambda t: 1.05 - 0.18 * t)[1:]
)
add_calligraphic_ribbon(left_l, 0.32, 0.0, 0.38, 0.045)

# 4. Right sweeping vertical calligraphic stroke & intertwined "C" loop (matching the distinctive circular lower-right flourish in 24.jpg!)
right_c = (
    cubic((1.02, 1.28), (0.96, 0.48), (0.58, -0.32), (-0.18, -0.96), 14, lambda t: 1.06 - 0.14 * t)
    + cubic((-0.18, -0.96), (-0.98, -1.62), (-1.68, -1.86), (-2.12, -1.70), 12, lambda t: 0.92 + 0.15 * t)[1:]
)
add_calligraphic_ribbon(right_c, 0.34, 0.04, 0.42, 0.048)

# 5. Signature sweeping bottom calligraphic base wave & right curled "C" open crescent cradling the lower-right side (24.jpg!)
base_arc = (
    cubic((-2.16, -1.78), (-1.05, -2.14), (0.38, -2.10), (1.42, -1.68), 16, lambda t: 0.86 + 0.34 * math.sin(t * math.pi))
    + cubic((1.42, -1.68), (2.06, -1.40), (2.22, -0.78), (1.74, -0.36), 12, lambda t: 0.96 - 0.28 * t)[1:]
)
add_calligraphic_ribbon(base_arc, 0.32, 0.02, 0.40, 0.045)

# 6. Delicate inner upper-right counter-loop connecting into the stylized "C" flourish (24.jpg)
add_calligraphic_ribbon(
    cubic((1.74, -0.36), (1.28, -0.02), (0.64, -0.26), (0.52, -0.74), 10, lambda t: 0.72 - 0.15 * t),
    0.26, 0.02, 0.36, 0.036
)

# Subtle dark rear mounting brackets anchoring emblem proud of the white vertical louver fins
for ry in (-1.35, 0.95):
    add_calligraphic_ribbon([(-1.45, ry, 1.0), (1.45, ry, 1.0)], 0.10, -0.26, 0.04, 0.01)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TamarLegcoEmblem")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TamarLegcoEmblem", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "tamarLegcoEmblem",
    sys.argv[sys.argv.index("--") + 1],
    "Sculpted 3D flowing calligraphic seal-script '立' Legislative Council emblem for lower-right of LegCo south louver box. Blender 5.2.6, 0.1 mm units.",
    stable=True,
)
