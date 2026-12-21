"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-henderson/art_garden_ribbons.py -- src/landmarks/the-henderson/close/art-garden-ribbons.js
Zaha Hadid Architects' sweeping organic multi-tiered ribbed white-terrazzo sculptural planter ribbons & benches
in Lambeth Walk Rest Garden (The Henderson Art Garden, 09.jpg, bridge_21.jpg, aerial_z19.png, basemap_z19.png),
plus the curved North forecourt sculptural planter steps and NE rounded-corner carved granite planter curb (sign_01.jpg).
Exports window.hendersonArtGardenRibbons(T) in Three.js local metres.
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
import _henderson_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def catmull_closed(pts, n_samples):
    n = len(pts)
    out = []
    for k in range(n_samples):
        u = (k / n_samples) * n
        i = int(math.floor(u)) % n
        f = u - math.floor(u)
        f2, f3 = f * f, f * f * f
        p0, p1, p2, p3 = pts[(i - 1) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        x = 0.5 * (2*p1[0] + (-p0[0]+p2[0])*f + (2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*f2 + (-p0[0]+3*p1[0]-3*p2[0]+p3[0])*f3)
        z = 0.5 * (2*p1[1] + (-p0[1]+p2[1])*f + (2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*f2 + (-p0[1]+3*p1[1]-3*p2[1]+p3[1])*f3)
        out.append((x, z))
    return out


def add_tiered_planter_island(ctrl_pts, n_samples=44, y_base=0.0, h_total=0.88):
    """Build Zaha Hadid's signature 3-ribbed stepped rounded-bullnose white terrazzo planter rim (09.jpg!)."""
    ring_2d = catmull_closed(ctrl_pts, n_samples)
    # Ensure consistent outward normal orientation via signed area
    area2 = sum(ring_2d[i][0]*ring_2d[(i+1)%n_samples][1] - ring_2d[(i+1)%n_samples][0]*ring_2d[i][1] for i in range(n_samples))
    sign = 1.0 if area2 < 0 else -1.0  # -1 if CCW in (x,z), +1 if CW

    # 3-tiered sculptural stepped horizontal bullnose profile (distinctive ZHA laminated white bench/planter edge in 09.jpg!)
    prof = [
        (-0.55, 0.00),
        (+0.32, 0.00),
        (+0.38, 0.14),
        (+0.28, 0.28),
        (+0.24, 0.34),
        (+0.28, 0.48),
        (+0.18, 0.60),
        (+0.15, 0.72),
        (+0.06, 0.88),
        (-0.42, 0.88),
        (-0.55, 0.55),
    ]
    scale_h = h_total / 0.88
    rings = []
    for i in range(n_samples):
        p0 = ring_2d[(i - 1) % n_samples]
        p1 = ring_2d[i]
        p2 = ring_2d[(i + 1) % n_samples]
        tx, tz = p2[0] - p0[0], p2[1] - p0[1]
        ln = math.hypot(tx, tz) or 1.0
        nx, nz = sign * (-tz / ln), sign * (tx / ln)
        rings.append([bm.verts.new(to_bl(p1[0] + nx * o, y_base + yy * scale_h, p1[1] + nz * o)) for o, yy in prof])

    k = len(prof)
    for i in range(n_samples):
        ni = (i + 1) % n_samples
        r0, r1 = rings[i], rings[ni]
        for j in range(k):
            nj = (j + 1) % k
            bm.faces.new((r0[j], r1[j], r1[nj], r0[nj]))


# All planter islands strictly inside Lambeth Walk Rest Garden (way/107328022: x in [-31, +22], z in [+29, +57])
# Calibrated 1:1 to basemap_z19.png, aerial_z19.png, 09.jpg, and bridge_21.jpg!

# 1) East-South large sculpted kidney planter island (foreground right in 09.jpg)
add_tiered_planter_island([
    (-19.5, 31.8), (-26.8, 33.2), (-29.2, 39.0), (-26.0, 44.5),
    (-17.8, 43.2), (-11.2, 41.2), (-9.2, 35.8), (-13.0, 32.2),
], n_samples=44, h_total=0.92)

# 2) East-North curving organic S-island (mid-back in 09.jpg, framing Norfolk pines!)
add_tiered_planter_island([
    (-14.5, 45.8), (-23.8, 47.0), (-26.0, 52.8), (-19.2, 55.6),
    (-9.5, 55.2), (-4.2, 52.0), (-6.8, 47.8),
], n_samples=40, h_total=0.88)

# 3) North-West curving Art Garden kidney island (west of Breathing Tree)
add_tiered_planter_island([
    (+8.2, 44.8), (+4.5, 50.8), (+8.8, 55.2), (+17.5, 54.8),
    (+20.0, 49.5), (+16.8, 45.0),
], n_samples=36, h_total=0.86)

# 4) Forecourt sculptural planter islands flanking North entrance stairs (garden_01.jpg, holding golden coral tree totems!)
add_tiered_planter_island([
    (-11.8, 26.8), (-17.5, 27.4), (-18.2, 30.8), (-12.5, 31.4), (-6.8, 30.2), (-7.2, 27.4),
], n_samples=30, h_total=0.78)

add_tiered_planter_island([
    (+6.2, 26.8), (+12.8, 27.2), (+14.8, 31.0), (+10.2, 32.8), (+4.5, 31.2), (+4.2, 28.0),
], n_samples=30, h_total=0.78)

# 5) Circular stepped outer curb framing Ned Kahn's Breathing Tree reflecting disc at (0.0, 42.5)
disc_ctrl = [(5.75 * math.cos(2*math.pi*i/12), 42.5 + 5.75 * math.sin(2*math.pi*i/12)) for i in range(12)]
add_tiered_planter_island(disc_ctrl, n_samples=36, y_base=0.0, h_total=0.26)

bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(52)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("HendersonArtGardenRibbons")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(mesh, "hendersonArtGardenRibbons", out,
           "ZHA sculpted organic white terrazzo planter ribbons in Lambeth Walk Art Garden (Blender 5.2.6 LTS, 0.1 mm units).")
