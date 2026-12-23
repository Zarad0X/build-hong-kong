"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-center/bronze_bulls.py -- src/landmarks/the-center/close/bronze-bulls.js
Original reconstruction of Samues Leung's pair of cast-bronze water buffalo in the pool of The Center's
Queen's Road Central plaza (中環中心). Proportions follow the side views in
File:HK Central The Center square pool May-2013.JPG and
File:HK Central The Center 中環中心 square pool n OX sculpture Sep-2014.JPG:
- heavy barrel bodies with a high hump over the shoulders, a deep chest and brisket, a broad rump;
- thick necks carrying low, broad heads, and wide crescent horns sweeping out, back and up;
- short, thick legs with knees and hocks; the front buffalo lifts its near foreleg mid-stride.
The bodies are metaballs (smooth unions of ellipsoids and capsules), converted to a mesh and decimated;
horns, ears and tails are lofted tubes. Surface texture (hammer marks, patina, rubbed highlights) is
painted by the material in close/ground-floor.js, not modelled.
Three.js output: origin on the top of the plinth, the buffalo face +Z, about 2.4 m nose to rump each.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector, Quaternion

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

# A lone metaball ellipsoid of radius 1 has semi-axes 0.555 x size (measured in Blender 5.2).
K = 0.555


def bl(p):
    """Three.js (x right, y up, z forward) -> Blender (x, -z, y)."""
    return Vector((p[0], -p[2], p[1]))


class Buffalo:
    def __init__(self, x, z, yaw_deg):
        self.x, self.z = x, z
        self.yaw = math.radians(yaw_deg)
        self.mb = bpy.data.metaballs.new("buffalo")
        self.mb.resolution = 0.024
        self.mb.render_resolution = 0.024
        self.mb.threshold = 0.6
        self.tubes = []

    def w(self, lx, ly, lz):
        c, s = math.cos(self.yaw), math.sin(self.yaw)
        return (self.x + lx * c + lz * s, ly, self.z - lx * s + lz * c)

    def ell(self, p, a, tilt=0.0, turn=0.0, stiff=2.0):
        """Ellipsoid with semi-axes a=(x, y, z) in local metres, pitched by tilt (nose down +) and turned by turn."""
        e = self.mb.elements.new()
        e.type = 'ELLIPSOID'
        e.co = bl(self.w(*p))
        e.radius = 1.0
        e.size_x, e.size_y, e.size_z = a[0] / K, a[2] / K, a[1] / K
        e.stiffness = stiff
        q = Quaternion((0, 0, 1), -(self.yaw + turn)) @ Quaternion((1, 0, 0), -tilt)
        e.rotation = q

    def cap(self, p0, p1, r, stiff=2.0):
        """Capsule from p0 to p1 (local), surface radius r."""
        a, b = bl(self.w(*p0)), bl(self.w(*p1))
        d = b - a
        e = self.mb.elements.new()
        e.type = 'CAPSULE'
        e.co = (a + b) * 0.5
        e.radius = r / 0.57
        e.size_x = max(d.length * 0.5 - r * 0.25, 0.001)
        e.stiffness = stiff
        e.rotation = Vector((1, 0, 0)).rotation_difference(d.normalized())

    def tube(self, pts, radii, segs=10):
        self.tubes.append(([Vector(bl(self.w(*p))) for p in pts], radii, segs))

    def leg(self, hip, knee, ankle, hoof, r):
        self.cap(hip, knee, r[0])
        self.cap(knee, ankle, r[1])
        self.cap(ankle, hoof, r[2])
        self.ell((hoof[0], hoof[1] + 0.01, hoof[2] + 0.03), (0.055, 0.04, 0.07), stiff=2.0)


def body(b, front_lift=False, head_drop=0.0, head_turn=0.0):
    # Barrel: rump, flank, chest, and the hump over the withers (blending adds about a tenth).
    b.ell((0, 1.05, -0.68), (0.36, 0.36, 0.34))
    b.ell((0, 1.18, -0.84), (0.26, 0.18, 0.22))            # pin bones / tail head
    b.ell((0, 0.98, -0.18), (0.42, 0.40, 0.48))
    b.ell((0, 1.00, 0.32), (0.40, 0.44, 0.38))
    b.ell((0, 1.32, 0.32), (0.26, 0.20, 0.36), tilt=-0.15)  # hump
    b.ell((0, 1.24, -0.25), (0.30, 0.16, 0.55))             # back line
    b.ell((0, 0.74, 0.56), (0.17, 0.20, 0.18))              # brisket
    b.ell((0, 0.76, -0.10), (0.30, 0.16, 0.40))             # belly
    # Shoulders and thighs bulge out of the barrel.
    for side in (-1, 1):
        b.ell((side * 0.24, 0.94, 0.44), (0.14, 0.30, 0.22))
        b.ell((side * 0.23, 0.90, -0.72), (0.16, 0.32, 0.26))
    # Neck and head: low, long-faced, slightly turned.
    hd, ht = head_drop, head_turn
    b.ell((ht * 0.2, 1.12 - hd * 0.4, 0.80), (0.23, 0.28, 0.28), tilt=0.5)
    b.ell((ht * 0.48, 0.98 - hd, 1.17), (0.15, 0.16, 0.32), tilt=0.95, turn=ht, stiff=2.2)
    b.ell((ht * 0.55, 0.82 - hd, 1.33), (0.13, 0.095, 0.12), tilt=1.0, turn=ht, stiff=2.2)    # muzzle, broad and flat
    b.ell((ht * 0.4, 1.19 - hd, 1.06), (0.15, 0.10, 0.11), turn=ht, stiff=2.6)              # poll
    b.ell((ht * 0.1, 0.84 - hd * 0.5, 0.74), (0.10, 0.16, 0.16), tilt=0.3)                 # dewlap
    # Legs: front pair under the shoulders, hind pair under the thighs.
    fl = 0.16 if front_lift else 0.0
    fr, hr = (0.11, 0.062, 0.05), (0.12, 0.062, 0.05)
    b.leg((-0.24, 0.85, 0.46), (-0.25, 0.48, 0.52), (-0.25, 0.18, 0.54), (-0.25, 0.04, 0.56), fr)
    if front_lift:
        # Near foreleg lifted: knee forward and up, cannon folded back, hoof clear of the plinth.
        b.leg((0.24, 0.85, 0.44), (0.25, 0.60, 0.70), (0.25, 0.40, 0.60), (0.25, 0.30, 0.52), fr)
    else:
        b.leg((0.24, 0.85, 0.42), (0.25, 0.48, 0.38), (0.25, 0.18, 0.34), (0.25, 0.04, 0.32), fr)
    b.leg((-0.23, 0.82, -0.76), (-0.24, 0.48, -0.92), (-0.24, 0.22, -0.84), (-0.24, 0.04, -0.82), hr)
    b.leg((0.23, 0.82, -0.70), (0.24, 0.48, -0.74 - fl), (0.24, 0.22, -0.64 - fl), (0.24, 0.04, -0.62 - fl), hr)
    # Crescent horns: out from the poll, back, then up and in at the tips.
    for side in (-1, 1):
        hx, hy, hz = ht * 0.4 + side * 0.12, 1.22 - hd, 1.06
        pts, radii = [], []
        for i in range(14):
            t = i / 13
            ang = t * math.pi
            out = 0.06 + 0.40 * math.sin(ang * 0.8)
            back = -0.58 * (1 - math.cos(ang * 0.85)) * 0.6
            up = 0.02 + 0.38 * t ** 1.6
            pts.append((hx + side * out, hy + up, hz + back))
            radii.append(0.105 * (1 - t) ** 0.8 + 0.008)
        b.tube(pts, radii, 12)
        # Ear, below and behind the horn base.
        b.tube([(hx + side * 0.04, hy - 0.09, hz - 0.03), (hx + side * 0.17, hy - 0.14, hz - 0.06),
                (hx + side * 0.26, hy - 0.16, hz - 0.09)], [0.04, 0.05, 0.01], 8)
    # Tail hanging from the tail head to the hocks, with a switch.
    tail = [(0.0, 1.18, -0.98), (0.02, 1.06, -1.07), (0.04, 0.82, -1.09), (0.05, 0.56, -1.06), (0.05, 0.38, -1.03), (0.05, 0.28, -1.01)]
    b.tube(tail, [0.045, 0.035, 0.028, 0.026, 0.04, 0.01], 8)


def loft(bm, pts, radii, segs):
    rings = []
    for i, p in enumerate(pts):
        t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        ref = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
        u = t.cross(ref).normalized()
        v = u.cross(t).normalized()
        rings.append([bm.verts.new(p + (u * math.cos(2 * math.pi * k / segs) + v * math.sin(2 * math.pi * k / segs)) * radii[i])
                      for k in range(segs)])
    for a, c in zip(rings, rings[1:]):
        for k in range(segs):
            bm.faces.new((a[k], a[(k + 1) % segs], c[(k + 1) % segs], c[k]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def build(b):
    ob = bpy.data.objects.new("b", b.mb)
    bpy.context.collection.objects.link(ob)
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    bm = bmesh.new()
    bm.from_mesh(me)
    for pts, radii, segs in b.tubes:
        loft(bm, pts, radii, segs)
    bm.to_mesh(me)
    bm.free()
    bpy.data.objects.remove(ob)
    return me


front = Buffalo(0.42, 1.20, -6.0)
body(front, front_lift=True, head_drop=0.06, head_turn=-0.25)
rear = Buffalo(-0.42, -1.15, 8.0)
body(rear, head_drop=0.0, head_turn=0.15)

meshes = [build(front), build(rear)]
bm = bmesh.new()
for me in meshes:
    bm.from_mesh(me)
merged = bpy.data.meshes.new("TheCenterBronzeBulls")
bm.to_mesh(merged)
bm.free()
obj = bpy.data.objects.new("TheCenterBronzeBulls", merged)
bpy.context.collection.objects.link(obj)
dec = obj.modifiers.new("decimate", 'DECIMATE')
target = 12000
dg = bpy.context.evaluated_depsgraph_get()
tris = sum(len(p.vertices) - 2 for p in merged.polygons)
dec.ratio = min(1.0, target / max(tris, 1))
dg.update()
final = bpy.data.meshes.new_from_object(obj.evaluated_get(dg))

write_mesh(
    final,
    "theCenterBronzeBulls",
    sys.argv[sys.argv.index("--") + 1],
    "Original Blender reconstruction of Samues Leung's bronze water buffalo pair at The Center (0.1 mm units).",
)
