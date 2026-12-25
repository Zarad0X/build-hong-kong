"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kaitak-cruise/nw_prow_loop.py -- src/landmarks/kaitak-cruise/close/nw-prow-loop.js
Sculpted NW grand entrance tubular arch ring sweeping deeply over North Terrace & Shing Fung Road roundabout (Foster + Partners, 2013).
Origin in Three.js local metres: mounted at (x=-190.0, y=11.6, z=-2.47), extending along -X to x=-64.2 (world x=-254.2).
Verified against 05.jpg (2013-11), 03.jpg (2014-11), and 02.jpg (2020-12):
- Thick (~4.6m tall), deep (~15m front-to-back) rounded tubular curved shell with a full continuous curved underside soffit.
- Lifts boldly above the L2 terrace glass balustrade (soffit crown ~20.4m, top crown ~25.6m) so open sky shows cleanly through the arch oval.
- Transitions seamlessly at |s|=1 (x=0, world x=-190.0) into ktctFacadeRibBay (SHELL_H=10.6, SHELL_D=12.6, THICK=0.68).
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


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


bm = bmesh.new()

HALF_W = 35.17
LOOP_LEN = 64.2   # outer nose reaches local x=-64.2 (world x=-254.2)
FLANK_H = 10.6    # matches ktctFacadeRibBay SHELL_H (world y=11.6..22.2m)
FLANK_D = 12.6    # matches ktctFacadeRibBay SHELL_D
FLANK_THICK = 0.68


def outer_plan(s):
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.72:
        t = (1.0 - a) / 0.28
        x = -20.0 * t
        z = sgn * HALF_W
    else:
        ang = (a / 0.72) * (math.pi * 0.5)
        ca = math.cos(ang)
        sa = math.sin(ang)
        x = -20.0 - (LOOP_LEN - 20.0) * (ca ** 0.74)
        z = sgn * HALF_W * (sa ** 0.80)
    return x, z


def inner_plan(s):
    a = abs(s)
    sgn = 1.0 if s >= 0 else -1.0
    if a >= 0.72:
        t = (1.0 - a) / 0.28
        x = -20.0 * t
        z = sgn * (HALF_W - FLANK_D)
    else:
        ang = (a / 0.72) * (math.pi * 0.5)
        ca = math.cos(ang)
        sa = math.sin(ang)
        # Deep 15.0m front-to-back tubular arch width at center crown (05.jpg!)
        x = -20.0 - (LOOP_LEN - 20.0 - 15.0) * (ca ** 0.78)
        z = sgn * (HALF_W - FLANK_D - 1.2 * (ca ** 1.1)) * (sa ** 0.84)
    return x, z


def section_point(s, phi):
    """Evaluate closed smooth tubular cross-section around phi in [0, 2*pi):
    phi = 0       : rounded outer nose lip
    phi = pi/2    : broad convex upper roof shell
    phi = pi      : rounded inner roof-park edge
    phi = 3*pi/2  : deep broad curved underside soffit belly (05.jpg!)
    At |s|=1, blends smoothly to the exact quarter-ellipse flank profile of ktctFacadeRibBay.
    """
    ox, oz = outer_plan(s)
    ix, iz = inner_plan(s)
    a = abs(s)

    # Smooth arch rise weight: 0 at flanks (|s|=1), 1 at center crown (s=0)
    u_raw = max(0.0, math.cos(a * math.pi * 0.5))
    u_arch = u_raw ** 1.15
    u_tube = max(0.0, math.cos(min(1.0, a / 0.88) * math.pi * 0.5)) ** 1.05

    # Spine parameter v in [0, 1] from outer edge (0) to inner edge (1)
    v = 0.5 * (1.0 - math.cos(phi))
    sin_p = math.sin(phi)
    cos_p = math.cos(phi)

    # ---- Flank quarter-ellipse profile (exact match to facade_rib_bay.py when u_arch=0!) ----
    theta = v * (math.pi * 0.5)
    t_flank = 1.0 - math.cos(theta)
    y_flank = FLANK_H * (math.sin(theta) ** 0.78)
    # Normal to flank quarter-ellipse pointing outward (+radial, +up)
    dr_flank = FLANK_D * math.sin(theta) * (math.pi * 0.5)
    dy_flank = FLANK_H * 0.78 * (max(1e-3, math.sin(theta)) ** (-0.22)) * math.cos(theta) * (math.pi * 0.5)
    nlen = math.hypot(dr_flank, dy_flank) or 1.0
    n_out_flank = dy_flank / nlen   # outward radial component (toward outer_plan)
    n_up_flank = dr_flank / nlen    # upward Y component
    off_flank = (FLANK_THICK * 0.5) * sin_p

    # ---- Grand tubular arch profile at crown (u_arch -> 1, 05.jpg!) ----
    # Underside soffit lifts high above the 13.2m terrace railing (local y_soffit_bot ~ 8.6m -> world 20.2m!)
    # Top crown rises to local y_top ~ 13.9m (world 25.5m!) -> ~5.3m deep thick tubular vault!
    y_center_arch = 11.45 - 0.55 * (v - 0.38) ** 2 + 1.15 * v
    # Full tubular half-height (~2.35m -> 4.7m full thick tube height across crown!)
    half_h_arch = 2.38 * (0.86 + 0.14 * math.sin(v * math.pi))
    # Slight upward camber on deep underside soffit & bold convex nose roll on outer face (05.jpg!)
    if sin_p >= 0.0:
        y_arch = y_center_arch + half_h_arch * (sin_p ** 0.86)
    else:
        # Broad deep curved underside soffit belly sweeping back cleanly over the terrace!
        y_arch = y_center_arch - (half_h_arch * 1.06) * ((-sin_p) ** 0.82)

    # Plan coordinate along outer -> inner vector (with bold rounded outer nose overhang)
    t_arch = v - 0.075 * cos_p * (1.0 - 0.35 * abs(sin_p))
    t_mix = t_flank * (1.0 - u_tube) + t_arch * u_tube

    dx_in = ix - ox
    dz_in = iz - oz
    in_len = math.hypot(dx_in, dz_in) or 1.0
    ux_out = -dx_in / in_len
    uz_out = -dz_in / in_len

    # Flank position + offset
    px_f = ox + dx_in * t_flank + ux_out * (n_out_flank * off_flank)
    pz_f = oz + dz_in * t_flank + uz_out * (n_out_flank * off_flank)
    py_f = y_flank + n_up_flank * off_flank

    # Crown tubular position
    px_a = ox + dx_in * t_mix
    pz_a = oz + dz_in * t_mix
    py_a = y_arch

    # Smooth structural blend between flank quarter-ellipse and massive tubular entrance arch
    w_pos = u_tube
    w_y = u_arch
    px = px_f * (1.0 - w_pos) + px_a * w_pos
    pz = pz_f * (1.0 - w_pos) + pz_a * w_pos
    py = py_f * (1.0 - w_y) + py_a * w_y

    # Subtle forward aerodynamic cant of the outer nose crown (05.jpg!)
    px -= 1.25 * (u_arch ** 1.3) * max(0.0, cos_p)
    return Vector((px, py, pz))


NS = 60
NPHI = 26

ring_verts = []
for i in range(NS + 1):
    s = -1.0 + 2.0 * (i / NS)
    row = []
    for j in range(NPHI):
        phi = (j / NPHI) * (2.0 * math.pi)
        p = section_point(s, phi)
        row.append(bm.verts.new(to_bl(p.x, p.y, p.z)))
    ring_verts.append(row)

# Tubular skin quads (continuous closed cross-section: outer nose + top + inner lip + deep curved underside soffit!)
for i in range(NS):
    r0 = ring_verts[i]
    r1 = ring_verts[i + 1]
    for j in range(NPHI):
        jn = (j + 1) % NPHI
        bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))

# Close both flank seam end-caps cleanly (s=-1 and s=+1)
bm.faces.new(list(reversed(ring_verts[0])))
bm.faces.new(list(ring_verts[NS]))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("KTCTNwProwLoop")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("KTCTNwProwLoop", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(42.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "ktctNwProwLoop",
    sys.argv[sys.argv.index("--") + 1],
    "Kai Tak Cruise Terminal sculpted NW grand tubular entrance arch ring with deep curved soffit (Blender 5.2.6, 0.1 mm units).",
    stable=True,
)
