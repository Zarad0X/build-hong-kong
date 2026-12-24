# Corner minaret with the two curved parapet ends that lean against it. Origin on the axis at the top of the main
# cornice (y = 14.30 in the model). Measured with cameras solved from the aerial views of 2003 and the street views
# of 2006 and 2026: shaft radius 0.80 m, flared balcony of 1.32 m, square lantern open on four sides, small dome at 26.0 m.
import sys, math; sys.dont_write_bytecode = True
from pathlib import Path
import bpy
sys.path.insert(0, str(Path(__file__).resolve().parent))
from shapes import start, plate, lathe, box, finish

bm = start()
SEG = 40
# Shaft, thin ring, hollow curve out to a shallow bowl with a thin rim.
lathe(bm, [(0.80, -0.05), (0.80, 7.92), (0.835, 7.94), (0.835, 8.01), (0.805, 8.03), (0.82, 8.16), (0.87, 8.30), (0.96, 8.43), (1.08, 8.53), (1.22, 8.60), (1.32, 8.63), (1.36, 8.66), (1.37, 8.72), (1.37, 8.88), (1.34, 8.94), (1.27, 8.95), (1.24, 9.02), (0.0, 9.03)], SEG)
# Lantern: four walls with pointed openings.
w, z0, z1 = 0.66, 9.02, 10.42
o = [(0.40, 0.10), (0.40, 0.78)]
for i in range(1, 11):
    t = i / 10
    o.append((0.40 * (1 - t ** 2.1), 0.78 + 0.50 * t))
hole = o + [(-x, z) for x, z in reversed(o[:-1])]
from mathutils import Matrix
for k in range(4):
    before = set(bm.verts)
    wall = [(-w, 0.0), (w, 0.0), (w, z1 - z0), (-w, z1 - z0)]
    plate(bm, [wall, hole[::-1]], -w, -w + 0.12)
    turn = Matrix.Rotation(k * math.pi / 2, 4, "Z")
    for v in set(bm.verts) - before:
        v.co = turn @ (v.co + __import__("mathutils").Vector((0, 0, z0)))
box(bm, -w + 0.1, w - 0.1, -w + 0.1, w - 0.1, z1 - 0.06, z1)
# Eave with a sloping underside.
def square(rows):
    rings = [[bm.verts.new((x * r, y * r, z)) for x, y in ((1, 1), (-1, 1), (-1, -1), (1, -1))] for r, z in rows]
    for a, b in zip(rings, rings[1:]):
        for s in range(4):
            bm.faces.new((a[s], a[(s + 1) % 4], b[(s + 1) % 4], b[s]))
    bm.faces.new(rings[-1])
# The first ring lies inside the walls, so that no daylight shows between them and the eave.
square([(w - 0.02, z1 - 0.05), (0.70, z1 - 0.045), (0.70, z1 - 0.02), (0.74, z1 + 0.05), (0.95, z1 + 0.14), (0.99, z1 + 0.15), (0.99, z1 + 0.24), (0.965, z1 + 0.25), (0.965, z1 + 0.34), (0.60, z1 + 0.40)])
# Two thirds of a ball on a low ring.
t0 = z1 + 0.38
ball = [(0.60 * math.cos(math.radians(a)), t0 + 0.32 + 0.60 * math.sin(math.radians(a))) for a in range(-22, 90, 8)]
lathe(bm, [(0.52, t0), (0.52, t0 + 0.07)] + ball + [(0.0, t0 + 0.92)], 28)
# Curved parapet ends, one along each front, in the plane of the parapet (outer face 0.75 m out from the axis).
c = [(-2.90, 1.17), (-2.45, 1.16), (-2.05, 1.19), (-1.70, 1.30), (-1.38, 1.50), (-1.13, 1.78), (-0.95, 2.12), (-0.84, 2.50), (-0.78, 2.90), (-0.60, 2.96), (-0.60, -0.05), (-2.90, -0.05)]
for k in (0, 1):
    before = set(bm.verts)
    plate(bm, [c[::-1]], -0.75, -0.55)
    if k:
        # Mirror across the diagonal: this one runs back along the other front.
        for v in set(bm.verts) - before:
            x, y, z = v.co
            v.co = (-y, -x, z)
finish(bm, "kowloonMosqueMinaret", "minaret", "Kowloon Mosque, corner minaret with balcony, lantern, small dome and two curved parapet ends.", 34)
