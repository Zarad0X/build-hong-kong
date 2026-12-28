"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/platform-canopy.py -- src/landmarks/peak-tram/close/platform-canopy.js
Sculpt 2022 AGC Design sleek horizontal-winged S-curved cantilevered white aluminum platform canopy (5.0 m bay)
with continuous razor-straight LONGITUDINAL white aluminum underside louvers running uninterrupted along the tram tracks (05.jpg, 12.jpg, 13.jpg).
Local metres: X along platform [-2.50, +2.50], Y=0 at SE column line -> Y=+3.62 m razor-tapered horizontal cantilever wing!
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

    # Signature 2022 AGC Design S-curved horizontal cantilevered aluminum wing (05.jpg, 13.jpg):
    n_s1 = 10
    n_s2 = 12
    n_top = 10
    s1_pts = [
        cubic_bezier((0.00, 0.00), (0.02, 0.36), (0.28, 0.66), (0.88, 0.72), k / n_s1)
        for k in range(n_s1 + 1)
    ]
    s2_pts = [
        cubic_bezier((0.88, 0.72), (1.58, 0.78), (2.55, 0.72), (3.55, 0.80), k / n_s2)
        for k in range(1, n_s2 + 1)
    ]
    bot_pts = s1_pts + s2_pts
    n_bot = len(bot_pts) - 1

    nose_pts = [(3.62, 0.84), (3.42, 0.90)]
    top_pts = [
        cubic_bezier((3.42, 0.90), (2.25, 0.94), (1.05, 0.96), (0.00, 0.86), k / n_top)
        for k in range(1, n_top + 1)
    ]
    back_pts = [(-0.14, 0.80), (-0.14, 0.06)]

    profile = bot_pts + nose_pts + top_pts + back_pts
    n_p = len(profile)

    # Clean smooth continuous longitudinal shell along X [-2.50, +2.50] (ZERO jagged transverse step indents!)
    r0 = [bm.verts.new((-2.50, py, pz)) for (py, pz) in profile]
    r1 = [bm.verts.new(( 2.50, py, pz)) for (py, pz) in profile]
    for k in range(n_p):
        kn = (k + 1) % n_p
        bm.faces.new([r0[k], r1[k], r1[kn], r0[kn]])
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

    # Crisp continuous LONGITUDINAL architectural aluminum louver slats running uninterrupted along X (parallel to the tram tracks! 05/13.jpg!)
    slat_indices = [3, 5, 7, 9, 11, 13, 15, 17, 19, 21]
    for si in slat_indices:
        py, pz = bot_pts[si]
        p_prev = bot_pts[max(0, si - 1)]
        p_next = bot_pts[min(n_bot, si + 1)]
        ty = p_next[0] - p_prev[0]
        tz = p_next[1] - p_prev[1]
        tlen = max(math.hypot(ty, tz), 1e-6)
        ty /= tlen
        tz /= tlen
        ny = tz
        nz = -ty
        if nz > 0.25:
            ny, nz = -ny, -nz

        hw = 0.032  # Sleek 6.4 cm longitudinal slat face
        depth = 0.062  # Crisp 6.2 cm deep longitudinal louver relief
        c0 = (py - ty * hw - ny * 0.012, pz - tz * hw - nz * 0.012)
        c1 = (py + ty * hw - ny * 0.012, pz + tz * hw - nz * 0.012)
        c2 = (py + ty * hw + ny * depth, pz + tz * hw + nz * depth)
        c3 = (py - ty * hw + ny * depth, pz - tz * hw + nz * depth)

        v0 = [bm.verts.new((-2.50, c[0], c[1])) for c in (c0, c1, c2, c3)]
        v1 = [bm.verts.new(( 2.50, c[0], c[1])) for c in (c0, c1, c2, c3)]
        for k in range(4):
            kn = (k + 1) % 4
            bm.faces.new([v0[k], v1[k], v1[kn], v0[kn]])
        bm.faces.new([v0[3], v0[2], v0[1], v0[0]])
        bm.faces.new([v1[0], v1[1], v1[2], v1[3]])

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
    "2022 Peak Tram Central Terminus sculpted horizontal S-curved cantilevered aluminum canopy wing with continuous longitudinal white louvers, Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True,
)
