"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/roof_cowls.py -- src/landmarks/polyu-jcit/close/roof-cowls.js
Sculpted broad continuous white aluminum roof cowls (with sweeping white wrap-down over North West/South crown
and South lobe crown — Fix #3, 08.jpg, 09.jpg, 12.jpg!), clean merged East South-cowl termination (zero thin protruding spike!),
and complete continuous semi-outdoor sky lawn terrace canopy/parapets (13.jpg untouched!).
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


def add_lofted_shell_with_cutout(grid_top, grid_bot, hole_fn=None):
    nr = len(grid_top)
    nc = len(grid_top[0])
    vt = [[bm.verts.new(to_bl(*p)) for p in row] for row in grid_top]
    vb = [[bm.verts.new(to_bl(*p)) for p in row] for row in grid_bot]

    keep = [[True] * (nc - 1) for _ in range(nr - 1)]
    if hole_fn is not None:
        for r in range(nr - 1):
            for c in range(nc - 1):
                cx = 0.25 * (grid_top[r][c][0] + grid_top[r + 1][c][0] + grid_top[r][c + 1][0] + grid_top[r + 1][c + 1][0])
                cz = 0.25 * (grid_top[r][c][2] + grid_top[r + 1][c][2] + grid_top[r][c + 1][2] + grid_top[r + 1][c + 1][2])
                if hole_fn(cx, cz):
                    keep[r][c] = False

    for r in range(nr - 1):
        for c in range(nc - 1):
            if not keep[r][c]:
                continue
            bm.faces.new((vt[r][c], vt[r][c + 1], vt[r + 1][c + 1], vt[r + 1][c]))
            bm.faces.new((vb[r][c], vb[r + 1][c], vb[r + 1][c + 1], vb[r][c + 1]))
            if r > 0 and not keep[r - 1][c]:
                bm.faces.new((vt[r][c], vb[r][c], vb[r][c + 1], vt[r][c + 1]))
            if r < nr - 2 and not keep[r + 1][c]:
                bm.faces.new((vt[r + 1][c + 1], vb[r + 1][c + 1], vb[r + 1][c], vt[r + 1][c]))
            if c > 0 and not keep[r][c - 1]:
                bm.faces.new((vt[r + 1][c], vb[r + 1][c], vb[r][c], vt[r][c]))
            if c < nc - 2 and not keep[r][c + 1]:
                bm.faces.new((vt[r][c + 1], vb[r][c + 1], vb[r + 1][c + 1], vt[r + 1][c + 1]))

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


def sample_lobe_cross_section(xy_fn, y_ref, x_val, n_scan=240, outset=0.30):
    pts = [xy_fn(i / n_scan, y_ref, outset) for i in range(n_scan)]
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
# 1. NORTH LOBE BROAD SWEEPING WHITE CROWN SHELL (x = -33.2 .. +26.0, Fix #3!)
# Extends cleanly across West & mid-crown with broad luminous white wrap-over eaves
# seamlessly connecting into the broad crown louvers (08.jpg top-right, 09.jpg top!)
# =============================================================================
def build_north_west_cowl():
    xs = [-33.0 + i * (55.0 / 30.0) for i in range(31)]
    nc = 13
    grid_t, grid_b = [], []
    for x in xs:
        span = sample_lobe_cross_section(M.north_lobe_xy, 66.0, x)
        if not span:
            continue
        z0, z1 = span
        z0 -= 0.92
        z1 += 0.92
        row_t, row_b = [], []
        for j in range(nc):
            v = j / (nc - 1)
            z = z0 + (z1 - z0) * v
            y_base = M.north_roof_y(x, z)
            arch = 0.72 * math.sin(math.pi * v)
            flute = 0.14 * math.sin(max(0.0, (16.0 - x) * 0.95)) * math.sin(math.pi * v)
            yt = y_base + arch + flute + 0.52
            # Thicker sculpted outer fascia rim on South-facing & West crown edge (08.jpg top-right!)
            edge_drop = 1.65 * (M.smoothstep(0.75, 1.0, v) + 0.65 * (1.0 - M.smoothstep(0.0, 0.25, v))) * (1.0 - M.smoothstep(14.0, 22.0, x))
            thick = 0.72 + 0.24 * math.sin(math.pi * v) + edge_drop
            row_t.append((x, yt, z))
            row_b.append((x, yt - thick, z))
        grid_t.append(row_t)
        grid_b.append(row_b)

    def north_skylight_hole(cx, cz):
        return (-22.2 <= cx <= -18.8) and (-10.4 <= cz <= -6.4)

    add_lofted_shell_with_cutout(grid_t, grid_b, hole_fn=north_skylight_hole)


# =============================================================================
# 2. NORTH LOBE EAST PROW BROAD WHITE ROOFTOP PARAPET RIM (x = +12.0 .. +60.6, Fix #3!)
# Broad bright-white sculpted parapet cap flowing smoothly from West crown all the way to East prow!
# =============================================================================
def build_north_east_parapet():
    n_u = 84
    outer_pts = []
    for i in range(n_u):
        u = i / n_u
        x, z = M.north_lobe_xy(u, 76.0, 1.05)
        if x >= 12.0:
            outer_pts.append((u, x, z))
    outer_pts.sort(key=lambda item: item[0] if item[0] > 0.5 else item[0] + 1.0)

    ring_ot, ring_ob, ring_it, ring_ib = [], [], [], []
    for (u, xo, zo) in outer_pts:
        nx, nz = M.north_lobe_normal(u, 76.0)
        xi, zi = xo - nx * 2.8, zo - nz * 2.8
        yt = M.north_roof_y(xo, zo) + 0.85
        yb = 73.4
        ring_ot.append(bm.verts.new(to_bl(xo, yt, zo)))
        ring_ob.append(bm.verts.new(to_bl(xo, yb, zo)))
        ring_it.append(bm.verts.new(to_bl(xi, yt - 0.14, zi)))
        ring_ib.append(bm.verts.new(to_bl(xi, yb, zi)))

    m = len(outer_pts)
    for i in range(m - 1):
        bm.faces.new((ring_ot[i], ring_ot[i + 1], ring_it[i + 1], ring_it[i]))
        bm.faces.new((ring_ob[i], ring_ob[i + 1], ring_ot[i + 1], ring_ot[i]))
        bm.faces.new((ring_it[i], ring_it[i + 1], ring_ib[i + 1], ring_ib[i]))
        bm.faces.new((ring_ib[i], ring_ib[i + 1], ring_ob[i + 1], ring_ob[i]))
    bm.faces.new((ring_ot[0], ring_it[0], ring_ib[0], ring_ob[0]))
    bm.faces.new((ring_it[-1], ring_ot[-1], ring_ob[-1], ring_ib[-1]))


# =============================================================================
# 3. BROAD FLOWING WHITE SOUTH ROOF COWL (Fix #3 — 08.jpg top-center, 06.jpg, 12.jpg!)
# Sweeps seamlessly out of upper South louvers as a generous bright white architectural canopy
# wrapping down over the South crown crest, cleanly trimmed at x <= 32.0 (eliminates protruding thin East spike!)
# while keeping the panoramic cutout for the rebuilt semi-outdoor sky lawn terrace (13.jpg) untouched!
# =============================================================================
def build_south_wave_cowl():
    # Dense X sampling across the rounded West tip (out to x=-37.25) so the white dome nose
    # completely caps the South lobe West rim with ZERO exposed dark crescent in roof plan or -X view!
    xs = [-37.25, -37.05, -36.70, -36.20, -35.55, -34.70, -33.65, -32.40] + [
        -31.0 + i * (63.0 / 26.0) for i in range(27)
    ]  # Ends cleanly at x=+32.0 tucked into North tower!
    nc = 13
    grid_t, grid_b = [], []
    for x in xs:
        y_ref = max(35.6, min(46.5, M.south_roof_y(x, 12.0)))
        west_out = 0.30 + 0.68 * (1.0 - M.smoothstep(-37.3, -27.0, x))
        span = sample_lobe_cross_section(M.south_lobe_xy, y_ref, x, outset=west_out)
        if not span:
            continue
        z0, z1 = span
        # Taper lateral margin near the rounded West tip so the dome nose follows the elliptical rim smoothly
        nose_lat = M.smoothstep(-37.3, -34.0, x)
        z0 -= 0.16 + 0.30 * nose_lat
        z1 += 0.24 + 0.72 * nose_lat
        row_t, row_b = [], []
        for j in range(nc):
            v = j / (nc - 1)
            z = z0 + (z1 - z0) * v
            y_base = M.south_roof_y(x, z)
            camber = (0.35 + 0.50 * nose_lat) * math.sin(math.pi * v)
            flute = 0.14 * nose_lat * math.sin((x + 36.0) * 0.85) * math.sin(math.pi * v)
            yt = y_base + camber + flute + 0.72
            # Wrap-down white sculptural crown eave along South/SW crest (08.jpg top-center!),
            # staying clear of the sky terrace cutout (x in -5..+9, z in -2..+14)
            terrace_clr = M.smoothstep(3.5, 9.5, abs(x - 1.2))
            south_wrap = 1.95 * M.smoothstep(0.68, 1.0, v) * (0.35 + 0.65 * terrace_clr)
            # Extend West nose lower lip cleanly down into top South glass & louver line (closes black crescent gap!)
            west_nose = 1.0 - M.smoothstep(-36.5, -24.0, x)
            thick = 0.68 * (0.68 + 0.32 * math.sin(math.pi * v)) + south_wrap + 2.35 * west_nose
            row_t.append((x, yt, z))
            row_b.append((x, yt - thick, z))
        grid_t.append(row_t)
        grid_b.append(row_b)

    def south_lawn_hole(cx, cz):
        dx = cx - 1.2
        dz = cz - 5.2
        fwd = dx * 0.52 + dz * 0.854
        lat = -dx * 0.854 + dz * 0.52
        return (-6.4 <= fwd <= 12.0) and (-6.4 <= lat <= 6.4)

    add_lofted_shell_with_cutout(grid_t, grid_b, hole_fn=south_lawn_hole)


# =============================================================================
# 4. COMPLETE CONTINUOUS SEMI-OUTDOOR SKY LAWN TERRACE PARAPETS & OVERHEAD SOFFIT (13.jpg untouched!)
# =============================================================================
def build_sky_terrace_enclosure():
    ox, oz = 1.2, 5.2
    fx, fz = 0.52, 0.854
    lx, lz = -0.854, 0.52
    yf = 45.40

    def pt(lat, fwd, y):
        return (ox + lx * lat + fx * fwd, y, oz + lz * lat + fz * fwd)

    path = []
    for k in range(10):
        t = k / 9.0
        fwd = -5.4 + t * 11.4
        h = 3.45 * (1.0 - M.smoothstep(0.05, 0.88, t)) + 1.28 * M.smoothstep(0.05, 0.88, t)
        path.append((-5.6, fwd, h, -1.0, 0.0))
    for k in range(1, 13):
        t = k / 12.0
        ang = math.pi * (1.0 - t)
        lat = 5.6 * math.cos(ang)
        fwd = 6.0 + 0.95 * math.sin(ang)
        h = 1.28
        nx = math.cos(ang)
        nf = math.sin(ang)
        path.append((lat, fwd, h, nx, nf))
    for k in range(1, 10):
        t = k / 9.0
        fwd = 6.0 - t * 11.4
        h = 1.28 * (1.0 - M.smoothstep(0.12, 0.95, t)) + 3.45 * M.smoothstep(0.12, 0.95, t)
        path.append((5.6, fwd, h, 1.0, 0.0))

    rings = []
    for (lat, fwd, h, ol, of) in path:
        cant = h * 0.20
        thick = 0.44
        prof = [
            pt(lat, fwd, yf - 0.35),
            pt(lat + ol * cant, fwd + of * cant, yf + h),
            pt(lat + ol * (cant + thick), fwd + of * (cant + thick), yf + h),
            pt(lat + ol * (thick + 0.12), fwd + of * (thick + 0.12), yf - 0.35),
        ]
        rings.append([bm.verts.new(to_bl(*p)) for p in prof])
    for i in range(len(rings) - 1):
        for j in range(4):
            nj = (j + 1) % 4
            bm.faces.new((rings[i][j], rings[i + 1][j], rings[i + 1][nj], rings[i][nj]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

    c_bot = [
        bm.verts.new(to_bl(*pt(-6.4, -6.6, 48.18))),
        bm.verts.new(to_bl(*pt( 6.4, -6.6, 48.18))),
        bm.verts.new(to_bl(*pt( 6.4,  1.8, 48.18))),
        bm.verts.new(to_bl(*pt(-6.4,  1.8, 48.18))),
    ]
    c_top = [
        bm.verts.new(to_bl(*pt(-6.4, -6.6, 48.68))),
        bm.verts.new(to_bl(*pt( 6.4, -6.6, 48.68))),
        bm.verts.new(to_bl(*pt( 6.4,  1.8, 48.68))),
        bm.verts.new(to_bl(*pt(-6.4,  1.8, 48.68))),
    ]
    bm.faces.new(c_top)
    bm.faces.new(list(reversed(c_bot)))
    for i in range(4):
        ni = (i + 1) % 4
        bm.faces.new((c_bot[i], c_bot[ni], c_top[ni], c_top[i]))


build_north_west_cowl()
build_north_east_parapet()
build_south_wave_cowl()
build_sky_terrace_enclosure()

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
    "Original Blender 5.2.6 sculpted PolyU JCIT broad white aluminum roof cowls and continuous semi-outdoor sky terrace canopy/parapets.",
)
