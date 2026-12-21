"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/tsz-shan/lotus-pedestal.py -- src/landmarks/tsz-shan/close/lotus-pedestal.js
Monumental 3-tier white bronze lotus pedestal (三層青銅蓮台) supporting the Tsz Shan Monastery Guan Yin statue.
Calibrated to Wikimedia Commons guanyin_01.jpg & guanyin_mercy.jpg: full plump inward-cupped curved lotus bowls
(outer diameter ~23.2 m, height 8.8 m) resting atop the 6.0 m granite podium; statue hem rests at z = 8.8 m.
Metres, origin at base centre, Z up.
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
bm = bmesh.new()


def add_loft(rings, cap_start=True, cap_end=True):
    vr = [[bm.verts.new(p) for p in ring] for ring in rings]
    n = len(rings[0])
    for i in range(len(vr) - 1):
        r0, r1 = vr[i], vr[i + 1]
        for j in range(n):
            jn = (j + 1) % n
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    if cap_start:
        bm.faces.new(list(reversed(vr[0])))
    if cap_end:
        bm.faces.new(vr[-1])


# 1. Central stepped bronze lotus core & upper seedpod deck (z = 0.0 .. 8.8 m)
core_n = 36
core_rings = []
for z, rad in [
    (0.00, 10.60),
    (0.65, 10.80),
    (1.45,  9.55),
    (2.40,  8.85),
    (4.60,  9.35),
    (6.80,  8.65),
    (8.30,  7.95),
    (8.80,  7.45),
]:
    core_rings.append([Vector((rad * math.cos(2 * math.pi * k / core_n), rad * math.sin(2 * math.pi * k / core_n), z)) for k in range(core_n)])
add_loft(core_rings, cap_start=True, cap_end=True)


def add_lotus_petal(angle, r_base, z_base, height, r_bulge, r_tip, width_base, width_mid, thick, inverted=False):
    """Sculpt a plump full-bellied Tang bronze lotus petal curving cleanly upward with soft arched tip."""
    ca, sa = math.cos(angle), math.sin(angle)
    tx, ty = -sa, ca
    steps = 7
    rings = []
    for s in range(steps + 1):
        t = s / steps
        if not inverted:
            # Plump curved bowl profile: swells generously outward at t=0.45, then arches smoothly UPWARD & INWARD!
            rr = r_base + (r_bulge - r_base) * math.sin(t * math.pi * 0.85) + (r_tip - r_base) * (t ** 1.9)
            zz = z_base + height * (0.20 * t + 0.80 * (t ** 1.08))
            if t > 0.84:
                u = (t - 0.84) / 0.16
                rr += 0.22 * u  # delicate subtle outward petal lip curl
        else:
            rr = r_base + (r_bulge - r_base) * math.sin(t * math.pi * 0.82) + (r_tip - r_base) * (t ** 1.7)
            zz = z_base - height * (0.20 * t + 0.80 * (t ** 1.08))
        # Very full rounded Tang lotus belly tapering to soft rounded-pointed apex (NOT thin spiky fins!)
        if t < 0.56:
            hw = width_base * 0.5 + (width_mid - width_base) * 0.5 * math.sin((t / 0.56) * math.pi * 0.5)
        else:
            u = (t - 0.56) / 0.44
            hw = (width_mid * 0.5) * max(0.08, math.cos(u * math.pi * 0.48) ** 1.25)
        th = thick * (1.0 - 0.62 * t)
        spine = th * 0.38 * math.sin(t * math.pi)
        rings.append([
            Vector((ca * (rr + spine + th * 0.5), sa * (rr + spine + th * 0.5), zz)),
            Vector((ca * (rr + th * 0.30) + tx * hw * 0.66, sa * (rr + th * 0.30) + ty * hw * 0.66, zz)),
            Vector((ca * (rr - th * 0.15) + tx * hw, sa * (rr - th * 0.15) + ty * hw, zz)),
            Vector((ca * (rr - th * 0.60), sa * (rr - th * 0.60), zz)),
            Vector((ca * (rr - th * 0.15) - tx * hw, sa * (rr - th * 0.15) - ty * hw, zz)),
            Vector((ca * (rr + th * 0.30) - tx * hw * 0.66, sa * (rr + th * 0.30) - ty * hw * 0.66, zz)),
        ])
    add_loft(rings, cap_start=True, cap_end=True)


n_petals = 18
# Tier 1 (Bottom): 18 plump downward-splaying cushion lotus petals resting on granite deck
for i in range(n_petals):
    ang = (i + 0.5) * (2.0 * math.pi / n_petals)
    add_lotus_petal(ang, 9.25, 2.30, 2.22, 11.10, 11.45, 2.95, 3.85, 0.85, inverted=True)

# Tier 2 (Middle): 18 lush full-bellied upturned outer lotus petals (max diameter ~23.2 m)
for i in range(n_petals):
    ang = i * (2.0 * math.pi / n_petals)
    add_lotus_petal(ang, 9.10, 2.00, 4.45, 11.45, 10.65, 3.15, 4.25, 1.02, inverted=False)

# Tier 3 (Upper): 18 staggered inner upturned lotus petals cupping statue hem
for i in range(n_petals):
    ang = (i + 0.5) * (2.0 * math.pi / n_petals)
    add_lotus_petal(ang, 8.35, 4.40, 4.45, 10.15, 9.25, 2.95, 3.85, 0.92, inverted=False)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 1.05]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("TszShanLotusPedestal")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "tszShanLotusPedestal", sys.argv[sys.argv.index("--") + 1],
           "Tsz Shan Monastery 23.2 m 3-tier white bronze lotus pedestal, Blender 5.2.6 LTS, 0.1 mm units.")
