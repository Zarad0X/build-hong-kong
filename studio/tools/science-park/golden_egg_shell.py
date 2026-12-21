"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/science-park/golden_egg_shell.py -- src/landmarks/science-park/close/golden-egg-shell.js

Sculpt the Charles K. Kao Auditorium ("Golden Egg" / 高錕會議中心「金蛋」) anodized-aluminum
ellipsoidal shell at Hong Kong Science Park Phase 2 (Leigh & Orange, opened 2007/2010).

Coordinate frame (local metres about ground origin beneath Egg center, heading = 36.6 deg):
  Blender +X -> Three.js +X (SE, toward Lakeside 1 / 8W)
  Blender +Y -> Three.js -Z (NE, toward Central Lake & Tolo Harbour)
  Blender +Z -> Three.js +Y (Up)

Long axis points bearing ~73 deg (+36.4 deg CW from +Y), pitched +9.5 deg upward toward ENE.
Dimensions: 38.4 m long x 24.2 m wide x 16.2 m thick, centered at (-0.8, 0.2, 15.6) m.
Features: faceted concentric anodized-aluminum cladding panels with recessed seam reveals,
recessed circumferential & equatorial louvered ventilation bands, and recessed trapezoidal
panoramic window aperture on the underside of the elevated ENE nose.
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector, Matrix
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

# Shared Egg pose constants (calibrated 1:1 against auditorium_2016.jpg & sp_2026_1.jpg)
EGG_CENTER = Vector((-0.8, 0.2, 15.0))
YAW_CW = math.radians(36.4)     # Long axis CW from +Y (NE) -> bearing 73.0 deg (ENE)
PITCH_UP = math.radians(9.5)    # Elevated toward ENE nose
SEMI_A = 19.2                   # Half-length along long axis (38.4 m)
SEMI_B = 12.1                   # Half-width transverse (24.2 m)
SEMI_C = 8.1                    # Half-height vertical (16.2 m)

# Basis vectors in Blender coords:
# +u = along long axis toward ENE nose (pitched up)
# +v = transverse toward NW (skybridge side)
# +w = upward perpendicular to egg long axis
u_horiz = Vector((math.sin(YAW_CW), math.cos(YAW_CW), 0.0))
v_axis = Vector((-math.cos(YAW_CW), math.sin(YAW_CW), 0.0))
u_axis = (u_horiz * math.cos(PITCH_UP) + Vector((0.0, 0.0, math.sin(PITCH_UP)))).normalized()
w_axis = u_axis.cross(v_axis).normalized()
# Ensure w_axis points +Z upward
if w_axis.z < 0:
    v_axis = -v_axis
    w_axis = u_axis.cross(v_axis).normalized()


def egg_point(theta, phi, dr=0.0):
    """Map spherical angles to exact egg surface point in Blender world coords.
    theta in [0, pi]: 0 = WSW lower pole (-u), pi = ENE elevated nose pole (+u).
    phi in [0, 2*pi): 0 = +w (top crest), pi/2 = -v (SE flank), pi = -w (belly), 3*pi/2 = +v (NW flank).
    """
    cu = -math.cos(theta)  # -1 at WSW tail, +1 at ENE nose
    su = math.sin(theta)
    # Subtle natural egg asymmetry: slightly fuller WSW tail, sleeker elevated ENE nose
    taper = 1.0 - 0.048 * cu - 0.012 * (cu * cu - 0.5)
    a = SEMI_A + dr
    b = (SEMI_B + dr) * taper
    c = (SEMI_C + dr) * taper

    lu = a * cu
    lv = -b * su * math.sin(phi)   # phi=pi/2 -> -v (SE); phi=3pi/2 -> +v (NW)
    lw = c * su * math.cos(phi)    # phi=0 -> +w (top); phi=pi -> -w (bottom)
    return EGG_CENTER + u_axis * lu + v_axis * lv + w_axis * lw


bm = bmesh.new()

# Latitudinal stations (theta from polar cap edge to opposite polar cap edge)
# Includes denser stations around the arched WSW ventilation collar band (theta ~ 0.60..0.72)
# and crisp polar oval caps at both ends (like auditorium_2016.jpg & sp_2026_1.jpg).
N_RINGS = 26
N_SEGS = 32

# Non-uniform theta distribution with crisp polar caps at 0.14 rad and pi-0.14 rad
thetas = []
for i in range(N_RINGS + 1):
    t = i / N_RINGS
    th = 0.15 + t * (math.pi - 0.30)
    thetas.append(th)

# Build outer skin vertices ring by ring
rings = []
for i, th in enumerate(thetas):
    ring = []
    # Arched circumferential ventilation collar groove near WSW shoulder (i == 5)
    is_collar = (i == 5)
    for j in range(N_SEGS):
        phi = (j / N_SEGS) * math.tau
        dr = 0.0
        # Recessed circumferential bronze louver band on WSW shoulder (arches over upper half)
        if is_collar and (phi < 1.35 or phi > math.tau - 1.35):
            dr -= 0.16
        # Recessed longitudinal equatorial louver groove along both flanks (phi near pi/2 and 3pi/2)
        if 5 <= i <= 21 and (abs(phi - 1.35) < 0.12 or abs(phi - (math.tau - 1.35)) < 0.12):
            dr -= 0.14
        ring.append(bm.verts.new(egg_point(th, phi, dr)))
    rings.append(ring)

# Build faces with ENE underside panoramic window cutout (theta ~ 2.40..2.75, bottom phi ~ pi)
# Deterministic explicit recessed window reveal (avoids pointer-ordered bmesh.ops.extrude_face_region!)
win_i_min, win_i_max = 20, 22
win_js = [j for j in range(N_SEGS) if abs(((j + 0.5) / N_SEGS) * math.tau - math.pi) < 0.32]
win_j_set = set(win_js)

for i in range(N_RINGS):
    r0, r1 = rings[i], rings[i + 1]
    for j in range(N_SEGS):
        jn = (j + 1) % N_SEGS
        if win_i_min <= i <= win_i_max and j in win_j_set:
            continue
        bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))

# Explicitly build the recessed ENE underside panoramic window box & reveal walls (0.85 m deep!)
if win_js:
    j_start = win_js[0]
    j_end = win_js[-1] + 1  # inclusive vertex index bound
    win_inner = []
    for i in range(win_i_min, win_i_max + 2):
        row = []
        for j in range(j_start, j_end + 1):
            jm = j % N_SEGS
            v_out = rings[i][jm]
            d = (EGG_CENTER - v_out.co).normalized()
            row.append(bm.verts.new(v_out.co + d * 0.85))
        win_inner.append(row)
    ni_w = win_i_max - win_i_min + 1
    nj_w = j_end - j_start
    # Back window plane inside the recess
    for ii in range(ni_w):
        for jj in range(nj_w):
            bm.faces.new((win_inner[ii][jj], win_inner[ii + 1][jj], win_inner[ii + 1][jj + 1], win_inner[ii][jj + 1]))
    # Top & bottom reveal cheeks
    for jj in range(nj_w):
        j0 = (j_start + jj) % N_SEGS
        j1 = (j_start + jj + 1) % N_SEGS
        bm.faces.new((rings[win_i_min][j0], rings[win_i_min][j1], win_inner[0][jj + 1], win_inner[0][jj]))
        bm.faces.new((rings[win_i_max + 1][j1], rings[win_i_max + 1][j0], win_inner[ni_w][jj], win_inner[ni_w][jj + 1]))
    # Left & right reveal cheeks
    for ii in range(ni_w):
        i0 = win_i_min + ii
        i1 = i0 + 1
        bm.faces.new((rings[i1][j_start % N_SEGS], rings[i0][j_start % N_SEGS], win_inner[ii][0], win_inner[ii + 1][0]))
        bm.faces.new((rings[i0][j_end % N_SEGS], rings[i1][j_end % N_SEGS], win_inner[ii + 1][nj_w], win_inner[ii][nj_w]))

# Close BOTH polar caps with concentric ringed oval caps (iconic concentric bullseye in photos!)
for end_idx, cap_th, flip in ((0, 0.075, True), (-1, math.pi - 0.075, False)):
    outer_ring = rings[end_idx]
    inner_ring = [bm.verts.new(egg_point(cap_th, (j / N_SEGS) * math.tau, -0.02)) for j in range(N_SEGS)]
    pole_v = bm.verts.new(egg_point(0.0 if flip else math.pi, 0.0, -0.01))
    for j in range(N_SEGS):
        jn = (j + 1) % N_SEGS
        if flip:
            bm.faces.new((outer_ring[jn], outer_ring[j], inner_ring[j], inner_ring[jn]))
            bm.faces.new((inner_ring[jn], inner_ring[j], pole_v))
        else:
            bm.faces.new((outer_ring[j], outer_ring[jn], inner_ring[jn], inner_ring[j]))
            bm.faces.new((inner_ring[j], inner_ring[jn], pole_v))

# Add crisp subtle architectural panel-seam grooves along major structural meridian & ring ribs
# by extruding thin flush rib collars along the two signature ventilation bands
def add_band_ribs(th_band, phi_start, phi_end, steps, rib_depth=0.14):
    """Add crisp recessed louver blades inside the signature ventilation bands."""
    for k in range(steps):
        t0 = k / steps
        t1 = (k + 0.52) / steps
        p0 = phi_start + (phi_end - phi_start) * t0
        p1 = phi_start + (phi_end - phi_start) * t1
        pts_o = [
            egg_point(th_band - 0.035, p0, -0.02),
            egg_point(th_band + 0.035, p0, -0.02),
            egg_point(th_band + 0.035, p1, -0.02),
            egg_point(th_band - 0.035, p1, -0.02),
        ]
        pts_i = [
            egg_point(th_band - 0.035, p0, -rib_depth),
            egg_point(th_band + 0.035, p0, -rib_depth),
            egg_point(th_band + 0.035, p1, -rib_depth),
            egg_point(th_band - 0.035, p1, -rib_depth),
        ]
        vo = [bm.verts.new(p) for p in pts_o]
        vi = [bm.verts.new(p) for p in pts_i]
        bm.faces.new(vo)
        for s in range(4):
            sn = (s + 1) % 4
            bm.faces.new((vo[s], vi[s], vi[sn], vo[sn]))

# Signature equatorial horizontal ribbed fin strip along SE & NW flanks (clearly visible in auditorium_2016.jpg)
for side_phi in (1.35, math.tau - 1.35):
    for k in range(28):
        th0 = 0.72 + (k / 28.0) * 1.72
        th1 = th0 + 0.028
        p_a = side_phi - 0.075
        p_b = side_phi + 0.075
        vo = [
            bm.verts.new(egg_point(th0, p_a, 0.03)),
            bm.verts.new(egg_point(th1, p_a, 0.03)),
            bm.verts.new(egg_point(th1, p_b, 0.03)),
            bm.verts.new(egg_point(th0, p_b, 0.03)),
        ]
        vi = [
            bm.verts.new(egg_point(th0, p_a, -0.14)),
            bm.verts.new(egg_point(th1, p_a, -0.14)),
            bm.verts.new(egg_point(th1, p_b, -0.14)),
            bm.verts.new(egg_point(th0, p_b, -0.14)),
        ]
        bm.faces.new(vo)
        for s in range(4):
            sn = (s + 1) % 4
            bm.faces.new((vo[s], vi[s], vi[sn], vo[sn]))

# Add crisp arched shoulder louver ribs near WSW nose (auditorium_2016.jpg)
add_band_ribs(thetas[5], -1.25, 1.25, 22, rib_depth=0.14)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("GoldenEggShell")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("GoldenEggShell", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Split sharp seam creases & louver fins while keeping the sweeping metallic egg curves silky smooth
split = obj.modifiers.new("EggEdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(24.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeScienceParkGoldenEgg",
    out_path,
    "Charles K. Kao Auditorium Golden Egg faceted anodized-aluminum ovoid shell with louver bands and nose window recess, Blender 5.2, 0.1 mm units.",
)
