"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/nw_prow_loop.py -- src/landmarks/kaitak-cruise/close/nw-prow-loop.js
Sculpted NW rounded-arch terminal nose loop curving over North Terrace & Shing Fung Road vehicle entrance (Foster + Partners, 2013).
Origin in Three.js local metres: mounted at (x=-179.0, y=11.6, z=-2.47), extending along -X to x=-73.8 (world x=-252.8).
Verified against ref_17_night_roundabout.jpg, ref_24_roof_terrace.jpg, ref_03_aerial_2023.png, landsd_strip_nw.png.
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
LOOP_LEN = 61.0  # extends along -X from 0 (world x=-192.0) to -61.0 (world x=-253.0)

def outer_plan(s):
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.65:
        t = (1.0 - a) / 0.35
        x = -22.0 * t
        z = sgn * HALF_W
    else:
        ang = (a / 0.65) * (math.pi * 0.5)
        ca = math.cos(ang)
        sa = math.sin(ang)
        # NW end has a slightly squarer rounded-rectangle prow than the parabolic SE end (landsd_strip_nw.png!)
        x = -22.0 - (LOOP_LEN - 22.0) * (ca ** 0.72)
        z = sgn * HALF_W * (sa ** 0.78)
    return x, z

def inner_plan(s):
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.65:
        t = (1.0 - a) / 0.35
        x = -18.0 * t
        z = sgn * (HALF_W - 12.6)
    else:
        ang = (a / 0.65) * (math.pi * 0.5)
        ca = math.cos(ang)
        sa = math.sin(ang)
        x = -18.0 - 31.5 * (ca ** 0.76)
        z = sgn * (HALF_W - 11.4) * (sa ** 0.80)
    return x, z

def shell_profile(s, v):
    ox, oz = outer_plan(s)
    ix, iz = inner_plan(s)
    a = abs(s)
    # NW loop rises gently above the open North Terrace balcony (ref_17_night_roundabout.jpg & ref_24_roof_terrace.jpg!)
    # Clear arched opening beneath the NW collar framing the sky view above the terrace!
    u_arch = max(0.0, math.cos(a * math.pi * 0.5)) ** 1.35

    y_bot_edge = 0.0 + 11.4 * (u_arch ** 1.25)   # clear portal opening above terrace (world y~23m)
    y_top_edge = 10.6 + 3.6 * (u_arch ** 1.1)    # sleek crown reaches y=14.2m (world y=25.8m)

    theta = v * (math.pi * 0.5)
    t_plan = (1.0 - math.cos(theta)) * (1.0 - 0.30 * u_arch) + v * (0.30 * u_arch)
    px = ox + (ix - ox) * t_plan
    pz = oz + (iz - oz) * t_plan

    y_flank = y_bot_edge + (y_top_edge - y_bot_edge) * (math.sin(theta) ** 0.78)
    y_apex = y_bot_edge + (y_top_edge - y_bot_edge) * (1.0 - 0.32 * ((v - 0.35) ** 2))
    py = y_flank * (1.0 - u_arch) + y_apex * u_arch

    # Gentle aerodynamic nose bevel at outer NW lip
    px -= 1.6 * (u_arch ** 1.5) * ((1.0 - v) ** 1.6)
    return Vector((px, py, pz))

NS = 52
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
        to_out = p - Vector((-22.0, 2.0, 0.0))
        if nrm.dot(to_out) < 0:
            nrm = -nrm
        v_frac = j / NV
        thick = 0.36 + 0.86 * (math.sin(v_frac * math.pi) ** 0.6)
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
    "Kai Tak Cruise Terminal sculpted NW rounded-arch terminal nose loop (Blender 5.2.6, 0.1 mm units).",
)
