"""Sha Tin Che Kung Temple iconic golden brass Wheel of Fortune (沙田車公廟銅轉運風車).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/fortune_windmill.py -- src/landmarks/che-kung-temple/close/fortune-windmill.js
Local metres: origin at brass base bottom (Z=0), total height ~1.22 m, wheel faces -Y in Blender (+Z in Three.js).
Matches Che_Kung_Temple_12.jpg & Windmill_windmill_for_the_land....jpg (4 cambered fan blades on turned bell stand).
100% deterministic explicit lathe & parametric cambered fan-blade construction.
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def cap_ring(ring, flip=False):
    pts = [v.co.copy() for v in ring]
    ctr = sum(pts, Vector((0.0, 0.0, 0.0))) / len(pts)
    cv = bm.verts.new(ctr)
    vs = [bm.verts.new(p) for p in pts]
    n = len(vs)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((cv, vs[j], vs[i]) if flip else (cv, vs[i], vs[j]))


def add_lathe(profile, segs=20, axis="Z", origin=(0.0, 0.0, 0.0)):
    ox, oy, oz = origin
    rings = []
    for r, t in profile:
        ring = []
        for i in range(segs):
            a = 2.0 * math.pi * i / segs
            ca, sa = math.cos(a), math.sin(a)
            if axis == "Z":
                pt = (ox + r * ca, oy + r * sa, oz + t)
            else:  # Y-axis horizontal hub/axle (facing -Y)
                pt = (ox + r * ca, oy + t, oz + r * sa)
            ring.append(bm.verts.new(pt))
        rings.append(ring)
    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        for i in range(segs):
            j = (i + 1) % segs
            if axis == "Z":
                bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
            else:
                bm.faces.new((r0[j], r0[i], r1[i], r1[j]))
    cap_ring(rings[0], flip=(axis == "Z"))
    cap_ring(rings[-1], flip=(axis != "Z"))


def add_cambered_blade(hub_pos, angle_deg, r_inner=0.06, r_outer=0.42, thick=0.014):
    """Build one sculpted organic cupped brass fan blade (curved paddle profile twisted by 24 deg)."""
    hx, hy, hz = hub_pos
    rot_y = Matrix.Rotation(math.radians(angle_deg), 4, "Y")
    # Build solid blade via 7 radial stations x 5 chord stations (front & back faces + perimeter edge)
    nr = 7
    nc = 5
    front_grid = []
    back_grid = []
    for ir in range(nr + 1):
        u = ir / nr  # 0 at spoke root, 1 at rounded paddle tip
        r = r_inner + (r_outer - r_inner) * u
        # Classic Che Kung Temple brass blade silhouette: narrow stem flaring to rounded heart/paddle fan!
        if u < 0.22:
            half_w = 0.026 + 0.030 * (u / 0.22)
        else:
            s = (u - 0.22) / 0.78
            half_w = 0.056 + 0.135 * math.sin(s * math.pi * 0.78) * (0.45 + 0.55 * (1.0 - s * 0.45))
        # Asymmetric trailing flare like real spun copper windmill vanes
        lead_w = half_w * 0.78
        trail_w = half_w * 1.18
        # Aerodynamic pitch twist increases from root toward tip
        pitch = math.radians(16.0 + 18.0 * u)
        cp, sp = math.cos(pitch), math.sin(pitch)
        f_row = []
        b_row = []
        for ic in range(nc + 1):
            v = ic / nc  # 0 at leading edge, 1 at trailing edge
            chord = -lead_w + (lead_w + trail_w) * v
            # Gentle concave cup across chord + soft rounded tip taper
            cup = 0.022 * math.sin(v * math.pi) * math.sin(u * math.pi)
            edge_t = thick * (0.45 + 0.55 * math.sin(v * math.pi)) * (1.0 - 0.35 * u)
            # Local blade coordinates: +Z radial outward, +X chord, -Y front normal
            lx = chord * cp
            ly_mid = chord * sp + cup
            lz = r
            nx = -sp
            ny = cp
            pf = rot_y @ Vector((lx + nx * edge_t * 0.5, ly_mid - ny * edge_t * 0.5, lz))
            pb = rot_y @ Vector((lx - nx * edge_t * 0.5, ly_mid + ny * edge_t * 0.5, lz))
            f_row.append(bm.verts.new((hx + pf.x, hy + pf.y, hz + pf.z)))
            b_row.append(bm.verts.new((hx + pb.x, hy + pb.y, hz + pb.z)))
        front_grid.append(f_row)
        back_grid.append(b_row)

    # Front & back faces
    for ir in range(nr):
        for ic in range(nc):
            bm.faces.new((front_grid[ir][ic], front_grid[ir + 1][ic], front_grid[ir + 1][ic + 1], front_grid[ir][ic + 1]))
            bm.faces.new((back_grid[ir][ic], back_grid[ir][ic + 1], back_grid[ir + 1][ic + 1], back_grid[ir + 1][ic]))
    # Stitch all 4 perimeter rims closed
    for ir in range(nr):
        bm.faces.new((front_grid[ir][0], back_grid[ir][0], back_grid[ir + 1][0], front_grid[ir + 1][0]))
        bm.faces.new((front_grid[ir][nc], front_grid[ir + 1][nc], back_grid[ir + 1][nc], back_grid[ir][nc]))
    for ic in range(nc):
        bm.faces.new((front_grid[0][ic], front_grid[0][ic + 1], back_grid[0][ic + 1], back_grid[0][ic]))
        bm.faces.new((front_grid[nr][ic], back_grid[nr][ic], back_grid[nr][ic + 1], front_grid[nr][ic + 1]))


# 1. Turned flared bell-shaped brass pedestal stand with decorative torus rings (Z = 0.0 .. 0.78 m)
add_lathe(
    [
        (0.24, 0.00),
        (0.24, 0.03),
        (0.19, 0.06),
        (0.13, 0.14),
        (0.082, 0.24),
        (0.072, 0.30),
        (0.105, 0.35),  # prominent lower torus boss matching photo
        (0.068, 0.40),
        (0.056, 0.56),
        (0.082, 0.62),  # upper decorative neck collar
        (0.052, 0.67),
        (0.052, 0.78),
    ],
    segs=20,
    axis="Z",
)

# 2. Horizontal axle housing & central boss cap at Z = 0.78 m (wheel plane at y = -0.09 m)
add_lathe(
    [
        (0.065, 0.06),
        (0.065, -0.05),
        (0.088, -0.07),
        (0.088, -0.11),
        (0.062, -0.14),
        (0.032, -0.165),
        (0.010, -0.175),
    ],
    segs=16,
    axis="Y",
    origin=(0.0, 0.0, 0.78),
)

# 3. Four iconic sculpted golden brass fortune blades set at dynamic 18-degree pinwheel offset
for k in range(4):
    add_cambered_blade((0.0, -0.095, 0.78), angle_deg=18.0 + k * 90.0)

mesh = bpy.data.meshes.new("CheKungFortuneWindmill")
bm.to_mesh(mesh)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "cheKungFortuneWindmill",
    out,
    "Sha Tin Che Kung Temple golden brass Wheel of Fortune (Blender 5.2.6 LTS), 0.1 mm units.",
)
