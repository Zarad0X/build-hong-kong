"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/kuixing-roof.py -- src/landmarks/kwc-park/close/kuixing-roof.js
Soaring Jiangnan crescent-wing flying-eave roof of Kuixing Half-Pavilion (魁星半亭飛簷翹角屋頂),
leaning against the stepped moon-gate wall and curving dramatically upward like swallow wings.
Metres, origin at eave beam level against the backing wall (X=0 back wall, X<0 projects west;
Y=north/south along the wall, spanning ~8.2 m tip-to-tip; Z=up).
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
    True crescent swallow-tail silhouette matching 47.jpg: gentle flat-crested central bay,
    flaring outward and soaring dramatically skyward (~3.1 m lift) at both slender wing tips!
    """
    au = abs(u)
    # Bold crescent wing span: ~2.95 m at back wall widening to ~4.15 m at outer wingtips
    half_len = 2.85 + (1.0 - v) * 1.25 * (0.65 + 0.35 * (au ** 1.2))
    y = u * half_len
    # Deeper projecting eave at outer upturned wings
    depth = 2.45 + 0.72 * (max(0.0, (au - 0.38) / 0.62) ** 1.35)
    x = -(1.0 - v) * depth

    # Steeply curved Jiangnan roof slope rising cleanly from eave (v=0) to wall ridge (v=1)
    base_z = 1.68 * (v ** 1.28)
    # Subtle stepped central pavilion bay crown (au <= 0.30), NO sagging dip!
    center_step = 0.22 * (1.0 - min(1.0, max(0.0, (au - 0.24) / 0.14))) * (v ** 0.85)
    # Iconic soaring crescent swallow-tail wing lift matching 47.jpg (up to +2.85 m at outer tips!)
    wing_t = max(0.0, (au - 0.26) / 0.74)
    wing_soar = 2.85 * (wing_t ** 2.45) * (1.0 - 0.52 * v)
    # Bold sculptural half-round barrel tile corrugations running downslope (v direction)
    tile_ripple = 0.036 * (0.5 + 0.5 * math.cos(u * 34.0 * math.pi)) * (1.0 - 0.20 * v)
    z = base_z + center_step + wing_soar + tile_ripple
    return Vector((x, y, z))


nu, nv = 56, 12
thick = 0.15
top_grid = []
bot_grid = []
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


def add_ridge_strip(pts, w0=0.18, h0=0.26, taper_ends=False):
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
        sc = (1.0 - 0.58 * (t_end ** 2)) if taper_ends else 1.0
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


# Continuous sweeping crescent hip/wing ridge (戧脊 + 正脊) soaring into delicate tapered horns!
ridge_pts = []
for iu in range(nu + 1):
    u = -1.0 + 2.0 * iu / nu
    au = abs(u)
    v_ridge = 1.0 if au <= 0.25 else max(0.0, 1.0 - ((au - 0.25) / 0.75) ** 0.78)
    p = roof_surface(u, v_ridge) + Vector((0.0, 0.0, 0.04))
    ridge_pts.append(p)
add_ridge_strip(ridge_pts, w0=0.20, h0=0.30, taper_ends=True)

# Moulded curved eave fascia ridge along front upturned lip (v = 0)
eave_pts = [roof_surface(-1.0 + 2.0 * iu / nu, 0.0) + Vector((-0.02, 0.0, 0.02)) for iu in range(nu + 1)]
add_ridge_strip(eave_pts, w0=0.14, h0=0.16, taper_ends=True)

# Upper backing ridge along the wall (v = 1)
back_pts = [roof_surface(-1.0 + 2.0 * iu / nu, 1.0) + Vector((0.02, 0.0, 0.02)) for iu in range(nu + 1)]
add_ridge_strip(back_pts, w0=0.16, h0=0.20, taper_ends=False)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.78]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("KwcParkKuixingRoof")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkKuixingRoof", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park Kuixing Half-Pavilion soaring crescent flying-eave roof, Blender 5.2.6 LTS, 0.1 mm units.")
