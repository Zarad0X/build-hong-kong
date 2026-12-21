"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cheung-chau/dragon-ridge.py -- src/landmarks/cheung-chau/close/dragon-ridge.js
Sculpt the twin confronting Shiwan ceramic dragons atop Yuk Hui Temple (Pak Tai Temple), Cheung Chau.
Local metres: X along roof ridge (-3.5..+3.5), -Y front (+Z in Three.js), Z up from ridge base.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_tube(bm, pts, radii, segs=10, cap_start=True, cap_end=True, dorsal_scale=0.0):
    rings = []
    n = len(pts)
    prev_t = None
    prev_n = Vector((0.0, 1.0, 0.0))
    for i, (p, r) in enumerate(zip(pts, radii)):
        if i == 0:
            t = (pts[1] - pts[0]).normalized()
        elif i == n - 1:
            t = (pts[-1] - pts[-2]).normalized()
        else:
            t = (pts[i + 1] - pts[i - 1]).normalized()
        if prev_t is None:
            ref = Vector((0.0, 1.0, 0.0)) if abs(t.y) < 0.85 else Vector((0.0, 0.0, 1.0))
            side = t.cross(ref).normalized()
        else:
            side = prev_n - t * prev_n.dot(t)
            if side.length < 1e-4:
                side = t.cross(Vector((0.0, 1.0, 0.0))).normalized()
            else:
                side.normalize()
        up = side.cross(t).normalized()
        prev_t = t
        prev_n = side
        ring = []
        for j in range(segs):
            ang = 2.0 * math.pi * j / segs
            ca, sa = math.cos(ang), math.sin(ang)
            rx = r * (0.88 if abs(ca) > 0.5 else 1.0)
            rz = r
            # Subtle raised dorsal spine crest on top of dragon body
            crest = 0.0
            if dorsal_scale > 0.0 and sa > 0.72:
                wave = 0.5 + 0.5 * math.sin(i * 1.9)
                crest = dorsal_scale * r * ((sa - 0.72) / 0.28) * (0.55 + 0.65 * wave)
            v = p + side * (ca * rx) + up * (sa * rz + crest)
            ring.append(bm.verts.new(v))
        rings.append(ring)
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    if cap_start:
        bm.faces.new(list(reversed(rings[0])))
    if cap_end:
        bm.faces.new(rings[-1])


def add_ellipsoid(bm, center, scale_xyz, rot_euler=(0.0, 0.0, 0.0), u_segs=8, v_segs=6):
    mat = Matrix.Translation(Vector(center)) @ Euler(rot_euler).to_matrix().to_4x4() @ Matrix.Diagonal((scale_xyz[0], scale_xyz[1], scale_xyz[2], 1.0))
    top = bm.verts.new(mat @ Vector((0.0, 0.0, 1.0)))
    bot = bm.verts.new(mat @ Vector((0.0, 0.0, -1.0)))
    rings = []
    for j in range(1, v_segs):
        phi = math.pi * j / v_segs
        sp, cp = math.sin(phi), math.cos(phi)
        ring = []
        for i in range(u_segs):
            th = 2.0 * math.pi * i / u_segs
            ring.append(bm.verts.new(mat @ Vector((sp * math.cos(th), sp * math.sin(th), cp))))
        rings.append(ring)
    for i in range(u_segs):
        inext = (i + 1) % u_segs
        bm.faces.new((top, rings[0][i], rings[0][inext]))
        bm.faces.new((bot, rings[-1][inext], rings[-1][i]))
    for r in range(len(rings) - 1):
        for i in range(u_segs):
            inext = (i + 1) % u_segs
            bm.faces.new((rings[r][i], rings[r + 1][i], rings[r + 1][inext], rings[r][inext]))


def build_one_dragon(bm, side_sign):
    """Build one Shiwan ceramic dragon on side_sign (-1 = left, +1 = right), facing center pearl."""
    s = float(side_sign)

    # Sinuous S-curved body from roaring neck near pearl (|x|=0.95) out to coiled tail (|x|=3.38)
    body_pts = []
    body_r = []
    steps = 26
    for i in range(steps):
        t = i / (steps - 1)  # 0 = neck/head base, 1 = tail tip
        x = s * (0.98 + t * 2.38)
        # Dramatic double-arch Cantonese Shiwan dragon wave (matches Yuk Hui Temple photos)
        z = (
            0.96 * (1.0 - t)
            + 0.34 * t
            + 0.32 * math.sin(t * math.pi * 2.15 + 0.25)
            + 0.36 * (t ** 3) * math.sin(t * math.pi * 1.4)
        )
        if t > 0.80:
            # Upturned flicked tail plume
            u = (t - 0.80) / 0.20
            x -= s * 0.14 * math.sin(u * math.pi)
            z += 0.36 * (u ** 1.35)
        y = 0.09 * math.sin(t * math.pi * 2.0) * s
        # Body radius: muscular chest/neck, full mid-body, tapering cleanly to tail
        r = 0.145 * (1.0 - 0.72 * (t ** 1.15)) * (1.0 + 0.14 * math.sin(t * math.pi))
        body_pts.append(Vector((x, y, z)))
        body_r.append(max(0.032, r))
    add_tube(bm, body_pts, body_r, segs=10, dorsal_scale=0.68)

    # Sculpted dragon head facing inward (-s along X) toward the central flaming pearl
    hx, hy, hz = s * 0.90, -0.02, 1.04
    # Cranium & cheek bosses
    add_ellipsoid(bm, (hx, hy, hz + 0.06), (0.20, 0.15, 0.14), (0.0, s * 0.18, 0.0), 10, 7)
    # Upper snout / muzzle projecting inward toward pearl
    snout_pts = [
        Vector((hx - s * 0.05, hy, hz + 0.08)),
        Vector((hx - s * 0.24, hy, hz + 0.11)),
        Vector((hx - s * 0.38, hy, hz + 0.14)),
    ]
    add_tube(bm, snout_pts, [0.115, 0.095, 0.062], segs=8)
    # Lower gaping jaw angled downward
    jaw_pts = [
        Vector((hx - s * 0.04, hy, hz - 0.04)),
        Vector((hx - s * 0.22, hy, hz - 0.12)),
        Vector((hx - s * 0.34, hy, hz - 0.14)),
    ]
    add_tube(bm, jaw_pts, [0.085, 0.068, 0.042], segs=8)
    # Prominent brow ridges & eyes
    for ey in (-0.115, 0.115):
        add_ellipsoid(bm, (hx - s * 0.08, hy + ey, hz + 0.145), (0.055, 0.048, 0.048), (0, 0, 0), 7, 5)
    # Sweeping antler horns curving backward & upward
    for ey in (-0.09, 0.09):
        horn_pts = [
            Vector((hx + s * 0.06, hy + ey, hz + 0.15)),
            Vector((hx + s * 0.24, hy + ey * 1.45, hz + 0.30)),
            Vector((hx + s * 0.42, hy + ey * 1.75, hz + 0.44)),
        ]
        add_tube(bm, horn_pts, [0.042, 0.030, 0.015], segs=6)
        # Branch tine on antler
        tine_pts = [
            Vector((hx + s * 0.22, hy + ey * 1.40, hz + 0.28)),
            Vector((hx + s * 0.26, hy + ey * 1.65, hz + 0.45)),
        ]
        add_tube(bm, tine_pts, [0.024, 0.012], segs=6)
    # Mane ruff flares behind cheeks
    for m_idx in range(4):
        ang = -0.55 + m_idx * 0.36
        mane_pts = [
            Vector((hx + s * 0.10, hy + math.sin(ang) * 0.12, hz + math.cos(ang) * 0.10)),
            Vector((hx + s * 0.34, hy + math.sin(ang) * 0.22, hz + math.cos(ang) * 0.18 + 0.06)),
        ]
        add_tube(bm, mane_pts, [0.046, 0.018], segs=6)

    # Front & rear sculpted legs gripping the scrolling Shiwan cloud ridge
    for leg_x, foot_x, foot_y in [(1.46, 1.18, -0.14), (2.42, 2.28, -0.12)]:
        leg_pts = [
            Vector((s * leg_x, 0.0, 0.72)),
            Vector((s * (leg_x - 0.12), foot_y * 0.75, 0.44)),
            Vector((s * foot_x, foot_y, 0.22)),
        ]
        add_tube(bm, leg_pts, [0.072, 0.056, 0.044], segs=7)
        # Three splayed dragon claws
        for c_off in (-0.06, 0.0, 0.06):
            claw_pts = [
                Vector((s * foot_x, foot_y, 0.22)),
                Vector((s * (foot_x - 0.10), foot_y + c_off, 0.15)),
            ]
            add_tube(bm, claw_pts, [0.024, 0.011], segs=5)

    # Sculpted cloud-scroll pedestal wave supporting dragon along the ridge
    for cx, cz, rx, rz in [(1.28, 0.16, 0.42, 0.16), (2.15, 0.15, 0.48, 0.15), (2.98, 0.14, 0.38, 0.14)]:
        add_ellipsoid(bm, (s * cx, 0.0, cz), (rx, 0.19, rz), (0, 0, 0), 8, 6)
    # Tail fan fin plumes at tip
    tip = body_pts[-1]
    for f_ang in (-0.42, 0.0, 0.42):
        plume = [
            tip,
            tip + Vector((s * (0.18 * math.cos(f_ang)), 0.04 * math.sin(f_ang), 0.22 + 0.08 * math.cos(f_ang))),
        ]
        add_tube(bm, plume, [0.038, 0.014], segs=6)


bm = bmesh.new()
build_one_dragon(bm, -1)
build_one_dragon(bm, +1)

# Central auspicious cloud scroll bracket cradling the flaming pearl (pearl itself built in contrasting blue/crimson)
for cx, cz, rx, rz in [(0.0, 0.22, 0.56, 0.20), (-0.46, 0.34, 0.26, 0.15), (0.46, 0.34, 0.26, 0.15), (0.0, 0.44, 0.32, 0.16)]:
    add_ellipsoid(bm, (cx, 0.0, cz), (rx, 0.18, rz), (0, 0, 0), 8, 6)

mesh = bpy.data.meshes.new("YukHuiDragonRidge")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("YukHuiDragonRidge", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makeYukHuiDragonRidge",
    sys.argv[sys.argv.index("--") + 1],
    "Yuk Hui Temple (Pak Tai Temple) Cheung Chau Shiwan ceramic twin dragons ridge. Blender 5.2 LTS, 0.1 mm units.",
)
