"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/polyu-jcit/roof_cowls.py -- src/landmarks/polyu-jcit/close/roof-cowls.js
Sculpted slimmed-down aerodynamic white aluminum roof cowls, smooth S-curve North West shoulder,
refined East rooftop mechanical parapet rim, and COMPLETE continuous canted-parapet + overhead-soffit
semi-outdoor sky lawn terrace (13.jpg, 12.jpg, 09.jpg) — ZERO broken jagged parapet shards!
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
    """Build a watertight sleek roof shell with optional clean cutout."""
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


def sample_lobe_cross_section(xy_fn, y_ref, x_val, n_scan=180):
    pts = [xy_fn(i / n_scan, y_ref, 0.30) for i in range(n_scan)]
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
# 1. NORTH LOBE SLEEK WEST SWEPT-BACK WHITE ROOF COWL (x = -33.2 .. +12.5)
# Smooth S-curve shoulder (ZERO sharp corner!), slimmed aerodynamic profile, open skylight well!
# =============================================================================
def build_north_west_cowl():
    xs = [-33.0 + i * (45.5 / 28.0) for i in range(29)]
    nc = 13
    grid_t, grid_b = [], []
    for x in xs:
        span = sample_lobe_cross_section(M.north_lobe_xy, 66.0, x)
        if not span:
            continue
        z0, z1 = span
        z0 -= 0.72
        z1 += 0.62
        row_t, row_b = [], []
        for j in range(nc):
            v = j / (nc - 1)
            z = z0 + (z1 - z0) * v
            y_base = M.north_roof_y(x, z)
            arch = 0.55 * math.sin(math.pi * v)
            flute = 0.16 * math.sin(max(0.0, (12.0 - x) * 1.15)) * math.sin(math.pi * v)
            yt = y_base + arch + flute + 0.42
            thick = 0.56 + 0.20 * math.sin(math.pi * v)
            row_t.append((x, yt, z))
            row_b.append((x, yt - thick, z))
        grid_t.append(row_t)
        grid_b.append(row_b)

    def north_skylight_hole(cx, cz):
        return (-22.2 <= cx <= -18.8) and (-10.4 <= cz <= -6.4)

    add_lofted_shell_with_cutout(grid_t, grid_b, hole_fn=north_skylight_hole)


# =============================================================================
# 2. NORTH LOBE EAST PROW ROOFTOP PARAPET RIM (x = +10.5 .. +60.5)
# Sleek crisp rim framing the louvered mechanical roof deck (12.jpg, 09.jpg!)
# =============================================================================
def build_north_east_parapet():
    n_u = 84
    outer_pts = []
    for i in range(n_u):
        u = i / n_u
        x, z = M.north_lobe_xy(u, 76.0, 0.85)
        if x >= 10.0:
            outer_pts.append((u, x, z))
    outer_pts.sort(key=lambda item: item[0] if item[0] > 0.5 else item[0] + 1.0)

    ring_ot, ring_ob, ring_it, ring_ib = [], [], [], []
    for (u, xo, zo) in outer_pts:
        nx, nz = M.north_lobe_normal(u, 76.0)
        xi, zi = xo - nx * 2.2, zo - nz * 2.2
        yt = M.north_roof_y(xo, zo) + 0.65
        yb = 73.6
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
# 3. SLEEK AERODYNAMIC SOUTH ROOF COWL (slimmed low-profile, ZERO bloated dome!)
#    with clean open cutout for the rebuilt semi-outdoor sky lawn terrace (13.jpg!)
# =============================================================================
def build_south_wave_cowl():
    xs = [-35.5 + i * (77.0 / 32.0) for i in range(33)]
    nc = 13
    grid_t, grid_b = [], []
    for x in xs:
        span = sample_lobe_cross_section(M.south_lobe_xy, 46.5, x)
        if not span:
            continue
        z0, z1 = span
        z0 -= 0.42
        z1 += 0.65
        row_t, row_b = [], []
        for j in range(nc):
            v = j / (nc - 1)
            z = z0 + (z1 - z0) * v
            y_base = M.south_roof_y(x, z)
            # Sleek slim aerodynamic camber (0.50m instead of bloated 1.35m plastic helmet!)
            camber = 0.50 * math.sin(math.pi * v)
            flute = 0.12 * math.sin((x + 36.0) * 0.95) * math.sin(math.pi * v)
            yt = y_base + camber + flute + 0.34
            thick = 0.48 * (0.65 + 0.35 * math.sin(math.pi * v))
            row_t.append((x, yt, z))
            row_b.append((x, yt - thick, z))
        grid_t.append(row_t)
        grid_b.append(row_b)

    # Clean panoramic cutout framing the rebuilt semi-outdoor sky lawn terrace (13.jpg — clear open sky in front!)
    def south_lawn_hole(cx, cz):
        dx = cx - 1.2
        dz = cz - 5.2
        fwd = dx * 0.52 + dz * 0.854
        lat = -dx * 0.854 + dz * 0.52
        return (-6.4 <= fwd <= 12.0) and (-6.4 <= lat <= 6.4)

    add_lofted_shell_with_cutout(grid_t, grid_b, hole_fn=south_lawn_hole)


# =============================================================================
# 4. COMPLETE CONTINUOUS SEMI-OUTDOOR SKY LAWN TERRACE PARAPETS & OVERHEAD SOFFIT (13.jpg!)
# Continuous smooth outward-canted white paneled U-shaped parapet walls (ZERO jagged shards/gaps!)
# + wide flat rectangular-jointed silver-white aluminum overhead canopy soffit on the entry side!
# =============================================================================
def build_sky_terrace_enclosure():
    # Local terrace coordinate frame matching south_lawn_hole:
    # origin = (1.2, 5.2), y_floor = 45.4m (comfortably recessed under the 48.5m South roofline!)
    # fwd = (+0.52, +0.854) pointing SSE out over Kowloon/Harbour skyline (13.jpg!)
    # lat = (-0.854, +0.52) pointing left-to-right across the terrace
    ox, oz = 1.2, 5.2
    fx, fz = 0.52, 0.854
    lx, lz = -0.854, 0.52
    yf = 45.40

    def pt(lat, fwd, y):
        return (ox + lx * lat + fx * fwd, y, oz + lz * lat + fz * fwd)

    # Continuous U-shaped canted parapet wall: left flank (lat=-5.8, fwd=-5.5..+6.4),
    # curved front balcony parapet (lat=-5.8..+5.8, fwd=+6.4), right flank (lat=+5.8, fwd=+6.4..-5.5)!
    # Height smoothly sweeps down from 48.85m under the overhead soffit (fwd=-5.5) to 46.72m low panoramic front rail (fwd=+6.4, 13.jpg!)
    path = []
    # Left wall running forward
    for k in range(10):
        t = k / 9.0
        fwd = -5.4 + t * 11.4
        h = 3.45 * (1.0 - M.smoothstep(0.05, 0.88, t)) + 1.28 * M.smoothstep(0.05, 0.88, t)
        path.append((-5.6, fwd, h, -1.0, 0.0))
    # Rounded front-left corner -> curved front parapet -> front-right corner
    for k in range(1, 13):
        t = k / 12.0
        ang = math.pi * (1.0 - t)  # pi (left) -> 0 (right)
        lat = 5.6 * math.cos(ang)
        fwd = 6.0 + 0.95 * math.sin(ang)
        h = 1.28
        nx = math.cos(ang)
        nf = math.sin(ang)
        path.append((lat, fwd, h, nx, nf))
    # Right wall running backward
    for k in range(1, 10):
        t = k / 9.0
        fwd = 6.0 - t * 11.4
        h = 1.28 * (1.0 - M.smoothstep(0.12, 0.95, t)) + 3.45 * M.smoothstep(0.12, 0.95, t)
        path.append((5.6, fwd, h, 1.0, 0.0))

    # Build thick watertight outward-canted (12-deg lean!) parapet ribbon around the entire continuous path
    rings = []
    for (lat, fwd, h, ol, of) in path:
        cant = h * 0.20  # Graceful outward cant matching 13.jpg!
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

    # Large flat rectangular-jointed silver-white aluminum OVERHEAD CANTILEVERED SOFFIT canopy (13.jpg top 30%!)
    # Spans fwd = -6.6 .. +1.8, lat = -6.4 .. +6.4, clean flat underside at y = 48.18m, top at y = 48.68m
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
    "Original Blender 5.2.6 sculpted PolyU JCIT slim aerodynamic roof cowls and continuous semi-outdoor sky terrace canopy/parapets.",
)
