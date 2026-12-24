"""Small helpers shared by the Kowloon Mosque recipes: flat outlines with holes, lathes, bars, one export."""
import sys; sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector
from mathutils.geometry import tessellate_polygon

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh


def start():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    return bmesh.new()


def plate(bm, loops, y0, y1, back=True):
    """A flat sheet in the x-z plane. loops: outline first, then holes; front at y0 (towards -Y), back at y1."""
    flat = [p for loop in loops for p in loop]
    front = [bm.verts.new((x, y0, z)) for x, z in flat]
    rear = [bm.verts.new((x, y1, z)) for x, z in flat]
    for a, b, c in tessellate_polygon([[Vector((x, z, 0)) for x, z in loop] for loop in loops]):
        bm.faces.new((front[a], front[b], front[c]))
        if back:
            bm.faces.new((rear[c], rear[b], rear[a]))
    k = 0
    for loop in loops:
        n = len(loop)
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((front[k + i], rear[k + i], rear[k + j], front[k + j]))
        k += n


def lathe(bm, profile, seg):
    rings = [[bm.verts.new((r * math.cos(2 * math.pi * s / seg), r * math.sin(2 * math.pi * s / seg), z)) for s in range(seg)] for r, z in profile]
    for a, b in zip(rings, rings[1:]):
        for s in range(seg):
            t = (s + 1) % seg
            bm.faces.new((a[s], a[t], b[t], b[s]))
    return rings


def box(bm, x0, x1, y0, y1, z0, z1):
    v = [bm.verts.new((x, y, z)) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    for f in ((0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)):
        bm.faces.new([v[i] for i in f])


def bar(bm, pts, w, d, y=0.0):
    """A flat bar of width w and depth d bent along points in the x-z plane."""
    rows = []
    for i, (x, z) in enumerate(pts):
        a, b = pts[max(0, i - 1)], pts[min(len(pts) - 1, i + 1)]
        l = math.hypot(b[0] - a[0], b[1] - a[1])
        nx, nz = -(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2
        rows.append([bm.verts.new(p) for p in ((x + nx, y - d / 2, z + nz), (x - nx, y - d / 2, z - nz), (x - nx, y + d / 2, z - nz), (x + nx, y + d / 2, z + nz))])
    for a, b in zip(rows, rows[1:]):
        for k in range(4):
            bm.faces.new((a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k]))
    bm.faces.new(rows[0][::-1])
    bm.faces.new(rows[-1])


def finish(bm, factory, name, comment, sharp=32.0):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.edges.ensure_lookup_table()
    edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(sharp)]
    if edges:
        bmesh.ops.split_edges(bm, edges=edges)
    mesh = bpy.data.meshes.new(factory)
    bm.to_mesh(mesh)
    bm.free()
    out = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else f"shots/kowloon-mosque/{name}.js"
    write_mesh(mesh, factory, out, comment)
