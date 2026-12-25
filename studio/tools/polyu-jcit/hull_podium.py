"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/hull_podium.py -- src/landmarks/polyu-jcit/close/hull-podium.js
Sculpted white diamond-paneled satin aluminum lower boat-hull & substantial sculptural South wing of PolyU JCIT:
1. North Lobe cantilevered white boat-hull skirt (y=11.0..18.5m, flaring dynamically outward along
   Chatham Road North & the 40-deg soaring East prow — 07.jpg, 09.jpg, 16.jpg).
2. South Lobe sculpted white paneled podium skirt (y=6.0..12.6m, curving seamlessly into the East prow
   hull and carving a bold shadowed overhang directly above the recessed d-cafe — 06.jpg, 16.jpg).
3. Substantial sculptural South Wing architectural volume (NOT a thin floating surfboard!) seamlessly fused
   into the South lobe base with a thick flat-bottomed cantilevered soffit (y_bot=7.65m, thick 1.75m+)
   covering the open South granite steps & elevated outdoor deck (05.jpg, 06.jpg, 08.jpg, 10.jpg).
4. Sweeping SE curved white aluminum promenade fascia band (02.jpg, 03.jpg, 04.jpg).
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
# 1. NORTH LOBE CANTILEVERED WHITE DIAMOND-GRID BOAT-HULL SKIRT (y = 10.6 .. 18.4m)
# =============================================================================
def build_north_hull():
    n_u = 72
    ys_t = [0.0, 0.25, 0.55, 0.82, 1.0]
    rings = []
    for f in ys_t:
        ring = []
        for i in range(n_u):
            u = i / n_u
            east_p = max(1.0 - M.smoothstep(0.0, 0.16, u), M.smoothstep(0.84, 1.0, u))
            y_lo = 10.6 + 3.4 * east_p   # Matches 14.0m concrete ship's keel top at East prow!
            y_hi = 18.35
            y = y_lo + (y_hi - y_lo) * f
            out = 0.16 + 0.42 * (f ** 0.78) + 0.12 * math.sin(math.pi * f)
            x, z = M.north_lobe_xy(u, y, out)
            ring.append((x, y, z))
        rings.append(ring)
    add_closed_loft(rings, cap_top=True, cap_bot=True)


# =============================================================================
# 2. SOUTH LOBE SCULPTED WHITE PODIUM SKIRT (y = 5.8 .. 12.6m)
# Sweeps continuously into East prow boat-hull & carves a deep recessed overhang above d-cafe (06.jpg, 16.jpg)!
# =============================================================================
def build_south_podium_skirt():
    n_u = 72
    fs = [0.0, 0.30, 0.68, 1.0]
    rings = []
    for f in fs:
        ring = []
        for i in range(n_u):
            u = i / n_u
            # High sculpted lintel arch (y_lo ~ 8.3m) over the recessed glazed d-cafe (06.jpg: u ~ 0.66..0.88)
            cafe_cut = M.smoothstep(0.64, 0.72, u) * (1.0 - M.smoothstep(0.84, 0.92, u))
            # Sweeps smoothly up to y=10.8m where it merges into the North East hull (u ~ 0.93..1.0..0.06)
            east_join = max(1.0 - M.smoothstep(0.0, 0.08, u), M.smoothstep(0.92, 1.0, u))
            y_lo = 5.8 + 2.55 * cafe_cut + 4.4 * east_join
            y_hi = 12.65 + 4.2 * east_join
            y = y_lo + (y_hi - y_lo) * f
            out = 0.18 + 0.56 * (f ** 0.78)
            if 0.08 < u < 0.30:
                out = 0.06
            x, z = M.south_lobe_xy(u, y, out)
            ring.append((x, y, z))
        rings.append(ring)
    add_closed_loft(rings, cap_top=True, cap_bot=True)


# =============================================================================
# 3. SUBSTANTIAL SCULPTURAL WHITE DIAMOND-GRID SOUTH WING VOLUME (z = +17 .. +52.8)
# Thick monolithic architectural volume seamlessly fused into South lobe base, with a thick flat
# cantilevered canopy soffit (y_bot=7.65m) over the open South granite steps & deck (05.jpg, 06.jpg, 08.jpg)!
# =============================================================================
def build_south_glacier_wing():
    n_s = 28
    n_c = 13
    grid_t, grid_b = [], []
    for i in range(n_s + 1):
        t = i / n_s
        xw, zw, xe, ze, yr, yew, yee, ybot_s = M.south_wing_station(t)
        row_t, row_b = [], []
        for j in range(n_c):
            v = j / (n_c - 1)  # 0 = West edge, 1 = East edge
            x = xw + (xe - xw) * v
            z = zw + (ze - zw) * v
            # Broad sculptural vaulted crown (substantial volume, NOT a thin blade!)
            arch = math.sin(math.pi * (v ** 0.88))
            y_eave = yew + (yee - yew) * v
            yt = y_eave + (yr - y_eave) * (arch ** 0.72)
            # Thick cantilevered soffit: flat architectural underside (y=7.65m) over the open South steps/deck (t > 0.62)
            # and vaulted high hollow interior ceiling cavity (yb up to 12.0m) over the escalator atrium (t in 0.08..0.58)
            # so all 5 telescoping rounded ceiling coffers in 14.jpg shine 100% unobstructed!
            deck_flat = M.smoothstep(0.58, 0.76, t)
            atrium_cavity = (
                M.smoothstep(0.06, 0.18, t) * (1.0 - M.smoothstep(0.48, 0.62, t))
                * M.smoothstep(0.16, 0.30, v) * (1.0 - M.smoothstep(0.70, 0.84, v))
            )
            west_skirt = (1.0 - M.smoothstep(0.05, 0.24, v)) * (1.0 - M.smoothstep(0.55, 0.82, t))
            yb_arch = ybot_s - 2.6 * west_skirt + 4.4 * atrium_cavity
            yb = yb_arch * (1.0 - deck_flat) + 7.65 * deck_flat
            # Guarantee thick chamfered edge fascia (>= 0.82m at front entrance canopy, >= 0.45m over hollow atrium vault)
            min_th = 0.45 if atrium_cavity > 0.3 else 0.82
            if yt - yb < min_th:
                yt = yb + min_th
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
# 4. SE CURVED WHITE PODIUM PROMENADE FASCIA BAND (02.jpg, 03.jpg, 04.jpg!)
# =============================================================================
def build_se_podium_fascia():
    pts = [
        (-6.5, 25.8), (1.0, 20.6), (9.5, 13.8), (17.2, 6.6), (24.0, -0.8), (29.8, -8.0), (34.0, -13.8)
    ]
    n_s = 28
    rings = []
    for i in range(n_s + 1):
        t = i / n_s
        x, z = M.catmull_rom_open(pts, t)
        x1, z1 = M.catmull_rom_open(pts, min(1.0, t + 0.02))
        x0, z0 = M.catmull_rom_open(pts, max(0.0, t - 0.02))
        tx, tz = x1 - x0, z1 - z0
        ln = math.hypot(tx, tz) or 1.0
        nx, nz = -tz / ln, tx / ln
        y_top = 6.25 - 0.45 * t
        y_bot = y_top - 0.92
        prof = [
            (x - nx * 2.4, y_top, z - nz * 2.4),
            (x + nx * 0.46, y_top, z + nz * 0.46),
            (x + nx * 0.62, y_top - 0.34, z + nz * 0.62),
            (x + nx * 0.32, y_bot, z + nz * 0.32),
            (x - nx * 2.4, y_bot, z - nz * 2.4),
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
    "Original Blender 5.2.6 sculpted PolyU JCIT cantilevered white boat-hull skirt and substantial sculptural South diamond-grid wing.",
)
