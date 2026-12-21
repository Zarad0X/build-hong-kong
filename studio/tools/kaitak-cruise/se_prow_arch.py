"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/se_prow_arch.py -- src/landmarks/kaitak-cruise/close/se-prow-arch.js
Sculpted cantilevered SE Lei Yue Mun soaring parabolic silver-aluminium prow arch (Foster + Partners, 2013).
Origin in Three.js local metres: mounted at (x=282.0, y=11.6, z=-2.47) — centered on main 70.34m footprint width [-35.17..+35.17] in Z!
Razor-sleek curved metallic ribbon sweeping continuously upward and inward from both flanks (y=0..10.6m at x=0) into a dramatic
open-portal parabolic silver canopy arch peaking at y=+20.8m (world y=32.4m) with high clear sky arch beneath (y_under=+15.2m -> world y=26.8m),
matching ref_02_exterior_2025.jpg, ref_05_june_2014.jpg, ref_06_march_2015.jpg, and ref_11_park_aerial_2020.jpg!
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

HALF_W = 35.17   # half of 70.34m building width
PROW_LEN = 72.0  # extends from world x=282.0 to x=354.0

def outer_plan(s):
    """Outer aerodynamic parabolic U-loop silhouette in (x, z) along s in [-1, 1]."""
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.72:
        t = (1.0 - a) / 0.28
        x = 24.0 * t
        z = sgn * HALF_W
    else:
        ang = (a / 0.72) * (math.pi * 0.5)
        ca = math.cos(ang)
        sa = math.sin(ang)
        x = 24.0 + (PROW_LEN - 24.0) * (ca ** 0.90)
        z = sgn * HALF_W * (sa ** 0.94)
    return x, z

def inner_plan(s):
    """Inner oval opening edge framing the SE Viewing Lawn & soaring open sky arch (ref_02, ref_05, ref_11)."""
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.72:
        t = (1.0 - a) / 0.28
        x = 22.0 * t
        z = sgn * (HALF_W - 12.6)
    else:
        ang = (a / 0.72) * (math.pi * 0.5)
        ca = math.cos(ang)
        sa = math.sin(ang)
        # Sleek taut arch chord (~15m horizontal projection along prow sweep) matching ref_02 & ref_05!
        x = 22.0 + 35.0 * (ca ** 0.88)
        z = sgn * (HALF_W - 12.6) * (sa ** 0.92)
    return x, z

def shell_profile(s, v):
    """Sleek continuous Foster + Partners soaring silver-ribbon arch (v=0 outer lower lip -> v=1 inner upper coping rim).
    Crucial insight from ref_02_exterior_2025.jpg & ref_05_june_2014.jpg:
    - The cross-section ALWAYS curves monotonically upward and inward (quarter-ellipse convex outer face, concave vaulted underside!)
    - At flanks (a=1): v=0 sits at y=0.0 (L2 cornice), v=1 sits at y=10.6m — 100% flush join with ktctFacadeRibBay!
    - Sweeping past a=0.72 toward apex a=0: BOTH the outer lip (v=0) and upper inner crest (v=1) sweep smoothly UPWARD in an
      ascending parabolic arch (outer lower lip rises from y=0 to y=14.6m, creating a huge open oval sky arch beneath;
      upper crest rises from y=10.6m to y=21.0m -> world y=32.6m!), giving that unmistakable soaring silver wing-arch!
    """
    ox, oz = outer_plan(s)
    ix, iz = inner_plan(s)
    a = abs(s)

    # Smooth soaring open-portal arch sweep matching ref_02_exterior_2025.jpg & ref_05_june_2014.jpg!
    # Lower edge stays anchored on L2 cornice at flank join (a>=0.86, world x=282..294), then sweeps BOLDLY UPWARD
    # in a wide open cathedral arch (y_bot climbs swiftly past roof deck y=7m already by a=0.60, reaching y_bot=18.2m -> world 29.8m at apex!),
    # while upper dorsal crest climbs smoothly to y_top=22.4m (world 34.0m), leaving a dramatic 11m-tall open sky arch!
    u_arch = max(0.0, math.cos(a * math.pi * 0.5)) ** 1.05
    if a < 0.86:
        t_o = (0.86 - a) / 0.86
        # Fast-opening parabolic vault curve matching the huge open oval sky arch in ref_02 & ref_05!
        u_open = math.sin(t_o * math.pi * 0.5) ** 1.25
    else:
        u_open = 0.0

    y_bot = 18.2 * u_open                      # world y = 11.6m at flank -> 29.8m high soaring arch soffit at apex!
    y_top = 10.6 + 11.8 * (u_arch ** 1.05)     # world y = 22.2m at flank -> 34.0m crisp metallic crest at apex!

    theta = v * (math.pi * 0.5)
    t_plan = 1.0 - math.cos(theta)
    px = ox + (ix - ox) * t_plan
    pz = oz + (iz - oz) * t_plan

    exp_y = 0.78 - 0.18 * u_open
    py = y_bot + (y_top - y_bot) * (math.sin(theta) ** exp_y)

    # Sleek forward aerodynamic prow overhang sweep at leading lip (ref_02, ref_05 & ref_25!)
    px += 3.5 * (u_open ** 1.15) * ((1.0 - v) ** 1.4)
    return Vector((px, py, pz))

NS = 60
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
        to_out = p - Vector((22.0, 2.0, 0.0))
        if nrm.dot(to_out) < 0:
            nrm = -nrm

        v_frac = j / NV
        # Sleek razor-taut Foster metallic wing thickness (0.85m spine tapering to 0.34m crisp edge — never bloated!)
        thick = 0.34 + 0.54 * (math.sin(v_frac * math.pi) ** 0.65)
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
mesh = bpy.data.meshes.new("KTCTSeProwArch")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("KTCTSeProwArch", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "ktctSeProwArch",
    sys.argv[sys.argv.index("--") + 1],
    "Kai Tak Cruise Terminal sculpted SE Lei Yue Mun soaring cantilevered prow arch (Blender 5.2.6, 0.1 mm units).",
)
