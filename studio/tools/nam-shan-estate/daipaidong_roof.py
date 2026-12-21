"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/nam-shan-estate/daipaidong_roof.py -- src/landmarks/nam-shan-estate/close/daipaidong-roof.js
Nam Shan Estate cooked-food dai pai dong emerald-green glazed Chinese tiled double-pitch pavilion roof.
Metres, ridge runs along X (length 11.4 m), slopes along +/-Y (width 6.8 m), eaves at z=0, Z up.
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


def add_beam(bm, p0, p1, w, h):
    d = p1 - p0
    if d.length < 1e-5:
        return
    t = d.normalized()
    up = Vector((0.0, 0.0, 1.0))
    if abs(t.dot(up)) > 0.95:
        up = Vector((1.0, 0.0, 0.0))
    u = t.cross(up).normalized()
    v = u.cross(t).normalized()
    hw, hh = w * 0.5, h * 0.5
    c0 = [
        bm.verts.new(p0 - u * hw - v * hh),
        bm.verts.new(p0 + u * hw - v * hh),
        bm.verts.new(p0 + u * hw + v * hh),
        bm.verts.new(p0 - u * hw + v * hh),
    ]
    c1 = [
        bm.verts.new(p1 - u * hw - v * hh),
        bm.verts.new(p1 + u * hw - v * hh),
        bm.verts.new(p1 + u * hw + v * hh),
        bm.verts.new(p1 - u * hw + v * hh),
    ]
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((c0[i], c0[j], c1[j], c1[i]))
    bm.faces.new(list(reversed(c0)))
    bm.faces.new(c1)


bm = bmesh.new()

HALF_L = 5.70      # 11.4 m long along X
HALF_W = 3.45      # 6.9 m wide along Y (hips return cleanly at ends)
HIP_L = 3.25       # top ridge half-length along X
H_RIDGE = 1.68     # ridge height above eaves
THICK = 0.16
SAGS = 5


def z_at(s):
    # s=0 at eaves, s=1 at ridge; classic HK Chinese tiled pavilion concave slope
    return H_RIDGE * (s ** 1.24)


def ring_pts(s, z_off=0.0):
    lx = HALF_L + (HIP_L - HALF_L) * s
    wy = HALF_W * (1.0 - s)
    z = z_at(s) + z_off
    # Slight upward corner lift near eaves
    lift = 0.11 * ((1.0 - s) ** 2.4)
    return [
        Vector((-lx, -wy, z + lift)),
        Vector((lx, -wy, z + lift)),
        Vector((lx, wy, z + lift)),
        Vector((-lx, wy, z + lift)),
    ]


# 1. Curved hipped roof shell (top + underside + eaves fascia)
top_rings = []
bot_rings = []
for si in range(SAGS + 1):
    s = si / SAGS
    top_rings.append([bm.verts.new(p) for p in ring_pts(s, 0.0)])
    bot_rings.append([bm.verts.new(p) for p in ring_pts(s, -THICK)])

for si in range(SAGS):
    for k in range(4):
        kn = (k + 1) % 4
        bm.faces.new((top_rings[si][k], top_rings[si][kn], top_rings[si + 1][kn], top_rings[si + 1][k]))
        bm.faces.new((bot_rings[si][kn], bot_rings[si][k], bot_rings[si + 1][k], bot_rings[si + 1][kn]))

# Close eaves skirt and flat ridge cap
for k in range(4):
    kn = (k + 1) % 4
    bm.faces.new((bot_rings[0][k], bot_rings[0][kn], top_rings[0][kn], top_rings[0][k]))
bm.faces.new(top_rings[SAGS])
bm.faces.new(list(reversed(bot_rings[SAGS])))

# 2. Central glazed ridge beam with upturned swallowtail corner finials (正脊與翹角)
add_beam(
    bm,
    Vector((-HIP_L - 0.15, 0.0, H_RIDGE + 0.12)),
    Vector((HIP_L + 0.15, 0.0, H_RIDGE + 0.12)),
    0.26,
    0.24,
)
for sgn in (-1.0, 1.0):
    add_beam(
        bm,
        Vector((sgn * HIP_L, 0.0, H_RIDGE + 0.16)),
        Vector((sgn * (HIP_L + 0.42), 0.0, H_RIDGE + 0.44)),
        0.22,
        0.22,
    )

# 3. Four curved hip ridges with upturned flying eaves corner tips
for sx in (-1.0, 1.0):
    for sy in (-1.0, 1.0):
        prev = None
        for si in range(SAGS + 1):
            s = si / SAGS
            lx = HALF_L + (HIP_L - HALF_L) * s
            wy = HALF_W * (1.0 - s)
            lift = 0.11 * ((1.0 - s) ** 2.4)
            pt = Vector((sx * lx, sy * wy, z_at(s) + lift + 0.08))
            if prev is not None:
                add_beam(bm, prev, pt, 0.20, 0.16)
            prev = pt
        # Flying eave corner horn
        c0 = Vector((sx * (HALF_L - 0.12), sy * (HALF_W - 0.12), 0.18))
        c1 = Vector((sx * (HALF_L + 0.26), sy * (HALF_W + 0.22), 0.34))
        add_beam(bm, c0, c1, 0.18, 0.15)

# 4. Sculpted fluted green bamboo-tile ribs along both long slopes + circular drip-tiles
N_RIBS = 22
for sy in (-1.0, 1.0):
    for i in range(N_RIBS):
        t = (i + 0.5) / N_RIBS
        x_eave = -HALF_L + 0.35 + t * (2.0 * HALF_L - 0.70)
        x_top = max(-HIP_L, min(HIP_L, x_eave))
        prev = None
        for seg in range(4):
            s = seg / 3.0
            x = x_eave + (x_top - x_eave) * s
            y = sy * HALF_W * (1.0 - s)
            # Interpolate corner lift slightly near ends
            end_f = max(0.0, (abs(x) - HIP_L) / max(0.1, HALF_L - HIP_L))
            lift = 0.11 * ((1.0 - s) ** 2.4) * (end_f ** 1.5)
            pt = Vector((x, y, z_at(s) + lift + 0.04))
            if prev is not None:
                add_beam(bm, prev, pt, 0.10, 0.085)
            prev = pt
        # Scalloped circular eaves drip-tile boss (瓦當)
        add_beam(
            bm,
            Vector((x_eave, sy * (HALF_W - 0.06), 0.02)),
            Vector((x_eave, sy * (HALF_W + 0.12), 0.02)),
            0.13,
            0.13,
        )

# Short-end hip slope ribs (6 per gable end)
for sx in (-1.0, 1.0):
    for j in range(1, 7):
        u = -1.0 + 2.0 * j / 7.0
        y_eave = u * (HALF_W - 0.45)
        prev = None
        for seg in range(3):
            s = seg / 2.0
            x = sx * (HALF_L + (HIP_L - HALF_L) * s)
            y = y_eave * (1.0 - s)
            pt = Vector((x, y, z_at(s) + 0.04))
            if prev is not None:
                add_beam(bm, prev, pt, 0.10, 0.085)
            prev = pt

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("NamShanDaiPaiDongRoof")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "nseDaiPaiDongRoof",
    sys.argv[sys.argv.index("--") + 1],
    "Nam Shan Estate cooked-food dai pai dong green glazed tiled roof (Blender 5.2.6 LTS), 0.1 mm units.",
)
