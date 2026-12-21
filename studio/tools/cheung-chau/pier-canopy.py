"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cheung-chau/pier-canopy.py -- src/landmarks/cheung-chau/close/pier-canopy.js
Build one arched translucent barrel-vault tensile canopy bay with curved tubular steel ribs for Cheung Chau Ferry Pier (2015 canopy).
Local metres: X across one bay (-1.95..+1.95 = 3.90 m), Y from pier facade (0.0) outward over Praya Street (+6.40 m -> -Z in Three.js), Z up from springing beam.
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

bm = bmesh.new()

HALF_W = 1.95
SPAN_Y = 6.40
ARCH_H = 0.58
SLOPE_Z = 0.48
SHELL_T = 0.032


def canopy_z(u, v):
    """Height at normalized u in [-1,1] across bay width and v in [0,1] from pier facade to street edge."""
    # Parabolic barrel vault across X, gentle upward cantilever toward street, slight taut saddle pinch
    arch = ARCH_H * (1.0 - u * u) * (1.0 - 0.06 * math.sin(v * math.pi))
    cantilever = SLOPE_Z * v
    return arch + cantilever


# 1. Double-sided curved tensile membrane shell
nu, nv = 14, 8
top_grid = []
bot_grid = []
for j in range(nv + 1):
    v = j / nv
    y = v * SPAN_Y
    row_t, row_b = [], []
    for i in range(nu + 1):
        u = -1.0 + 2.0 * i / nu
        x = u * HALF_W
        z = canopy_z(u, v)
        row_t.append(bm.verts.new((x, y, z + SHELL_T * 0.5)))
        row_b.append(bm.verts.new((x, y, z - SHELL_T * 0.5)))
    top_grid.append(row_t)
    bot_grid.append(row_b)

for j in range(nv):
    for i in range(nu):
        bm.faces.new((top_grid[j][i], top_grid[j][i + 1], top_grid[j + 1][i + 1], top_grid[j + 1][i]))
        bm.faces.new((bot_grid[j][i], bot_grid[j + 1][i], bot_grid[j + 1][i + 1], bot_grid[j][i + 1]))

# Close front, back, left, right thin edges of membrane
for i in range(nu):
    bm.faces.new((bot_grid[0][i], bot_grid[0][i + 1], top_grid[0][i + 1], top_grid[0][i]))
    bm.faces.new((top_grid[nv][i], top_grid[nv][i + 1], bot_grid[nv][i + 1], bot_grid[nv][i]))
for j in range(nv):
    bm.faces.new((top_grid[j][0], top_grid[j + 1][0], bot_grid[j + 1][0], bot_grid[j][0]))
    bm.faces.new((bot_grid[j][nu], bot_grid[j + 1][nu], top_grid[j + 1][nu], top_grid[j][nu]))


def add_curved_tube(pts, r, segs=8):
    rings = []
    n = len(pts)
    for i, p in enumerate(pts):
        t = (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized()
        ref = Vector((0.0, 0.0, 1.0)) if abs(t.z) < 0.85 else Vector((1.0, 0.0, 0.0))
        side = t.cross(ref).normalized()
        up = side.cross(t).normalized()
        ring = []
        for k in range(segs):
            a = 2.0 * math.pi * k / segs
            ring.append(bm.verts.new(p + side * (math.cos(a) * r) + up * (math.sin(a) * r)))
        rings.append(ring)
    for i in range(n - 1):
        for k in range(segs):
            kn = (k + 1) % segs
            bm.faces.new((rings[i][k], rings[i][kn], rings[i + 1][kn], rings[i + 1][k]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 2. Curved tubular steel arch purlins beneath the vault (at v = 0.06, 0.36, 0.68, 0.96)
for v, rad in [(0.06, 0.055), (0.36, 0.048), (0.68, 0.048), (0.96, 0.062)]:
    y = v * SPAN_Y
    arc_pts = [Vector((-HALF_W + 2.0 * HALF_W * i / 12, y, canopy_z(-1.0 + 2.0 * i / 12, v) - rad - 0.02)) for i in range(13)]
    add_curved_tube(arc_pts, rad, segs=8)

# 3. Longitudinal gutter valley beams along the two edges (u = -1 and +1)
for s in (-1.0, 1.0):
    edge_pts = [Vector((s * HALF_W, j / 6.0 * SPAN_Y, canopy_z(s, j / 6.0) - 0.075)) for j in range(7)]
    add_curved_tube(edge_pts, 0.078, segs=8)
    # Iconic diagonal V-strut pipe descending from canopy valley back to pier beam (seen in pier_2024.jpg)
    strut_pts = [
        Vector((s * (HALF_W - 0.04), SPAN_Y * 0.72, canopy_z(s, 0.72) - 0.08)),
        Vector((s * (HALF_W - 0.04), 0.12, -0.78)),
    ]
    add_curved_tube(strut_pts, 0.068, segs=8)

mesh = bpy.data.meshes.new("PierCanopyBay")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("PierCanopyBay", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makePierCanopyBay",
    sys.argv[sys.argv.index("--") + 1],
    "Cheung Chau Ferry Pier 2015 arched tensile canopy bay and tubular steel arch ribs. Blender 5.2 LTS, 0.1 mm units.",
)
