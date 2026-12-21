"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-murray/cassia-tree.py -- src/landmarks/the-murray/close/cassia-tree.js
Sculpt the century-old Old and Valuable Tree (OVT LANDSD(LEASED) CW/1) Cassia javanica var. indochinensis
(節果決明 / Pink and White Shower Tree) trunk, buttress roots, and sweeping umbrella boughs in the Cotton Tree Drive
forecourt courtyard of The Murray, Hong Kong.
Reference: 香港美利酒店_The_Murray_節果決明_Cassia_Javanica,_2021.04.jpg, The_Murray_Drop_off_area_2018.jpg,
           HK_Central_Cotton_Tree_Drive_May_2020_SS2_01.jpg.
Local metres (Blender Z-up -> Three.js Y-up via write_mesh):
  Origin (0, 0, 0) at root soil bed inside the 6.5 m square podium tree well (y_world = 3.20 m).
  Trunk rises with characteristic historic lean toward SW/SE (-X, -Y in Blender -> -X, +Z in Three.js),
  branching gracefully at Z=4.8..14.5 m into an asymmetric cascading umbrella structure spanning ~13.5 m wide.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_tube(bm, pts_r, segs=10, gnarl_seed=0.0):
    """Loft a smooth organic tapered bark tube along [(Vector, radius), ...]."""
    rings = []
    n = len(pts_r)
    prev_up = Vector((0.0, 0.0, 1.0))
    for i, (pt, rad) in enumerate(pts_r):
        if i == 0:
            tan = (pts_r[1][0] - pt).normalized()
        elif i == n - 1:
            tan = (pt - pts_r[i - 1][0]).normalized()
        else:
            tan = (pts_r[i + 1][0] - pts_r[i - 1][0]).normalized()
        ref = Vector((1.0, 0.0, 0.0)) if abs(tan.z) > 0.92 else Vector((0.0, 0.0, 1.0))
        side = tan.cross(ref).normalized()
        ortho = side.cross(tan).normalized()
        # Keep frame continuous
        if i > 0 and ortho.dot(prev_up) < 0:
            ortho = -ortho
            side = -side
        prev_up = ortho
        ring = []
        for k in range(segs):
            ang = 2.0 * math.pi * k / segs
            # Subtle organic bark fluting & buttress ripple near base
            flute = 1.0 + (0.12 if i <= 2 else 0.04) * math.sin(3.0 * ang + gnarl_seed + i * 0.7)
            r = rad * flute
            co = pt + (side * math.cos(ang) + ortho * math.sin(ang)) * r
            ring.append(bm.verts.new(co))
        rings.append(ring)

    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for k in range(segs):
            kn = (k + 1) % segs
            bm.faces.new([r0[k], r0[kn], r1[kn], r1[k]])

    # Cap root & tip
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def catmull(ctrl, steps=12):
    """Sample smooth spline with radii from control tuples (x, y, z, r)."""
    pts = [ctrl[0]] + list(ctrl) + [ctrl[-1]]
    out = []
    m = len(ctrl) - 1
    for i in range(m):
        p0, p1, p2, p3 = pts[i], pts[i + 1], pts[i + 2], pts[i + 3]
        sub = max(2, steps // m)
        for s in range(sub + (1 if i == m - 1 else 0)):
            t = s / sub
            t2, t3 = t * t, t * t * t
            res = []
            for d in range(4):
                v = 0.5 * (
                    (2.0 * p1[d])
                    + (-p0[d] + p2[d]) * t
                    + (2.0 * p0[d] - 5.0 * p1[d] + 4.0 * p2[d] - p3[d]) * t2
                    + (-p0[d] + 3.0 * p1[d] - 3.0 * p2[d] + p3[d]) * t3
                )
                res.append(v)
            out.append((Vector((res[0], res[1], res[2])), max(0.035, res[3])))
    return out


def build_cassia_tree():
    bm = bmesh.new()

    # Main century-old gnarled trunk rising through the podium void (Z=0 soil -> Z=4.3 m podium rim -> Z=10.5 m fork)
    # Note: Blender -Y maps to Three.js +Z (toward Cotton Tree Drive!), Blender -X maps to Three.js -X (SW toward forecourt!)
    trunk = [
        ( 0.35,  0.20, -0.40, 0.72),
        ( 0.25,  0.12,  1.20, 0.54),
        ( 0.05,  0.00,  3.20, 0.46),
        (-0.35, -0.15,  5.20, 0.42),
        (-0.75, -0.25,  7.20, 0.36),
        (-0.95, -0.10,  9.20, 0.28),
        (-0.65,  0.25, 11.40, 0.19),
        (-0.20,  0.55, 13.60, 0.09),
    ]
    add_tube(bm, catmull(trunk, 18), segs=12, gnarl_seed=0.4)

    # 4 buttress root flares anchoring trunk into the planter soil
    for ang_deg in (20, 115, 210, 305):
        a = math.radians(ang_deg)
        ca, sa = math.cos(a), math.sin(a)
        root_pts = [
            (0.28 + ca * 0.22, 0.14 + sa * 0.22, 1.35, 0.24),
            (0.28 + ca * 0.65, 0.14 + sa * 0.65, 0.55, 0.18),
            (0.28 + ca * 1.15, 0.14 + sa * 1.15, -0.15, 0.11),
        ]
        add_tube(bm, catmull(root_pts, 6), segs=6, gnarl_seed=ang_deg * 0.1)

    # Iconic sweeping spreading Cassia javanica boughs radiating outward & slightly weeping at tips
    # (Matching murray_cassia_2021.jpg & murray_cottontree_2020_01.jpg asymmetric cascading canopy!)
    branches = [
        # 1. Dramatic SW sweeping main limb arching toward the drop-off forecourt & SE arches
        [(-0.45, -0.18, 6.20, 0.26), (-2.10, -0.55, 7.60, 0.21), (-4.20, -0.95, 8.40, 0.15),
         (-6.10, -1.15, 8.20, 0.09), (-7.20, -1.25, 7.50, 0.05)],
        # 1b. Upper SW secondary arch
        [(-2.30, -0.60, 7.70, 0.15), (-3.80,  0.35, 9.60, 0.11), (-5.50,  0.90, 10.60, 0.07),
         (-6.60,  1.20, 10.20, 0.045)],
        # 2. SE cascading limb sweeping gracefully over Cotton Tree Drive terrace
        [(-0.70, -0.22, 7.10, 0.25), (-0.40, -1.95, 8.60, 0.20), ( 0.45, -4.05, 9.40, 0.14),
         ( 1.25, -5.80, 9.10, 0.08), ( 1.85, -6.85, 8.30, 0.045)],
        # 2b. SE-SW intermediate sweeping bough
        [(-0.65, -0.20, 7.80, 0.19), (-2.25, -2.15, 9.60, 0.14), (-3.85, -4.15, 10.60, 0.09),
         (-5.05, -5.35, 10.10, 0.05)],
        # 3. NE soaring umbrella limb toward Champion Tower & NE arches
        [(-0.82, -0.15, 8.10, 0.24), ( 0.85, -0.45, 9.90, 0.18), ( 2.95, -0.85, 11.40, 0.13),
         ( 4.95, -1.10, 11.80, 0.08), ( 6.20, -1.30, 11.20, 0.045)],
        # 3b. NE-NW spreading limb toward the white facade arches
        [(-0.85,  0.00, 8.80, 0.21), ( 0.80,  1.55, 10.60, 0.16), ( 2.65,  3.15, 11.90, 0.11),
         ( 4.10,  4.25, 12.10, 0.065), ( 5.05,  4.75, 11.50, 0.04)],
        # 4. NW ascending bough arching gracefully near the SE colonnade arches
        [(-0.90,  0.05, 9.10, 0.21), (-2.15,  1.75, 10.90, 0.16), (-3.45,  3.45, 12.30, 0.11),
         (-4.35,  4.65, 12.50, 0.065), (-5.05,  5.25, 11.90, 0.04)],
        # 5. High crown central-east dome bough
        [(-0.75,  0.15, 10.40, 0.17), ( 0.65, -0.80, 12.60, 0.13), ( 2.40, -1.95, 14.10, 0.08),
         ( 3.70, -2.70, 14.30, 0.045)],
        # 6. High crown central-west dome bough
        [(-0.70,  0.22, 10.90, 0.16), (-2.15, -0.45, 13.00, 0.12), (-3.70, -1.25, 14.30, 0.075),
         (-4.75, -1.85, 14.20, 0.045)],
        # 7. High apex crown spray
        [(-0.45,  0.38, 12.10, 0.12), ( 0.25,  1.25, 14.20, 0.08), ( 1.15,  2.10, 15.20, 0.045)],
        # 8. Low east sub-branch over bridge
        [( 0.85, -0.45, 9.90, 0.14), ( 2.40, -2.25, 10.40, 0.10), ( 4.15, -3.75, 10.10, 0.06),
         ( 5.20, -4.45, 9.30, 0.04)],
    ]
    for idx, br in enumerate(branches):
        add_tube(bm, catmull(br, 10), segs=7, gnarl_seed=1.3 + idx * 0.9)

    mesh = bpy.data.meshes.new("TheMurrayCassiaTrunk")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("TheMurrayCassiaTrunk", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_cassia_tree()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0005)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"CassiaTrunk bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "theMurrayCassiaTrunk",
    out_path,
    "The Murray Hong Kong heritage Old and Valuable Cassia javanica trunk and boughs, Blender 5.2.6 LTS, 0.1 mm units.",
)
