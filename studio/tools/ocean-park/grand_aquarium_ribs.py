"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/grand_aquarium_ribs.py -- src/landmarks/ocean-park/close/grand-aquarium-ribs.js
Sculpt Ocean Park Hong Kong Grand Aquarium wide full-sweep ochre-gold sculptural wave-ribbon fins (way/96936293).
Verified directly against 08.jpg (2025-06), 09.jpg (2025-06), 22.jpg (2023-04) & 28.jpg (2013-08):
Four dramatic broad sweeping ribbons sweeping across the entire curved chocolate-brown facade and coiling up
around the tall pointed egg dome to razor-tapered scimitar tips, plus lower-east ground wave fin!
Metres, same origin as Grand Aquarium dome base center on plaza level;
Blender +X=West(+X Three.js), +Y=South(-Z Three.js), +Z=Up(+Y Three.js).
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


def catmull_rom(pts, steps_per_seg=8):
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


def loft_ribbon(bm, ctrl_pts, heights, thicknesses, outward_hint, steps_per_seg=8):
    n_ctrl = len(ctrl_pts)
    assert len(heights) == n_ctrl and len(thicknesses) == n_ctrl
    pos_pts = catmull_rom(ctrl_pts, steps_per_seg)
    ht_pts = catmull_rom([(h, th, 0.0) for h, th in zip(heights, thicknesses)], steps_per_seg)
    n = len(pos_pts)

    # Broad sculpted wave-fin cross-section: flat back hugging facade/dome, full convex swept face
    profile = [
        (0.62,  0.00),
        (0.46,  0.40),
        (0.06,  0.52),
        (-0.44, 0.36),
        (-0.55, 0.00),
        (-0.44, -0.36),
        (0.06, -0.52),
        (0.46, -0.40),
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
            out_dir = Vector((-1.0, -1.0, 0.0)).normalized()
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
        th = max(0.05, ht_pts[i].y)
        rings.append([
            bm.verts.new(p + out_dir * (u_out * th) + up_dir * (v_up * h))
            for u_out, v_up in profile
        ])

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


def radial_out(p):
    r = math.hypot(p.x, p.y)
    if r > 1.0:
        return (p.x / r, p.y / r, 0.14)
    return (-0.7, -0.7, 0.14)


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # Verified directly against 08.jpg, 09.jpg, 22.jpg & 28.jpg:
    # 1. UPPER GRAND SWEEPING RIBBON:
    #    Starts tapered cleanly FLUSH onto the curved dark-brown NE facade (ZERO detached stub poking out left!),
    #    sweeps gracefully beneath "海洋奇觀 THE GRAND AQUARIUM" and coils smoothly up the tall egg dome to z=20.6m!
    loft_ribbon(
        bm,
        ctrl_pts=[
            (-40.2, 13.8,  9.2),
            (-32.5,  5.5,  9.6),
            (-23.0, -2.0,  9.8),
            (-13.5, -7.8, 11.6),
            ( -4.8, -12.0, 15.0),
            (  2.8, -11.4, 18.4),
            (  8.2,  -7.0, 20.6),
        ],
        heights=    [0.45, 4.4, 5.4, 5.0, 3.8, 2.2, 0.16],
        thicknesses=[0.38, 2.6, 3.1, 2.9, 2.4, 1.5, 0.14],
        outward_hint=lambda p: (-0.60, -0.80, 0.12) if p.x < -12 else radial_out(p),
        steps_per_seg=9,
    )

    # 2. MIDDLE SWEEPING WAVE RIBBON:
    #    Sweeps boldly & smoothly across the lower-east facade (tapered flush onto the brown wall, zero overhang!),
    #    arching cleanly under Ribbon 1 and soaring up the egg dome belly to z=19.2m!
    loft_ribbon(
        bm,
        ctrl_pts=[
            (-39.2, 10.6,  2.4),
            (-30.5,  2.2,  4.4),
            (-19.5, -5.8,  5.8),
            ( -9.0, -11.8,  9.0),
            ( -1.0, -12.5, 13.2),
            (  5.4, -10.4, 17.0),
            (  9.6,  -5.6, 19.2),
        ],
        heights=    [0.50, 4.6, 5.2, 4.4, 3.4, 2.0, 0.16],
        thicknesses=[0.42, 2.5, 2.9, 2.6, 2.2, 1.4, 0.14],
        outward_hint=lambda p: (-0.52, -0.84, 0.12) if p.x < -12 else radial_out(p),
        steps_per_seg=9,
    )

    # 3. ICONIC GRACEFUL FRONT-RIGHT DRAPING ARCH FIN (28.jpg!):
    #    Broad sculptural S-ribbon sweeping out from the right-front lagoon plaza, arching boldly around the
    #    front-right belly of the blue glass egg dome and curling smoothly to its upper right shoulder (z=18.8m)!
    loft_ribbon(
        bm,
        ctrl_pts=[
            ( 6.4, -13.6, -0.2),
            ( 3.2, -13.8,  4.8),
            ( 1.6, -13.0, 10.4),
            ( 4.6, -11.4, 15.2),
            ( 8.8,  -7.6, 18.0),
            (11.6,  -2.2, 18.8),
        ],
        heights=    [5.8, 5.2, 4.2, 3.0, 1.7, 0.16],
        thicknesses=[2.9, 2.7, 2.3, 1.9, 1.3, 0.14],
        outward_hint=radial_out,
        steps_per_seg=9,
    )

    # 4. OUTER RIGHT-SWEEPING EMBRACING RIBBON (28.jpg! Sweeps wide around the right shoulder toward the west escalator):
    loft_ribbon(
        bm,
        ctrl_pts=[
            (16.2, -9.2, -0.2),
            (14.8, -4.6,  5.2),
            (12.8,  0.8, 10.8),
            (10.6,  5.6, 15.4),
            ( 7.6,  8.8, 17.8),
        ],
        heights=    [5.4, 4.6, 3.6, 2.2, 0.16],
        thicknesses=[2.6, 2.4, 2.0, 1.5, 0.14],
        outward_hint=radial_out,
        steps_per_seg=7,
    )

    # 5. LOWER EAST PROMENADE WAVE CRESCENT (tucked cleanly inside east frontage — ZERO protruding left chunk!):
    loft_ribbon(
        bm,
        ctrl_pts=[
            (-38.6, 10.2, -0.2),
            (-32.0,  3.2,  3.8),
            (-24.0, -3.2,  4.4),
            (-16.0, -7.8, -0.2),
        ],
        heights=    [0.55, 4.4, 3.8, 0.85],
        thicknesses=[0.45, 2.3, 2.1, 0.70],
        outward_hint=lambda p: (-0.70, -0.70, 0.12),
        steps_per_seg=7,
    )

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("GrandAquariumRibs")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkAquariumRibs",
        out_path,
        "Ocean Park Grand Aquarium wide full-sweep golden wave-ribbon fins, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
