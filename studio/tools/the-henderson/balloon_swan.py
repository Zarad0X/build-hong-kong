"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-henderson/balloon_swan.py -- src/landmarks/the-henderson/close/balloon-swan.js
Jeff Koons, Balloon Swan (Red), third-floor lobby of The Henderson. Proportions read from photographs of
2025-05 and 2026-03: the neck and its thin beak, long balloons folded back from one knot, two round breasts,
and a tail that rises to a point. The hidden far side mirrors the visible one.
Balloons press against each other: where two overlap, both are cut back to the surface on which they are
equally inflated, so that they meet in a crease and not one inside the other.
Three.js output: metres, floor of the lobby at y = 0, facing +Z.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def curve(points, n):
    """Even points on a centripetal Catmull-Rom curve."""
    p = [Vector(q) for q in points]
    p = [p[0] * 2 - p[1]] + p + [p[-1] * 2 - p[-2]]
    fine = []
    for i in range(1, len(p) - 2):
        a, b, c, d = p[i - 1:i + 3]
        t0 = 0.0
        t1 = t0 + (b - a).length ** 0.5
        t2 = t1 + (c - b).length ** 0.5
        t3 = t2 + (d - c).length ** 0.5
        for k in range(40):
            t = t1 + (t2 - t1) * k / 40
            a1 = a * ((t1 - t) / (t1 - t0)) + b * ((t - t0) / (t1 - t0))
            a2 = b * ((t2 - t) / (t2 - t1)) + c * ((t - t1) / (t2 - t1))
            a3 = c * ((t3 - t) / (t3 - t2)) + d * ((t - t2) / (t3 - t2))
            b1 = a1 * ((t2 - t) / (t2 - t0)) + a2 * ((t - t0) / (t2 - t0))
            b2 = a2 * ((t3 - t) / (t3 - t1)) + a3 * ((t - t1) / (t3 - t1))
            fine.append(b1 * ((t2 - t) / (t2 - t1)) + b2 * ((t - t1) / (t2 - t1)))
    fine.append(p[-2].copy())
    run = [0.0]
    for a, b in zip(fine, fine[1:]):
        run.append(run[-1] + (b - a).length)
    out, j = [], 0
    for i in range(n + 1):
        want = run[-1] * i / n
        while j < len(run) - 2 and run[j + 1] < want:
            j += 1
        f = (want - run[j]) / ((run[j + 1] - run[j]) or 1)
        out.append(fine[j].lerp(fine[j + 1], min(1, max(0, f))))
    return out


class Balloon:
    """Points, radius, how open each end is (0 a knot), and the share of its length over which it swells."""

    def __init__(self, points, radius, a=0.2, b=0.2, swell=0.24, seg=26, ring=20):
        self.path, self.radius, self.seg, self.ring = curve(points, seg), radius, seg, ring

        def end(d, low):
            return 1.0 if d >= swell else low + (1 - low) * math.sqrt(1 - (1 - d / swell) ** 2)
        self.size = [radius * min(end(i / seg, a), end(1 - i / seg, b)) for i in range(seg + 1)]

    def depth(self, p):
        """Distance from the centre line over the radius there: below 1 inside."""
        best = 9.0
        for (u, v, ru, rv) in zip(self.path, self.path[1:], self.size, self.size[1:]):
            e = v - u
            t = min(1, max(0, (p - u).dot(e) / e.length_squared))
            best = min(best, (p - u - e * t).length / (ru + (rv - ru) * t))
        return best


# x, y up, z towards the garden; everything is tied at the knot under the neck.
parts = [
    Balloon([(0, 1.58, .60), (0, 2.05, .36), (0, 2.65, .08), (0, 3.25, -.10), (0, 3.78, -.07), (0, 4.12, .12), (0, 4.30, .36)],
            .335, .35, .3, .14, 36),
    Balloon([(0, 4.24, .30), (0, 4.46, .52), (0, 4.70, .72)], .062, .6, .75, .12, 10, 10),
    Balloon([(0, 2.30, -.62), (0, 2.02, -.36), (0, 1.74, .02)], .21, .25, .4, .36, 18),
]
for x in (-1, 1):
    parts += [
        Balloon([(x * .06, 1.52, .56), (x * .36, 1.62, .15), (x * .50, 1.58, -.45), (x * .38, 1.44, -.95), (x * .06, 1.25, -1.24)], .35, .22, .22, .28, 28),
        Balloon([(x * .08, 1.44, .56), (x * .56, 1.18, .2), (x * .78, 1.0, -.4), (x * .58, .96, -.98), (x * .1, 1.12, -1.28)], .41, .22, .22, .28, 28),
        Balloon([(x * .06, 1.38, .60), (x * .42, 1.02, .42), (x * .50, .84, -.02), (x * .30, .82, -.55)], .37, .2, .12, .36),
        Balloon([(x * .05, 1.42, .60), (x * .38, 1.40, .86), (x * .42, 1.05, 1.06), (x * .26, .86, .86)], .39, .2, .2, .38, 22),
        Balloon([(x * .04, 1.58, .62), (x * .26, 1.78, .80), (x * .30, 1.62, 1.04)], .25, .28, .2, .4, 18),
        Balloon([(x * .1, 1.3, -1.12), (x * .30, 1.74, -1.04), (x * .15, 2.22, -.74), (0, 2.46, -.60)], .235, .32, .14, .34, 24),
    ]

bm = bmesh.new()
for part in parts:
    others = [o for o in parts if o is not part]
    side = None
    rows = []
    for i, c in enumerate(part.path):
        tangent = (part.path[min(i + 1, part.seg)] - part.path[max(i - 1, 0)]).normalized()
        if side is None:
            side = tangent.cross(Vector((0.31, 0.2, 0.93))).normalized()
        side = (side - tangent * side.dot(tangent)).normalized()
        across = tangent.cross(side)
        row = []
        for j in range(part.ring):
            q = j / part.ring * math.tau
            out = side * math.cos(q) + across * math.sin(q)
            lo, hi = 0.12, 1.0
            if any(o.depth(c + out * part.size[i]) < 1.0 for o in others):
                for _ in range(12):
                    mid = (lo + hi) / 2
                    p = c + out * (part.size[i] * mid)
                    if all(o.depth(p) >= mid - 0.02 for o in others):
                        lo = mid
                    else:
                        hi = mid
                hi = lo
            p = c + out * (part.size[i] * hi)
            row.append(bm.verts.new((p.x, -p.z, max(p.y, 0.462))))
        rows.append(row)
    n = part.ring
    for r0, r1 in zip(rows, rows[1:]):
        for j in range(n):
            bm.faces.new((r0[j], r0[(j + 1) % n], r1[(j + 1) % n], r1[j]))
    for row in (rows[0], rows[-1]):
        centre = bm.verts.new(sum((v.co for v in row), Vector()) / n)
        for j in range(n):
            bm.faces.new((centre, row[j], row[(j + 1) % n]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HendersonBalloonSwan")
bm.to_mesh(mesh)
bm.free()
write_mesh(mesh, "hendersonBalloonSwan", sys.argv[sys.argv.index("--") + 1],
           "Jeff Koons, Balloon Swan (Red), in the third-floor lobby of The Henderson (Blender 5.2, 0.1 mm units).")
