import sys
sys.dont_write_bytecode = True

"""Hull of a double-ended Star Ferry, 35.6 x 8.57 m: round bilge amidships, fine V-shaped ends on a nearly
upright stem bar, a strong sheer, a heavy timber fender that runs out to a beak at both ends, bulwark and lower deck. Half-breadths follow the vessel at the
Tsim Sha Tsui pier in this atlas; the ends follow the photograph of Day Star of 7 April 2023.
Origin on the water line amidships. Length along Blender Y, breadth along X.
"""
import math
from pathlib import Path
import bpy
import bmesh

TOOLS_DIR = Path(__file__).resolve().parent.parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))
from export_mesh import write_mesh

HALF = [(0, 4.28), (4, 4.28), (7.9, 4.19), (10.9, 3.98), (12.95, 3.65), (14.55, 2.98), (16.01, 2.03), (17.09, 1.0), (17.8, 0.03)]
STATIONS = [0, 2, 4, 6, 7.9, 9.4, 10.9, 12, 12.95, 13.8, 14.55, 15.3, 16.01, 16.6, 17.09, 17.5, 17.8]


def half(z):
    z = abs(z)
    for (a, wa), (b, wb) in zip(HALF, HALF[1:]):
        if z <= b:
            t = (z - a) / (b - a)
            return wa + (wb - wa) * t
    return 0.03


def sheer(z):
    return 0.78 * (abs(z) / 17.8) ** 2.3


# Bands of (height, inset from the deck line, how far the end is drawn back), each smooth in itself.
BANDS = [
    [(-0.95, 1.55, 1.05), (-0.45, 0.92, 0.80), (0.10, 0.50, 0.56), (0.60, 0.24, 0.35), (1.05, 0.10, 0.16), (1.34, 0.03, 0.06)],
    [(1.34, 0.03, 0.08), (1.36, -0.17, -0.30)],
    [(1.36, -0.17, -0.30), (1.50, -0.20, -0.36), (1.62, -0.17, -0.30)],
    [(1.62, -0.17, -0.30), (1.64, 0.02, 0.0)],
    [(1.64, 0.02, 0.0), (2.00, 0.01, -0.04), (2.32, 0.0, -0.08)],
    [(2.32, 0.0, -0.08), (2.36, -0.05, -0.12), (2.40, 0.0, -0.08), (2.40, 0.10, 0.10)],
    [(2.40, 0.10, 0.10), (1.52, 0.12, 0.14)],
]


def build_hull():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bm = bmesh.new()
    zs = [-z for z in reversed(STATIONS[1:])] + STATIONS

    def point(z, y, inset, back, s):
        # Drawing the ends back below the fender gives the raked stem.
        f = 1 - back / 17.8 * (abs(z) / 17.8) ** 6
        w = max(half(z) - inset * min(1.0, half(z) / 1.6), 0.03 + max(0.0, -inset) * 0.5)
        # Under the fender the sides draw in towards the stem: a V, sharper the deeper it goes.
        if y < 1.34:
            fine = min(1.0, (1.34 - y) / 1.5) ** 0.7
            w = max(w * (1 - 0.78 * fine * max(0.0, (abs(z) - 5.0) / 12.8) ** 1.5), 0.03)
        return (s * w, z * f, y + sheer(z))

    for s in (-1, 1):
        for band in BANDS:
            rows = [[bm.verts.new(point(z, y, i, b, s)) for z in zs] for y, i, b in band]
            for a, b in zip(rows, rows[1:]):
                for j in range(len(zs) - 1):
                    q = (a[j], a[j + 1], b[j + 1], b[j])
                    bm.faces.new(q if s > 0 else tuple(reversed(q)))
    # Close both stems, band by band.
    for z in (zs[0], zs[-1]):
        for band in BANDS[:6]:
            for a, b in zip(band, band[1:]):
                q = [bm.verts.new(point(z, a[0], a[1], a[2], 1)), bm.verts.new(point(z, a[0], a[1], a[2], -1)),
                     bm.verts.new(point(z, b[0], b[1], b[2], -1)), bm.verts.new(point(z, b[0], b[1], b[2], 1))]
                bm.faces.new(q if z > 0 else tuple(reversed(q)))
    # Stem bar, almost upright, from the keel to the bulwark.
    for e in (-1, 1):
        rows = [[bm.verts.new((x, e * (17.8 - back + out), y + sheer(17.8))) for x, out in ((-0.07, -0.10), (-0.07, 0.07), (0.07, 0.07), (0.07, -0.10))]
                for y, back in ((-0.95, 1.05), (0.10, 0.56), (1.05, 0.16), (1.40, 0.02), (2.42, -0.10))]
        for a, b in zip(rows, rows[1:]):
            for j in range(4):
                n = (j + 1) % 4
                q = (a[j], a[n], b[n], b[j])
                bm.faces.new(q if e < 0 else tuple(reversed(q)))
        bm.faces.new(rows[-1] if e < 0 else tuple(reversed(rows[-1])))
    # Lower deck.
    left = [bm.verts.new(point(z, 1.55, 0.12, 0.14, -1)) for z in zs]
    right = [bm.verts.new(point(z, 1.55, 0.12, 0.14, 1)) for z in zs]
    for j in range(len(zs) - 1):
        bm.faces.new((left[j], right[j], right[j + 1], left[j + 1]))
    # Mooring bitts on both fore decks.
    for z in (-15.0, 15.0):
        for x in (-0.9, 0.9):
            for r, lo, hi in ((0.13, 1.6, 2.35), (0.19, 2.35, 2.45)):
                ring = [[bm.verts.new((x + r * math.cos(k * math.pi / 5), z + r * math.sin(k * math.pi / 5), h + sheer(z))) for k in range(10)] for h in (lo, hi)]
                for k in range(10):
                    n = (k + 1) % 10
                    bm.faces.new((ring[0][k], ring[0][n], ring[1][n], ring[1][k]))
                bm.faces.new(ring[1])
    mesh = bpy.data.meshes.new("CentralFerryVesselHull")
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    return mesh


def main():
    out = sys.argv[sys.argv.index("--") + 1]
    write_mesh(build_hull(), "makeCentralFerryVesselHull", out,
               "Original Blender 5.2.3 LTS mesh: double-ended Star Ferry hull with fender, bulwark and lower deck.")


if __name__ == "__main__":
    main()
