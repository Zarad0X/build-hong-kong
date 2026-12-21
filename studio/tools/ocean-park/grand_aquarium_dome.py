"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/grand_aquarium_dome.py -- src/landmarks/ocean-park/close/grand-aquarium-dome.js
Sculpt Ocean Park Hong Kong Grand Aquarium faceted blue glass egg dome (way/96936293).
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
    """Authentic Grand Aquarium smooth parabolic egg-ovoid dome profile (verified from Aqua_City.jpg & Grand_aquarium.jpg).
    t in [0, 1]: returns (radius_x, radius_y, z_base, shift_x, shift_y).
    Base R~9.8m, full lower belly R~11.3m at z~6.5m, curving smoothly inward along a classic egg arch
    up to a sleek rounded oval oculus crown (R~2.9m at z~23.6m, capped to 24.4m).
    """
    # Non-linear z spacing concentrates extra panel tiers around the smoothly curving upper egg shoulder
    z = 23.6 * math.sin(t * math.pi * 0.5) ** 0.88
    # True egg curve: swells from base, smoothly rounds over top shoulder into narrow oval apex
    # At t=0: r~9.8; at t=0.28: r~11.35; at t=0.75: r~7.2; at t=1.0: r~2.85
    u = max(0.0, min(1.0, t))
    r_base = 11.45 * math.sin(0.96 + 1.92 * u) * (1.0 - 0.14 * (u ** 2.4))
    r_base = max(2.85, r_base)
    rx = r_base * 0.97
    ry = r_base * 1.04
    # Gentle sculptural tilt leaning slightly SW (+X/+Y) so the Lagoon-facing NE dome curves dramatically
    cx = 0.65 * (u ** 1.4)
    cy = 0.75 * (u ** 1.4)
    return rx, ry, z, cx, cy


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]

    n_mer = 20   # 20 faceted glass meridians around circumference
    n_tier = 12  # 12 horizontal panel tiers -> 240+ custom-cut faceted glass panels!

    bm = bmesh.new()

    ring_pts = []
    for it in range(n_tier + 1):
        t = it / n_tier
        rx, ry, z, cx, cy = egg_profile(t)
        ring = []
        for im in range(n_mer):
            a = 2.0 * math.pi * im / n_mer
            # Subtle oblique upper crown tilt (~0.95m lower toward Lagoon/NE) matching Aqua_City.jpg
            z_tilt = -0.95 * (t ** 2.4) * math.cos(a + math.pi * 0.72)
            px = cx + rx * math.cos(a)
            py = cy + ry * math.sin(a)
            ring.append((px, py, z + z_tilt))
        ring_pts.append(ring)

    # Create individually beveled flat-faceted glass panels with split sharp edges between panes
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

            o00 = push_r(p00, -0.08)
            o10 = push_r(p10, -0.08)
            o11 = push_r(p11, -0.08)
            o01 = push_r(p01, -0.08)

            i00 = lerp(p00, 0.04)
            i10 = lerp(p10, 0.04)
            i11 = lerp(p11, 0.04)
            i01 = lerp(p01, 0.04)

            vi = [bm.verts.new(p) for p in (i00, i10, i11, i01)]
            bm.faces.new(vi)
            vo = [bm.verts.new(p) for p in (o00, o10, o11, o01)]
            for k in range(4):
                kn = (k + 1) % 4
                bm.faces.new((vo[k], vo[kn], vi[kn], vi[k]))

    # Smooth rounded 2-step oval dome crown cap (eliminating any flat-top look!)
    top_ring = ring_pts[-1]
    tcx = sum(p[0] for p in top_ring) / n_mer
    tcy = sum(p[1] for p in top_ring) / n_mer
    tcz = sum(p[2] for p in top_ring) / n_mer

    r_out = [bm.verts.new(p) for p in top_ring]
    r_mid = [
        bm.verts.new((tcx + (p[0] - tcx) * 0.58, tcy + (p[1] - tcy) * 0.58, p[2] + 0.32))
        for p in top_ring
    ]
    apex = bm.verts.new((tcx, tcy, tcz + 0.46))
    for im in range(n_mer):
        imn = (im + 1) % n_mer
        bm.faces.new((r_out[im], r_out[imn], r_mid[imn], r_mid[im]))
        bm.faces.new((r_mid[im], r_mid[imn], apex))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("GrandAquariumDome")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkAquariumDome",
        out_path,
        "Ocean Park Grand Aquarium 240-panel faceted cobalt egg dome, Blender 5.2.6 LTS.",
    )


if __name__ == "__main__":
    main()
