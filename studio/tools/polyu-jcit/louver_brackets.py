"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/louver_brackets.py -- src/landmarks/polyu-jcit/close/louver-brackets.js
Secondary mid-floor horizontal aluminum sunshade louver blades, structural outrigger fin brackets,
and sculpted interior stepped ceiling ribs inside the glazed podium entrance void of PolyU JCIT
(ref_02, ref_10, ref_12, ref_18, ref_20, ref_21).
Exports window.jcitLouverBrackets(T) in Three.js local metres.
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


def add_slim_fin_arc(samples):
    """Thin cantilevered horizontal sunshade fin blade (4-vert crisp rectangular blade)."""
    n = len(samples)
    if n < 3:
        return
    rings = []
    for (x, z, nx, nz, y, proj) in samples:
        prof = [
            (0.02, +0.07),
            (proj, +0.05),
            (proj, -0.05),
            (0.02, -0.07),
        ]
        rings.append([bm.verts.new(to_bl(x + nx * o, y + dy, z + nz * o)) for (o, dy) in prof])
    for i in range(n - 1):
        for j in range(4):
            nj = (j + 1) % 4
            bm.faces.new((rings[i][j], rings[i + 1][j], rings[i + 1][nj], rings[i][nj]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_bracket_strut(x, z, nx, nz, y, proj):
    """Small structural outrigger bracket rib underneath main horizontal louvers (ref_02, ref_21)."""
    # Tangent vector perpendicular to normal
    tx, tz = -nz, nx
    w = 0.045
    pts_l = [
        (x - tx * w, y - 0.16, z - tz * w),
        (x + nx * (proj * 0.90) - tx * w, y - 0.16, z + nz * (proj * 0.90) - tz * w),
        (x + nx * (proj * 0.84) - tx * w, y - 0.34, z + nz * (proj * 0.84) - tz * w),
        (x - tx * w, y - 0.54, z - tz * w),
    ]
    pts_r = [
        (x + tx * w, y - 0.16, z + tz * w),
        (x + nx * (proj * 0.90) + tx * w, y - 0.16, z + nz * (proj * 0.90) + tz * w),
        (x + nx * (proj * 0.84) + tx * w, y - 0.34, z + nz * (proj * 0.84) + tz * w),
        (x + tx * w, y - 0.54, z + tz * w),
    ]
    vl = [bm.verts.new(to_bl(*p)) for p in pts_l]
    vr = [bm.verts.new(to_bl(*p)) for p in pts_r]
    bm.faces.new(vl)
    bm.faces.new(list(reversed(vr)))
    for i in range(4):
        ni = (i + 1) % 4
        bm.faces.new((vl[i], vr[i], vr[ni], vl[ni]))


# =============================================================================
# 1. SECONDARY MID-FLOOR SUNSHADE FINS ON NORTH & SOUTH GLAZED ZONES (ref_02, ref_18, ref_20!)
# Placed midway between main spandrel ribbons across the sunny curved prow & South/West arcs!
# =============================================================================
def build_mid_sunshades():
    # North Lobe: 10 glazed storeys (y = 21.52 .. 57.97) around East prow (u in 0.86..1.0..0.14) & North/West
    for lvl in range(10):
        ym = M.NORTH_RIBBON_YS[lvl] + 2.02
        # Continuous slim sunshade blade wrapping East prow & SE face (u from 0.82 through 1.0 to 0.24)
        arc = []
        for s in range(25):
            u = (0.82 + s * (0.42 / 24.0)) % 1.0
            x, z = M.north_lobe_xy(u, ym, 0.0)
            if ym > M.north_roof_y(x, z) - 0.5:
                continue
            nx, nz = M.north_lobe_normal(u, ym)
            prow_b = max(1.0 - M.smoothstep(0.0, 0.08, u), M.smoothstep(0.92, 1.0, u))
            arc.append((x, z, nx, nz, ym, 0.52 + 0.24 * prow_b))
        add_slim_fin_arc(arc)

        # Outrigger brackets under main North ribbon at key visible stations (East prow & North facade)
        yr = M.NORTH_RIBBON_YS[lvl]
        for k in range(18):
            u = k / 18.0
            if 0.62 < u < 0.84:
                continue
            x, z = M.north_lobe_xy(u, yr, 0.0)
            if yr > M.north_roof_y(x, z) - 0.3:
                continue
            nx, nz = M.north_lobe_normal(u, yr)
            _, pr = M.louver_modulation("north", u, lvl)
            add_bracket_strut(x, z, nx, nz, yr, pr)

    # South Lobe: 9 glazed storeys (y = 14.0 .. 46.0) wrapping West nose & South/SE facade (u in 0.36..0.94)
    for lvl in range(9):
        ym = M.SOUTH_RIBBON_YS[lvl] + 2.00
        arc = []
        for s in range(28):
            u = 0.36 + s * (0.58 / 27.0)
            x, z = M.south_lobe_xy(u, ym, 0.0)
            if ym > M.south_roof_y(x, z) - 0.6:
                continue
            nx, nz = M.south_lobe_normal(u, ym)
            west_b = M.smoothstep(0.38, 0.45, u) * (1.0 - M.smoothstep(0.50, 0.56, u))
            arc.append((x, z, nx, nz, ym, 0.48 + 0.24 * west_b))
        add_slim_fin_arc(arc)

        yr = M.SOUTH_RIBBON_YS[lvl]
        for k in range(14):
            u = 0.36 + k * (0.58 / 13.0)
            x, z = M.south_lobe_xy(u, yr, 0.0)
            if yr > M.south_roof_y(x, z) - 0.4:
                continue
            nx, nz = M.south_lobe_normal(u, yr)
            _, pr = M.louver_modulation("south", u, lvl)
            add_bracket_strut(x, z, nx, nz, yr, pr)


# =============================================================================
# 2. SCULPTED STEPPED WHITE INTERIOR ATRIUM RIBS (ref_12_entrance_void.jpg!)
# Visible inside the glazed main South podium foyer & recessed atrium void!
# =============================================================================
def build_interior_atrium_ribs():
    # 5 stepped fluid rounded-rectangle ribs ascending inside the entrance escalator void (x=-6..-1, z=24..40)
    for idx in range(5):
        z_c = 38.0 - idx * 2.8
        x_c = -1.5 - idx * 0.9
        y_top = 8.4 + idx * 1.15
        hw = 3.2 - idx * 0.15
        # Arch rib spanning across the entrance lobby ceiling
        pts = []
        for s in range(9):
            a = math.pi * (s / 8.0)
            rx = x_c + hw * math.cos(a)
            ry = y_top - 1.4 + 1.4 * math.sin(a)
            pts.append((rx, ry, z_c))
        rings = []
        for (px, py, pz) in pts:
            rings.append([
                bm.verts.new(to_bl(px, py + 0.18, pz - 0.24)),
                bm.verts.new(to_bl(px, py + 0.18, pz + 0.24)),
                bm.verts.new(to_bl(px, py - 0.18, pz + 0.24)),
                bm.verts.new(to_bl(px, py - 0.18, pz - 0.24)),
            ])
        for i in range(len(rings) - 1):
            for j in range(4):
                nj = (j + 1) % 4
                bm.faces.new((rings[i][j], rings[i + 1][j], rings[i + 1][nj], rings[i][nj]))
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


build_mid_sunshades()
build_interior_atrium_ribs()

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("JCITLouverBrackets")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("JCITLouverBrackets", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(34.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "jcitLouverBrackets",
    out_path,
    "Original Blender 5.2.6 sculpted PolyU JCIT secondary mid-floor sunshade fins, outrigger brackets, and interior atrium ribs.",
)
