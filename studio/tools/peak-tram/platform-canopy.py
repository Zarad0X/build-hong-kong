"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/platform-canopy.py -- src/landmarks/peak-tram/close/platform-canopy.js
Sculpt 2022 AGC Design cantilevered curved white aluminum platform canopy wing bay (5.0 m module).
Reference: Peak_Tram_in_Central_Termiuns_27-08-2022.jpg & Peak_Tram_Central_Terminus_alighting_platform_27-08-2022.jpg.
Local metres: X along platform [-2.50, +2.50], Y=0 at outer SE column root -> Y=+4.85 m cantilevering inward over platform
(note Blender +Y -> Three.js -Z = NW inward toward tram!), Z=0 at column top -> Z=+1.55 m wing crest.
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

    # Cross-section in (Y_blender, Z_blender):
    # Y=0 is the outer SE column line (rear fascia); Y=+4.85 is the razor-tapered NW leading edge hovering over the tram!
    # Smooth S-curve soffit sweeping gracefully up & outward from column head into flared aerodynamic wing nose!
    n_bot = 16
    n_top = 12
    # Bottom soffit curve: (y, z) from root (0.0, 0.0) -> graceful concave sweep -> razor nose (4.85, 1.32)
    bot_pts = [
        cubic_bezier((0.0, 0.00), (0.35, 0.72), (1.75, 1.08), (4.85, 1.30), k / n_bot)
        for k in range(n_bot + 1)
    ]
    # Nose bevel (4.85, 1.30) -> (4.92, 1.38) -> (4.76, 1.48)
    nose_pts = [(4.92, 1.38), (4.76, 1.48)]
    # Top pitched weather deck sloping back toward SE gutter (0.0, 1.12)
    top_pts = [
        cubic_bezier((4.76, 1.48), (3.10, 1.42), (1.40, 1.28), (0.0, 1.12), k / n_top)
        for k in range(1, n_top + 1)
    ]
    # Back fascia drop (0.0, 1.12) -> (-0.12, 1.06) -> (-0.12, 0.06) -> (0.0, 0.0)
    back_pts = [(-0.12, 1.06), (-0.12, 0.06)]

    profile = bot_pts + nose_pts + top_pts + back_pts
    n_p = len(profile)

    # Loft along X in [-2.50, +2.50] with crisp recessed aluminum cassette joint reveals every 1.25 m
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
        inset = 0.0 if flush > 0.5 else 0.018
        ring = []
        for idx, (py, pz) in enumerate(profile):
            # Pull soffit slightly upward at cassette seam lines for crisp architectural panel grooves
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

    # Cap both ends of bay cleanly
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
    "2022 Peak Tram Central Terminus sculpted cantilevered aluminum canopy wing bay, Blender 5.2.6 LTS, 0.1 mm units.",
)
