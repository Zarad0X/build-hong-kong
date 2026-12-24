"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/nw_prow_loop.py -- src/landmarks/kaitak-cruise/close/nw-prow-loop.js
Sculpted NW low-profile rounded-arch terminal nose loop curving tightly over North Terrace & Shing Fung Road entrance (Foster + Partners, 2013).
Origin in Three.js local metres: mounted at (x=-190.0, y=11.6, z=-2.47), extending along -X to x=-63.0 (world x=-253.0).
Verified against 05.jpg (2013-11), 03.jpg (2014-11), and 02.jpg (2020-12).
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

HALF_W = 35.17
LOOP_LEN = 63.0  # extends along -X from 0 (world x=-190.0) to -63.0 (world x=-253.0)

def outer_plan(s):
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.68:
        t = (1.0 - a) / 0.32
        x = -24.0 * t
        z = sgn * HALF_W
    else:
        ang = (a / 0.68) * (math.pi * 0.5)
        ca = math.cos(ang)
        sa = math.sin(ang)
        x = -24.0 - (LOOP_LEN - 24.0) * (ca ** 0.72)
        z = sgn * HALF_W * (sa ** 0.78)
    return x, z

def inner_plan(s):
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.68:
        t = (1.0 - a) / 0.32
        x = -20.0 * t
        z = sgn * (HALF_W - 12.6)
    else:
        ang = (a / 0.68) * (math.pi * 0.5)
        ca = math.cos(ang)
        sa = math.sin(ang)
        x = -20.0 - 30.5 * (ca ** 0.76)
        z = sgn * (HALF_W - 11.6) * (sa ** 0.80)
    return x, z

def shell_profile(s, v):
    """Low, sleek, compact NW collar arch hugging the L2 North Terrace glass balustrade (05.jpg!)."""
    ox, oz = outer_plan(s)
    ix, iz = inner_plan(s)
    a = abs(s)
    u_arch = max(0.0, math.cos(a * math.pi * 0.5)) ** 1.45

    # Low compact arch opening directly above L2 terrace railing (world y~17.6m soffit, ~21.0m crown — never floating high!)
    y_bot_edge = 0.0 + 6.0 * (u_arch ** 1.25)    # world y = 11.6m at flanks -> 17.6m low sleek portal above terrace!
    y_top_edge = 10.6 - 0.6 * (u_arch ** 1.1)    # world y = 22.2m at flanks -> 21.6m tight crown hugging terrace (05.jpg!)

    theta = v * (math.pi * 0.5)
    t_plan = (1.0 - math.cos(theta)) * (1.0 - 0.28 * u_arch) + v * (0.28 * u_arch)
    px = ox + (ix - ox) * t_plan
    pz = oz + (iz - oz) * t_plan

    y_flank = y_bot_edge + (y_top_edge - y_bot_edge) * (math.sin(theta) ** 0.78)
    y_apex = y_bot_edge + (y_top_edge - y_bot_edge) * (0.18 + 0.82 * (math.sin(theta) ** 0.72))
    py = y_flank * (1.0 - u_arch) + y_apex * u_arch

    # Gentle aerodynamic nose bevel at outer NW lip
    px -= 1.1 * (u_arch ** 1.4) * ((1.0 - v) ** 1.5)
    return Vector((px, py, pz))

NS = 56
NV = 12

pts = []
for i in range(NS + 1):
    s = -1.0 + 2.0 * (i / NS)
    pts.append([shell_profile(s, j / NV) for j in range(NV + 1)])

outer_grid = []
inner_grid = []
for i in range(NS + 1):
    o_row, n_row = [], []
    for j in range(NV + 1):
        p = pts[i][j]
        ps = pts[min(NS, i + 1)][j] - pts[max(0, i - 1)][j]
        pv = pts[i][min(NV, j + 1)] - pts[i][max(0, j - 1)]
        nrm = ps.cross(pv)
        if nrm.length < 1e-6:
            nrm = Vector((0, 1, 0))
        else:
            nrm.normalize()
        to_out = p - Vector((-24.0, 2.0, 0.0))
        if nrm.dot(to_out) < 0:
            nrm = -nrm
        v_frac = j / NV
        thick = 0.30 + 0.42 * (math.sin(v_frac * math.pi) ** 0.65)
        p_out = p + nrm * (thick * 0.5)
        p_in = p - nrm * (thick * 0.5)
        o_row.append(bm.verts.new(to_bl(p_out.x, p_out.y, p_out.z)))
        n_row.append(bm.verts.new(to_bl(p_in.x, p_in.y, p_in.z)))
    outer_grid.append(o_row)
    inner_grid.append(n_row)

for i in range(NS):
    for j in range(NV):
        bm.faces.new((outer_grid[i][j], outer_grid[i+1][j], outer_grid[i+1][j+1], outer_grid[i][j+1]))
        bm.faces.new((inner_grid[i][j], inner_grid[i][j+1], inner_grid[i+1][j+1], inner_grid[i+1][j]))

for i in range(NS):
    bm.faces.new((inner_grid[i][0], inner_grid[i+1][0], outer_grid[i+1][0], outer_grid[i][0]))
    bm.faces.new((outer_grid[i][NV], outer_grid[i+1][NV], inner_grid[i+1][NV], inner_grid[i][NV]))

for j in range(NV):
    bm.faces.new((outer_grid[0][j], outer_grid[0][j+1], inner_grid[0][j+1], inner_grid[0][j]))
    bm.faces.new((inner_grid[NS][j], inner_grid[NS][j+1], outer_grid[NS][j+1], outer_grid[NS][j]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("KTCTNwProwLoop")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("KTCTNwProwLoop", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "ktctNwProwLoop",
    sys.argv[sys.argv.index("--") + 1],
    "Kai Tak Cruise Terminal sculpted NW low-profile rounded-arch terminal nose loop (Blender 5.2.6, 0.1 mm units).",
)
