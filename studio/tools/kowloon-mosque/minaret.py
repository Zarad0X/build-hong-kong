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
# Shaft, flare in three shallow rings, balcony slab.
lathe(bm, [(0.80, -0.05), (0.80, 7.78), (0.83, 7.80), (0.83, 7.90), (0.88, 7.93), (0.98, 8.06), (1.10, 8.27), (1.22, 8.52), (1.29, 8.62), (1.32, 8.68), (1.32, 8.98), (1.27, 9.02), (0.0, 9.03)], SEG)
# Lantern: four walls with pointed openings.
w, z0, z1 = 0.66, 9.02, 10.42
o = [(0.40, 0.22), (0.40, 0.70), (0.37, 0.74), (0.385, 0.80)]
for i in range(1, 8):
    t = i / 7
    o.append((0.385 * (1 - t) ** 0.62, 0.80 + 0.40 * math.sin(t * math.pi / 2) ** 0.95))
hole = o + [(-x, z) for x, z in reversed(o[:-1])]
from mathutils import Matrix
for k in range(4):
    before = set(bm.verts)
    wall = [(-w, 0.0), (w, 0.0), (w, z1 - z0), (-w, z1 - z0)]
    plate(bm, [wall, hole[::-1]], -w, -w + 0.15)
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
square([(0.70, z1 - 0.02), (0.72, z1 + 0.06), (0.94, z1 + 0.17), (0.94, z1 + 0.27), (0.62, z1 + 0.31)])
# Neck, dome, little knob.
t0 = z1 + 0.30
lathe(bm, [(0.50, t0), (0.50, t0 + 0.10), (0.55, t0 + 0.13), (0.565, t0 + 0.27), (0.55, t0 + 0.42), (0.49, t0 + 0.58), (0.39, t0 + 0.71), (0.26, t0 + 0.80), (0.12, t0 + 0.855), (0.05, t0 + 0.875), (0.055, t0 + 0.92), (0.03, t0 + 0.965), (0.0, t0 + 0.98)], 28)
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
