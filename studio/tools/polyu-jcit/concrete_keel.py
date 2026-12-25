"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/concrete_keel.py -- src/landmarks/polyu-jcit/close/concrete-keel.js
Sculpted raw board-formed architectural concrete substructure of PolyU JCIT:
1. Dramatic ~40-deg outward-cantilevering East ship's keel wall supporting the North High Lobe (y=0..14.1m, 16.jpg!).
2. Sculpted fair-faced concrete South Lobe podium base (recessed cleanly under d-cafe & South wing, 06.jpg)
   plus solid fair-faced concrete West atrium ground wall (eliminating dead-black base blocks!).
3. Angled sloped concrete cheek wall flanking the main South granite entry steps (05.jpg!).
4. Trimmed West Zaha Hadid folded concrete pedestrian ramp cleanly meeting ground grade within the site lot
   (ZERO hanging cliff or protruding ramp tongue in map-top.png / view-cleft.png!).
Exports window.jcitConcreteKeel(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from export_mesh import write_mesh
import jcit_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_closed_loft(rings_y):
    ns = len(rings_y)
    nu = len(rings_y[0])
    verts = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in rings_y]
    for s in range(ns - 1):
        for i in range(nu):
            ni = (i + 1) % nu
            bm.faces.new((verts[s][i], verts[s][ni], verts[s + 1][ni], verts[s + 1][i]))
    for ring_v, flip in [(verts[-1], False), (verts[0], True)]:
        cx = sum(v.co.x for v in ring_v) / nu
        cy = sum(v.co.y for v in ring_v) / nu
        cz = sum(v.co.z for v in ring_v) / nu
        vc = bm.verts.new(Vector((cx, cy, cz)))
        for i in range(nu):
            ni = (i + 1) % nu
            bm.faces.new((ring_v[ni], ring_v[i], vc) if flip else (ring_v[i], ring_v[ni], vc))


# =============================================================================
# 1. NORTH LOBE DRAMATIC ~40-DEG CANTED RAW CONCRETE SHIP'S KEEL (y = 0.0 .. 14.1m, 16.jpg!)
# =============================================================================
def build_north_concrete_keel():
    n_u = 64
    fs = [0.0, 0.25, 0.55, 0.82, 1.0]
    rings = []
    for f in fs:
        ring = []
        for i in range(n_u):
            u = i / n_u
            east_p = max(1.0 - M.smoothstep(0.0, 0.16, u), M.smoothstep(0.84, 1.0, u))
            y_hi = 10.8 + 3.4 * east_p
            y = y_hi * f
            x, z = M.north_lobe_xy(u, y, 0.14)
            ring.append((x, y, z))
        rings.append(ring)
    add_closed_loft(rings)


# =============================================================================
# 2. SOUTH LOBE FAIR-FACED CONCRETE PODIUM BASE (y = 0.0 .. 6.2m, 06.jpg!)
# Recessed slightly beneath the white glacier skirt & glazed d-cafe overhang,
# and wrapping cleanly around the West atrium base (ZERO dead-black blocks!).
# =============================================================================
def build_south_concrete_base():
    n_u = 56
    fs = [0.0, 0.5, 1.0]
    rings = []
    for f in fs:
        ring = []
        for i in range(n_u):
            u = i / n_u
            # Inset along SE cafe zone (u in 0.64..0.88) so the recessed glazed d-cafe sits cleanly in front of it!
            cafe_in = M.smoothstep(0.62, 0.70, u) * (1.0 - M.smoothstep(0.84, 0.92, u))
            # Pull East end strictly BEHIND the 40-deg North concrete ship's keel so ZERO extra wall pokes out in 16.jpg / 25-deg!
            east_tuck = max(1.0 - M.smoothstep(0.0, 0.16, u), M.smoothstep(0.84, 1.0, u))
            y_hi = 6.15 - 0.65 * cafe_in
            y = y_hi * f
            out = -0.50 - 2.4 * cafe_in
            x, z = M.south_lobe_xy(u, y, out)
            x -= 9.5 * east_tuck
            z += 1.5 * east_tuck
            ring.append((x, y, z))
        rings.append(ring)
    add_closed_loft(rings)


# =============================================================================
# 3. ANGLED SCULPTED CONCRETE CHEEK WALL AT MAIN SOUTH STEPS & PODIUM RETAINING WALLS (05.jpg, 06.jpg!)
# =============================================================================
def add_sloped_wall(pts_bot, pts_top):
    vb = [bm.verts.new(to_bl(*p)) for p in pts_bot]
    vt = [bm.verts.new(to_bl(*p)) for p in pts_top]
    n = len(vb)
    for i in range(n):
        ni = (i + 1) % n
        bm.faces.new((vb[i], vb[ni], vt[ni], vt[i]))
    bm.faces.new(vt)
    bm.faces.new(list(reversed(vb)))


def build_entrance_cheek_walls():
    # Iconic sloped weathered concrete cheek wall directly left of main South granite steps (05.jpg!)
    # Sweeps cleanly along the left side of the stair run with a smooth slanted outer plane!
    add_sloped_wall(
        [(-5.6, 0.0, 50.2), (1.8, 0.0, 55.5), (3.1, 0.0, 54.4), (-3.2, 0.0, 48.6)],
        [(-5.0, 5.2, 49.8), (1.4, 0.95, 54.9), (2.6, 0.95, 53.9), (-2.8, 5.2, 48.8)],
    )
    # Fair-faced concrete retaining podium base underneath recessed d-cafe & South wing (06.jpg!)
    add_sloped_wall(
        [(-23.5, 0.0, 27.2), (-5.2, 0.0, 48.6), (-3.0, 0.0, 47.2), (-20.8, 0.0, 25.8)],
        [(-22.8, 4.9, 27.0), (-5.0, 4.9, 48.3), (-3.2, 4.9, 47.0), (-20.2, 4.9, 26.0)],
    )
    # Fair-faced concrete podium base wall beneath East side of South wing & d-cafe (06.jpg!)
    add_sloped_wall(
        [(-18.5, 0.0, 24.5), (-4.0, 0.0, 24.2), (5.0, 0.0, 44.2), (3.2, 0.0, 45.2), (-5.5, 0.0, 26.2), (-18.5, 0.0, 26.5)],
        [(-18.5, 5.1, 24.5), (-4.0, 5.1, 24.2), (4.8, 5.1, 44.0), (3.2, 5.1, 44.8), (-5.4, 5.1, 26.0), (-18.5, 5.1, 26.2)],
    )
    # Fair-faced concrete West atrium ground plinth connecting North & South lobes (replaces dead-black box in 295-deg / 12.jpg!)
    add_sloped_wall(
        [(-34.0, 0.0, -2.0), (-24.0, 0.0, -6.0), (-22.0, 0.0, 12.0), (-36.5, 0.0, 12.5)],
        [(-33.5, 6.2, -1.8), (-24.0, 6.2, -5.8), (-22.0, 6.2, 11.8), (-36.0, 6.2, 12.2)],
    )


# =============================================================================
# 4. TRIMMED WEST SCULPTED PEDESTRIAN RAMP (cleanly descends to grade within lot — ZERO hanging cliff!)
# =============================================================================
def build_west_sculpted_ramp():
    n_s = 24
    rings = []
    for i in range(n_s + 1):
        t = i / n_s
        xc, zc, yc = M.catmull_rom_open(M.WEST_RAMP_CENTER, t)
        x1, z1, _ = M.catmull_rom_open(M.WEST_RAMP_CENTER, min(1.0, t + 0.02))
        x0, z0, _ = M.catmull_rom_open(M.WEST_RAMP_CENTER, max(0.0, t - 0.02))
        tx, tz = x1 - x0, z1 - z0
        ln = math.hypot(tx, tz) or 1.0
        nx, nz = tz / ln, -tx / ln
        # Taper smoothly into the ground at t=0 (y=0) and merge solidly into the South deck at t=1 (y=4.45)!
        start_fade = M.smoothstep(0.0, 0.14, t)
        hw_in = 2.6 + 2.2 * math.sin(math.pi * t)
        hw_out = 1.6 + 0.9 * start_fade
        curb = 0.28 * start_fade
        y_deck = max(0.08, yc)
        prof = [
            (xc - nx * (hw_out + 0.35), 0.0, zc - nz * (hw_out + 0.35)),
            (xc - nx * hw_out, y_deck + curb, zc - nz * hw_out),
            (xc - nx * (hw_out - 0.38), y_deck + curb, zc - nz * (hw_out - 0.38)),
            (xc - nx * (hw_out - 0.42), y_deck, zc - nz * (hw_out - 0.42)),
            (xc + nx * hw_in, y_deck, zc + nz * hw_in),
            (xc + nx * (hw_in + 0.30), 0.0, zc + nz * (hw_in + 0.30)),
        ]
        rings.append([bm.verts.new(to_bl(*p)) for p in prof])
    k = 6
    for i in range(len(rings) - 1):
        for j in range(k):
            nj = (j + 1) % k
            bm.faces.new((rings[i][j], rings[i + 1][j], rings[i + 1][nj], rings[i][nj]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


build_north_concrete_keel()
build_south_concrete_base()
build_entrance_cheek_walls()
build_west_sculpted_ramp()

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("JCITConcreteKeel")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("JCITConcreteKeel", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(30.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "jcitConcreteKeel",
    out_path,
    "Original Blender 5.2.6 sculpted PolyU JCIT 40-deg raw concrete East keel, entrance cheek wall, West atrium plinth, and trimmed West ramp.",
)
