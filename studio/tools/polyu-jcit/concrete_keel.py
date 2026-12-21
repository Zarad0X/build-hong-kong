"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/concrete_keel.py -- src/landmarks/polyu-jcit/close/concrete-keel.js
Sculpted raw board-formed architectural concrete substructure of PolyU JCIT:
1. Dramatic outward-cantilevering ~40-deg East ship's keel wall supporting the North High Lobe (y=0..14.0m,
   ref_04_east_prow.jpg & ref_24_polyu_005.jpg!).
2. Sculpted raw concrete South Lobe podium core & angled cheek wing-wall flanking the main campus granite
   entry stairs (ref_10, ref_16, ref_22_may2019_01.jpg!).
3. West Zaha Hadid folded angular concrete pedestrian ramp & stepped sculptural planter walls wrapping the
   west edge (aerial_crop_detail.png).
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
    # Top & bottom caps
    for ring_v, flip in [(verts[-1], False), (verts[0], True)]:
        cx = sum(v.co.x for v in ring_v) / nu
        cy = sum(v.co.y for v in ring_v) / nu
        cz = sum(v.co.z for v in ring_v) / nu
        vc = bm.verts.new(Vector((cx, cy, cz)))
        for i in range(nu):
            ni = (i + 1) % nu
            bm.faces.new((ring_v[ni], ring_v[i], vc) if flip else (ring_v[i], ring_v[ni], vc))


# =============================================================================
# 1. NORTH LOBE SLOPED RAW CONCRETE SHIP'S KEEL (y = 0.0 .. 14.0m)
# Dramatic outward leaning concrete hull directly underneath the white boat-hull skirt (ref_04, ref_24)!
# =============================================================================
def build_north_concrete_keel():
    n_u = 52
    fs = [0.0, 0.25, 0.55, 0.82, 1.0]
    rings = []
    for f in fs:
        ring = []
        for i in range(n_u):
            u = i / n_u
            east_p = max(1.0 - M.smoothstep(0.0, 0.16, u), M.smoothstep(0.84, 1.0, u))
            y_hi = 10.7 + 3.1 * east_p
            y = y_hi * f
            # Matches hull_podium bottom edge seamlessly (+0.12m)
            x, z = M.north_lobe_xy(u, y, 0.12)
            ring.append((x, y, z))
        rings.append(ring)
    add_closed_loft(rings)


# =============================================================================
# 2. SOUTH LOBE CONCRETE PODIUM BASE (y = 0.0 .. 6.2m)
# Recessed cleanly underneath the South white podium skirt, leaving clear opening at SE cafe & foyer!
# =============================================================================
def build_south_concrete_base():
    n_u = 44
    fs = [0.0, 0.5, 1.0]
    rings = []
    for f in fs:
        ring = []
        for i in range(n_u):
            u = i / n_u
            y = 6.0 * f
            # Slight setback (-0.6m) so the white glacier skirt & glazed cafe overhang dramatically
            x, z = M.south_lobe_xy(u, y, -0.55)
            ring.append((x, y, z))
        rings.append(ring)
    add_closed_loft(rings)


# =============================================================================
# 3. ANGLED SCULPTED CONCRETE CHEEK WALLS AT MAIN SOUTH ENTRANCE STAIRS (ref_16, ref_22!)
# Iconic sloped triangular concrete wing wall flanking the granite steps up to the main podium foyer!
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
    # West cheek wall (left of granite steps ascending NNW from z=55 to z=45, ref_22_may2019_01.jpg!)
    # Gently canted sculptural concrete wedge rising alongside stairs from y=0.3m to y=4.7m
    add_sloped_wall(
        [(-5.0, 0.0, 50.5), (1.8, 0.0, 55.6), (3.4, 0.0, 54.0), (-3.0, 0.0, 48.8)],
        [(-4.6, 5.1, 50.2), (1.4, 1.1, 54.9), (2.7, 1.1, 53.6), (-3.0, 5.1, 49.0)],
    )
    # East flank retaining wall supporting the podium deck terrace along South Wing east side
    add_sloped_wall(
        [(-5.5, 0.0, 26.5), (4.8, 0.0, 44.5), (6.4, 0.0, 43.4), (-3.5, 0.0, 25.0)],
        [(-5.2, 4.7, 26.5), (4.5, 4.7, 44.2), (5.8, 4.7, 43.4), (-3.5, 4.7, 25.4)],
    )
    # West flank retaining wall under South Glacier Wing (x=-23..-5, z=27..49)
    add_sloped_wall(
        [(-23.0, 0.0, 28.0), (-5.2, 0.0, 49.0), (-3.2, 0.0, 47.5), (-20.5, 0.0, 26.5)],
        [(-22.2, 4.7, 28.0), (-5.0, 4.7, 48.6), (-3.4, 4.7, 47.4), (-20.2, 4.7, 26.8)],
    )


# =============================================================================
# 4. WEST ZAHA HADID FOLDED CONCRETE PEDESTRIAN RAMP & ANGULAR PLANTER DECK (aerial_crop_detail!)
# Sweeps from NW (-53, -17, y=1.2) past West nose (-45.5, +15.5, y=3.4) to South podium (-4, +50.5, y=4.6)
# =============================================================================
def build_west_sculpted_ramp():
    n_s = 26
    rings = []
    for i in range(n_s + 1):
        t = i / n_s
        xc, zc, yc = M.catmull_rom_open(M.WEST_RAMP_CENTER, t)
        x1, z1, _ = M.catmull_rom_open(M.WEST_RAMP_CENTER, min(1.0, t + 0.02))
        x0, z0, _ = M.catmull_rom_open(M.WEST_RAMP_CENTER, max(0.0, t - 0.02))
        tx, tz = x1 - x0, z1 - z0
        ln = math.hypot(tx, tz) or 1.0
        # Normal pointing East (+X, toward building): tangent is (+X, +Z), so (+tz, -tx) points East/NE
        nx, nz = tz / ln, -tx / ln
        # Width widens organically into an angular promenade plaza near the middle (t ~ 0.35..0.75)
        hw_in = 3.2 + 2.8 * math.sin(math.pi * t)
        hw_out = 2.4 + 0.8 * math.sin(math.pi * t)
        # Solid concrete ramp cross-section extending all the way down to y=0 (zero floating!)
        prof = [
            (xc - nx * (hw_out + 0.45), 0.0, zc - nz * (hw_out + 0.45)),
            (xc - nx * hw_out, yc + 0.35, zc - nz * hw_out),
            (xc - nx * (hw_out - 0.45), yc + 0.35, zc - nz * (hw_out - 0.45)),
            (xc - nx * (hw_out - 0.50), yc, zc - nz * (hw_out - 0.50)),
            (xc + nx * hw_in, yc, zc + nz * hw_in),
            (xc + nx * (hw_in + 0.35), 0.0, zc + nz * (hw_in + 0.35)),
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
    "Original Blender 5.2.6 sculpted PolyU JCIT cantilevered raw concrete East keel, entrance cheek walls, and West pedestrian ramp.",
)
