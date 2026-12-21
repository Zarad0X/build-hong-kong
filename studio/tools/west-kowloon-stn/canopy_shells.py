"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/canopy_shells.py -- src/landmarks/west-kowloon-stn/close/canopy-shells.js
Sculpted double-curved sweeping aluminum roof shells & razor-sharp origami folded V-prows of Hong Kong West Kowloon Station
(Andrew Bromberg at Aedas, 2018; calibrated to HK LandsD Z19 orthophoto + Wikimedia Commons ref_01/02/03/14/15/16).
Exports window.wksCanopyShells(T) in Three.js local metres (X=East+10deg, Y=Up, Z=South+10deg).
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
import wks_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_thick_shell(rings_top, rings_bot):
    """Create watertight solid lofted shell from matching lists of cross-section point rings (each len K)."""
    n_s = len(rings_top)
    k = len(rings_top[0])
    vt = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in rings_top]
    vb = [[bm.verts.new(to_bl(*p)) for p in ring] for ring in rings_bot]

    for i in range(n_s - 1):
        for j in range(k - 1):
            bm.faces.new((vt[i][j], vt[i][j + 1], vt[i + 1][j + 1], vt[i + 1][j]))
            bm.faces.new((vb[i][j], vb[i + 1][j], vb[i + 1][j + 1], vb[i][j + 1]))
        bm.faces.new((vt[i][0], vt[i + 1][0], vb[i + 1][0], vb[i][0]))
        bm.faces.new((vt[i][k - 1], vb[i][k - 1], vb[i + 1][k - 1], vt[i + 1][k - 1]))

    for j in range(k - 1):
        bm.faces.new((vt[0][j], vb[0][j], vb[0][j + 1], vt[0][j + 1]))
        bm.faces.new((vt[n_s - 1][j], vt[n_s - 1][j + 1], vb[n_s - 1][j + 1], vb[n_s - 1][j]))


def build_hero_shell(shell_id, ctrl_pts, n_slices, u_vals, thick_mid=1.18, thick_prow=0.58):
    z_hi = ctrl_pts[0][0]
    z_lo = ctrl_pts[-1][0]
    rings_top, rings_bot = [], []
    for i in range(n_slices + 1):
        t = i / n_slices
        t_warped = 0.72 * t + 0.28 * (t * t)
        z = z_hi + (z_lo - z_hi) * t_warped
        prow = M.smoothstep(42.0, z_hi, z)
        tip_taper = M.smoothstep(z_hi, z_hi - 8.0, z)
        thick_c = thick_mid * (1.0 - 0.42 * prow) * (0.45 + 0.55 * tip_taper)
        rt, rb = [], []
        for u in u_vals:
            x, y = M.shell_profile_y(shell_id, z, u)
            # Crisp origami knife-edge taper at wingtips (ref_16_east_2021.jpg!)
            edge_fac = 0.36 + 0.64 * (1.0 - 0.72 * abs(u))
            th = max(0.28, thick_c * edge_fac)
            # Slight forward-canted origami fascia lip along prow wings
            z_lip = z + (1.6 * prow * abs(u) if shell_id in ("A", "C") and z > z_hi - 11.0 else 0.0)
            rt.append((x, y, z_lip))
            rb.append((x, y - th, z_lip - 0.22 * prow))
        rings_top.append(rt)
        rings_bot.append(rb)
    add_thick_shell(rings_top, rings_bot)

    # Raised sculpted longitudinal aluminum standing-seam fascia ribs along outer edges & V-crease
    rib_us = (-0.95, 0.0, 0.95) if shell_id in ("A", "C") else (-0.94, 0.94)
    for u_rib in rib_us:
        fin_t, fin_b = [], []
        for i in range(n_slices + 1):
            t = i / n_slices
            t_warped = 0.72 * t + 0.28 * (t * t)
            z = z_hi + (z_lo - z_hi) * t_warped
            x, y = M.shell_profile_y(shell_id, z, u_rib)
            prow = M.smoothstep(42.0, z_hi, z)
            z_lip = z + (1.6 * prow * abs(u_rib) if shell_id in ("A", "C") and z > z_hi - 11.0 else 0.0)
            fin_h = 0.34 if abs(u_rib) > 0.5 else (0.18 * (1.0 - prow))
            fin_w = 0.17
            fin_t.append([(x - fin_w, y + fin_h, z_lip), (x + fin_w, y + fin_h, z_lip)])
            fin_b.append([(x - fin_w, y - 0.08, z_lip), (x + fin_w, y - 0.08, z_lip)])
        add_thick_shell(fin_t, fin_b)


def build_west_ribbon(rib, n_slices=24):
    pts = rib["pts"]
    z_hi = pts[0][0]
    z_lo = pts[-1][0]
    u_vals = (-1.0, -0.5, 0.0, 0.5, 1.0)
    rings_top, rings_bot = [], []
    for i in range(n_slices + 1):
        t = i / n_slices
        z = z_hi + (z_lo - z_hi) * t
        xc, yc, hw = M.interp_by_z(pts, z)
        prow = M.smoothstep(z_hi - 16.0, z_hi, z)
        # Keep crisp projecting wingtip blade on the west edge (ref_16_east_2021.jpg!)
        hw_eff = hw * (1.0 + 0.22 * prow)
        lift = prow * rib["prow_lift"]
        tilt = rib["tilt"]
        rt, rb = [], []
        for u in u_vals:
            x = xc + u * hw_eff
            # Bold upward-flaring horizontal-ish cantilevered dragon-fin blade on west edge (u=-1)
            dy_tilt = -math.tan(tilt) * (u * hw_eff) + prow * (0.95 * max(0.0, -u))
            y = yc + lift + dy_tilt
            th = (0.76 - 0.24 * prow) * (0.58 + 0.42 * (1.0 - abs(u)))
            rt.append((x, y, z))
            rb.append((x, y - th, z))
        rings_top.append(rt)
        rings_bot.append(rb)
    add_thick_shell(rings_top, rings_bot)


# 1. Build 4 Cascading Western Stepped Aluminum Ribbons W1..W4
for rib in M.RIBBONS_WEST:
    build_west_ribbon(rib, n_slices=24)

# 2. Build Hero Shell A (West Giant Asymmetric Origami V-Prow & Crest)
build_hero_shell(
    "A", M.SHELL_A_PTS, n_slices=32,
    u_vals=(-1.0, -0.68, -0.34, 0.0, 0.34, 0.68, 1.0),
    thick_mid=1.24, thick_prow=0.58,
)

# 3. Build Center Rib B (Recessed Stepped Diagonal Folded Eave)
build_hero_shell(
    "B", M.SHELL_B_PTS, n_slices=22,
    u_vals=(-1.0, -0.35, 0.0, 0.35, 1.0),
    thick_mid=0.92, thick_prow=0.48,
)

# 4. Build Hero Shell C (East Giant Butterfly/Gull-Wing V-Prow & Oval Garden Crest)
build_hero_shell(
    "C", M.SHELL_C_PTS, n_slices=32,
    u_vals=(-1.0, -0.68, -0.34, 0.0, 0.34, 0.68, 1.0),
    thick_mid=1.20, thick_prow=0.56,
)

# 5. Build Outer East Sweeping Silver Shell E1 (ends cleanly above Exit H canopy)
build_hero_shell(
    "E1", M.SHELL_E1_PTS, n_slices=24,
    u_vals=(-1.0, -0.40, 0.0, 0.40, 1.0),
    thick_mid=0.90, thick_prow=0.46,
)

# 6. Raised sculpted aluminum planter rim collars around Shell A & Shell C rooftop green gardens
def add_garden_rim(shell_id, z0, z1, u_rad=0.68, segs=24, rim_h=0.55, rim_w=0.34):
    zc = 0.5 * (z0 + z1)
    zr = 0.5 * (z1 - z0)
    ring_out_t, ring_in_t, ring_out_b, ring_in_b = [], [], [], []
    for i in range(segs):
        a = (2.0 * math.pi * i) / segs
        ca, sa = math.cos(a), math.sin(a)
        z_in = zc + zr * sa
        u_in = u_rad * ca
        z_out = zc + (zr + rim_w) * sa
        u_out = min(0.95, max(-0.95, (u_rad + 0.06) * ca))
        xi, yi = M.shell_profile_y(shell_id, z_in, u_in)
        xo, yo = M.shell_profile_y(shell_id, z_out, u_out)
        ring_in_t.append(bm.verts.new(to_bl(xi, yi + rim_h, z_in)))
        ring_out_t.append(bm.verts.new(to_bl(xo, yo + rim_h, z_out)))
        ring_in_b.append(bm.verts.new(to_bl(xi, yi - 0.15, z_in)))
        ring_out_b.append(bm.verts.new(to_bl(xo, yo - 0.15, z_out)))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((ring_out_t[i], ring_out_t[j], ring_in_t[j], ring_in_t[i]))
        bm.faces.new((ring_out_b[i], ring_out_b[j], ring_out_t[j], ring_out_t[i]))
        bm.faces.new((ring_in_t[i], ring_in_t[j], ring_in_b[j], ring_in_b[i]))


add_garden_rim("A", 20.0, 52.0, u_rad=0.65, segs=24)
add_garden_rim("C", 30.0, 56.0, u_rad=0.69, segs=24)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("WKSCanopyShells")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WKSCanopyShells", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Crisp 24-degree EdgeSplit preserves smooth longitudinal curves while keeping razor-sharp origami V-creases!
split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(24.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "wksCanopyShells",
    out_path,
    "Original Blender 5.2.6 sculpted Hong Kong West Kowloon Station wave canopy shells and sharp origami V-prows.",
)
