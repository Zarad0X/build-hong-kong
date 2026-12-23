"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-henderson/petal_arcade_lower.py -- src/landmarks/the-henderson/close/petal-arcade-lower.js
Sculpted Tier 1 double-pointed willow-leaf metallic petal-rib arcade (Band 1, y=50..66.4m)
of The Henderson (Zaha Hadid Architects, 2024).
Genuine 3D pierced double-curved metallic rib lattice with sharp top/bottom pointed lancet apertures,
3D beveled reveal jambs, bullnose vertical ribs, and continuous sweeping shoulder coping collar.
Exports window.hendersonLowerArcade(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from export_mesh import write_mesh
import _henderson_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_quad_prism(u0, u1, v0, v1, o_in, o_out, extra_ridge=0.0):
    """Add a solid 6-sided curved cell patch spanning u in [u0,u1], v in [v0,v1] on Tier 1 Band 1."""
    def pt(u, v, outset):
        b1_bot, b1_top, _, _, _ = M.lobe_stagger_levels(u)
        y = b1_bot + (b1_top - b1_bot) * v
        x, z = M.tier_surface_xy(1, u, y, outset)
        return bm.verts.new(to_bl(x, y, z))

    um = 0.5 * (u0 + u1)
    # 4 inner corners + 4 outer corners (with optional subtle proud ridge on outer)
    i00 = pt(u0, v0, o_in)
    i10 = pt(u1, v0, o_in)
    i11 = pt(u1, v1, o_in)
    i01 = pt(u0, v1, o_in)
    o00 = pt(u0, v0, o_out + extra_ridge)
    o10 = pt(u1, v0, o_out + extra_ridge)
    o11 = pt(u1, v1, o_out + extra_ridge)
    o01 = pt(u0, v1, o_out + extra_ridge)

    bm.faces.new((o00, o10, o11, o01))  # outer
    bm.faces.new((i00, i01, i11, i10))  # inner
    bm.faces.new((i00, o00, o01, i01))  # left reveal
    bm.faces.new((i10, i11, o11, o10))  # right reveal
    bm.faces.new((i00, i10, o10, o00))  # bottom
    bm.faces.new((i01, o01, o11, i11))  # top


# Build genuine 3D pierced double-pointed willow-leaf petal arcade across all 5 lobes.
# On each lobe: 7 tall willow-leaf arches (except flat East service spine u in [0.115, 0.285] which forms a clean solid fascia).
ARCHES_PER_LOBE = 7
V_STEPS = 8  # Vertical profile resolution along each lancet curve (0.10 -> 0.84)
V_OPEN_BOT = 0.10
V_OPEN_TOP = 0.84
O_IN = -0.32
O_OUT = +0.34


def lancet_half_width(t_v):
    """Double-pointed gothic willow-leaf opening half-width as fraction of half-cell (0 at tips, ~0.58 at belly)."""
    s = math.sin(math.pi * M.clamp(t_v, 0.0, 1.0))
    return 0.58 * (s ** 0.78)


# 1) Continuous lower petal sill band (v = 0.00 .. V_OPEN_BOT) + upper sculpted coping hood (v = V_OPEN_TOP .. 1.00)
N_RING = 105  # 21 per lobe (3 per arch cell)
sill_rings_out = []
sill_rings_in = []
coping_rings = []  # 4-point rounded coping profile wrapping over top of Tier 1 into terrace lip!

for i in range(N_RING):
    u = i / N_RING
    b1_bot, b1_top, _, _, _ = M.lobe_stagger_levels(u)
    h_band = b1_top - b1_bot
    y_bot = b1_bot
    y_sill = b1_bot + h_band * V_OPEN_BOT
    y_head = b1_bot + h_band * V_OPEN_TOP
    y_top = b1_top

    x0i, z0i = M.tier_surface_xy(1, u, y_bot, O_IN)
    x0o, z0o = M.tier_surface_xy(1, u, y_bot, O_OUT)
    x1i, z1i = M.tier_surface_xy(1, u, y_sill, O_IN)
    x1o, z1o = M.tier_surface_xy(1, u, y_sill, O_OUT)
    sill_rings_in.append((bm.verts.new(to_bl(x0i, y_bot, z0i)), bm.verts.new(to_bl(x1i, y_sill, z1i))))
    sill_rings_out.append((bm.verts.new(to_bl(x0o, y_bot, z0o)), bm.verts.new(to_bl(x1o, y_sill, z1o))))

    # Sculpted curved shoulder coping hood + solid inner terrace return (-1.65 m inward)
    esw = M.east_spine_weight(u)
    lip_in = -1.65 * (1.0 - 0.55 * esw) - 0.35
    pts_c = [
        (y_head, O_IN),
        (y_head, O_OUT),
        (y_head + (y_top - y_head) * 0.58, O_OUT + 0.06),
        (y_top + 0.22, O_OUT * 0.35),
        (y_top + 0.16, lip_in),
        (y_top - 0.85, lip_in),
    ]
    ring = []
    for yy, oo in pts_c:
        xc, zc = M.tier_surface_xy(1, u, min(yy, y_top), oo)
        ring.append(bm.verts.new(to_bl(xc, yy, zc)))
    coping_rings.append(ring)

for i in range(N_RING):
    ni = (i + 1) % N_RING
    # Lower sill band (4 faces around ring)
    i0a, i1a = sill_rings_in[i]
    i0b, i1b = sill_rings_in[ni]
    o0a, o1a = sill_rings_out[i]
    o0b, o1b = sill_rings_out[ni]
    bm.faces.new((o0a, o0b, o1b, o1a))
    bm.faces.new((i0a, i1a, i1b, i0b))
    bm.faces.new((i0a, i0b, o0b, o0a))
    bm.faces.new((i1a, o1a, o1b, i1b))

    # Upper coping hood (6-point closed tube)
    ra, rb = coping_rings[i], coping_rings[ni]
    k = len(ra)
    for j in range(k):
        nj = (j + 1) % k
        bm.faces.new((ra[j], rb[j], rb[nj], ra[nj]))


# 2) Sculpted 3D vertical willow-leaf ribs between every pair of pointed lancet openings!
total_cells = 5 * ARCHES_PER_LOBE
du_cell = 1.0 / total_cells

for c in range(total_cells):
    u_center = (c + 0.5) * du_cell
    esw = M.east_spine_weight(u_center)
    # Build solid left & right curving rib piers flanking this cell's willow-leaf aperture
    # Note: cell spans [u_L, u_R] = [c*du_cell, (c+1)*du_cell].
    # On the flat East service spine (esw > 0.65), close the aperture into sleek flush spandrel cladding.
    u_L = c * du_cell
    u_R = (c + 1) * du_cell
    half_du = 0.5 * du_cell

    if esw > 0.65:
        add_quad_prism(u_L, u_R, V_OPEN_BOT, V_OPEN_TOP, O_IN, O_OUT * 0.65)
        continue

    # Build smooth multi-segment left rib (u_L -> u_open_L(v)) and right rib (u_open_R(v) -> u_R)
    def build_curved_rib(is_right):
        ring_verts = []
        for s in range(V_STEPS + 1):
            tv = s / V_STEPS
            v = V_OPEN_BOT + (V_OPEN_TOP - V_OPEN_BOT) * tv
            hw = lancet_half_width(tv) * (1.0 - 0.35 * esw)
            if not is_right:
                ua = u_L
                ub = u_center - half_du * hw
            else:
                ua = u_center + half_du * hw
                ub = u_R
            # Subtle sculpted ridge along the rib center edge (ua for left, ub for right)
            def mk(u, oo):
                b1b, b1t, _, _, _ = M.lobe_stagger_levels(u)
                y = b1b + (b1t - b1b) * v
                x, z = M.tier_surface_xy(1, u, y, oo)
                return bm.verts.new(to_bl(x, y, z))
            # 4-corner cross section at level s: [in_a, out_a, out_b, in_b]
            p_out_a = O_OUT + (0.06 if not is_right else 0.0)
            p_out_b = O_OUT + (0.06 if is_right else 0.0)
            ring_verts.append((mk(ua, O_IN), mk(ua, p_out_a), mk(ub, p_out_b), mk(ub, O_IN)))

        for s in range(V_STEPS):
            r0, r1 = ring_verts[s], ring_verts[s + 1]
            # 4 longitudinal faces around the curved pier (outer, inner, jamb reveal, shared crease seam)
            bm.faces.new((r0[1], r0[2], r1[2], r1[1]))  # outer face
            bm.faces.new((r0[0], r1[0], r1[3], r0[3]))  # inner face
            bm.faces.new((r0[2], r0[3], r1[3], r1[2]))  # right bevel reveal
            bm.faces.new((r0[0], r0[1], r1[1], r1[0]))  # left bevel reveal

    build_curved_rib(False)
    build_curved_rib(True)

bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
# Keep smooth curved exterior shading while sharpening hard reveal edges (> 42 deg)
sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(42)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("HendersonLowerArcade")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(mesh, "hendersonLowerArcade", out,
           "The Henderson Tier 1 sculpted willow-leaf petal arcade (Blender 5.2.6 LTS, 0.1 mm units).")
