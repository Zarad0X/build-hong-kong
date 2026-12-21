"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-henderson/petal_arcade_skygarden.py -- src/landmarks/the-henderson/close/petal-arcade-skygarden.js
Sculpted Tier 2 22/F Sky Garden double-pointed almond-oval metallic arcade (Band 2, y=108.5..121.4m)
of The Henderson (Zaha Hadid Architects, 2024).
Genuine 3D pierced curved metallic collar with 40 sculpted jewel-like almond apertures opening onto the
landscaped 22/F Sky Garden terrace, beveled 3D jamb reveals, and continuous rounded shoulder coping hood.
Exports window.hendersonSkyGardenArcade(T) in Three.js local metres.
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


ARCHES_PER_LOBE = 8
V_STEPS = 6
V_OPEN_BOT = 0.16
V_OPEN_TOP = 0.78
O_IN = -0.30
O_OUT = +0.32


def almond_half_width(t_v):
    s = math.sin(math.pi * M.clamp(t_v, 0.0, 1.0))
    return 0.54 * (s ** 0.84)


N_RING = 100
sill_rings_out = []
sill_rings_in = []
coping_rings = []

for i in range(N_RING):
    u = i / N_RING
    _, _, b2_bot, b2_top, _ = M.lobe_stagger_levels(u)
    h_band = b2_top - b2_bot
    y_bot = b2_bot
    y_sill = b2_bot + h_band * V_OPEN_BOT
    y_head = b2_bot + h_band * V_OPEN_TOP
    y_top = b2_top

    x0i, z0i = M.tier_surface_xy(2, u, y_bot, O_IN)
    x0o, z0o = M.tier_surface_xy(2, u, y_bot, O_OUT)
    x1i, z1i = M.tier_surface_xy(2, u, y_sill, O_IN)
    x1o, z1o = M.tier_surface_xy(2, u, y_sill, O_OUT)
    sill_rings_in.append((bm.verts.new(to_bl(x0i, y_bot, z0i)), bm.verts.new(to_bl(x1i, y_sill, z1i))))
    sill_rings_out.append((bm.verts.new(to_bl(x0o, y_bot, z0o)), bm.verts.new(to_bl(x1o, y_sill, z1o))))

    esw = M.east_spine_weight(u)
    lip_in = -1.75 * (1.0 - 0.55 * esw) - 0.30
    pts_c = [
        (y_head, O_IN),
        (y_head, O_OUT),
        (y_head + (y_top - y_head) * 0.56, O_OUT + 0.05),
        (y_top + 0.18, O_OUT * 0.30),
        (y_top + 0.12, lip_in),
        (y_top - 0.80, lip_in),
    ]
    ring = []
    for yy, oo in pts_c:
        xc, zc = M.tier_surface_xy(2, u, min(yy, y_top), oo)
        ring.append(bm.verts.new(to_bl(xc, yy, zc)))
    coping_rings.append(ring)

for i in range(N_RING):
    ni = (i + 1) % N_RING
    i0a, i1a = sill_rings_in[i]
    i0b, i1b = sill_rings_in[ni]
    o0a, o1a = sill_rings_out[i]
    o0b, o1b = sill_rings_out[ni]
    bm.faces.new((o0a, o0b, o1b, o1a))
    bm.faces.new((i0a, i1a, i1b, i0b))
    bm.faces.new((i0a, i0b, o0b, o0a))
    bm.faces.new((i1a, o1a, o1b, i1b))

    ra, rb = coping_rings[i], coping_rings[ni]
    k = len(ra)
    for j in range(k):
        nj = (j + 1) % k
        bm.faces.new((ra[j], rb[j], rb[nj], ra[nj]))


total_cells = 5 * ARCHES_PER_LOBE
du_cell = 1.0 / total_cells

for c in range(total_cells):
    u_center = (c + 0.5) * du_cell
    esw = M.east_spine_weight(u_center)
    u_L = c * du_cell
    u_R = (c + 1) * du_cell
    half_du = 0.5 * du_cell

    if esw > 0.65:
        # Flush sleek core transition on East spine
        def mk_e(u, v, oo):
            _, _, b2b, b2t, _ = M.lobe_stagger_levels(u)
            y = b2b + (b2t - b2b) * v
            x, z = M.tier_surface_xy(2, u, y, oo)
            return bm.verts.new(to_bl(x, y, z))
        o00, o10 = mk_e(u_L, V_OPEN_BOT, O_OUT * 0.65), mk_e(u_R, V_OPEN_BOT, O_OUT * 0.65)
        o11, o01 = mk_e(u_R, V_OPEN_TOP, O_OUT * 0.65), mk_e(u_L, V_OPEN_TOP, O_OUT * 0.65)
        i00, i10 = mk_e(u_L, V_OPEN_BOT, O_IN), mk_e(u_R, V_OPEN_BOT, O_IN)
        i11, i01 = mk_e(u_R, V_OPEN_TOP, O_IN), mk_e(u_L, V_OPEN_TOP, O_IN)
        bm.faces.new((o00, o10, o11, o01))
        bm.faces.new((i00, i01, i11, i10))
        bm.faces.new((i00, o00, o01, i01))
        bm.faces.new((i10, i11, o11, o10))
        bm.faces.new((i00, i10, o10, o00))
        bm.faces.new((i01, o01, o11, i11))
        continue

    for is_right in (False, True):
        ring_verts = []
        for s in range(V_STEPS + 1):
            tv = s / V_STEPS
            v = V_OPEN_BOT + (V_OPEN_TOP - V_OPEN_BOT) * tv
            hw = almond_half_width(tv) * (1.0 - 0.30 * esw)
            ua = u_L if not is_right else u_center + half_du * hw
            ub = (u_center - half_du * hw) if not is_right else u_R

            def mk(u, oo):
                _, _, b2b, b2t, _ = M.lobe_stagger_levels(u)
                y = b2b + (b2t - b2b) * v
                x, z = M.tier_surface_xy(2, u, y, oo)
                return bm.verts.new(to_bl(x, y, z))

            p_out_a = O_OUT + (0.05 if not is_right else 0.0)
            p_out_b = O_OUT + (0.05 if is_right else 0.0)
            ring_verts.append((mk(ua, O_IN), mk(ua, p_out_a), mk(ub, p_out_b), mk(ub, O_IN)))

        for s in range(V_STEPS):
            r0, r1 = ring_verts[s], ring_verts[s + 1]
            bm.faces.new((r0[1], r0[2], r1[2], r1[1]))
            bm.faces.new((r0[0], r1[0], r1[3], r0[3]))
            bm.faces.new((r0[2], r0[3], r1[3], r1[2]))
            bm.faces.new((r0[0], r0[1], r1[1], r1[0]))

bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(42)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("HendersonSkyGardenArcade")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(mesh, "hendersonSkyGardenArcade", out,
           "The Henderson Tier 2 22/F Sky Garden almond-oval arcade (Blender 5.2.6 LTS, 0.1 mm units).")
