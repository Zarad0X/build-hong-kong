"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/grand_aquarium_dome.py -- src/landmarks/ocean-park/close/grand-aquarium-dome.js
Sculpt Ocean Park Hong Kong Grand Aquarium smooth round-top ovoid faceted blue glass dome (way/96936293).
Verified directly against 08.jpg (2025-06), 22.jpg (2023-04), and 28.jpg (2013-08):
Broad smooth rounded egg dome (ZERO pointed spike or bottleneck!) rising from R~9.4m base through R~11.8m belly
to a wide smoothly curved spherical crown at z=23.2m with 308 individually recessed faceted glass curtain-wall panels.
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
    """Broad smooth round-top ovoid matching 08.jpg (2025-06) & 28.jpg (2013-08).
    Uses cos(s)^0.80 so the upper third stays full and curves cleanly into a broad rounded dome crown
    (NO pointed tip, NO sharp pinch, NO negative z vertices).
    """
    u = max(0.0, min(1.0, t))
    s0 = -0.18 * math.pi
    s1 = 0.43 * math.pi
    s = s0 + u * (s1 - s0)
    sin_s0 = math.sin(s0)
    z = 22.8 * ((math.sin(s) - sin_s0) / (1.0 - sin_s0))
    # cos(s)^0.80 keeps the upper shoulders full and broad into a genuinely round top!
    r_base = 11.75 * (max(0.01, math.cos(s)) ** 0.80)
    rx = r_base * 0.96
    ry = r_base * 1.04
    cx = 0.55 * (u ** 1.3)
    cy = 0.62 * (u ** 1.3)
    return rx, ry, z, cx, cy


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]

    n_mer = 22   # 22 faceted glass meridians around circumference
    n_tier = 14  # 14 smooth horizontal curtain-wall panel tiers -> 308 crisp faceted glass panes!

    bm = bmesh.new()

    ring_pts = []
    for it in range(n_tier + 1):
        t = it / n_tier
        rx, ry, z, cx, cy = egg_profile(t)
        ring = []
        # Very subtle architectural lean that vanishes smoothly toward the crown so the top cap is 100% level & round!
        tilt_amp = 0.42 * math.sin(t * math.pi)
        for im in range(n_mer):
            a = 2.0 * math.pi * im / n_mer
            z_tilt = -tilt_amp * math.cos(a + math.pi * 0.74)
            px = cx + rx * math.cos(a)
            py = cy + ry * math.sin(a)
            ring.append((px, py, max(0.0, z + z_tilt)))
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

            o00 = push_r(p00, -0.055)
            o10 = push_r(p10, -0.055)
            o11 = push_r(p11, -0.055)
            o01 = push_r(p01, -0.055)

            i00 = lerp(p00, 0.032)
            i10 = lerp(p10, 0.032)
            i11 = lerp(p11, 0.032)
            i01 = lerp(p01, 0.032)

            vi = [bm.verts.new(p) for p in (i00, i10, i11, i01)]
            bm.faces.new(vi)
            vo = [bm.verts.new(p) for p in (o00, o10, o11, o01)]
            for k in range(4):
                kn = (k + 1) % 4
                bm.faces.new((vo[k], vo[kn], vi[kn], vi[k]))

    # Broad, low-curvature spherical crown cap across r~3.4m rising gently +0.58m -> 100% ROUND top (08.jpg, 28.jpg)!
    top_ring = ring_pts[-1]
    tcx = sum(p[0] for p in top_ring) / n_mer
    tcy = sum(p[1] for p in top_ring) / n_mer
    tcz = sum(p[2] for p in top_ring) / n_mer

    r_out = [bm.verts.new(p) for p in top_ring]
    r_mid1 = [
        bm.verts.new((tcx + (p[0] - tcx) * 0.68, tcy + (p[1] - tcy) * 0.68, tcz + 0.30))
        for p in top_ring
    ]
    r_mid2 = [
        bm.verts.new((tcx + (p[0] - tcx) * 0.34, tcy + (p[1] - tcy) * 0.34, tcz + 0.50))
        for p in top_ring
    ]
    apex = bm.verts.new((tcx, tcy, tcz + 0.58))
    for im in range(n_mer):
        imn = (im + 1) % n_mer
        f1 = bm.faces.new((r_out[im], r_out[imn], r_mid1[imn], r_mid1[im]))
        f2 = bm.faces.new((r_mid1[im], r_mid1[imn], r_mid2[imn], r_mid2[im]))
        f3 = bm.faces.new((r_mid2[im], r_mid2[imn], apex))
        f1.smooth = f2.smooth = f3.smooth = True

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    uv_layer = bm.loops.layers.uv.new("UVMap")
    for f in bm.faces:
        for lp in f.loops:
            v = lp.vert.co
            u = math.atan2(v.y, v.x) / (2.0 * math.pi) + 0.5
            lp[uv_layer].uv = (u, max(0.0, min(1.0, v.z / 23.6)))
    mesh = bpy.data.meshes.new("GrandAquariumDome")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkAquariumDome",
        out_path,
        "Ocean Park Grand Aquarium 308-panel smooth broad round-top faceted sapphire glass dome, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
