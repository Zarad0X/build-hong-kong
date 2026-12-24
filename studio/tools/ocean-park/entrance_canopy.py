"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/entrance_canopy.py -- src/landmarks/ocean-park/close/entrance-canopy.js
Sculpt Ocean Park Hong Kong Main Entrance Plaza 6-peak wave-tension PTFE canopy & continuous triangular
3D tubular space-frame truss (way/657693889, verified against 2023-2025 photos 01.jpg, 02.jpg, 12.jpg, 20.jpg).
Metres, origin at canopy footprint center on plaza level;
Blender +X=West(+X Three.js), +Y=South(-Z Three.js), +Z=Up(+Y Three.js).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def canopy_half_depth(x):
    """Exact OSM way/657693889 oval-lens planform: 50.3m wide x 20.8m deep."""
    u = max(-1.0, min(1.0, x / 25.15))
    return 10.4 * (0.44 + 0.56 * math.sqrt(max(0.0, 1.0 - u * u)))


def arch_base_z(x, y):
    """Smooth sweeping steel space-frame arch height before tensile mast peaks."""
    u = max(-1.0, min(1.0, x / 25.15))
    hd = max(1.0, canopy_half_depth(x))
    v = max(-1.0, min(1.0, y / hd))
    return 7.15 + 4.35 * (1.0 - u * u) + 0.72 * (1.0 - v * v)


PEAKS = (-19.6, -12.2, -4.1, 4.1, 12.2, 19.6)
PEAK_H = (2.65, 3.35, 3.75, 3.75, 3.35, 2.65)


def canopy_z(x, y):
    """Compound arched tension-membrane wave canopy height at (x, y).
    Six tall dramatic scalloped tensile tent cones soaring above the sweeping steel arch (01.jpg, 12.jpg, 20.jpg).
    """
    u = max(-1.0, min(1.0, x / 25.15))
    hd = max(1.0, canopy_half_depth(x))
    v = max(-1.0, min(1.0, y / hd))

    z_arch = arch_base_z(x, y)

    # 6 tall prominent tent peaks with crisp hyperbolic membrane sag between masts
    z_tent = 0.0
    for px, ph in zip(PEAKS, PEAK_H):
        dx = (x - px) / 4.35
        dy = y / (hd * 0.62)
        d = math.sqrt(dx * dx + dy * dy + 0.018)
        cone = ph * math.exp(-1.35 * d)
        if cone > z_tent:
            z_tent = cone

    # Scalloped eave uplift/tuck between the 7 primary ribs
    bay_wave = math.cos(u * math.pi * 6.0)
    eave_tuck = -0.26 * (v * v) * (0.5 + 0.5 * bay_wave)

    return z_arch + z_tent * (1.0 - 0.58 * v * v) + eave_tuck


def build_membrane_shell(bm, uv_layer, nx=54, ny=16, thick=0.14):
    """Build closed double-sided smooth PTFE tension canopy shell with planar UVs for radial seam texture."""
    top_grid = []
    bot_grid = []
    uv_grid = []
    for ix in range(nx + 1):
        u = -1.0 + 2.0 * ix / nx
        x = 25.15 * math.sin(u * math.pi * 0.5)
        hd = canopy_half_depth(x)
        row_t, row_b, row_uv = [], [], []
        for iy in range(ny + 1):
            v = -1.0 + 2.0 * iy / ny
            y = v * hd
            z = canopy_z(x, y)
            edge_t = thick + 0.22 * max(0.0, (abs(v) - 0.84) / 0.16)
            row_t.append(bm.verts.new((x, y, z + edge_t * 0.5)))
            row_b.append(bm.verts.new((x, y, z - edge_t * 0.5)))
            row_uv.append((0.5 + x / 52.0, 0.5 + y / 22.0))
        top_grid.append(row_t)
        bot_grid.append(row_b)
        uv_grid.append(row_uv)

    def mk_face(vs, uvs):
        f = bm.faces.new(vs)
        f.smooth = True
        for lp, uv in zip(f.loops, uvs):
            lp[uv_layer].uv = uv

    for ix in range(nx):
        for iy in range(ny):
            uvs_t = (uv_grid[ix][iy], uv_grid[ix + 1][iy], uv_grid[ix + 1][iy + 1], uv_grid[ix][iy + 1])
            mk_face((top_grid[ix][iy], top_grid[ix + 1][iy], top_grid[ix + 1][iy + 1], top_grid[ix][iy + 1]), uvs_t)
            uvs_b = (uv_grid[ix][iy], uv_grid[ix][iy + 1], uv_grid[ix + 1][iy + 1], uv_grid[ix + 1][iy])
            mk_face((bot_grid[ix][iy], bot_grid[ix][iy + 1], bot_grid[ix + 1][iy + 1], bot_grid[ix + 1][iy]), uvs_b)

    for ix in range(nx):
        mk_face((top_grid[ix][0], bot_grid[ix][0], bot_grid[ix + 1][0], top_grid[ix + 1][0]), ((0.0, 0.0),) * 4)
        mk_face((top_grid[ix + 1][ny], bot_grid[ix + 1][ny], bot_grid[ix][ny], top_grid[ix][ny]), ((0.0, 0.0),) * 4)
    for iy in range(ny):
        mk_face((top_grid[0][iy + 1], bot_grid[0][iy + 1], bot_grid[0][iy], top_grid[0][iy]), ((0.0, 0.0),) * 4)
        mk_face((top_grid[nx][iy], bot_grid[nx][iy], bot_grid[nx][iy + 1], top_grid[nx][iy + 1]), ((0.0, 0.0),) * 4)


def add_strut(bm, uv_layer, p0, p1, radius, segs=5):
    """Exact node-to-node tubular steel strut (zero floating ends!)."""
    a = Vector(p0)
    b = Vector(p1)
    d = b - a
    if d.length < 1e-4:
        return
    tang = d.normalized()
    up = Vector((0.0, 0.0, 1.0))
    if abs(tang.dot(up)) > 0.92:
        up = Vector((1.0, 0.0, 0.0))
    side = tang.cross(up).normalized()
    nrm = side.cross(tang).normalized()
    r0, r1 = [], []
    for s in range(segs):
        ang = 2.0 * math.pi * s / segs
        off = (side * math.cos(ang) + nrm * math.sin(ang)) * radius
        r0.append(bm.verts.new(a + off))
        r1.append(bm.verts.new(b + off))
    for s in range(segs):
        sn = (s + 1) % segs
        f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
        f.smooth = True
        for lp in f.loops:
            lp[uv_layer].uv = (0.02, 0.02)


def add_swept_tube(bm, uv_layer, pts, radius, segs=6, closed_loop=False):
    n = len(pts)
    rings = []
    for i in range(n):
        p = Vector(pts[i])
        if closed_loop:
            tang = (Vector(pts[(i + 1) % n]) - Vector(pts[(i - 1) % n])).normalized()
        else:
            if i == 0:
                tang = (Vector(pts[1]) - p).normalized()
            elif i == n - 1:
                tang = (p - Vector(pts[-2])).normalized()
            else:
                tang = (Vector(pts[i + 1]) - Vector(pts[i - 1])).normalized()
        up = Vector((0.0, 0.0, 1.0))
        if abs(tang.dot(up)) > 0.92:
            up = Vector((1.0, 0.0, 0.0))
        side = tang.cross(up).normalized()
        nrm = side.cross(tang).normalized()
        rings.append([
            bm.verts.new(p + (side * math.cos(2.0 * math.pi * s / segs) + nrm * math.sin(2.0 * math.pi * s / segs)) * radius)
            for s in range(segs)
        ])
    count = n if closed_loop else n - 1
    for i in range(count):
        r0, r1 = rings[i], rings[(i + 1) % n]
        for s in range(segs):
            sn = (s + 1) % segs
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = True
            for lp in f.loops:
                lp[uv_layer].uv = (0.02, 0.02)
    if not closed_loop:
        f0 = bm.faces.new(list(reversed(rings[0])))
        f1 = bm.faces.new(rings[-1])
        for lp in f0.loops:
            lp[uv_layer].uv = (0.02, 0.02)
        for lp in f1.loops:
            lp[uv_layer].uv = (0.02, 0.02)


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    # 1. Sculpted 6-peak tensile PTFE membrane shell with smooth radial UVs
    build_membrane_shell(bm, uv_layer, nx=50, ny=14, thick=0.14)

    # 2. Sweeping perimeter oval fascia rim tube
    rim_pts = []
    n_rim = 40
    for i in range(n_rim):
        x = 25.22 * math.cos(math.pi * (1.0 - (i / n_rim)))
        y = -canopy_half_depth(x) - 0.10
        rim_pts.append((x, y, canopy_z(x, y) - 0.06))
    for i in range(n_rim):
        x = 25.22 * math.cos(math.pi * (i / n_rim))
        y = canopy_half_depth(x) + 0.10
        rim_pts.append((x, y, canopy_z(x, y) - 0.06))
    add_swept_tube(bm, uv_layer, rim_pts, radius=0.30, segs=7, closed_loop=True)

    # 3. Clean continuous triangular 3D tubular steel space-frame trusses (front & rear arches + central spine)
    #    Every single diagonal connects exact chord nodes -> ZERO floating short white pipes! (01.jpg, 02.jpg, 20.jpg)
    n_bay = 18
    for vf_a, vf_b, z_drop in ((-0.74, -0.34, 1.30), (0.34, 0.74, 1.30)):
        vf_mid = 0.5 * (vf_a + vf_b)
        top_a, top_b, bot = [], [], []
        for k in range(n_bay + 1):
            u = -1.0 + 2.0 * k / n_bay
            x = 23.8 * u
            hd = canopy_half_depth(x)
            ya, yb, ym = vf_a * hd, vf_b * hd, vf_mid * hd
            za = arch_base_z(x, ya) - 0.18
            zb = arch_base_z(x, yb) - 0.18
            zm = arch_base_z(x, ym) - z_drop
            top_a.append((x, ya, za))
            top_b.append((x, yb, zb))
            bot.append((x, ym, zm))
        add_swept_tube(bm, uv_layer, top_a, radius=0.13, segs=5)
        add_swept_tube(bm, uv_layer, top_b, radius=0.13, segs=5)
        add_swept_tube(bm, uv_layer, bot, radius=0.16, segs=6)
        # Exact node-to-node triangular web bracing along the arch
        for k in range(n_bay):
            add_strut(bm, uv_layer, top_a[k], bot[k], 0.065, 5)
            add_strut(bm, uv_layer, top_b[k], bot[k], 0.065, 5)
            add_strut(bm, uv_layer, top_a[k], top_b[k], 0.065, 5)
            add_strut(bm, uv_layer, bot[k], top_a[k + 1], 0.060, 5)
            add_strut(bm, uv_layer, bot[k], top_b[k + 1], 0.060, 5)
        add_strut(bm, uv_layer, top_a[-1], bot[-1], 0.065, 5)
        add_strut(bm, uv_layer, top_b[-1], bot[-1], 0.065, 5)
        add_strut(bm, uv_layer, top_a[-1], top_b[-1], 0.065, 5)

    # 4. 7 transverse arch ribs connecting front-to-rear across the 6 bays
    for rx in (-23.2, -16.0, -8.3, 0.0, 8.3, 16.0, 23.2):
        hd = canopy_half_depth(rx)
        pts = [(rx, (-1.0 + 2.0 * k / 10) * hd, arch_base_z(rx, (-1.0 + 2.0 * k / 10) * hd) - 0.22) for k in range(11)]
        add_swept_tube(bm, uv_layer, pts, radius=0.15, segs=5)

    # 5. 6 tall slightly-raked tensile mast pinnacles rising flush FROM each PTFE tent peak (ZERO stub poking below membrane! 17.jpg!)
    for px in PEAKS:
        z_base = canopy_z(px, 0.0) - 0.04
        z_top = canopy_z(px, 0.0) + 2.45
        tilt_x = (px / 25.0) * 0.45
        add_swept_tube(bm, uv_layer, [(px, 0.0, z_base), (px + tilt_x, -0.35, z_top)], radius=0.10, segs=6)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("EntranceCanopy")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkEntranceCanopy",
        out_path,
        "Ocean Park Main Entrance 6-peak tensile PTFE canopy & continuous triangular space-frame truss, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
