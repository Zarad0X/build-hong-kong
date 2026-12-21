"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/grand_aquarium_ribs.py -- src/landmarks/ocean-park/close/grand-aquarium-ribs.js
Sculpt Ocean Park Hong Kong Grand Aquarium sweeping golden sculptural wave-ribbon fins (way/96936293).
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

    profile = [
        (0.55, 0.00),
        (0.42, 0.38),
        (0.05, 0.50),
        (-0.45, 0.36),
        (-0.55, 0.00),
        (-0.45, -0.36),
        (0.05, -0.50),
        (0.42, -0.38),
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

    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(ring_n):
            jn = (j + 1) % ring_n
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def radial_out(p):
    r = math.hypot(p.x, p.y)
    if r > 1.0:
        return (p.x / r, p.y / r, 0.14)
    return (-0.7, -0.7, 0.14)


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()

    # Verified directly against Aqua_City.jpg, Grand_aquarium.jpg, aquacity_boat.jpg & wf_2021_05.jpg!
    # 1. UPPER GRAND SWEEPING RIBBON:
    #    Emerges smoothly out of the far east curved taupe wall (-44, 24, 9.2), sweeps horizontally
    #    below the "海洋奇觀 THE GRAND AQUARIUM" facade sign, then coils gracefully up across the cobalt
    #    egg dome to a razor-tapered scimitar tip at z = 18.2m!
    loft_ribbon(
        bm,
        ctrl_pts=[
            (-45.5, 25.0, 8.8),
            (-36.5, 11.5, 8.8),
            (-24.0, 0.5, 8.5),
            (-12.5, -5.8, 10.2),
            (-4.2, -11.4, 13.4),
            (3.4, -10.8, 16.2),
            (8.2, -6.6, 17.9),
        ],
        heights=    [0.9, 3.8, 4.3, 3.7, 2.9, 1.8, 0.16],
        thicknesses=[0.8, 2.4, 2.6, 2.4, 2.1, 1.4, 0.16],
        outward_hint=lambda p: (-0.65, -0.75, 0.1) if p.x < -12 else radial_out(p),
        steps_per_seg=8,
    )

    # 2. MIDDLE SWEEPING WAVE RIBBON:
    #    Runs cleanly below Ribbon 1 across the entire curved Lagoon terrace, climbing sharply up the
    #    front face of the cobalt egg dome to a pointed tip at z = 16.8m!
    loft_ribbon(
        bm,
        ctrl_pts=[
            (-42.0, 18.0, 3.4),
            (-30.0, 4.5, 4.4),
            (-16.5, -6.2, 5.2),
            (-8.0, -11.3, 8.2),
            (-0.6, -12.0, 11.9),
            (5.8, -9.8, 15.1),
            (9.4, -5.6, 16.8),
        ],
        heights=    [0.8, 3.4, 3.8, 3.3, 2.6, 1.7, 0.16],
        thicknesses=[0.8, 2.2, 2.4, 2.2, 1.9, 1.3, 0.16],
        outward_hint=lambda p: (-0.55, -0.82, 0.1) if p.x < -12 else radial_out(p),
        steps_per_seg=8,
    )

    # 3. FRONT ARCHING CLASP RIBBON:
    #    Rises smoothly out of the plaza deck right beside the main aquarium portal (without sharp kink)
    #    and arches up clockwise over the west-front curve of the blue egg dome to z = 15.4m!
    loft_ribbon(
        bm,
        ctrl_pts=[
            (3.6, -12.8, -0.2),
            (1.6, -12.6, 4.2),
            (1.2, -12.2, 8.6),
            (4.5, -10.8, 12.6),
            (8.8, -7.4, 14.9),
            (11.4, -2.2, 15.5),
        ],
        heights=    [3.8, 3.4, 2.8, 2.2, 1.4, 0.16],
        thicknesses=[2.2, 2.1, 1.9, 1.7, 1.2, 0.16],
        outward_hint=radial_out,
        steps_per_seg=8,
    )

    # 4. OUTER WEST EMBRACING RIBBON (beside blue outdoor escalator):
    loft_ribbon(
        bm,
        ctrl_pts=[
            (13.0, -6.5, -0.2),
            (12.2, -3.2, 4.8),
            (11.2, 1.6, 9.6),
            (9.6, 6.2, 13.5),
            (7.2, 8.8, 15.2),
        ],
        heights=    [3.6, 3.1, 2.5, 1.7, 0.16],
        thicknesses=[2.0, 1.9, 1.7, 1.3, 0.16],
        outward_hint=radial_out,
        steps_per_seg=6,
    )

    # 5. LOWER EAST PROMENADE WAVE CRESCENT (tapered seamlessly at both ends):
    loft_ribbon(
        bm,
        ctrl_pts=[
            (-47.0, 35.5, 0.0),
            (-41.5, 22.0, 3.5),
            (-33.5, 10.5, 4.4),
            (-23.5, 1.5, 3.0),
            (-15.5, -4.5, 0.0),
        ],
        heights=    [0.8, 3.5, 3.7, 2.8, 0.8],
        thicknesses=[0.8, 2.1, 2.2, 1.8, 0.8],
        outward_hint=lambda p: (-0.80, -0.58, 0.12),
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
        "Ocean Park Grand Aquarium sweeping sculptural golden wave-ribbon fins, Blender 5.2.6 LTS.",
    )


if __name__ == "__main__":
    main()
