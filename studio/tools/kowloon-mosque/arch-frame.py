# One bay of the window arcade: a mosaic-faced plate with a pointed, shouldered opening. Fifteen of them stand side by
# side on every front, and three by three (a little smaller) on the pavilion of the roof.
# Seen on the close-ups of June 2017 and October 2019: thin piers between the openings, a small nick at the springing,
# a pointed arch, and above it a field with a narrow groove round it. Pitch 1.98 m, height 4.42 m.
import sys, math; sys.dont_write_bytecode = True
from pathlib import Path
import bpy
sys.path.insert(0, str(Path(__file__).resolve().parent))
from shapes import start, plate, bar, finish

W, H, HALF, SPRING, APEX = 1.98, 4.42, 0.87, 2.72, 3.82
FRONT, FIELD = -0.32, -0.285


def opening(grow=0.0):
    """Closed at the sill; grow pushes the edge outwards for the bevelled arris."""
    right = [(HALF, 0.0), (HALF, SPRING - 0.10), (HALF - 0.035, SPRING - 0.05), (HALF - 0.09, SPRING - 0.035), (HALF - 0.09, SPRING + 0.045), (HALF - 0.045, SPRING + 0.07)]
    for h in (0.12, 0.26, 0.40, 0.52, 0.63, 0.73, 0.82, 0.90, 0.96, 1.0):
        right.append(((HALF - 0.03) * (1 - h ** 2.4), SPRING + 0.07 + (APEX - SPRING - 0.07) * h))
    right = [(x + grow * (1 - 0.35 * i / len(right)) if x > 1e-6 else 0.0, z + (grow * i / len(right) * 1.2 if z > SPRING else 0.0)) for i, (x, z) in enumerate(right)]
    return right + [(-x, z) for x, z in reversed(right[:-1])]


bm = start()
hole = opening()
lip = opening(0.028)
# The front layer keeps the piers and the head band; the field between them lies 35 mm back.
# Piers and head band.
frame = [(-W / 2, 0.0), (-0.90, 0.0), (-0.90, H - 0.13), (0.90, H - 0.13), (0.90, 0.0), (W / 2, 0.0), (W / 2, H), (-W / 2, H)]
plate(bm, [frame], FRONT, 0.0, back=False)
# The field round the arch, down the jambs, with a groove 30 mm wide near its edge.
arch = [(-0.90, H - 0.13), (-0.90, 0.0)] + list(reversed(lip)) + [(0.90, 0.0), (0.90, H - 0.13)]
plate(bm, [arch], FIELD, FIELD + 0.03, back=False)
# Bevelled arris and reveal of the opening.
rows = []
for loop, y in ((lip, FIELD), (hole, FIELD + 0.028), (hole, 0.0)):
    rows.append([bm.verts.new((x, y, z)) for x, z in loop])
for a, b in zip(rows, rows[1:]):
    for i in range(len(a) - 1):
        bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
# Raised bead round the field over the arch.
g = [(-0.79, SPRING + 0.42), (-0.79, H - 0.24), (0.79, H - 0.24), (0.79, SPRING + 0.42)]
for a, b in zip(g, g[1:]):
    bar(bm, [a, b], 0.03, 0.02, FIELD - 0.008)
finish(bm, "kowloonMosqueArch", "arch-frame", "Kowloon Mosque, one bay of the window arcade: piers, shouldered pointed arch, field with a bead.")
