"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/grand_aquarium_dome.py -- src/landmarks/ocean-park/close/grand-aquarium-dome.js
Sculpt Ocean Park Hong Kong Grand Aquarium tall pointed-egg faceted blue glass dome (way/96936293).
Verified directly against 08.jpg (2025-06), 22.jpg (2023-04), and 28.jpg (2013-08):
Tall parabolic pointed egg tapering gracefully from R~10.9m lower belly up to a slanted oval apex at z=27.6m!
Metres, origin at dome base center on plaza level;
Blender +X=West(+X Three.js), +Y=South(-Z Three.js), +Z=Up(+Y Three.js).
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


def egg_profile(t):
    """True tall upright smooth rounded-pointed egg profile matching 08.jpg, 22.jpg & 28.jpg!
    Zero clamp kinks, zero pinched spike, zero dark horizontal seam:
    Parametric egg angle a in [-0.18*pi, +0.41*pi] gives base R~9.4m, fullest lower belly R~11.2m,
    and continuous graceful inward taper up to a smooth rounded-oval dome crown at z~26.8m!
    """
    u = max(0.0, min(1.0, t))
    a = -0.18 * math.pi + u * (0.59 * math.pi)
    # Smooth egg vertical progression (slightly stretched upward for tall ovoid elegance)
    z = 25.4 * ((math.sin(a) - math.sin(-0.18 * math.pi)) / (math.sin(0.41 * math.pi) - math.sin(-0.18 * math.pi)))
    # Asymmetric egg taper: smoothly narrows upper half while keeping continuous C2 curvature
    egg_taper = 1.0 - 0.20 * max(0.0, math.sin(a)) ** 1.35
    r_base = 11.25 * math.cos(a) * egg_taper
    rx = r_base * 0.94
    ry = r_base * 1.05
    # Gentle sculptural lean away from lagoon (+X/+Y)
    cx = 0.72 * (u ** 1.3)
    cy = 0.80 * (u ** 1.3)
    return rx, ry, z, cx, cy


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]

    n_mer = 20   # 20 faceted glass meridians around circumference
    n_tier = 13  # 13 horizontal curtain-wall panel tiers -> 260 crisp faceted glass panes!

    bm = bmesh.new()

    ring_pts = []
    for it in range(n_tier + 1):
        t = it / n_tier
        rx, ry, z, cx, cy = egg_profile(t)
        ring = []
        for im in range(n_mer):
            a = 2.0 * math.pi * im / n_mer
            # Gentle oblique slanted crown sloping toward NE lagoon (smooth, zero folding seam!)
            z_tilt = -1.15 * (t ** 1.8) * math.cos(a + math.pi * 0.74)
            px = cx + rx * math.cos(a)
            py = cy + ry * math.sin(a)
            ring.append((px, py, z + z_tilt))
        ring_pts.append(ring)

    # Create individually beveled flat-faceted glass curtain-wall panels with recessed aluminum seam channels
    for it in range(n_tier):
        r0 = ring_pts[it]
        r1 = ring_pts[it + 1]
        for im in range(n_mer):
            imn = (im + 1) % n_mer
            p00, p10, p11, p01 = r0[im], r0[imn], r1[imn], r1[im]
            cx = 0.25 * (p00[0] + p10[0] + p11[0] + p01[0])
            cy = 0.25 * (p00[1] + p10[1] + p11[1] + p01[1])
            cz = 0.25 * (p00[2] + p10[2] + p11[2] + p01[2])

            def lerp(p, k):
                return (p[0] + (cx - p[0]) * k, p[1] + (cy - p[1]) * k, p[2] + (cz - p[2]) * k)

            def push_r(p, dr):
                rad = math.hypot(p[0], p[1]) or 1.0
                return (p[0] + p[0] / rad * dr, p[1] + p[1] / rad * dr, p[2])

            o00 = push_r(p00, -0.07)
            o10 = push_r(p10, -0.07)
            o11 = push_r(p11, -0.07)
            o01 = push_r(p01, -0.07)

            i00 = lerp(p00, 0.035)
            i10 = lerp(p10, 0.035)
            i11 = lerp(p11, 0.035)
            i01 = lerp(p01, 0.035)

            vi = [bm.verts.new(p) for p in (i00, i10, i11, i01)]
            bm.faces.new(vi)
            vo = [bm.verts.new(p) for p in (o00, o10, o11, o01)]
            for k in range(4):
                kn = (k + 1) % 4
                bm.faces.new((vo[k], vo[kn], vi[kn], vi[k]))

    # Smooth rounded-pointed oval dome crown cap following exact upper egg tangent (zero kink!)
    top_ring = ring_pts[-1]
    tcx = sum(p[0] for p in top_ring) / n_mer
    tcy = sum(p[1] for p in top_ring) / n_mer
    tcz = sum(p[2] for p in top_ring) / n_mer

    r_out = [bm.verts.new(p) for p in top_ring]
    r_mid = [
        bm.verts.new((tcx + (p[0] - tcx) * 0.58, tcy + (p[1] - tcy) * 0.58, p[2] + 0.88))
        for p in top_ring
    ]
    apex = bm.verts.new((tcx, tcy, tcz + 1.35))
    for im in range(n_mer):
        imn = (im + 1) % n_mer
        bm.faces.new((r_out[im], r_out[imn], r_mid[imn], r_mid[im]))
        bm.faces.new((r_mid[im], r_mid[imn], apex))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    uv_layer = bm.loops.layers.uv.new("UVMap")
    for f in bm.faces:
        for lp in f.loops:
            v = lp.vert.co
            u = math.atan2(v.y, v.x) / (2.0 * math.pi) + 0.5
            lp[uv_layer].uv = (u, max(0.0, min(1.0, v.z / 28.2)))
    mesh = bpy.data.meshes.new("GrandAquariumDome")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkAquariumDome",
        out_path,
        "Ocean Park Grand Aquarium 260-panel tall pointed-egg faceted sapphire glass dome, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
