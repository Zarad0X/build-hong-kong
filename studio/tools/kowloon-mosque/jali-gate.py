import sys; sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

# Sculpted ornate interlaced pointed-arch metal fence & gate bay along Nathan Road frontage.
# Verified against 03_jun2026_02.jpg, 25_night_02.jpg, 26_night_10.jpg:
#   - Bay width 1.88 m, height 2.02 m (origin at bottom center, facing -Y -> Three.js +Z)
#   - Outer rectangular frame, slender vertical pickets, sweeping intersecting pointed-arch tracery
#     in the upper arch zone, and 7 turned Mughal onion-bud spearhead finials crowning the top rail!

bm = bmesh.new()


def add_box(cx, cy, cz, wx, wy, wz):
    hx, hy, hz = wx * 0.5, wy * 0.5, wz * 0.5
    pts = [
        (cx - hx, cy - hy, cz - hz), (cx + hx, cy - hy, cz - hz),
        (cx + hx, cy + hy, cz - hz), (cx - hx, cy + hy, cz - hz),
        (cx - hx, cy - hy, cz + hz), (cx + hx, cy - hy, cz + hz),
        (cx + hx, cy + hy, cz + hz), (cx - hx, cy + hy, cz + hz),
    ]
    vs = [bm.verts.new(p) for p in pts]
    for f in [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (2, 3, 7, 6),
        (1, 2, 6, 5), (3, 0, 4, 7),
    ]:
        bm.faces.new([vs[k] for k in f])


def add_tube_path(pts, half_w=0.015, half_d=0.018):
    """Sweep rectangular metal bar along a 2D curve in (x, z) plane (y=0)."""
    for i in range(len(pts) - 1):
        x0, z0 = pts[i]
        x1, z1 = pts[i + 1]
        dx, dz = x1 - x0, z1 - z0
        L = math.hypot(dx, dz)
        if L < 1e-4:
            continue
        nx, nz = -dz / L * half_w, dx / L * half_w
        # Extend slightly by 0.006 m at joints to prevent micro gaps
        ux, uz = dx / L * 0.006, dz / L * 0.006
        p00 = (x0 - ux - nx, -half_d, z0 - uz - nz)
        p01 = (x0 - ux + nx, -half_d, z0 - uz + nz)
        p02 = (x0 - ux + nx,  half_d, z0 - uz + nz)
        p03 = (x0 - ux - nx,  half_d, z0 - uz - nz)
        p10 = (x1 + ux - nx, -half_d, z1 + uz - nz)
        p11 = (x1 + ux + nx, -half_d, z1 + uz + nz)
        p12 = (x1 + ux + nx,  half_d, z1 + uz + nz)
        p13 = (x1 + ux - nx,  half_d, z1 + uz - nz)
        vs = [bm.verts.new(p) for p in (p00, p01, p02, p03, p10, p11, p12, p13)]
        for f in [
            (0, 3, 2, 1), (4, 5, 6, 7),
            (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7),
        ]:
            bm.faces.new([vs[k] for k in f])


def add_finial(cx, z_base):
    """Turned Mughal bud/spearhead finial crowning top rail (octagonal revolve)."""
    prof = [
        (0.018, z_base),
        (0.030, z_base + 0.03),
        (0.016, z_base + 0.06),
        (0.044, z_base + 0.12),
        (0.038, z_base + 0.17),
        (0.016, z_base + 0.23),
        (0.004, z_base + 0.28),
    ]
    n_seg = 8
    rings = []
    for r, z in prof:
        rings.append([bm.verts.new((cx + r * math.cos(2 * math.pi * s / n_seg),
                                    r * math.sin(2 * math.pi * s / n_seg), z)) for s in range(n_seg)])
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(n_seg):
            s2 = (s + 1) % n_seg
            bm.faces.new((r0[s], r0[s2], r1[s2], r1[s]))
    top_v = bm.verts.new((cx, 0.0, z_base + 0.295))
    for s in range(n_seg):
        bm.faces.new((rings[-1][s], rings[-1][(s + 1) % n_seg], top_v))


W = 1.88
HW = W * 0.5  # 0.94
H_TOP = 1.84

# 1. Outer frame rails & side stiles
add_box(-HW + 0.025, 0.0, H_TOP * 0.5, 0.05, 0.05, H_TOP)
add_box( HW - 0.025, 0.0, H_TOP * 0.5, 0.05, 0.05, H_TOP)
add_box(0.0, 0.0, 0.04, W, 0.045, 0.05)
add_box(0.0, 0.0, 0.96, W, 0.04, 0.04)  # mid transom rail
add_box(0.0, 0.0, H_TOP, W, 0.05, 0.055)  # top rail

# 2. Vertical pickets (7 inner bars spanning full height)
n_pickets = 7
for i in range(1, n_pickets + 1):
    px = -HW + i * (W / (n_pickets + 1))
    add_box(px, 0.0, H_TOP * 0.5, 0.022, 0.022, H_TOP - 0.04)

# 3. Signature interlaced pointed Islamic arches in upper zone (z = 0.96 .. 1.82 m)
# One large central pointed arch spanning full bay + 2 overlapping offset half-arches creating diamond lattice!
def pointed_arch_pts(x_ctr, half_w, z0, z1, steps=10):
    pts = []
    for s in (-1, 1):
        side = []
        for i in range(steps + 1):
            u = i / steps
            x = x_ctr + s * half_w * ((1.0 - u) ** 0.80)
            z = z0 + (z1 - z0) * (math.sin(u * math.pi * 0.5) ** 0.88)
            side.append((x, z))
        if s == -1:
            pts.extend(side)
        else:
            pts.extend(reversed(side[:-1]))
    return pts

# Main sweeping central pointed arch
add_tube_path(pointed_arch_pts(0.0, HW - 0.04, 0.98, 1.80, 10), 0.016, 0.018)
# Second nested inner pointed arch
add_tube_path(pointed_arch_pts(0.0, HW * 0.68, 0.98, 1.66, 8), 0.013, 0.016)
# Twin flanking interlaced pointed arches (clipped cleanly to bay bounds!)
for sx in (-1, 1):
    raw = pointed_arch_pts(sx * HW * 0.48, HW * 0.48, 0.98, 1.62, 8)
    clipped = [(max(-HW + 0.03, min(HW - 0.03, x)), z) for (x, z) in raw]
    add_tube_path(clipped, 0.013, 0.016)

# 4. 7 turned Mughal spearhead/bud finials along the top cresting rail
for i in range(7):
    fx = -HW + 0.14 + i * ((W - 0.28) / 6.0)
    add_finial(fx, H_TOP + 0.025)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(40.0)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("KowloonMosqueGateArch")
bm.to_mesh(mesh)
bm.free()

out_path = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "shots/kowloon-mosque/jali-gate.js"
write_mesh(
    mesh,
    "kowloonMosqueGateArch",
    out_path,
    "Kowloon Mosque sculpted interlaced pointed-arch metal perimeter fence and gate bay with Mughal bud finials (Blender 5.2.6 LTS).",
)
