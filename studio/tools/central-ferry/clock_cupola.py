import sys
sys.dont_write_bytecode = True

"""Top of the clock tower at Central Pier: plain white frieze with two pairs of scrolled brackets on every
side, deep eaves with raised corner blocks and horns, a squat dome, and at each corner a small window between two scrolled cheeks. Proportions solved
from the street photograph of 2008 and checked against the harbour side of 2014.
Origin at the foot of the frieze, on the axis of the tower (height 22.3 in that solution).
"""
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix, Vector

TOOLS_DIR = Path(__file__).resolve().parent.parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))
from export_mesh import write_mesh


def box(bm, x, y, z, sx, sy, sz, turn=0.0):
    m = Matrix.Rotation(turn, 4, "Z") @ Matrix.Translation((x, y, z)) @ Matrix.Diagonal((sx, sy, sz, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=m)


def square(bm, profile, chamfer=0.42):
    """A moulding round the square tower. profile: (half width, height)."""
    def ring(a, z):
        b = a - chamfer
        return [bm.verts.new((x, y, z)) for x, y in ((a, -b), (a, b), (b, a), (-b, a), (-a, b), (-a, -b), (-b, -a), (b, -a))]
    for (a, za), (b, zb) in zip(profile, profile[1:]):
        lo, hi = ring(a, za), ring(b, zb)
        for i in range(8):
            j = (i + 1) % 8
            bm.faces.new((lo[i], lo[j], hi[j], hi[i]))


def lathe(bm, profile, segs):
    rings = [[bm.verts.new((r * math.cos(2 * math.pi * j / segs), r * math.sin(2 * math.pi * j / segs), z)) for j in range(segs)] for r, z in profile]
    for a, b in zip(rings, rings[1:]):
        for j in range(segs):
            k = (j + 1) % segs
            bm.faces.new((a[j], a[k], b[k], b[j]))


def cheek(bm, turn, side):
    """Scrolled bracket in the plane of the diagonal: a coil at the outer end, swept up into the dome."""
    outline = []
    cx, cz, r = 2.10, 2.10, 0.42
    for i in range(15):
        a = math.radians(-115 + 215 * i / 14)
        outline.append((cx + r * math.cos(a), cz + r * math.sin(a)))
    outline += [(1.80, 2.62), (1.56, 2.82), (1.30, 2.95), (1.05, 2.95), (1.05, 1.62), (1.80, 1.62)]
    rot = Matrix.Rotation(turn, 4, "Z")
    faces = []
    for y in (side * 0.36, side * 0.54):
        faces.append([bm.verts.new(rot @ Vector((x, y, z))) for x, z in outline])
    n = len(outline)
    # A fan from inside keeps the caps clean although the outline is not convex.
    for y, f in ((side * 0.36, faces[0]), (side * 0.54, faces[1])):
        c = bm.verts.new(rot @ Vector((1.50, y, 2.10)))
        for i in range(n):
            bm.faces.new((c, f[i], f[(i + 1) % n]))
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((faces[0][i], faces[0][j], faces[1][j], faces[1][i]))
    # The coil itself, a low spiral on the outer face.
    last = None
    y = side * 0.56
    for i in range(23):
        t = i / 22
        a = math.radians(-60) + t * 3.2 * math.pi
        rr = 0.35 * (1 - 0.80 * t)
        p = [Vector((cx + (rr + d) * math.cos(a), y, cz + (rr + d) * math.sin(a))) for d in (-0.035, 0.035)]
        q = [bm.verts.new(rot @ v) for v in p]
        if last:
            bm.faces.new((last[0], last[1], q[1], q[0]))
        last = q


def bracket(bm, turn, u):
    """Scrolled bracket: deep under the eaves, an S-curve down the wall, a small coil at the foot."""
    outline = [(2.03, 0.96), (2.46, 0.96), (2.47, 0.84), (2.42, 0.74), (2.30, 0.66), (2.21, 0.56), (2.17, 0.44),
               (2.20, 0.36), (2.19, 0.27), (2.12, 0.22), (2.03, 0.24)]
    rot = Matrix.Rotation(turn, 4, "Z")
    sides = [[bm.verts.new(rot @ Vector((u + d, -y, z))) for y, z in outline] for d in (-0.09, 0.09)]
    n = len(outline)
    for s in sides:
        # Fans from the wall edge follow the hollow front.
        for i in range(1, n - 1):
            bm.faces.new((s[0], s[i], s[i + 1]))
    for i in range(n - 1):
        bm.faces.new((sides[0][i], sides[0][i + 1], sides[1][i + 1], sides[1][i]))


def build():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bm = bmesh.new()
    # Frieze and thin flared eaves, 0 to 1.6.
    square(bm, [(2.04, 0.0), (2.04, 0.92)])
    square(bm, [(2.06, 0.92), (2.20, 1.00), (2.32, 1.14), (2.58, 1.24), (2.62, 1.30), (2.72, 1.48), (2.68, 1.53), (1.2, 1.60)])
    for side in range(4):
        a = side * math.pi / 2
        for u in (-1.36, -1.02, 1.02, 1.36):
            bracket(bm, a, u)
    # The eaves rise a step at the corners; each corner carries a small horn.
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        c, s = math.cos(a), math.sin(a)
        for d, w, l, z0, z1 in ((2.94, 1.24, 0.92, 1.12, 1.26), (3.00, 1.42, 1.10, 1.26, 1.52), (3.03, 1.52, 1.18, 1.52, 1.64)):
            box(bm, d, 0, (z0 + z1) / 2, l, w, z1 - z0, a)
        box(bm, 2.56, 0, 0.72, 0.30, 0.30, 0.60, a)
        horn = [(0.10, 0.0), (0.12, 0.12), (0.075, 0.26), (0.015, 0.46)]
        rings = [[bm.verts.new((c * (3.44 + 0.22 * z) + r * math.cos(j * math.pi / 3), s * (3.44 + 0.22 * z) + r * math.sin(j * math.pi / 3), 1.64 + z)) for j in range(6)] for r, z in horn]
        for p, q in zip(rings, rings[1:]):
            for j in range(6):
                n = (j + 1) % 6
                bm.faces.new((p[j], p[n], q[n], q[j]))
        for side in (-1, 1):
            cheek(bm, a, side)
        # Window between the cheeks: a dark recess under a flat hood, with a middle bar.
        box(bm, 1.72, 0, 2.02, 0.20, 0.72, 0.86, a)
        box(bm, 1.86, 0, 2.52, 0.42, 0.98, 0.12, a)
        box(bm, 1.84, 0, 2.02, 0.06, 0.05, 0.80, a)
        box(bm, 1.84, 0, 1.70, 0.10, 0.74, 0.08, a)
    # Drum and dome.
    lathe(bm, [(2.05, 1.66), (2.10, 1.74), (2.10, 1.86), (2.02, 1.92)], 32)
    lathe(bm, [(2.0 * math.cos(t) ** 0.86, 1.92 + 1.55 * math.sin(t)) for t in [i / 10 * 1.42 for i in range(11)]], 32)
    lathe(bm, [(0.42, 3.42), (0.40, 3.52), (0.28, 3.58), (0.25, 3.86), (0.31, 3.90), (0.31, 3.95), (0.0, 3.98)], 14)
    # Mast.
    lathe(bm, [(0.055, 3.95), (0.05, 5.0), (0.085, 5.02), (0.085, 5.16), (0.04, 5.18), (0.03, 6.8), (0.0, 6.82)], 8)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(32.0)]
    bmesh.ops.split_edges(bm, edges=sharp)
    # Spheres and split edges come out in an order that changes from run to run. Start every face at its
    # lowest corner, sort the faces by position and number the vertices as they are used, so the same
    # recipe always writes the same file.
    place = lambda v: tuple(round(t, 4) for t in v.co)
    loops = []
    for face in bm.faces:
        ring = list(face.verts)
        first = min(range(len(ring)), key=lambda i: place(ring[i]))
        loops.append(ring[first:] + ring[:first])
    loops.sort(key=lambda ring: [place(v) for v in ring])
    order, points, faces = {}, [], []
    for ring in loops:
        for v in ring:
            if v not in order:
                order[v] = len(points)
                points.append(tuple(v.co))
        faces.append([order[v] for v in ring])
    bm.free()
    mesh = bpy.data.meshes.new("CentralFerryClockCupola")
    mesh.from_pydata(points, [], faces)
    mesh.update()
    return mesh


def main():
    out = sys.argv[sys.argv.index("--") + 1]
    write_mesh(build(), "makeCentralFerryClockCupola", out,
               "Original Blender 5.2.3 LTS mesh: frieze, eaves, corner scrolls, dome and mast of the clock tower.")


if __name__ == "__main__":
    main()
