"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/hull_podium.py -- src/landmarks/polyu-jcit/close/hull-podium.js
Sculpted white diamond-paneled aluminum lower boat-hull & glacier podium wing of PolyU JCIT:
1. North Lobe cantilevered white boat-hull skirt (y=12.5..19.5m, flaring dynamically outward along
   Chatham Road North & the soaring East prow — ref_01, ref_04, ref_24).
2. South Lobe sculpted white paneled podium skirt (y=6.5..12.2m, curving smoothly around SW & SE
   above the recessed glazed foyer & d-cafe — ref_10, ref_24).
3. South Podium "Glacier/Manta" aerodynamic ramp & entrance wing shell extending from z=+20 to z=+54.6
   with crisp cantilevered main entrance canopy soffit (ref_05, ref_15, ref_16, ref_22, ref_23).
Exports window.jcitHullPodium(T) in Three.js local metres.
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


def add_closed_loft(rings_y, cap_top=True, cap_bot=True):
    """Loft a closed horizontal-ring stack into a watertight solid shell."""
    ns = len(rings_y)
    nu = len(rings_y[0])
    verts = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in rings_y]
    for s in range(ns - 1):
        for i in range(nu):
            ni = (i + 1) % nu
            bm.faces.new((verts[s][i], verts[s][ni], verts[s + 1][ni], verts[s + 1][i]))
    if cap_top:
        cx = sum(p[0] for p in rings_y[-1]) / nu
        cy = sum(p[1] for p in rings_y[-1]) / nu
        cz = sum(p[2] for p in rings_y[-1]) / nu
        vc = bm.verts.new(to_bl(cx, cy, cz))
        for i in range(nu):
            ni = (i + 1) % nu
            bm.faces.new((verts[-1][i], verts[-1][ni], vc))
    if cap_bot:
        cx = sum(p[0] for p in rings_y[0]) / nu
        cy = sum(p[1] for p in rings_y[0]) / nu
        cz = sum(p[2] for p in rings_y[0]) / nu
        vc = bm.verts.new(to_bl(cx, cy, cz))
        for i in range(nu):
            ni = (i + 1) % nu
            bm.faces.new((verts[0][ni], verts[0][i], vc))


# =============================================================================
# 1. NORTH LOBE CANTILEVERED WHITE ALUMINUM BOAT-HULL SKIRT (y = 11.5 .. 19.6m)
# Matches ref_01 (warm ivory-white paneled hull along Chatham Rd) & ref_04/ref_24 (East prow flare)!
# =============================================================================
def build_north_hull():
    n_u = 60
    # Lower seam dips lower on North face (y~9.5m, ref_01) and sweeps higher on East prow (y~13.8m, ref_04/24)
    ys_t = [0.0, 0.25, 0.55, 0.82, 1.0]
    rings = []
    for f in ys_t:
        ring = []
        for i in range(n_u):
            u = i / n_u
            # Bottom edge undulates: higher (~13.5m) at East prow (u near 0/1), lower (~10.4m) along Chatham North wall (ref_01 & ref_04!)
            east_p = max(1.0 - M.smoothstep(0.0, 0.16, u), M.smoothstep(0.84, 1.0, u))
            y_lo = 10.4 + 3.1 * east_p
            y_hi = 18.18
            y = y_lo + (y_hi - y_lo) * f
            # Hull flares slightly proud (+0.48m at top lip) with gentle convex belly curvature
            out = 0.14 + 0.38 * (f ** 0.75) + 0.10 * math.sin(math.pi * f)
            x, z = M.north_lobe_xy(u, y, out)
            ring.append((x, y, z))
        rings.append(ring)
    add_closed_loft(rings, cap_top=True, cap_bot=True)


# =============================================================================
# 2. SOUTH LOBE SCULPTED WHITE PODIUM SKIRT (y = 6.2 .. 12.2m)
# Wraps the South & SE podium base above the recessed glazed cafe/entrance void (ref_10, ref_24)!
# =============================================================================
def build_south_podium_skirt():
    n_u = 52
    fs = [0.0, 0.35, 0.72, 1.0]
    rings = []
    for f in fs:
        ring = []
        for i in range(n_u):
            u = i / n_u
            # Sweeps higher (~7.8m) over the glazed SE cafe cutout (u ~ 0.72..0.90, ref_10!), lower (~5.2m) at SW
            cafe_cut = M.smoothstep(0.70, 0.77, u) * (1.0 - M.smoothstep(0.87, 0.94, u))
            y_lo = 5.6 + 2.4 * cafe_cut
            y_hi = 12.25
            y = y_lo + (y_hi - y_lo) * f
            out = 0.15 + 0.50 * (f ** 0.8)
            # Recess slightly inside North cleft
            if u < 0.30:
                out = 0.05
            x, z = M.south_lobe_xy(u, y, out)
            ring.append((x, y, z))
        rings.append(ring)
    add_closed_loft(rings, cap_top=True, cap_bot=True)


# =============================================================================
# 3. SOUTH PODIUM "GLACIER/MANTA" AERODYNAMIC ROOF WING & ENTRANCE CANOPY (z = +20 .. +54.6)
# Sculpted sweeping diamond-paneled white shell descending from South Lobe to main campus entrance
# (ref_05, ref_10, ref_15, ref_16, ref_22, ref_23)!
# =============================================================================
def build_south_glacier_wing():
    n_s = 22
    n_c = 11
    grid_t, grid_b = [], []
    for i in range(n_s + 1):
        t = i / n_s
        xw, zw, xe, ze, yr, yew, yee = M.south_wing_station(t)
        # Keep underside crisp & open above the podium foyer (y = 4.5m -> clear 3.0m+ headroom at entrance!)
        row_t, row_b = [], []
        for j in range(n_c):
            v = j / (n_c - 1)  # 0 = West edge, 1 = East edge
            x = xw + (xe - xw) * v
            z = zw + (ze - zw) * v
            # Vaulted asymmetric Zaha wing arch peaking slightly west-of-center (ref_15, ref_16!)
            arch = math.sin(math.pi * (v ** 0.85))
            y_eave = yew + (yee - yew) * v
            yt = y_eave + (yr - y_eave) * (arch ** 0.82)
            # Taper thickness to crisp knife-edge eaves (0.42m at entrance canopy tip, 1.35m mid-ridge)
            thick = (0.48 + 0.95 * arch) * (1.0 - 0.45 * M.smoothstep(0.65, 1.0, t))
            yb = max(7.05 if t > 0.72 else 4.8, yt - thick)
            row_t.append((x, yt, z))
            row_b.append((x, yb, z))
        grid_t.append(row_t)
        grid_b.append(row_b)

    vt = [[bm.verts.new(to_bl(*p)) for p in row] for row in grid_t]
    vb = [[bm.verts.new(to_bl(*p)) for p in row] for row in grid_b]
    nr, nc = len(grid_t), len(grid_t[0])
    for r in range(nr - 1):
        for c in range(nc - 1):
            bm.faces.new((vt[r][c], vt[r][c + 1], vt[r + 1][c + 1], vt[r + 1][c]))
            bm.faces.new((vb[r][c], vb[r + 1][c], vb[r + 1][c + 1], vb[r][c + 1]))
    for r in range(nr - 1):
        bm.faces.new((vt[r][0], vt[r + 1][0], vb[r + 1][0], vb[r][0]))
        bm.faces.new((vt[r][nc - 1], vb[r][nc - 1], vb[r + 1][nc - 1], vt[r + 1][nc - 1]))
    for c in range(nc - 1):
        bm.faces.new((vt[0][c], vb[0][c], vb[0][c + 1], vt[0][c + 1]))
        bm.faces.new((vt[nr - 1][c], vt[nr - 1][c + 1], vb[nr - 1][c + 1], vb[nr - 1][c]))


# =============================================================================
# 4. SE CURVED WHITE PODIUM PROMENADE FASCIA BAND (ref_07, ref_09!)
# Sweeping curved white aluminum slab edge running along the SE elevated terrace (y=5.4..6.4m)
# =============================================================================
def build_se_podium_fascia():
    # Sweeps cleanly along the grounded SE podium edge and terminates solidly into the North concrete keel at (32.5, -13.2)!
    pts = [
        (-7.5, 26.2), (-0.5, 21.2), (8.0, 14.5), (15.5, 7.5), (22.5, 0.2), (28.5, -7.2), (32.5, -13.2)
    ]
    n_s = 24
    rings = []
    for i in range(n_s + 1):
        t = i / n_s
        x, z = M.catmull_rom_open(pts, t)
        x1, z1 = M.catmull_rom_open(pts, min(1.0, t + 0.02))
        x0, z0 = M.catmull_rom_open(pts, max(0.0, t - 0.02))
        tx, tz = x1 - x0, z1 - z0
        ln = math.hypot(tx, tz) or 1.0
        nx, nz = -tz / ln, tx / ln
        y_top = 6.15 - 0.45 * t
        y_bot = y_top - 0.90
        prof = [
            (x - nx * 2.2, y_top, z - nz * 2.2),
            (x + nx * 0.42, y_top, z + nz * 0.42),
            (x + nx * 0.56, y_top - 0.32, z + nz * 0.56),
            (x + nx * 0.28, y_bot, z + nz * 0.28),
            (x - nx * 2.2, y_bot, z - nz * 2.2),
        ]
        rings.append([bm.verts.new(to_bl(*p)) for p in prof])
    k = 5
    for i in range(len(rings) - 1):
        for j in range(k):
            nj = (j + 1) % k
            bm.faces.new((rings[i][j], rings[i + 1][j], rings[i + 1][nj], rings[i][nj]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


build_north_hull()
build_south_podium_skirt()
build_south_glacier_wing()
build_se_podium_fascia()

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("JCITHullPodium")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("JCITHullPodium", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "jcitHullPodium",
    out_path,
    "Original Blender 5.2.6 sculpted PolyU JCIT cantilevered white boat-hull skirt and South glacier podium wing.",
)
