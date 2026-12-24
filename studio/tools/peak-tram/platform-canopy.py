"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/platform-canopy.py -- src/landmarks/peak-tram/close/platform-canopy.js
Sculpt 2022 AGC Design sleek horizontal-winged S-curved cantilevered white aluminum platform canopy (5.0 m bay).
Reference: Peak_Tram_Central_Terminus_alighting_platform_27-08-2022.jpg (05.jpg) & Peak_Tram_in_Central_Termiuns_27-08-2022.jpg (12.jpg).
Local metres: X along platform [-2.50, +2.50], Y=0 at SE column line -> Y=+3.55 m razor-tapered horizontal cantilever wing!
Profile: crisp concave root curve from column head -> clear S-inflection -> sleek flat-tapered horizontal wing underside
hovering neatly below the ribbed Cotton Tree Drive concrete flyover soffit (NOT a tall barrel vault!).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def cubic_bezier(p0, p1, p2, p3, t):
    u = 1.0 - t
    return (
        u**3 * p0[0] + 3 * u**2 * t * p1[0] + 3 * u * t**2 * p2[0] + t**3 * p3[0],
        u**3 * p0[1] + 3 * u**2 * t * p1[1] + 3 * u * t**2 * p2[1] + t**3 * p3[1],
    )


def build_canopy_bay():
    bm = bmesh.new()

    # Signature 2022 AGC Design S-curved horizontal cantilevered aluminum wing (05.jpg left overhead!):
    # Distinct vertical fascia drop at column -> tight concave S-curve bend -> crisp horizontal-to-slight-upward flared wing
    # tapering cleanly to a razor-sharp sculpted aerodynamic nose at Y=+3.55 m!
    n_s1 = 10
    n_s2 = 12
    n_top = 12
    # 1. Tight concave root sweep from column head (0.0, 0.0) up & inward into convex S-shoulder (0.88, 0.72)
    s1_pts = [
        cubic_bezier((0.00, 0.00), (0.02, 0.36), (0.28, 0.66), (0.88, 0.72), k / n_s1)
        for k in range(n_s1 + 1)
    ]
    # 2. Classic S-inflection flattening into sleek horizontal wing soffit -> razor nose (3.55, 0.80)
    s2_pts = [
        cubic_bezier((0.88, 0.72), (1.58, 0.78), (2.55, 0.72), (3.55, 0.80), k / n_s2)
        for k in range(1, n_s2 + 1)
    ]
    bot_pts = s1_pts + s2_pts
    n_bot = len(bot_pts) - 1

    # Sharp razor-tapered aerodynamic wing lip (matching 05.jpg left wing tip!)
    nose_pts = [(3.62, 0.84), (3.42, 0.90)]
    # Sleek low-profile weather roof sloping gently back to SE gutter (0.0, 0.84)
    top_pts = [
        cubic_bezier((3.42, 0.90), (2.25, 0.94), (1.05, 0.96), (0.00, 0.86), k / n_top)
        for k in range(1, n_top + 1)
    ]
    back_pts = [(-0.14, 0.80), (-0.14, 0.06)]

    profile = bot_pts + nose_pts + top_pts + back_pts
    n_p = len(profile)

    # Crisp recessed aluminum cassette panel reveals every 1.25 m along X in [-2.50, +2.50]
    x_stations = [
        (-2.50, 0.0),
        (-2.47, 1.0),
        (-1.28, 1.0),
        (-1.25, 0.0),
        (-1.22, 1.0),
        (-0.03, 1.0),
        (0.00, 0.0),
        (0.03, 1.0),
        (1.22, 1.0),
        (1.25, 0.0),
        (1.28, 1.0),
        (2.47, 1.0),
        (2.50, 0.0),
    ]

    rings = []
    for x, flush in x_stations:
        inset = 0.0 if flush > 0.5 else 0.015
        ring = []
        for idx, (py, pz) in enumerate(profile):
            if inset > 0 and idx <= n_bot:
                ring.append(bm.verts.new((x, py, pz + inset)))
            else:
                ring.append(bm.verts.new((x, py, pz)))
        rings.append(ring)

    for s in range(len(rings) - 1):
        r0, r1 = rings[s], rings[s + 1]
        for k in range(n_p):
            kn = (k + 1) % n_p
            bm.faces.new([r0[k], r1[k], r1[kn], r0[kn]])

    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

    mesh = bpy.data.meshes.new("PeakTramCanopyBay")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("PeakTramCanopyBay", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_canopy_bay()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0004)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"PeakTramCanopyBay bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "peakTramCanopyBay",
    out_path,
    "2022 Peak Tram Central Terminus sculpted horizontal S-curved cantilevered aluminum canopy wing, Blender 5.2.6 LTS, 0.1 mm units.",
)
