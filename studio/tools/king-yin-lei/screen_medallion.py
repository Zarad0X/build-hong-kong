"""King Yin Lei South Courtyard Screen Wall giant circular pierced lattice medallion (照壁圓形漏窗).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/king-yin-lei/screen_medallion.py -- src/landmarks/king-yin-lei/close/screen-medallion.js
Local metres: origin at medallion center, lies in X-Z plane (Three.js X-Y plane, facing +Z/-Z),
outer diameter = 2.86 m, depth = 0.30 m. Genuine pierced 3D Chinese geometric fretwork (回紋/壽字格).
Explicit deterministic mesh construction (100% byte-for-byte reproducible).
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_box(cx, cy, cz, sx, sy, sz):
    M = Matrix.Translation((cx, cy, cz)) @ Matrix.Diagonal((sx * 0.5, sy * 0.5, sz * 0.5, 1.0))
    coords = [
        (-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1),
        (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1),
    ]
    vs = [bm.verts.new(M @ Vector(c)) for c in coords]
    for f in [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (3, 0, 4, 7)]:
        bm.faces.new([vs[i] for i in f])


def add_molded_ring(r_in, r_out, depth, segs=40):
    """Stepped circular stone molding ring in X-Z plane (extruded along Y in Blender -> Z in Three.js)."""
    # Cross-section in (r, y) coordinates (symmetric front/back)
    prof = [
        (r_out, -depth * 0.50),
        (r_out,  depth * 0.50),
        (r_out - 0.05, depth * 0.54),
        (r_in + 0.05,  depth * 0.54),
        (r_in + 0.02,  depth * 0.42),
        (r_in,         depth * 0.36),
        (r_in,        -depth * 0.36),
        (r_in + 0.02, -depth * 0.42),
        (r_in + 0.05, -depth * 0.54),
        (r_out - 0.05,-depth * 0.54),
    ]
    m = len(prof)
    rings = []
    for i in range(segs):
        th = 2.0 * math.pi * i / segs
        ct, st = math.cos(th), math.sin(th)
        ring = [bm.verts.new(Vector((r * ct, y, r * st))) for r, y in prof]
        rings.append(ring)
    for i in range(segs):
        r0 = rings[i]
        r1 = rings[(i + 1) % segs]
        for j in range(m):
            j2 = (j + 1) % m
            bm.faces.new((r0[j], r1[j], r1[j2], r0[j2]))


def clip_bar_h(z, x0, x1, r_max, thick=0.055, depth=0.14):
    """Add a horizontal fret bar at height z clipped neatly inside radius r_max."""
    if abs(z) >= r_max - 0.02:
        return
    lim = math.sqrt(max(0.0, r_max * r_max - z * z))
    a = max(x0, -lim)
    b = min(x1, lim)
    if b - a < 0.03:
        return
    add_box(0.5 * (a + b), 0.0, z, b - a, depth, thick)


def clip_bar_v(x, z0, z1, r_max, thick=0.055, depth=0.14):
    """Add a vertical fret bar at horizontal x clipped neatly inside radius r_max."""
    if abs(x) >= r_max - 0.02:
        return
    lim = math.sqrt(max(0.0, r_max * r_max - x * x))
    a = max(z0, -lim)
    b = min(z1, lim)
    if b - a < 0.03:
        return
    add_box(x, 0.0, 0.5 * (a + b), thick, depth, b - a)


# 1. Outer molded stone surround (diameter 2.86 m, inner aperture diameter 2.46 m)
R_OUT = 1.43
R_IN = 1.23
add_molded_ring(R_IN, R_OUT, 0.28, segs=44)
# Inner bead ring framing the fretwork field
add_molded_ring(R_IN - 0.06, R_IN + 0.01, 0.20, segs=44)

# 2. Authentic King Yin Lei South Screen Wall vertical-band geometric Chinese fretwork (09_004, 02_SingChiu)
# Photo 09_004 clearly shows: two bold vertical dividing mullions splitting the circle into
# a wider central rectangular lattice panel (x in [-0.46, +0.46]) and two curved side wings,
# filled with crisp interlocking swastika / Shou-character key-fretwork!
R_CLIP = R_IN - 0.02
BAR_T = 0.052
BAR_D = 0.135

# Bold primary framing mullions (vertical central panel borders + central vertical spine + horizontal bands)
for vx in (-0.48, 0.48):
    clip_bar_v(vx, -R_CLIP, R_CLIP, R_CLIP, 0.072, 0.165)

# Central column Shou/key-fret pattern (symmetric in X and Z, 5 vertical tiers)
tiers_z = [-0.96, -0.48, 0.0, 0.48, 0.96]
for zc in tiers_z:
    # Horizontal bars defining each fret tier
    clip_bar_h(zc - 0.24, -0.48, 0.48, R_CLIP, BAR_T, BAR_D)
    clip_bar_h(zc + 0.24, -0.48, 0.48, R_CLIP, BAR_T, BAR_D)
    # Inner key-fret hooks (interlocking T & L meanders)
    clip_bar_h(zc, -0.34, 0.34, R_CLIP, BAR_T, BAR_D)
    clip_bar_v(0.0, zc - 0.24, zc + 0.24, R_CLIP, BAR_T, BAR_D)
    for sx in (-1.0, 1.0):
        clip_bar_v(sx * 0.24, zc - 0.14, zc + 0.24, R_CLIP, BAR_T, BAR_D)
        clip_bar_v(sx * 0.36, zc - 0.24, zc + 0.12, R_CLIP, BAR_T, BAR_D)
        clip_bar_h(zc + 0.12, sx * 0.12 if sx > 0 else -0.36, 0.36 if sx > 0 else -0.12, R_CLIP, BAR_T, BAR_D)
        clip_bar_h(zc - 0.12, sx * 0.0 if sx > 0 else -0.24, 0.24 if sx > 0 else 0.0, R_CLIP, BAR_T, BAR_D)

# Left & Right curved side-wing lattice fretwork (x in [0.48..1.21] and [-1.21..-0.48])
for sx in (-1.0, 1.0):
    x_a = 0.48 * sx
    x_b = 0.72 * sx
    x_c = 0.96 * sx
    x_d = 1.18 * sx
    clip_bar_v(x_b, -R_CLIP, R_CLIP, R_CLIP, BAR_T, BAR_D)
    clip_bar_v(x_c, -R_CLIP, R_CLIP, R_CLIP, BAR_T, BAR_D)
    for z in (-0.84, -0.56, -0.28, 0.0, 0.28, 0.56, 0.84):
        lo, hi = min(x_a, x_d), max(x_a, x_d)
        clip_bar_h(z, lo, hi, R_CLIP, BAR_T, BAR_D)
    # Interlocking stepped key hooks inside side-wing cells
    for z in (-0.70, -0.42, -0.14, 0.14, 0.42, 0.70):
        lo1, hi1 = min(x_a, x_b), max(x_a, x_b)
        lo2, hi2 = min(x_b, x_c), max(x_b, x_c)
        clip_bar_h(z, lo1 + 0.05, hi1 - 0.05, R_CLIP, BAR_T * 0.9, BAR_D)
        clip_bar_v(0.5 * (x_a + x_b), z - 0.14, z + 0.02, R_CLIP, BAR_T * 0.9, BAR_D)
        clip_bar_h(z, lo2 + 0.04, hi2 - 0.04, R_CLIP, BAR_T * 0.9, BAR_D)
        clip_bar_v(0.5 * (x_b + x_c), z - 0.02, z + 0.14, R_CLIP, BAR_T * 0.9, BAR_D)

mesh = bpy.data.meshes.new("KylScreenMedallion")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "kylScreenMedallion",
    sys.argv[sys.argv.index("--") + 1],
    "King Yin Lei South Screen Wall 2.86m circular pierced stone lattice medallion, Blender 5.2.6 deterministic, 0.1 mm units.",
)
