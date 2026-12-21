import sys; sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

bpy.ops.wm.read_factory_settings(use_empty=True)
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

# Sculpted Mughal shouldered/cusped pointed-arch spandrel & recessed jali mullion frame.
# Verified directly against close-up photos 06_facade_2017.jpg & 07_namesign_2017.jpg:
#   - Outer bay width 2.16 m, height 4.46 m, depth 0.34 m (back at y=0, front projecting to y=-0.34 -> Three.js +Z)
#   - Flanking vertical pilasters, Mughal shoulder-pinched horseshoe/pointed arch curve,
#     recessed rectangular border molding framing the spandrel, and crisp 3x6 recessed jali lattice mullions.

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


def arch_curve_right(n=14):
    """Right-side Mughal shouldered pointed arch from spring (0.92, 2.74) to apex (0.0, 4.18)."""
    pts = []
    # 1. Iconic slight Mughal inward shoulder cusp (z = 2.74 -> 2.94, x = 0.92 -> 0.835 -> 0.90)
    shoulder = [
        (0.92, 2.70),
        (0.84, 2.80),
        (0.845, 2.92),
        (0.895, 3.08),
    ]
    pts.extend(shoulder)
    # 2. Smooth swelling pointed ogival arch to crisp apex at (0.0, 4.18)
    x0, z0 = 0.895, 3.08
    z_top = 4.18
    for i in range(1, n + 1):
        u = i / n
        # Smooth pointed Mughal ogee curve
        x = x0 * ((1.0 - u) ** 0.72) * (1.0 + 0.14 * math.sin(u * math.pi) * (1.0 - u))
        if i == n:
            x = 0.0
        z = z0 + (z_top - z0) * (math.sin(u * math.pi * 0.5) ** 0.84)
        pts.append((x, z))
    return pts


W = 2.16
H = 4.46
HW = W * 0.5  # 1.08
OPEN_HW = 0.92
PIL_W = HW - OPEN_HW  # 0.16
D_FULL = 0.34
D_RECESSED = 0.28

# 1. Left & right full-height vertical pilasters (z = 0 .. H)
for s in (-1, 1):
    add_box(s * (HW - PIL_W * 0.5), -D_FULL * 0.5, H * 0.5, PIL_W, D_FULL, H)

# 2. Top architrave cap bar above recessed spandrel molding
add_box(0.0, -D_FULL * 0.5, H - 0.08, W, D_FULL, 0.16)

# 3. Sculpted Mughal arch spandrel (extruded cleanly from y = -0.02 to y = -D_RECESSED, with projecting raised outer molding lip)
r_pts = arch_curve_right(14)
# Build left and right halves symmetrically so every quad is clean & non-self-intersecting!
for s in (1, -1):
    # Spandrel top corners at z = H - 0.14, outer x = s * OPEN_HW
    z_top_box = H - 0.14
    for i in range(len(r_pts) - 1):
        x0, z0 = s * r_pts[i][0], r_pts[i][1]
        x1, z1 = s * r_pts[i + 1][0], r_pts[i + 1][1]
        # Map each curve segment to outer corner / top edge for clean solid spandrel quads!
        # Project vertically to z_top_box if near top, else diagonally toward outer corner (s*OPEN_HW, z_top_box)
        ox0 = s * OPEN_HW if i < 5 else s * (OPEN_HW * (1.0 - (i - 5) / (len(r_pts) - 5)))
        ox1 = s * OPEN_HW if (i + 1) < 5 else s * (OPEN_HW * (1.0 - (i + 1 - 5) / (len(r_pts) - 5)))
        oz0 = z0 if i < 5 else z_top_box
        oz1 = z1 if (i + 1) < 5 else z_top_box
        # Front face (y = -D_RECESSED) and back face (y = -0.02)
        if abs(ox0 - x0) < 1e-4 and abs(oz0 - z0) < 1e-4:
            oz0 = z_top_box
        if abs(ox1 - x1) < 1e-4 and abs(oz1 - z1) < 1e-4:
            oz1 = z_top_box
        # Construct prism wedge between (x0,z0)-(x1,z1) and (ox1,oz1)-(ox0,oz0)
        poly = [(x0, z0), (x1, z1), (ox1, oz1), (ox0, oz0)]
        # Deduplicate coincident points (e.g. corner triangle)
        clean = []
        for p in poly:
            if not clean or math.hypot(p[0] - clean[-1][0], p[1] - clean[-1][1]) > 1e-4:
                clean.append(p)
        if len(clean) >= 3 and math.hypot(clean[0][0] - clean[-1][0], clean[0][1] - clean[-1][1]) < 1e-4:
            clean.pop()
        if len(clean) < 3:
            continue
        yf, yb = -D_RECESSED, -0.02
        vf = [bm.verts.new((px, yf, pz)) for (px, pz) in clean]
        vb = [bm.verts.new((px, yb, pz)) for (px, pz) in clean]
        # Ensure consistent winding
        if s == 1:
            bm.faces.new(vf)
            bm.faces.new(list(reversed(vb)))
            for k in range(len(clean)):
                k2 = (k + 1) % len(clean)
                bm.faces.new((vf[k], vb[k], vb[k2], vf[k2]))
        else:
            bm.faces.new(list(reversed(vf)))
            bm.faces.new(vb)
            for k in range(len(clean)):
                k2 = (k + 1) % len(clean)
                bm.faces.new((vf[k2], vb[k2], vb[k], vf[k]))

    # Add raised crisp recessed-frame arch molding bead along the arch rim (06_facade_2017.jpg)
    for i in range(len(r_pts) - 1):
        x0, z0 = s * r_pts[i][0], r_pts[i][1]
        x1, z1 = s * r_pts[i + 1][0], r_pts[i + 1][1]
        dx, dz = x1 - x0, z1 - z0
        L = math.hypot(dx, dz)
        if L < 1e-4:
            continue
        # Outward normal in XZ plane (pointing into spandrel)
        nx = -dz / L if s == 1 else dz / L
        nz = dx / L if s == 1 else -dx / L
        # Ensure normal points away from arch center (0, 2.5)
        if nx * ((x0 + x1) * 0.5) + nz * ((z0 + z1) * 0.5 - 2.5) < 0:
            nx, nz = -nx, -nz
        w_bead = 0.045
        p_in0, p_in1 = (x0, z0), (x1, z1)
        p_out0, p_out1 = (x0 + nx * w_bead, z0 + nz * w_bead), (x1 + nx * w_bead, z1 + nz * w_bead)
        yf, yb = -D_FULL + 0.02, -D_RECESSED
        ring_f = [bm.verts.new((p[0], yf, p[1])) for p in (p_in0, p_in1, p_out1, p_out0)]
        ring_b = [bm.verts.new((p[0], yb, p[1])) for p in (p_in0, p_in1, p_out1, p_out0)]
        bm.faces.new(ring_f)
        bm.faces.new(list(reversed(ring_b)))
        for k in range(4):
            k2 = (k + 1) % 4
            bm.faces.new((ring_f[k], ring_b[k], ring_b[k2], ring_f[k2]))

# 4. Recessed 3-col x 6-row jali screen stone mullion grid (07_namesign_2017.jpg)
# Sitting behind the arch reveal at y = -0.10 .. -0.02 m
def arch_half_width_at_z(z):
    if z <= 2.70:
        return OPEN_HW
    if z >= 4.16:
        return 0.0
    for i in range(len(r_pts) - 1):
        x0, z0 = r_pts[i]
        x1, z1 = r_pts[i + 1]
        if (z0 <= z <= z1) or (z1 <= z <= z0):
            t = (z - z0) / (z1 - z0) if abs(z1 - z0) > 1e-5 else 0.0
            return x0 + (x1 - x0) * t
    return 0.0

# 2 internal vertical mullions dividing opening into 3 square jali columns
for mx in (-OPEN_HW / 3.0, OPEN_HW / 3.0):
    # Find max z where arch_half_width >= abs(mx)
    z_max = 4.16
    for z_test in [2.70 + k * 0.04 for k in range(38)]:
        if arch_half_width_at_z(z_test) < abs(mx) + 0.02:
            z_max = z_test
            break
    add_box(mx, -0.09, z_max * 0.5, 0.055, 0.11, z_max)

# 5 internal horizontal mullions dividing height into 6 square jali rows
for row in range(1, 6):
    mz = row * 0.65
    hw_here = arch_half_width_at_z(mz)
    if hw_here > 0.12:
        add_box(0.0, -0.09, mz, hw_here * 2.0 + 0.02, 0.11, 0.055)

# Bottom window sill ledge
add_box(0.0, -D_FULL * 0.45, 0.04, W, D_FULL * 0.9, 0.08)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp_edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(32.0)]
if sharp_edges:
    bmesh.ops.split_edges(bm, edges=sharp_edges)

mesh = bpy.data.meshes.new("KowloonMosqueArch")
bm.to_mesh(mesh)
bm.free()

out_path = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "shots/kowloon-mosque/arch-frame.js"
write_mesh(
    mesh,
    "kowloonMosqueArch",
    out_path,
    "Kowloon Mosque sculpted Mughal shouldered pointed-arch spandrel and 3x6 jali mullion frame (Blender 5.2.6 LTS).",
)
