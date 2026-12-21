"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/kuixing-roof.py -- src/landmarks/kwc-park/close/kuixing-roof.js
Soaring Jiangnan flying-eave roof of Kuixing Half-Pavilion (魁星半亭飛簷翹角屋頂),
leaning against the stepped moon-gate wall and curving dramatically upward like swallow wings.
Metres, origin at eave beam level against the backing wall (X=0 back wall, X<0 projects west toward Guibi Rock;
Y=north/south along the wall, spanning ~6.8 m tip-to-tip; Z=up).
Ref: Fui Sing Pavilion, Kowloon Walled City Park (Hong Kong).jpg.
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
    u in [-1, 1]: span along wall (Blender Y -> Three.js -Z), central bay ~[-0.35,0.35], soaring wings beyond!
    v in [0, 1]: 0 at outer projecting eave (X < 0), 1 at upper ridge against wall (X = 0).
    """
    au = abs(u)
    # Wing flare widens slightly toward outer eave and dramatically lifts both corners (swallow-tail 飛簷)
    half_len = 2.65 + (1.0 - v) * 0.92
    y = u * half_len
    # Depth projects west (-X in Blender, matching Kuixing Half-Pavilion facing west toward Guibi Rock)
    depth = 2.55 + 0.45 * (max(0.0, (au - 0.55) / 0.45) ** 1.4)
    x = -(1.0 - v) * depth

    # Central raised saddle ridge (u in [-0.34, 0.34]) stepping cleanly into curved flying wing eaves
    wing_t = max(0.0, (au - 0.28) / 0.72)
    # Concave slope from eave (v=0) up to ridge (v=1)
    base_z = 1.48 * (v ** 1.38)
    # Central saddle crown rises slightly higher in the middle bay, dips at inner hips, then soars at wingtips!
    center_crown = 0.28 * (1.0 - min(1.0, au / 0.36) ** 2) * (v ** 1.15)
    wing_soar = 1.98 * (wing_t ** 2.35) * (1.0 - 0.48 * v)
    # Subtle barrel-tile corrugation ripple across span
    tile_ripple = 0.022 * math.sin(u * 26.0 * math.pi) * (1.0 - 0.35 * v)
    z = base_z + center_crown + wing_soar + tile_ripple
    return Vector((x, y, z))


nu, nv = 44, 10
thick = 0.16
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

# Top & bottom faces
for iu in range(nu):
    for iv in range(nv):
        bm.faces.new((top_grid[iu][iv], top_grid[iu + 1][iv], top_grid[iu + 1][iv + 1], top_grid[iu][iv + 1]))
        bm.faces.new((bot_grid[iu][iv], bot_grid[iu][iv + 1], bot_grid[iu + 1][iv + 1], bot_grid[iu + 1][iv]))

# Perimeter skirts (front eave, back ridge, left & right flying-wing gable edges)
for iu in range(nu):
    bm.faces.new((bot_grid[iu][0], bot_grid[iu + 1][0], top_grid[iu + 1][0], top_grid[iu][0]))
    bm.faces.new((top_grid[iu][nv], top_grid[iu + 1][nv], bot_grid[iu + 1][nv], bot_grid[iu][nv]))
for iv in range(nv):
    bm.faces.new((top_grid[0][iv], top_grid[0][iv + 1], bot_grid[0][iv + 1], bot_grid[0][iv]))
    bm.faces.new((bot_grid[nu][iv], bot_grid[nu][iv + 1], top_grid[nu][iv + 1], top_grid[nu][iv]))


# Swept heavy plaster curved hip/wing ridges (戧脊 + 正脊) accenting the dramatic swallow-tail silhouette
def add_ridge_strip(pts, w=0.14, h=0.22):
    rings = []
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        side = d.cross(Vector((0.0, 0.0, 1.0)))
        if side.length < 1e-4:
            side = Vector((1.0, 0.0, 0.0))
        side.normalize()
        up = side.cross(d).normalized()
        if up.z < 0:
            up = -up
        ring = [
            bm.verts.new(p - side * (w * 0.5)),
            bm.verts.new(p + side * (w * 0.5)),
            bm.verts.new(p + side * (w * 0.32) + up * h),
            bm.verts.new(p - side * (w * 0.32) + up * h),
        ]
        rings.append(ring)
    for i in range(len(rings) - 1):
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# Main ridge along the central raised crest & sweeping out along both upturned wings
ridge_pts = []
for iu in range(nu + 1):
    u = -1.0 + 2.0 * iu / nu
    au = abs(u)
    # In the middle bay (au <= 0.30) follow top ridge v=1; beyond, sweep diagonally forward to soaring outer tips (v -> 0)!
    v_ridge = 1.0 if au <= 0.30 else max(0.0, 1.0 - ((au - 0.30) / 0.70) ** 0.88)
    p = roof_surface(u, v_ridge) + Vector((0.0, 0.0, 0.03))
    ridge_pts.append(p)
add_ridge_strip(ridge_pts, w=0.18, h=0.26)

# Upper backing ridge along the wall (v = 1)
back_pts = [roof_surface(-1.0 + 2.0 * iu / nu, 1.0) + Vector((0.02, 0.0, 0.02)) for iu in range(nu + 1)]
add_ridge_strip(back_pts, w=0.15, h=0.18)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.68]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("KwcParkKuixingRoof")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkKuixingRoof", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park Kuixing Half-Pavilion soaring flying-eave roof, Blender 5.2.6 LTS, 0.1 mm units.")
