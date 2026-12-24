"""Larry Bell, "Happy Man" (Sumer #26), bronze, about 9.6 m, at the Argyle Street entrance.

Usage:
  blender -b --factory-startup --python-exit-code 1 -P studio/tools/langham-place/happy_man.py -- src/landmarks/langham-place/close/happy-man.js

The sculpture is one continuous rod of bronze that swells at every joint, so it is built as a field:
tapered capsules joined with a smooth minimum, then skinned with surface nets on a 0.098 m grid
and settled on the true surface.
Pure arithmetic on a fixed grid, so every build writes the same bytes.

Read from two dated photographs taken a quarter turn apart:
  2019-07 (front): arms, waist and hips; the right shin lies out to the right; people beside it give the height.
  2021-09-02 (from the side): both legs bend at the hip, knee and shin; each foot folds back along the
  ground from its heel: the right one to a neck, a heavy bulb and an upturned toe, the left one as a long,
  low bar with a knuckle half way, so shin and foot close a narrow triangle.
Axes: x to the right seen from the street, y towards the entrance, z up.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import math
import numpy as np
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

# Chains of (x, y, z, radius).
TORSO = [(-.20, .00, 4.55, .33), (-.12, .02, 5.10, .25), (.02, .03, 5.75, .215), (.16, .02, 6.35, .23), (.30, .00, 6.88, .29)]
LEFT_ARM = [(.30, .00, 6.88, .27), (-.16, -.02, 6.84, .285), (-.24, -.04, 7.12, .22), (.02, -.05, 7.46, .27),
            (-.26, -.04, 7.78, .215), (-.62, .00, 8.55, .19), (-.90, .02, 9.05, .20), (-.98, .02, 9.42, .175)]
HEAD = [(.30, .00, 6.88, .27), (.88, .00, 7.10, .285), (1.08, .02, 7.48, .185), (1.18, .02, 7.84, .22)]
RIGHT_ARM = [(.88, .00, 7.10, .26), (1.60, -.02, 7.22, .165), (2.26, -.04, 7.42, .185), (2.84, -.05, 7.62, .24),
             (3.02, -.06, 7.52, .20), (3.36, -.06, 7.50, .245)]
LEFT_LEG = [(-.20, .00, 4.50, .31), (-.62, .10, 4.12, .25), (-1.00, .28, 3.62, .24), (-1.18, .30, 3.26, .29), (-1.02, -.05, 2.60, .235),
            (-.80, -.62, 1.72, .25), (-.66, -.86, 1.30, .335), (-.78, -.20, 1.12, .27), (-.98, .90, .84, .27), (-1.20, 1.95, .52, .31),
            (-1.28, 2.42, .37, .37)]
LEFT_FOOT = [(-1.28, 2.42, .37, .36), (-1.16, 1.70, .29, .245), (-1.00, .95, .36, .30), (-.86, .30, .28, .24), (-.62, -1.00, .27, .25),
             (-.46, -1.95, .33, .31), (-.42, -2.36, .33, .32)]
RIGHT_LEG = [(-.20, .00, 4.50, .31), (.16, -.02, 4.16, .27), (.26, -.10, 3.72, .245), (.22, -.42, 3.05, .24), (.12, -.80, 2.36, .275),
             (.08, -.98, 1.90, .25), (.08, -1.08, 1.50, .345), (.70, -1.10, 1.22, .28), (1.70, -1.14, .92, .265), (2.80, -1.12, .66, .295),
             (3.70, -1.08, .47, .36), (4.12, -1.10, .42, .41)]
RIGHT_FOOT = [(4.12, -1.10, .41, .40), (3.92, -1.62, .30, .27), (3.72, -2.10, .40, .38), (3.46, -2.52, .52, .52), (3.08, -2.84, .40, .36),
              (2.76, -2.98, .44, .29), (2.62, -2.98, .74, .265)]
CHAINS = [TORSO, LEFT_ARM, HEAD, RIGHT_ARM, LEFT_LEG, LEFT_FOOT, RIGHT_LEG, RIGHT_FOOT]
STEP, BLEND = .098, .24

points = np.array([p for c in CHAINS for p in c])
low = points[:, :3].min(0) - .85
low[2] = -.25
size = np.ceil((points[:, :3].max(0) + .75 - low) / STEP).astype(int) + 1
gx, gy, gz = np.meshgrid(*[low[i] + STEP * np.arange(size[i]) for i in range(3)], indexing="ij")
grid = np.stack([gx, gy, gz], -1)


def swell(points):
    """The rod thickens towards a joint over its whole length; no station stands out as a ball."""
    r = [p[3] for p in points]
    return [tuple(p[:3]) + ((r[i - 1] + 2 * r[i] + r[i + 1]) / 4 if 0 < i < len(r) - 1 else r[i],) for i, p in enumerate(points)]


def smooth(points):
    """Catmull-Rom through the stations, so that the rod bends instead of breaking at each one."""
    p = [np.array(q) for q in swell(points)]
    p = [2 * p[0] - p[1]] + p + [2 * p[-1] - p[-2]]
    out = []
    for i in range(1, len(p) - 2):
        for k in range(10):
            t = k / 10
            q = .5 * (2 * p[i] + (p[i + 1] - p[i - 1]) * t + (2 * p[i - 1] - 5 * p[i] + 4 * p[i + 1] - p[i + 2]) * t * t
                      + (3 * p[i] - p[i - 1] - 3 * p[i + 1] + p[i + 2]) * t ** 3)
            out.append(q)
    return out + [p[-2]]


def chain(points, at):
    d = None
    for a, b in zip(points[:-1], points[1:]):
        ab = b[:3] - a[:3]
        t = np.clip(((at - a[:3]) @ ab) / max(float(ab @ ab), 1e-9), 0, 1)
        e = np.linalg.norm(at - a[:3] - t[..., None] * ab, axis=-1) - (a[3] + (b[3] - a[3]) * t)
        d = e if d is None else np.minimum(d, e)
    return d


def bronze(at):
    """Signed distance to the bronze, flat underneath where it rests on the paving, with a rounded lower edge."""
    total = None
    for c in CHAINS:
        d = chain(smooth(c), at)
        if total is None:
            total = d
        else:
            h = np.clip(.5 + .5 * (total - d) / BLEND, 0, 1)
            total = total * (1 - h) + d * h - BLEND * h * (1 - h)
    k = .16
    h = np.clip(.5 + .5 * (total + at[..., 2]) / k, 0, 1)
    return total * h - at[..., 2] * (1 - h) + k * h * (1 - h)


field = bronze(grid)
field[np.abs(field) < 1e-6] = 1e-6

inside = field < 0
nx, ny, nz = field.shape
corner = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
count = sum(inside[i:nx - 1 + i, j:ny - 1 + j, k:nz - 1 + k].astype(int) for i, j, k in corner)
cells = np.argwhere((count > 0) & (count < 8))
index = {tuple(c): n for n, c in enumerate(cells.tolist())}
edges = [(a, b) for a in corner for b in corner if sum(abs(p - q) for p, q in zip(a, b)) == 1 and a < b]
verts = []
for c in cells.tolist():
    total, n = [0., 0., 0.], 0
    for a, b in edges:
        pa, pb = [c[i] + a[i] for i in range(3)], [c[i] + b[i] for i in range(3)]
        fa, fb = float(field[tuple(pa)]), float(field[tuple(pb)])
        if (fa < 0) != (fb < 0):
            t = fa / (fa - fb)
            total = [total[i] + pa[i] + (pb[i] - pa[i]) * t for i in range(3)]
            n += 1
    verts.append([low[i] + STEP * total[i] / n for i in range(3)])
faces = []
for axis in range(3):
    u, v = [(1, 2), (2, 0), (0, 1)][axis]
    s = [slice(None)] * 3
    a, b = list(s), list(s)
    a[axis], b[axis] = slice(0, -1), slice(1, None)
    for p in np.argwhere(inside[tuple(a)] != inside[tuple(b)]).tolist():
        if p[u] == 0 or p[v] == 0:
            continue
        def at(du, dv):
            q = list(p)
            q[u] -= du
            q[v] -= dv
            return index[tuple(q)]
        quad = [at(1, 1), at(0, 1), at(0, 0), at(1, 0)]
        faces.append(quad if inside[tuple(p)] else quad[::-1])

# Even out the cells along the surface and settle every vertex on the true surface: crowded and stretched
# cells leave ripples that a polished bronze shows.
verts = np.array(verts)
quads = np.array(faces)
pairs = np.concatenate([quads[:, [k, (k + 1) % 4]] for k in range(4)])
pairs = np.concatenate([pairs, pairs[:, ::-1]])
degree = np.bincount(pairs[:, 0], minlength=len(verts))[:, None]
for step in range(14):
    if step < 12:
        near = np.stack([np.bincount(pairs[:, 0], weights=verts[pairs[:, 1], c], minlength=len(verts)) for c in range(3)], axis=-1) / degree
        verts = verts + .6 * (near - verts)
    slope = np.stack([(bronze(verts + e) - bronze(verts - e)) / .02 for e in np.eye(3) * .01], axis=-1)
    verts = verts - (bronze(verts) / np.maximum((slope ** 2).sum(axis=-1), .25))[:, None] * slope
verts = [tuple(round(float(x), 5) for x in v) for v in verts]

mesh = bpy.data.meshes.new("HappyMan")
mesh.from_pydata(verts, [], faces)
mesh.update()
seen = {}
for f in faces:
    for i in range(4):
        e = tuple(sorted((f[i], f[(i + 1) % 4])))
        seen[e] = seen.get(e, 0) + 1
assert all(n % 2 == 0 for n in seen.values()), "the bronze must be closed"

write_mesh(mesh, "lpHappyMan", sys.argv[sys.argv.index("--") + 1],
           "Larry Bell, Happy Man (Sumer #26), bronze about 9.6 m high, 0.1 mm units.")
print("happy man", len(verts), "vertices", len(faces), "quads", "height", max(v[2] for v in verts))
