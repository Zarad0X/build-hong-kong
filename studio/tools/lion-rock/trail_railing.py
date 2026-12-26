import sys
sys.dont_write_bytecode = True

"""Blender 5.2.6 LTS recipe: AFCD Country Park molded faux-timber concrete safety railing bay.

Models the iconic Hong Kong Country Park weathered dark concrete imitation-log post-and-double-rail
fence documented along Lion Rock's neck cleft and rocky summit steps in File:Lion Rock from east.JPG
and File:Rocky Sections of Lion Rock Trail.jpg.
Origin at base of post (0, 0, 0); twin horizontal rails span x = [0.0, +1.85 m].
"""
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))
from dtm_util import to_blender, finalize_and_export  # noqa: E402

OUTPUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else str(
    HERE.parents[2] / "src" / "landmarks" / "lion-rock" / "close" / "trail-railing.js"
)

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_faux_log(p0, p1, r0, r1, rings=10, segs=10, seed=1, bark_amp=0.0055):
    """Build an organic bark-textured concrete imitation-log member between p0 and p1 (Three.js metres)."""
    a = Vector(p0)
    b = Vector(p1)
    axis = b - a
    length = axis.length
    t_dir = axis.normalized()
    ref = Vector((0.0, 0.0, 1.0)) if abs(t_dir.z) < 0.9 else Vector((1.0, 0.0, 0.0))
    u_dir = t_dir.cross(ref).normalized()
    v_dir = t_dir.cross(u_dir).normalized()

    ring_verts = []
    for ir in range(rings + 1):
        s = ir / rings
        center = a.lerp(b, s)
        # Subtle organic timber bow and knot swelling
        bow_u = 0.006 * math.sin(s * math.pi + seed)
        bow_v = 0.005 * math.cos(s * math.pi * 1.5 - seed * 0.7)
        center = center + u_dir * bow_u + v_dir * bow_v
        base_r = r0 * (1.0 - s) + r1 * s
        # Slight bevel chamfer at very ends
        if ir == 0 or ir == rings:
            base_r *= 0.86
        row = []
        for iseg in range(segs):
            ang = 2.0 * math.pi * iseg / segs
            # Molded longitudinal concrete bark flutes & ring knots
            flute = bark_amp * (
                math.sin(ang * 5.0 + s * 2.2 + seed)
                + 0.55 * math.cos(ang * 8.0 - s * 4.5 + seed * 1.7)
            )
            r = base_r + flute
            p = center + u_dir * (r * math.cos(ang)) + v_dir * (r * math.sin(ang))
            row.append(bm.verts.new(to_blender(p.x, p.y, p.z)))
        ring_verts.append(row)

    for ir in range(rings):
        r_a = ring_verts[ir]
        r_b = ring_verts[ir + 1]
        for iseg in range(segs):
            jn = (iseg + 1) % segs
            bm.faces.new((r_a[iseg], r_a[jn], r_b[jn], r_b[iseg]))

    # Cap ends cleanly
    bm.faces.new(tuple(reversed(ring_verts[0])))
    bm.faces.new(tuple(ring_verts[-1]))


# 1. Main vertical faux-log concrete post (embedded -0.35 m into rocky slope so zero floating!)
add_faux_log((0.0, -0.35, 0.0), (0.0, 1.12, 0.0), 0.072, 0.064, rings=10, segs=10, seed=11)

# 2. Molded saddle collars around the two horizontal rail joints (visible in File:Lion Rock from east.JPG)
for ry, sd in ((0.56, 21), (0.98, 22)):
    add_faux_log((0.0, ry - 0.055, 0.0), (0.0, ry + 0.055, 0.0), 0.082, 0.082, rings=3, segs=10, seed=sd, bark_amp=0.002)

# 3. Twin horizontal imitation-log concrete rails spanning x = [-0.02, 1.88] m
#    (extends slightly into both adjacent vertical posts at x = 0.00 and x = 1.85 so a vertical-post
#     shear basis joins every bay seamlessly with ZERO air gaps across undulating slopes!)
add_faux_log((-0.02, 0.98, 0.0), (1.88, 0.98, 0.0), 0.046, 0.045, rings=10, segs=8, seed=31, bark_amp=0.004)
add_faux_log((-0.02, 0.56, 0.0), (1.88, 0.56, 0.0), 0.044, 0.044, rings=10, segs=8, seed=32, bark_amp=0.004)

finalize_and_export(
    bpy, bm, bmesh,
    "TrailRailing", "lrTrailRailing", OUTPUT,
    "AFCD Country Park faux-timber concrete safety railing bay (Blender 5.2.6 LTS, 0.1 mm units).",
    split_angle_deg=44.0,
)
