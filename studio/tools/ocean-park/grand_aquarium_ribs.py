"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/grand_aquarium_ribs.py -- src/landmarks/ocean-park/close/grand-aquarium-ribs.js
Sculpt Ocean Park Hong Kong Grand Aquarium smooth wall-hugging ochre-gold architectural wave ribbons (way/96936293).
Verified directly against 08.jpg (2025-06), 09.jpg (2025-06), 22.jpg (2023-04) & 28.jpg (2013-08):
Long, sleek, flat-faced ribbons hugging tightly along the ENTIRE curved dark-brown stucco facade from the far left
(bx = -40m!) all the way across beneath "海洋奇觀" and sweeping seamlessly up onto the rounded blue glass dome —
NOT stubby side-by-side bananas! Every vertex clamped >= 0.0m so zero geometry dips below plaza level.
Metres, same origin as Grand Aquarium dome base center on plaza level (DOME_X=sx(88.5), DOME_Z=-52.5);
Blender +X=West(+X Three.js), +Y=South(-Z Three.js), +Z=Up(+Y Three.js) => by = -52.5 - world_z.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def catmull_rom(pts, steps_per_seg=10):
    out = []
    n = len(pts)
    ext = [pts[0]] + list(pts) + [pts[-1]]
    for i in range(n - 1):
        p0, p1, p2, p3 = (Vector(ext[i + k]) for k in range(4))
        k_end = steps_per_seg + (1 if i == n - 2 else 0)
        for k in range(k_end):
            t = k / steps_per_seg
            t2, t3 = t * t, t * t * t
            v = 0.5 * (
                (2.0 * p1)
                + (-p0 + p2) * t
                + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2
                + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3
            )
            out.append(v)
    return out


def loft_ribbon(bm, ctrl_pts, heights, thicknesses, outward_hint, steps_per_seg=10):
    n_ctrl = len(ctrl_pts)
    assert len(heights) == n_ctrl and len(thicknesses) == n_ctrl
    pos_pts = catmull_rom(ctrl_pts, steps_per_seg)
    ht_pts = catmull_rom([(h, th, 0.0) for h, th in zip(heights, thicknesses)], steps_per_seg)
    n = len(pos_pts)

    # Slim, crisp, gently-cambered architectural cladding ribbon (flat front band, thin chamfered top/bottom edges,
    # deep rear anchor embedding cleanly into the brown curved wall / dome so ZERO air gap or fat banana bulge!)
    profile = [
        ( 0.48,  0.00),
        ( 0.45,  0.38),
        ( 0.28,  0.49),
        (-0.12,  0.50),
        (-0.55,  0.42),
        (-0.55, -0.42),
        (-0.12, -0.50),
        ( 0.28, -0.49),
        ( 0.45, -0.38),
    ]
    ring_n = len(profile)
    rings = []
    up_world = Vector((0.0, 0.0, 1.0))

    for i in range(n):
        p = pos_pts[i]
        if i == 0:
            tang = (pos_pts[1] - p).normalized()
        elif i == n - 1:
            tang = (p - pos_pts[-2]).normalized()
        else:
            tang = (pos_pts[i + 1] - pos_pts[i - 1]).normalized()

        oh = Vector(outward_hint(p)).normalized()
        out_dir = oh - tang * oh.dot(tang)
        if out_dir.length < 1e-4:
            out_dir = Vector((-0.5, -0.86, 0.0)).normalized()
        else:
            out_dir.normalize()
        up_dir = tang.cross(out_dir)
        if up_dir.z < 0:
            up_dir = -up_dir
        if up_dir.length < 1e-4:
            up_dir = up_world.copy()
        else:
            up_dir.normalize()
        out_dir = up_dir.cross(tang).normalized()
        if out_dir.dot(oh) < 0:
            out_dir = -out_dir

        h = max(0.06, ht_pts[i].x)
        th = max(0.06, ht_pts[i].y)
        ring = []
        for u_out, v_up in profile:
            pt = p + out_dir * (u_out * th) + up_dir * (v_up * h)
            # Clamp cleanly at plaza level (z >= 0.0) so ZERO vertices dip underground!
            if pt.z < 0.0:
                pt = Vector((pt.x, pt.y, 0.0))
            ring.append(bm.verts.new(pt))
        rings.append(ring)

    uv_layer = bm.loops.layers.uv.verify()
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        ua = i / max(1, n - 1)
        ub = (i + 1) / max(1, n - 1)
        for j in range(ring_n):
            jn = (j + 1) % ring_n
            va = j / ring_n
            vb = (j + 1) / ring_n
            f = bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
            f.smooth = True
            for lp, uv in zip(f.loops, ((ua, va), (ua, vb), (ub, vb), (ub, va))):
                lp[uv_layer].uv = uv
    f0 = bm.faces.new(list(reversed(rings[0])))
    f1 = bm.faces.new(rings[-1])
    f0.smooth = f1.smooth = True
    for lp in f0.loops:
        lp[uv_layer].uv = (0.0, 0.5)
    for lp in f1.loops:
        lp[uv_layer].uv = (1.0, 0.5)


def wall_or_dome_out(p):
    if p.x < -12.0:
        # Exact outward normal of curved polyAquariumHall NE facade facing Lagoon (-Y / -X)
        if p.x < -34.0:
            return (-0.64, -0.77, 0.04)
        if p.x < -22.0:
            return (-0.28, -0.96, 0.04)
        return (0.14, -0.99, 0.04)
    r = math.hypot(p.x, p.y)
    if r > 1.0:
        return (p.x / r, p.y / r, 0.10)
    return (-0.5, -0.86, 0.10)


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # Exact curved front wall of polyAquariumHall in dome-local Blender coordinates:
    #   osm [47.0,-61.5] -> (-41.5, +9.0)
    #   osm [51.2,-56.8] -> (-37.3, +4.3)
    #   osm [56.5,-53.5] -> (-32.0, +1.0)
    #   osm [63.2,-52.2] -> (-25.3, -0.3)
    #   osm [70.0,-52.5] -> (-18.5,  0.0)
    #   osm [76.5,-54.5] -> (-12.0, +2.0)
    # Placing ribbon centerlines 0.4..0.7m in front (-Y) of the curved brown wall embeds their rear edge cleanly
    # into the stucco so they sweep smoothly ALL THE WAY FROM THE FAR LEFT EDGE (-40.5m) up onto the blue glass dome!

    # 1. UPPER GRAND SWEEPING TENTACLE (08.jpg, 09.jpg, 28.jpg!):
    #    Emerges smoothly at the far-left edge of the brown curved wall, glides horizontally below "海洋奇觀",
    #    then sweeps gracefully up & around the front-right shoulder of the rounded blue glass dome to a sharp tapered point!
    loft_ribbon(
        bm,
        ctrl_pts=[
            (-40.2,  6.2, 10.6),
            (-35.5,  2.2, 10.2),
            (-28.5, -0.9,  9.9),
            (-21.0, -1.2, 10.2),
            (-13.2, -3.2, 11.4),
            ( -6.2, -9.2, 13.4),
            (  0.6,-10.8, 15.8),
            (  5.8, -8.2, 17.6),
            (  8.4, -3.4, 18.6),
        ],
        heights=    [0.55, 3.0, 3.6, 3.5, 3.2, 2.7, 2.0, 1.1, 0.12],
        thicknesses=[0.70, 1.15, 1.20, 1.15, 1.10, 1.00, 0.85, 0.60, 0.10],
        outward_hint=wall_or_dome_out,
        steps_per_seg=10,
    )

    # 2. LOWER GRAND SWEEPING TENTACLE (distinct breathing gap below Ribbon 1 showing brown wall & blue glass!):
    #    Sweeps along the lower half of the ENTIRE curved brown facade from far left (-38.5m) unbroken across the lower dome!
    loft_ribbon(
        bm,
        ctrl_pts=[
            (-38.5,  4.8,  4.8),
            (-32.5,  0.2,  5.0),
            (-25.0, -1.4,  4.9),
            (-17.2, -1.6,  5.4),
            (-10.2, -6.4,  7.4),
            ( -3.6,-11.5, 10.2),
            (  2.6,-11.7, 13.2),
            (  7.4, -8.6, 15.6),
            (  9.8, -3.2, 16.8),
        ],
        heights=    [0.50, 2.7, 3.3, 3.2, 2.9, 2.4, 1.8, 1.0, 0.12],
        thicknesses=[0.70, 1.10, 1.15, 1.10, 1.05, 0.95, 0.80, 0.55, 0.10],
        outward_hint=wall_or_dome_out,
        steps_per_seg=10,
    )

    # 3. FRONT-RIGHT ARCHING EMBRACING TENTACLE (draping cleanly down the right cheek of the blue dome — 28.jpg!):
    loft_ribbon(
        bm,
        ctrl_pts=[
            ( 6.8,-10.2,  1.2),
            ( 4.6,-11.0,  5.4),
            ( 4.2,-10.6, 10.0),
            ( 6.4, -8.8, 14.0),
            ( 9.2, -4.6, 16.4),
            (10.4,  0.4, 17.0),
        ],
        heights=    [3.2, 3.0, 2.5, 1.9, 1.1, 0.12],
        thicknesses=[1.05, 1.05, 0.95, 0.85, 0.58, 0.10],
        outward_hint=wall_or_dome_out,
        steps_per_seg=10,
    )

    # 4. OUTER WEST SHOULDER TENTACLE (framing the right diagonal blue glass escalator — 28.jpg!):
    loft_ribbon(
        bm,
        ctrl_pts=[
            (14.8, -7.4,  1.2),
            (13.4, -3.6,  5.4),
            (11.8,  0.6, 10.2),
            (10.0,  3.2, 14.2),
            ( 7.6,  4.4, 16.2),
        ],
        heights=    [2.8, 2.6, 2.1, 1.3, 0.12],
        thicknesses=[1.00, 0.95, 0.85, 0.65, 0.10],
        outward_hint=wall_or_dome_out,
        steps_per_seg=9,
    )

    # 5. FAR-LEFT LOW WAVE CREST (graceful low crescent skirt beside the east blue escalator — left side of 28.jpg!):
    loft_ribbon(
        bm,
        ctrl_pts=[
            (-42.0,  7.6,  0.9),
            (-38.0,  3.8,  2.2),
            (-32.5,  0.4,  1.5),
            (-26.8, -1.0,  0.6),
        ],
        heights=    [1.6, 2.4, 1.8, 0.30],
        thicknesses=[0.90, 1.05, 0.90, 0.30],
        outward_hint=wall_or_dome_out,
        steps_per_seg=8,
    )

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("GrandAquariumRibs")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkAquariumRibs",
        out_path,
        "Ocean Park Grand Aquarium 5 smooth wall-hugging ochre-gold mosaic wave ribbons sweeping from far-left facade onto round egg dome, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
