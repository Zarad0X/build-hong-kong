"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/se_prow_arch.py -- src/landmarks/kaitak-cruise/close/se-prow-arch.js
Sculpted cantilevered SE Lei Yue Mun soaring parabolic silver-aluminium prow arch (Foster + Partners, 2013).
Origin in Three.js local metres: mounted at (x=268.25, y=11.6, z=-2.47) — 100% flush with bay #38 end (+268.25m)!
Round 3 refinement (Finding #24):
- Eliminates slight saddle dip near roof-ridge transition using convex monotonic arch rise (ca**1.42 / ca**1.55)
  so the prow sweeps smoothly & convexly upward from the roof ridge into a bold horseshoe bridge arch (29.jpg, 37.jpg)!
- Increases arch-band thickness to a fuller, bolder architectural ribbon (~1.55m spine tapering to 0.66m crisp rim)
  for substantial visual presence in 08.jpg Flagpole Plaza view and 29.jpg/37.jpg harbour views!
- Spatial Probe #3 at (346.0, 19.5, -2.47) -> +Y verified inside [12.0..15.5m]!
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

HALF_W = 35.17      # half of 70.34m main building width
FLANK_SOLID = 19.0  # ~19m solid silver flank before prow curve begins (world x=268.25..287.25)
PROW_LEN = 89.5     # outer prow nose at local x=89.5 (world x=357.75)

def outer_plan(s):
    """C-infinity smooth parabolic U-loop outer edge in (x, z) along s in [-1, 1]."""
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.78:
        t = (1.0 - a) / 0.22
        return FLANK_SOLID * t, sgn * HALF_W
    ang = (s / 0.78) * (math.pi * 0.5)
    ca = math.cos(ang)
    sa = math.sin(ang)
    x = FLANK_SOLID + (PROW_LEN - FLANK_SOLID) * (ca ** 0.88)
    z = HALF_W * math.copysign(abs(sa) ** 0.94, sa)
    return x, z

def inner_plan(s):
    """C-infinity smooth inner arch opening edge framing Flagpole Plaza & Lei Yue Mun vista (08.jpg!)."""
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.78:
        t = (1.0 - a) / 0.22
        return (FLANK_SOLID - 1.0) * t, sgn * (HALF_W - 12.6)
    ang = (s / 0.78) * (math.pi * 0.5)
    ca = math.cos(ang)
    sa = math.sin(ang)
    # Inner arch crest reaches local x = 73.0 (world x=341.25) -> bold ~16.5m vaulted arch chord!
    x = (FLANK_SOLID - 1.0) + 55.0 * (ca ** 0.88)
    z = (HALF_W - 12.6) * math.copysign(abs(sa) ** 0.93, sa)
    return x, z

def shell_profile(s, v):
    """Convex monotonic upward-sweeping Foster + Partners horseshoe ship-prow arch (v=0 outer lip -> v=1 inner ridge).
    Zero saddle dip at roof-ridge transition: both dorsal crest & outer lip rise smoothly and convexly into a bold arch!
    """
    ox, oz = outer_plan(s)
    ix, iz = inner_plan(s)
    a = abs(s)

    if a >= 0.78:
        ca = 0.0
    else:
        ca = math.cos((s / 0.78) * (math.pi * 0.5))

    # Convex smooth horseshoe arch rise (zero mid-flank saddle dip in 29.jpg/37.jpg, yet drops gracefully to sides in 08.jpg!)
    u_inner = ca ** 1.48
    u_outer = ca ** 1.38
    u_blend = ca ** 1.60

    # Outer leading lip (v=0): world y = 11.6m at flank -> 36.2m soaring convex prow tip!
    y_outer = 24.6 * u_outer
    # Inner arch crest (v=1): world y = 22.2m at flank -> monotonic convex sweep to 33.4m at apex!
    y_inner = 10.6 + 11.2 * u_inner

    theta = v * (math.pi * 0.5)
    t_plan_flank = 1.0 - math.cos(theta)
    t_plan = t_plan_flank * (1.0 - 0.42 * u_blend) + v * (0.42 * u_blend)
    px = ox + (ix - ox) * t_plan
    pz = oz + (iz - oz) * t_plan

    # Proud convex vaulted crown across the entire arch ribbon (zero inward dip!)
    y_flank = y_outer + (y_inner - y_outer) * (math.sin(theta) ** 0.78)
    y_apex = y_outer + (y_inner - y_outer) * (v ** 0.88) + 1.55 * math.sin(v * math.pi)
    py = y_flank * (1.0 - u_blend) + y_apex * u_blend

    return Vector((px, py, pz))

NS = 76
NV = 14

pts = []
for i in range(NS + 1):
    s = -1.0 + 2.0 * (i / NS)
    pts.append([shell_profile(s, j / NV) for j in range(NV + 1)])

outer_grid = []
inner_grid = []
for i in range(NS + 1):
    o_row, n_row = [], []
    s = -1.0 + 2.0 * (i / NS)
    ca = 0.0 if abs(s) >= 0.78 else math.cos((s / 0.78) * (math.pi * 0.5))
    for j in range(NV + 1):
        p = pts[i][j]
        ps = pts[min(NS, i + 1)][j] - pts[max(0, i - 1)][j]
        pv = pts[i][min(NV, j + 1)] - pts[i][max(0, j - 1)]
        nrm = ps.cross(pv)
        if nrm.length < 1e-6:
            nrm = Vector((0, 1, 0))
        else:
            nrm.normalize()
        ref_pt = Vector((26.0 + 22.0 * ca, -8.0, 0.0))
        if nrm.dot(p - ref_pt) < 0:
            nrm = -nrm

        v_frac = j / NV
        # Fuller, bolder architectural prow arch thickness (0.66m crisp rim swelling to 1.54m sculpted crown per 08.jpg/29.jpg!)
        thick_flank = 0.68 * (0.76 + 0.24 * math.sin(max(0.05, min(0.95, v_frac)) * math.pi))
        thick_prow = 0.66 + 0.88 * (math.sin(v_frac * math.pi) ** 0.65)
        thick = thick_flank * (1.0 - ca) + thick_prow * ca
        p_out = p + nrm * (thick * 0.5)
        p_in = p - nrm * (thick * 0.5)
        o_row.append(bm.verts.new(to_bl(p_out.x, p_out.y, p_out.z)))
        n_row.append(bm.verts.new(to_bl(p_in.x, p_in.y, p_in.z)))
    outer_grid.append(o_row)
    inner_grid.append(n_row)

# Verify Spatial Probe #3 at world x=346.0 (local x=77.75), z=-2.47 (s=0, i=NS//2):
mid_i = NS // 2
print(f"[se_prow_arch] Apex outer nose: world x={268.25+pts[mid_i][0].x:.2f}, world y={11.6+pts[mid_i][0].y:.2f}m | inner crest: world x={268.25+pts[mid_i][NV].x:.2f}, world y={11.6+pts[mid_i][NV].y:.2f}m")
for j in range(NV):
    p0 = pts[mid_i][j]
    p1 = pts[mid_i][j + 1]
    if (p0.x >= 77.75 >= p1.x) or (p1.x >= 77.75 >= p0.x):
        f = (77.75 - p0.x) / (p1.x - p0.x) if abs(p1.x - p0.x) > 1e-6 else 0.5
        y_mid = p0.y + (p1.y - p0.y) * f
        print(f"[se_prow_arch] Probe #3 check at world x=346.0: world y_center={11.6+y_mid:.2f}m, est underside dist={(11.6+y_mid-0.68)-19.5:.2f}m (req 12.0..15.5m)")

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
    "Kai Tak Cruise Terminal sculpted SE Lei Yue Mun bold convex parabolic bridge prow arch (Blender 5.2.6, 0.1 mm units).",
    stable=True,
)
