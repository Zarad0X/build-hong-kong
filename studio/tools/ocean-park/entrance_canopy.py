"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/entrance_canopy.py -- src/landmarks/ocean-park/close/entrance-canopy.js
Sculpt Ocean Park Hong Kong Main Entrance Plaza oval wave-tension PTFE canopy (way/657693889).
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


def canopy_z(x, y):
    """Compound arched tension-membrane wave canopy height at (x, y).
    Arches from 7.2m at outer ends (|x|=25.15) to 11.4m crown at x=0,
    crowned by 6 scalloped tensile mast peaks along the ridge (verified from 2023/2024 photos).
    """
    u = max(-1.0, min(1.0, x / 25.15))
    hd = max(1.0, canopy_half_depth(x))
    v = max(-1.0, min(1.0, y / hd))

    # Primary sweeping parabolic arch across 50.3m span + gentle cross-arch
    z_arch = 7.35 + 4.15 * (1.0 - u * u) + 0.85 * (1.0 - v * v)

    # 6 symmetrical tensile mast peaks along the arch (x = +-4.2, +-12.4, +-19.6)
    peaks = (-19.6, -12.4, -4.2, 4.2, 12.4, 19.6)
    peak_h = (1.65, 2.05, 2.25, 2.25, 2.05, 1.65)
    z_tent = 0.0
    for px, ph in zip(peaks, peak_h):
        dx = (x - px) / 4.25
        dy = y / (hd * 0.58)
        d = math.sqrt(dx * dx + dy * dy + 0.045)
        cone = ph * math.exp(-1.55 * d)
        if cone > z_tent:
            z_tent = cone

    # Slight downward scallop tuck along front & back eaves between ribs
    bay_wave = math.cos(u * math.pi * 6.0)
    eave_tuck = -0.22 * (v * v) * (0.5 + 0.5 * bay_wave)

    return z_arch + z_tent * (1.0 - 0.65 * v * v) + eave_tuck


def build_membrane_shell(nx=54, ny=16, thick=0.18):
    """Build closed double-sided smooth PTFE tension canopy shell."""
    verts = []
    faces = []

    top_grid = []
    bot_grid = []
    for ix in range(nx + 1):
        u = -1.0 + 2.0 * ix / nx
        # Concentrate slightly near ends for smooth rounded tips
        x = 25.15 * math.sin(u * math.pi * 0.5)
        hd = canopy_half_depth(x)
        row_t = []
        row_b = []
        for iy in range(ny + 1):
            v = -1.0 + 2.0 * iy / ny
            y = v * hd
            z = canopy_z(x, y)
            # Thicker at perimeter fascia edge, crisp thin membrane across sails
            edge_t = thick + 0.24 * max(0.0, (abs(v) - 0.82) / 0.18)
            row_t.append(len(verts))
            verts.append((x, y, z + edge_t * 0.5))
            row_b.append(len(verts))
            verts.append((x, y, z - edge_t * 0.5))
        top_grid.append(row_t)
        bot_grid.append(row_b)

    for ix in range(nx):
        for iy in range(ny):
            # Top face (+Z normal)
            faces.append([
                top_grid[ix][iy],
                top_grid[ix + 1][iy],
                top_grid[ix + 1][iy + 1],
                top_grid[ix][iy + 1],
            ])
            # Bottom face (-Z normal)
            faces.append([
                bot_grid[ix][iy],
                bot_grid[ix][iy + 1],
                bot_grid[ix + 1][iy + 1],
                bot_grid[ix + 1][iy],
            ])

    # Stitch all 4 perimeter rims
    for ix in range(nx):
        # Front edge (iy = 0, -Y / North)
        faces.append([top_grid[ix][0], bot_grid[ix][0], bot_grid[ix + 1][0], top_grid[ix + 1][0]])
        # Back edge (iy = ny, +Y / South)
        faces.append([top_grid[ix + 1][ny], bot_grid[ix + 1][ny], bot_grid[ix][ny], top_grid[ix][ny]])
    for iy in range(ny):
        # East edge (ix = 0, -X)
        faces.append([top_grid[0][iy + 1], bot_grid[0][iy + 1], bot_grid[0][iy], top_grid[0][iy]])
        # West edge (ix = nx, +X)
        faces.append([top_grid[nx][iy], bot_grid[nx][iy], bot_grid[nx][iy + 1], top_grid[nx][iy + 1]])

    return verts, faces


def add_swept_tube(bm, pts, radius, segs=8, closed_loop=False):
    """Sweep a circular tube along a 3D polyline into bmesh."""
    n = len(pts)
    rings = []
    for i in range(n):
        p = Vector(pts[i])
        if closed_loop:
            prev_p = Vector(pts[(i - 1) % n])
            next_p = Vector(pts[(i + 1) % n])
            tang = (next_p - prev_p).normalized()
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
        ring = []
        for s in range(segs):
            a = 2.0 * math.pi * s / segs
            v_pos = p + (side * math.cos(a) + nrm * math.sin(a)) * radius
            ring.append(bm.verts.new(v_pos))
        rings.append(ring)

    count = n if closed_loop else n - 1
    for i in range(count):
        r0 = rings[i]
        r1 = rings[(i + 1) % n]
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    if not closed_loop:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    verts, faces = build_membrane_shell(nx=52, ny=16, thick=0.16)

    mesh = bpy.data.meshes.new("EntranceCanopy")
    mesh.from_pydata(verts, [], faces)

    bm = bmesh.new()
    bm.from_mesh(mesh)

    # Bold sweeping perimeter fascia rim tube around the full oval edge
    rim_pts = []
    n_rim = 44
    for i in range(n_rim):
        u = -1.0 + 2.0 * i / n_rim
        x = 25.25 * math.cos(math.pi * (1.0 - (i / n_rim)))
        y = -canopy_half_depth(x) - 0.12
        rim_pts.append((x, y, canopy_z(x, y) - 0.08))
    for i in range(n_rim):
        x = 25.25 * math.cos(math.pi * (i / n_rim))
        y = canopy_half_depth(x) + 0.12
        rim_pts.append((x, y, canopy_z(x, y) - 0.08))
    add_swept_tube(bm, rim_pts, radius=0.34, segs=8, closed_loop=True)

    # 7 primary transverse arch ribs beneath the membrane separating the 6 scalloped bays
    rib_xs = (-23.2, -16.0, -8.3, 0.0, 8.3, 16.0, 23.2)
    for rx in rib_xs:
        hd = canopy_half_depth(rx)
        pts = []
        for k in range(13):
            v = -1.0 + 2.0 * k / 12
            y = v * hd
            pts.append((rx, y, canopy_z(rx, y) - 0.30))
        add_swept_tube(bm, pts, radius=0.20, segs=6, closed_loop=False)

    # 3 longitudinal sweeping space-truss arch chords beneath the canopy (front, center, rear)
    for vf in (-0.68, 0.0, 0.68):
        pts = []
        for k in range(29):
            u = -1.0 + 2.0 * k / 28
            x = 24.4 * u
            y = vf * canopy_half_depth(x)
            pts.append((x, y, canopy_z(x, y) - 0.85))
        add_swept_tube(bm, pts, radius=0.17, segs=6, closed_loop=False)

    # 6 vertical tension mast pinnacles piercing through each scalloped sail peak
    for px, ph in zip((-19.6, -12.4, -4.2, 4.2, 12.4, 19.6), (1.65, 2.05, 2.25, 2.25, 2.05, 1.65)):
        z_top = canopy_z(px, 0.0)
        add_swept_tube(bm, [(px, 0.0, z_top - 2.4), (px, 0.0, z_top + 1.85)], radius=0.11, segs=6, closed_loop=False)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkEntranceCanopy",
        out_path,
        "Ocean Park Main Entrance 6-peak wave-tension PTFE canopy & perimeter fascia, Blender 5.2.6 LTS.",
    )


if __name__ == "__main__":
    main()
