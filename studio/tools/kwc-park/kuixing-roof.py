"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/kuixing-roof.py -- src/landmarks/kwc-park/close/kuixing-roof.js
Soaring Jiangnan crescent-wing flying-eave roof of Kuixing Half-Pavilion (魁星半亭飛簷翹角屋頂),
widened to ~3x moon-gate diameter (~7.4 m body, ~10.8 m wingtip-to-wingtip) with 34 sculpted
individual rows of half-round cylindrical clay barrel tiles (筒瓦) & scalloped eaves drip tiles (瓦當).
Metres, origin at eave beam level against the backing wall (X=0 back wall, X<0 projects west;
Y=north/south along the wall; Z=up).
Ref: Fui Sing Pavilion, Kowloon Walled City Park (Hong Kong).jpg (47.jpg).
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
bm = bmesh.new()


def roof_surface(u, v):
    """
    u in [-1, 1]: span along wall (Blender Y -> Three.js -Z).
    v in [0, 1]: 0 at outer projecting eave (X < 0), 1 at upper ridge against wall (X = 0).
    Graceful symmetric crescent swallow-tail silhouette matching 47.jpg (~7.2 m body, ~9.5 m tip-to-tip),
    sweeping gracefully upward without overshooting the stepped horse-head wall behind it.
    """
    au = abs(u)
    # Graceful crescent width: ~7.24 m at wall flaring gently to ~9.45 m at upturned wingtips
    # Subtle inward curl near outer tips (au > 0.78) gives authentic swallow-tail crescent profile (47.jpg!)
    curl_in = 0.24 * (max(0.0, (au - 0.76) / 0.24) ** 2.2) * (1.0 - v)
    half_len = 3.62 + (1.0 - v) * 1.15 * (0.62 + 0.38 * (au ** 1.15)) - curl_in
    y = u * half_len
    depth = 2.68 + 0.56 * (max(0.0, (au - 0.34) / 0.66) ** 1.45)
    x = -(1.0 - v) * depth

    base_z = 1.62 * (v ** 1.24)
    # Crisp stepped raised central bay crest directly above the Moon Gate (47.jpg!)
    center_step = 0.38 * (1.0 - min(1.0, max(0.0, (au - 0.22) / 0.10))) * (0.28 + 0.72 * v)
    # Graceful symmetric crescent upturn (+2.18 m at outer tips, curving sharply near the horn tips!)
    wing_t = max(0.0, (au - 0.26) / 0.74)
    wing_soar = 2.18 * (wing_t ** 2.55) * (1.0 - 0.42 * v)
    z = base_z + center_step + wing_soar
    return Vector((x, y, z))


def surf_normal(u, v):
    du = 0.01
    dv = 0.02
    pu = roof_surface(min(1.0, u + du), v) - roof_surface(max(-1.0, u - du), v)
    pv = roof_surface(u, min(1.0, v + dv)) - roof_surface(u, max(0.0, v - dv))
    n = pu.cross(pv)
    if n.z < 0:
        n = -n
    return n.normalized()


# 1. Curved tile-pan base shell + soffit underside
nu, nv = 48, 8
thick = 0.14
top_grid, bot_grid = [], []
for iu in range(nu + 1):
    u = -1.0 + 2.0 * iu / nu
    t_row, b_row = [], []
    for iv in range(nv + 1):
        v = iv / nv
        p = roof_surface(u, v)
        t_row.append(bm.verts.new(p))
        b_row.append(bm.verts.new(p + Vector((0.0, 0.0, -thick))))
    top_grid.append(t_row)
    bot_grid.append(b_row)

for iu in range(nu):
    for iv in range(nv):
        bm.faces.new((top_grid[iu][iv], top_grid[iu + 1][iv], top_grid[iu + 1][iv + 1], top_grid[iu][iv + 1]))
        bm.faces.new((bot_grid[iu][iv], bot_grid[iu][iv + 1], bot_grid[iu + 1][iv + 1], bot_grid[iu + 1][iv]))

for iu in range(nu):
    bm.faces.new((bot_grid[iu][0], bot_grid[iu + 1][0], top_grid[iu + 1][0], top_grid[iu][0]))
    bm.faces.new((top_grid[iu][nv], top_grid[iu + 1][nv], bot_grid[iu + 1][nv], bot_grid[iu][nv]))
for iv in range(nv):
    bm.faces.new((top_grid[0][iv], top_grid[0][iv + 1], bot_grid[0][iv + 1], bot_grid[0][iv]))
    bm.faces.new((bot_grid[nu][iv], bot_grid[nu][iv + 1], top_grid[nu][iv + 1], top_grid[nu][iv]))


# 2. 38 DISTINCT SCULPTED HALF-ROUND CYLINDRICAL BARREL-TILE RIBS (筒瓦) + EAVE DRIP CAPS (瓦當)
#    Every column of tiles stands ~7.8 cm proud of the concave pan so individual rows catch sunlight clearly!
n_ribs = 38
rib_v_steps = 7
rib_r = 0.072
for r_idx in range(n_ribs):
    u = -0.95 + 1.90 * (r_idx / (n_ribs - 1))
    au = abs(u)
    v_max = 1.0 if au <= 0.28 else max(0.24, 1.0 - ((au - 0.28) / 0.72) ** 0.88)
    rings = []
    for iv in range(rib_v_steps + 1):
        v = (iv / rib_v_steps) * v_max
        p = roof_surface(u, v)
        n = surf_normal(u, v)
        t_v = (roof_surface(u, min(1.0, v + 0.03)) - roof_surface(u, max(0.0, v - 0.03))).normalized()
        side = t_v.cross(n).normalized()
        # 5-point bold half-round barrel-tile arch profile sitting cleanly on top of the curved pan
        ring = []
        for k in range(5):
            ang = math.pi * (k / 4.0)
            off = side * (-math.cos(ang) * rib_r) + n * (math.sin(ang) * rib_r * 1.24 - 0.008)
            ring.append(bm.verts.new(p + off))
        rings.append(ring)
    for iv in range(rib_v_steps):
        for k in range(4):
            bm.faces.new((rings[iv][k], rings[iv][k + 1], rings[iv + 1][k + 1], rings[iv + 1][k]))
    # Front circular eave drip-tile cap (瓦當) closing the front mouth of each barrel-tile row!
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_ridge_strip(pts, w0=0.20, h0=0.28, taper_ends=False):
    rings = []
    n = len(pts)
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized()
        side = d.cross(Vector((0.0, 0.0, 1.0)))
        if side.length < 1e-4:
            side = Vector((1.0, 0.0, 0.0))
        side.normalize()
        up = side.cross(d).normalized()
        if up.z < 0:
            up = -up
        t_end = abs(2.0 * i / max(1, n - 1) - 1.0)
        sc = (1.0 - 0.56 * (t_end ** 2)) if taper_ends else 1.0
        w, h = w0 * sc, h0 * sc
        ring = [
            bm.verts.new(p - side * (w * 0.5)),
            bm.verts.new(p + side * (w * 0.5)),
            bm.verts.new(p + side * (w * 0.30) + up * h),
            bm.verts.new(p - side * (w * 0.30) + up * h),
        ]
        rings.append(ring)
    for i in range(n - 1):
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# Continuous sweeping crescent hip/wing ridge (戧脊 + 正脊) soaring into slender tapered horns!
ridge_pts = []
for iu in range(nu + 1):
    u = -1.0 + 2.0 * iu / nu
    au = abs(u)
    v_ridge = 1.0 if au <= 0.24 else max(0.0, 1.0 - ((au - 0.24) / 0.76) ** 0.78)
    p = roof_surface(u, v_ridge) + Vector((0.0, 0.0, 0.05))
    ridge_pts.append(p)
add_ridge_strip(ridge_pts, w0=0.22, h0=0.34, taper_ends=True)

# Moulded curved eave fascia strip & upper backing ridge along the wall
eave_pts = [roof_surface(-1.0 + 2.0 * iu / nu, 0.0) + Vector((-0.02, 0.0, -0.04)) for iu in range(nu + 1)]
add_ridge_strip(eave_pts, w0=0.14, h0=0.14, taper_ends=True)
back_pts = [roof_surface(-1.0 + 2.0 * iu / nu, 1.0) + Vector((0.02, 0.0, 0.02)) for iu in range(nu + 1)]
add_ridge_strip(back_pts, w0=0.18, h0=0.22, taper_ends=False)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.72]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("KwcParkKuixingRoof")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkKuixingRoof", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park Kuixing Half-Pavilion wide crescent roof with 36 sculpted barrel-tile ribs, Blender 5.2.6 LTS, 0.1 mm units.",
           stable=True)
