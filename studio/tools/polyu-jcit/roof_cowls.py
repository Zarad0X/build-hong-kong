"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/roof_cowls.py -- src/landmarks/polyu-jcit/close/roof-cowls.js
Sculpted double-curved aerodynamic white aluminum roof cowls of PolyU Jockey Club Innovation Tower:
1. North High Lobe swept-back West curved white louver roof hood (x=-33.5..+11.0, y=55..75.5m) with
   TRUE open recessed rectangular skylight aperture (x=-24..-18, z=-15..-6) + stepped transverse flutes
   + East prow rooftop perimeter parapet rim (x=+10..+58.3, y=74..76.3m) enclosing the chiller deck.
2. South Low Lobe domed sculpted white wave cowl (y=36..52.5m) with cantilevered East overhang flap
   and TRUE open trapezoidal rooftop courtyard aperture framing the lush green rooftop lawn terrace
   (x=-4.5..+9.5, z=+2.5..+12.2, ref_11_podium_2014.jpg & aerial_crop_detail.png!).
Exports window.jcitRoofCowls(T) in Three.js local metres.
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


def add_lofted_shell_with_cutout(grid_top, grid_bot, hole_fn=None, hole_floor_y=None):
    """Watertight solid shell from matching R x C vertex grids, optionally omitting cells where
    hole_fn(x, z) is True and building crisp vertical parapet walls around the aperture!
    """
    nr = len(grid_top)
    nc = len(grid_top[0])
    vt = [[bm.verts.new(to_bl(*p)) for p in row] for row in grid_top]
    vb = [[bm.verts.new(to_bl(*p)) for p in row] for row in grid_bot]

    keep = [[True] * (nc - 1) for _ in range(nr - 1)]
    if hole_fn is not None:
        for r in range(nr - 1):
            for c in range(nc - 1):
                cx = 0.25 * (grid_top[r][c][0] + grid_top[r][c + 1][0] + grid_top[r + 1][c + 1][0] + grid_top[r + 1][c][0])
                cz = 0.25 * (grid_top[r][c][2] + grid_top[r][c + 1][2] + grid_top[r + 1][c + 1][2] + grid_top[r + 1][c][2])
                if hole_fn(cx, cz):
                    keep[r][c] = False

    def add_rim_wall(p0_t, p1_t, v0_t, v1_t, v0_b, v1_b):
        if hole_floor_y is not None:
            v0d = bm.verts.new(to_bl(p0_t[0], hole_floor_y, p0_t[2]))
            v1d = bm.verts.new(to_bl(p1_t[0], hole_floor_y, p1_t[2]))
            v0u = bm.verts.new(to_bl(p0_t[0], p0_t[1], p0_t[2]))
            v1u = bm.verts.new(to_bl(p1_t[0], p1_t[1], p1_t[2]))
            bm.faces.new((v0u, v1u, v1d, v0d))
        else:
            bm.faces.new((v0_t, v1_t, v1_b, v0_b))

    for r in range(nr - 1):
        for c in range(nc - 1):
            if not keep[r][c]:
                continue
            bm.faces.new((vt[r][c], vt[r][c + 1], vt[r + 1][c + 1], vt[r + 1][c]))
            bm.faces.new((vb[r][c], vb[r + 1][c], vb[r + 1][c + 1], vb[r][c + 1]))

            # Build crisp inner parapet walls along any edge bordering a cutout hole!
            if hole_fn is not None:
                if r > 0 and not keep[r - 1][c]:
                    add_rim_wall(grid_top[r][c], grid_top[r][c + 1], vt[r][c], vt[r][c + 1], vb[r][c], vb[r][c + 1])
                if r < nr - 2 and not keep[r + 1][c]:
                    add_rim_wall(grid_top[r + 1][c + 1], grid_top[r + 1][c], vt[r + 1][c + 1], vt[r + 1][c], vb[r + 1][c + 1], vb[r + 1][c])
                if c > 0 and not keep[r][c - 1]:
                    add_rim_wall(grid_top[r + 1][c], grid_top[r][c], vt[r + 1][c], vt[r][c], vb[r + 1][c], vb[r][c])
                if c < nc - 2 and not keep[r][c + 1]:
                    add_rim_wall(grid_top[r][c + 1], grid_top[r + 1][c + 1], vt[r][c + 1], vt[r + 1][c + 1], vb[r][c + 1], vb[r + 1][c + 1])

    # Perimeter skirts
    for r in range(nr - 1):
        if keep[r][0]:
            bm.faces.new((vt[r][0], vt[r + 1][0], vb[r + 1][0], vb[r][0]))
        if keep[r][nc - 2]:
            bm.faces.new((vt[r][nc - 1], vb[r][nc - 1], vb[r + 1][nc - 1], vt[r + 1][nc - 1]))
    for c in range(nc - 1):
        if keep[0][c]:
            bm.faces.new((vt[0][c], vb[0][c], vb[0][c + 1], vt[0][c + 1]))
        if keep[nr - 2][c]:
            bm.faces.new((vt[nr - 1][c], vt[nr - 1][c + 1], vb[nr - 1][c + 1], vb[nr - 1][c]))


def sample_lobe_cross_section(xy_fn, y_ref, x_val, n_scan=160):
    pts = [xy_fn(i / n_scan, y_ref, 0.35) for i in range(n_scan)]
    zs = []
    for i in range(n_scan):
        x0, z0 = pts[i]
        x1, z1 = pts[(i + 1) % n_scan]
        if (x0 <= x_val <= x1) or (x1 <= x_val <= x0):
            dx = x1 - x0
            if abs(dx) > 1e-6:
                t = (x_val - x0) / dx
                if 0.0 <= t <= 1.0:
                    zs.append(z0 + (z1 - z0) * t)
    if len(zs) < 2:
        return None
    return min(zs), max(zs)


# =============================================================================
# 1. NORTH LOBE WEST SWEPT-BACK WHITE ROOF COWL (x = -33.2 .. +10.8)
# With TRUE open skylight well cutout (x in [-24.5..-18.5], z in [-15.2..-5.8]) & stepped aero flutes!
# =============================================================================
def build_north_west_cowl():
    xs = [-33.0 + i * (44.0 / 24.0) for i in range(25)]
    nc = 13
    grid_t, grid_b = [], []
    for x in xs:
        span = sample_lobe_cross_section(M.north_lobe_xy, 66.0, x)
        if not span:
            continue
        z0, z1 = span
        z0 -= 0.85
        z1 += 0.72
        row_t, row_b = [], []
        for j in range(nc):
            v = j / (nc - 1)
            z = z0 + (z1 - z0) * v
            y_base = M.north_roof_y(x, z)
            arch = 0.85 * math.sin(math.pi * v)
            # Crisp parallel stepped aero louver flutes across West roof (aerial_crop_detail!)
            flute = 0.32 * math.sin(max(0.0, (10.0 - x) * 0.92)) * math.sin(math.pi * v)
            yt = y_base + arch + flute + 0.65
            thick = 0.90 + 0.32 * math.sin(math.pi * v)
            row_t.append((x, yt, z))
            row_b.append((x, yt - thick, z))
        grid_t.append(row_t)
        grid_b.append(row_b)

    def north_skylight_hole(cx, cz):
        return (-22.4 <= cx <= -18.6) and (-10.5 <= cz <= -6.2)

    add_lofted_shell_with_cutout(grid_t, grid_b, hole_fn=north_skylight_hole, hole_floor_y=None)


# =============================================================================
# 2. NORTH LOBE EAST PROW ROOFTOP PARAPET RIM (x = +10 .. +58.3)
# =============================================================================
def build_north_east_parapet():
    n_u = 72
    outer_pts = []
    for i in range(n_u):
        u = i / n_u
        x, z = M.north_lobe_xy(u, 76.0, 0.85)
        if x >= 8.5:
            outer_pts.append((u, x, z))
    outer_pts.sort(key=lambda item: item[0] if item[0] > 0.5 else item[0] + 1.0)

    ring_ot, ring_ob, ring_it, ring_ib = [], [], [], []
    for (u, xo, zo) in outer_pts:
        nx, nz = M.north_lobe_normal(u, 76.0)
        w_in = 2.4 if xo < 50.0 else 3.2
        xi = xo - nx * w_in
        zi = zo - nz * w_in
        y_top = M.north_roof_y(xo, zo) + 0.60
        y_bot = y_top - 2.35
        ring_ot.append(bm.verts.new(to_bl(xo, y_top, zo)))
        ring_ob.append(bm.verts.new(to_bl(xo, y_bot, zo)))
        ring_it.append(bm.verts.new(to_bl(xi, y_top + 0.08, zi)))
        ring_ib.append(bm.verts.new(to_bl(xi, y_bot, zi)))

    m = len(outer_pts)
    for i in range(m - 1):
        bm.faces.new((ring_ot[i], ring_ot[i + 1], ring_it[i + 1], ring_it[i]))
        bm.faces.new((ring_ob[i], ring_ob[i + 1], ring_ot[i + 1], ring_ot[i]))
        bm.faces.new((ring_it[i], ring_it[i + 1], ring_ib[i + 1], ring_ib[i]))
        bm.faces.new((ring_ib[i], ring_ib[i + 1], ring_ob[i + 1], ring_ob[i]))
    bm.faces.new((ring_ot[0], ring_it[0], ring_ib[0], ring_ob[0]))
    bm.faces.new((ring_it[-1], ring_ot[-1], ring_ob[-1], ring_ib[-1]))


# =============================================================================
# 3. SOUTH LOBE SCULPTED DOMED WHITE WAVE ROOF COWL WITH TRUE OPEN LAWN COURT APERTURE!
# Matches ref_02, ref_04, ref_11_podium_2014.jpg & aerial_crop_detail.png!
# =============================================================================
def build_south_wave_cowl():
    xs = [-42.6 + i * (71.0 / 28.0) for i in range(29)]
    nc = 13
    grid_t, grid_b = [], []
    for x in xs:
        span = sample_lobe_cross_section(M.south_lobe_xy, 46.0, x)
        if not span:
            continue
        z0, z1 = span
        z0 -= 0.45
        z1 += 0.85
        row_t, row_b = [], []
        for j in range(nc):
            v = j / (nc - 1)
            z = z0 + (z1 - z0) * v
            y_base = M.south_roof_y(x, z)
            camber = 1.35 * math.sin(math.pi * v)
            flute = 0.24 * math.sin((x + 42.0) * 0.72) * math.sin(math.pi * v)
            brow = -0.50 * (v ** 3)
            yt = y_base + camber + flute + brow + 0.50
            thick = 0.82 * (0.55 + 0.45 * math.sin(math.pi * v))
            row_t.append((x, yt, z))
            row_b.append((x, yt - thick, z))
        grid_t.append(row_t)
        grid_b.append(row_b)

    # Open diagonal trapezoidal courtyard framing the lush green rooftop lawn (aerial_crop_detail & ref_11!)
    def south_lawn_hole(cx, cz):
        u = (cx - 2.0) * 0.78 + (cz - 6.6) * 0.62
        v = -(cx - 2.0) * 0.62 + (cz - 6.6) * 0.78
        return (-4.8 <= u <= 4.6) and (-3.6 <= v <= 3.4)

    add_lofted_shell_with_cutout(grid_t, grid_b, hole_fn=south_lawn_hole, hole_floor_y=48.3)


build_north_west_cowl()
build_north_east_parapet()
build_south_wave_cowl()

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("JCITRoofCowls")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("JCITRoofCowls", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "jcitRoofCowls",
    out_path,
    "Original Blender 5.2.6 sculpted PolyU JCIT double-curved white aluminum roof cowls with recessed lawn court and skylight apertures.",
)
