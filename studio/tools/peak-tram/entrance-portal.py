"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/entrance-portal.py -- src/landmarks/peak-tram/close/entrance-portal.js
Sculpt 2022 Peak Tram Central Terminus curved 3-tier cantilevered rough-chiselled granite entrance portal
and battered megalithic irregular-slab right rock cheek wall.
References:
  - Peak_Tram_Central_Terminus_27-08-2022.jpg (07.jpg): 3 outward-curving stepped rough-chiselled stone courses
  - Central_Terminus_03-03-2023.jpg (02.jpg) & 10-09-2022 (11.jpg): huge irregular rough rock slabs on right cheek
Coordinate system: portalRoot local metres (Blender Z = height Y_three, Blender Y = -Z_three, Blender X = X_three).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def h2(ix, iy, seed=0):
    n = math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123
    return n - math.floor(n)


def vnoise(x, y, seed=0):
    ix, iy = math.floor(x), math.floor(y)
    fx, fy = x - ix, y - iy
    ux = fx * fx * (3.0 - 2.0 * fx)
    uy = fy * fy * (3.0 - 2.0 * fy)
    a = h2(ix, iy, seed)
    b = h2(ix + 1, iy, seed)
    c = h2(ix, iy + 1, seed)
    d = h2(ix + 1, iy + 1, seed)
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy


def voronoi_slab(u, v, scale_u, scale_v, seed=11):
    """Irregular polygonal rock slab Voronoi field: returns (edge_dist, cell_id_hash, tilt_u, tilt_v, local_u, local_v)."""
    # Slight diagonal shear matching the slanted irregular granite blocks in 02.jpg & 11.jpg
    su = (u + 0.24 * v) / scale_u
    sv = (v - 0.14 * u) / scale_v
    iu, iv = math.floor(su), math.floor(sv)
    d1, d2 = 9.0, 9.0
    best_id = 0.0
    best_du, best_dv = 0.0, 0.0
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            cx, cy = iu + dx, iv + dy
            px = cx + 0.16 + 0.68 * h2(cx, cy, seed)
            py = cy + 0.16 + 0.68 * h2(cx, cy, seed + 17)
            du, dv = su - px, sv - py
            dist = math.hypot(du, dv)
            if dist < d1:
                d2 = d1
                d1 = dist
                best_id = h2(cx, cy, seed + 31)
                best_du, best_dv = du, dv
            elif dist < d2:
                d2 = dist
    edge_d = d2 - d1
    tilt_u = (h2(math.floor(best_id * 97), 3, seed + 5) - 0.5) * 2.0
    tilt_v = (h2(math.floor(best_id * 97), 9, seed + 7) - 0.5) * 2.0
    return edge_d, best_id, tilt_u, tilt_v, best_du, best_dv


def add_curved_stone_tier(bm, z0, z1, r_out, r_in, a0, a1, n_arc, n_z, n_courses, z_center_three, seed):
    """Build one outward-curving cantilevered rough-chiselled granite band (solid closed volume).
    In Three.js: x = r*sin(a), z = r*cos(a) + z_center_three -> in Blender: Y = -(r*cos(a) + z_center_three).
    """
    arc_len = (a1 - a0) * r_out
    course_h = (z1 - z0) / n_courses

    def front_disp(a, z):
        s_u = (a - a0) * r_out
        # Course row + staggered rough block columns (~0.82 m wide, matching 07.jpg!)
        row = min(n_courses - 1, max(0, int((z - z0) / max(course_h, 1e-4))))
        z_in_row = ((z - z0) - row * course_h) / max(course_h, 1e-4)
        stag = (row % 2) * 0.45 + 0.25 * h2(row, seed, 3)
        col_f = s_u / 0.84 + stag
        col = math.floor(col_f)
        u_in_col = col_f - col

        # Per-block protrusion & chisel tilt
        blk_h = h2(col, row, seed)
        blk_tilt_u = (h2(col, row, seed + 7) - 0.5) * 0.042
        blk_tilt_v = (h2(col, row, seed + 13) - 0.5) * 0.036
        # Cleft rough-chiselled rock ridges across block face
        cleft = (vnoise(s_u * 2.8 + blk_h * 9.0, z * 4.6, seed + 21) - 0.5) * 0.068
        fine = (vnoise(s_u * 7.2, z * 9.5 + blk_h * 5.0, seed + 41) - 0.5) * 0.026
        # Crisp V-groove along horizontal course & vertical block joints (except right at top/bottom cap lip)
        d_u = min(u_in_col, 1.0 - u_in_col)
        d_v = min(z_in_row, 1.0 - z_in_row)
        v_groove = -0.026 * max(0.0, 1.0 - d_u / 0.085)
        h_groove = -0.024 * max(0.0, 1.0 - d_v / 0.14) if (n_courses > 1 and 0.02 < (z - z0) / (z1 - z0) < 0.98) else 0.0
        # Keep sign zone on Tier 3 slightly calmer vertically so letters don't clip, while still unmistakably rugged chiseled stone!
        raw = (blk_h - 0.45) * 0.055 + blk_tilt_u * (u_in_col - 0.5) + blk_tilt_v * (z_in_row - 0.5) + cleft + fine + v_groove + h_groove
        return max(-0.045, min(0.058, raw))

    # Build grid of front vertices (n_arc+1 x n_z+1) and back vertices (n_arc+1 x 2)
    front_grid = []
    for j in range(n_z + 1):
        vz = z0 + (z1 - z0) * (j / n_z)
        row_v = []
        for i in range(n_arc + 1):
            a = a0 + (a1 - a0) * (i / n_arc)
            dr = front_disp(a, vz)
            rr = r_out + dr
            x_t = rr * math.sin(a)
            z_t = rr * math.cos(a) + z_center_three
            row_v.append(bm.verts.new((x_t, -z_t, vz)))
        front_grid.append(row_v)

    back_bot = []
    back_top = []
    for i in range(n_arc + 1):
        a = a0 + (a1 - a0) * (i / n_arc)
        x_t = r_in * math.sin(a)
        z_t = r_in * math.cos(a) + z_center_three
        back_bot.append(bm.verts.new((x_t, -z_t, z0)))
        back_top.append(bm.verts.new((x_t, -z_t, z1)))

    # Front sculpted rock face (outward normal points +r -> toward +Z_three / -Y_blender)
    for j in range(n_z):
        for i in range(n_arc):
            bm.faces.new([front_grid[j][i], front_grid[j][i + 1], front_grid[j + 1][i + 1], front_grid[j + 1][i]])

    # Back face (inward normal points -r)
    for i in range(n_arc):
        bm.faces.new([back_bot[i + 1], back_bot[i], back_top[i], back_top[i + 1]])

    # Top horizontal cap (+Z_blender)
    for i in range(n_arc):
        bm.faces.new([front_grid[n_z][i], front_grid[n_z][i + 1], back_top[i + 1], back_top[i]])

    # Bottom cantilevered soffit (-Z_blender)
    for i in range(n_arc):
        bm.faces.new([back_bot[i], back_bot[i + 1], front_grid[0][i + 1], front_grid[0][i]])

    # Left & right end caps (closed manifold)
    left_poly = [back_bot[0], back_top[0]] + [front_grid[j][0] for j in range(n_z, -1, -1)]
    bm.faces.new(left_poly)
    right_poly = [front_grid[j][n_arc] for j in range(n_z + 1)] + [back_top[n_arc], back_bot[n_arc]]
    bm.faces.new(right_poly)


def add_megalithic_right_cheek(bm):
    """Build the battered monumental right granite cheek wall sweeping seamlessly from the 3 curved bands
    down to the plaza floor and curving gently back into the retaining planter wall (02.jpg, 11.jpg!).
    Features HUGE irregular polygonal rough-hewn rock slabs (1.1-1.6 m) with bold ±8-11 cm 3D faceted cleft relief!
    """
    n_u = 22
    n_v = 16
    # Rotated slightly (-0.18 rad around vertical axis, matching cheekMesh sweep in peak-tram.js)
    ang = -0.18
    ca, sa = math.cos(ang), math.sin(ang)

    def to_portal_blender(lx, lz_t, ly_t):
        # Local (lx, lz_t) rotated by ang around Y_three:
        # Three.js rotateY(ang): rx = lx*cos + lz*sin, rz = -lx*sin + lz*cos
        rx = lx * ca + lz_t * sa
        rz = -lx * sa + lz_t * ca
        return (rx, -rz, ly_t)

    # Profile of the battered trapezoid face:
    # u=0 is the slanted doorway jamb edge (x=4.48 at floor y=0 -> x=3.85 at y=3.08 -> x=4.68 at top y=5.42)
    # u=1 is the right retaining transition (x=8.75, y=0 .. 5.15)
    def cheek_xy(u, v):
        z_top = 5.42 * (1.0 - u) + 5.05 * u
        y = v * z_top
        if y <= 3.12:
            x_left = 4.48 - (4.48 - 3.85) * (y / 3.12)
        else:
            x_left = 3.85 + (4.65 - 3.85) * ((y - 3.12) / max(5.42 - 3.12, 1e-4))
        x_right = 8.75
        x = x_left + (x_right - x_left) * u
        return x, y

    z_front_base = 0.62  # Front face plane in local cheek coords -> after -0.18 rot: z_p=+1.44 flush with Tier 3, sweeping to +2.18 at wallPts!
    z_back_base = -2.65  # Solid rear backing embedded cleanly into SJB/retaining terrace

    front_grid = []
    for j in range(n_v + 1):
        v = j / n_v
        row = []
        for i in range(n_u + 1):
            u = i / n_u
            lx, ly = cheek_xy(u, v)
            # Huge irregular polygonal rock slabs (1.35 m x 1.15 m) with dramatic 3D clefts & deep diagonal joints!
            edge_d, cid, tu, tv, du, dv = voronoi_slab(lx, ly, 1.38, 1.18, seed=77)
            slab_protrude = (cid - 0.42) * 0.125
            slab_plane = (tu * du + tv * dv) * 0.085
            fissure = -0.052 * max(0.0, 1.0 - edge_d / 0.14)
            rough_cleft = (vnoise(lx * 2.1 + cid * 7.0, ly * 2.6, seed=91) - 0.5) * 0.075
            fine_chisel = (vnoise(lx * 5.8, ly * 6.4, seed=103) - 0.5) * 0.030
            # Keep bottom floor edge gently tamed so wall grounds cleanly on plaza stone
            floor_taper = min(1.0, ly / 0.35)
            dz = (slab_protrude + slab_plane + fissure + rough_cleft + fine_chisel) * (0.35 + 0.65 * floor_taper)
            # Slight outward batter near base for monumental grounded weight (02.jpg, 11.jpg!)
            batter = (1.0 - v) * 0.14
            lz = z_front_base + batter + max(-0.075, min(0.115, dz))
            row.append(bm.verts.new(to_portal_blender(lx, lz, ly)))
        front_grid.append(row)

    # Rear perimeter vertices matching the outer boundary of the cheek solid
    back_left = []
    back_right = []
    for j in range(n_v + 1):
        v = j / n_v
        lx0, ly0 = cheek_xy(0.0, v)
        lx1, ly1 = cheek_xy(1.0, v)
        back_left.append(bm.verts.new(to_portal_blender(lx0, z_back_base, ly0)))
        back_right.append(bm.verts.new(to_portal_blender(lx1, z_back_base, ly1)))

    # Sculpted inner jamb face (u=0, facing left into the entrance opening — clearly visible in 07.jpg & 11.jpg!)
    n_jamb = 6
    jamb_grid = []
    for j in range(n_v + 1):
        v = j / n_v
        lx0, ly0 = cheek_xy(0.0, v)
        jrow = [front_grid[j][0]]
        for k in range(1, n_jamb):
            t = k / n_jamb
            lz = (z_front_base + (1.0 - v) * 0.14) * (1.0 - t) + z_back_base * t
            edge_d, cid, _, _, _, _ = voronoi_slab(lz, ly0, 1.25, 1.10, seed=53)
            dx = (cid - 0.5) * 0.06 - 0.03 * max(0.0, 1.0 - edge_d / 0.14)
            jrow.append(bm.verts.new(to_portal_blender(lx0 + dx, lz, ly0)))
        jrow.append(back_left[j])
        jamb_grid.append(jrow)

    # Front megalithic sculpted rock faces (+Z_three -> -Y_blender)
    for j in range(n_v):
        for i in range(n_u):
            bm.faces.new([front_grid[j][i], front_grid[j][i + 1], front_grid[j + 1][i + 1], front_grid[j + 1][i]])

    # Sculpted inner jamb faces (facing -X_three into opening)
    for j in range(n_v):
        for k in range(n_jamb):
            bm.faces.new([jamb_grid[j][k + 1], jamb_grid[j][k], jamb_grid[j + 1][k], jamb_grid[j + 1][k + 1]])

    # Right end face (u=1)
    for j in range(n_v):
        bm.faces.new([front_grid[j][n_u], back_right[j], back_right[j + 1], front_grid[j + 1][n_u]])

    # Back face
    for j in range(n_v):
        bm.faces.new([back_right[j], back_left[j], back_left[j + 1], back_right[j + 1]])

    # Top & bottom caps
    top_poly = [front_grid[n_v][i] for i in range(n_u + 1)] + [back_right[n_v]] + [jamb_grid[n_v][k] for k in range(n_jamb, 0, -1)]
    bm.faces.new(top_poly)
    bot_poly = [jamb_grid[0][k] for k in range(n_jamb + 1)] + [back_right[0]] + [front_grid[0][i] for i in range(n_u, 0, -1)]
    bm.faces.new(bot_poly)


def build_portal():
    bm = bmesh.new()
    z_center_three = -5.20
    # 3 bold outward-curving cantilevered rough-chiselled granite bands (07.jpg, 02.jpg, 11.jpg!)
    # Tier 1 (bottom curved soffit band): y = 3.04 .. 3.48 m, rOut = 7.30 m
    add_curved_stone_tier(bm, 3.04, 3.48, 7.30, 5.10, -1.34, 0.58, 48, 4, 1, z_center_three, seed=11)
    # Tier 2 (middle cantilevered band):  y = 3.52 .. 4.06 m, rOut = 7.66 m (+36 cm overhang!)
    add_curved_stone_tier(bm, 3.52, 4.06, 7.66, 5.25, -1.36, 0.60, 48, 5, 1, z_center_three, seed=29)
    # Tier 3 (top signage fascia, 3 courses): y = 4.10 .. 5.42 m, rOut = 8.02 m (+36 cm overhang!)
    add_curved_stone_tier(bm, 4.10, 5.42, 8.02, 5.40, -1.38, 0.62, 56, 12, 3, z_center_three, seed=47)
    # Monumental battered megalithic irregular-slab right cheek wall (02.jpg, 11.jpg!)
    add_megalithic_right_cheek(bm)

    mesh = bpy.data.meshes.new("PeakTramPortalStone")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("PeakTramPortalStone", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_portal()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0005)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

# Crisp chiseled stone facet edge split (26 deg catches dramatic raking light on rough rock planes!)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(26.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"PeakTramPortalStone bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "peakTramPortalStone",
    out_path,
    "2022 Peak Tram Central Terminus sculpted 3-tier curved rough-chiselled granite portal and irregular megalithic right cheek, Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True,
)
