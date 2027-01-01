"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chi-lin/lantern.py -- src/landmarks/chi-lin/close/lantern.js
Tang-dynasty bronze lotus pedestal eternal lantern (銅蓮花長明燈) at the centre of the Lotus Pond Courtyard.
Metres, origin at base centre on stone plinth, Z up. Total height ~3.26 m.
Slimmer graceful concave fluted column, pierced bronze lattice chamber grille & sweeping canopy (ref: 65.jpg, 43.jpg, 05.jpg).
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


def add_lathe(profile, segs=16, phase=0.0, flute_amp=0.0, flute_z0=0.0, flute_z1=0.0):
    """Revolve (r, z) profile around Z axis with optional vertical fluting."""
    rings = []
    for r, z in profile:
        ring = []
        for k in range(segs):
            a = phase + k * 2.0 * math.pi / segs
            rr = r
            if flute_amp > 0.0 and flute_z0 <= z <= flute_z1:
                rr *= 1.0 + flute_amp * math.cos(segs * 0.5 * a)
            ring.append(bm.verts.new(Vector((rr * math.cos(a), rr * math.sin(a), z))))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_bar(p0, p1, half_w, half_t):
    """Oriented rectangular bar connecting p0 to p1."""
    d = p1 - p0
    if d.length < 1e-5:
        return
    u = d.normalized()
    ref = Vector((0.0, 0.0, 1.0)) if abs(u.z) < 0.9 else Vector((1.0, 0.0, 0.0))
    n1 = u.cross(ref).normalized() * half_w
    n2 = u.cross(n1).normalized() * half_t
    r0 = [bm.verts.new(p0 - n1 - n2), bm.verts.new(p0 + n1 - n2), bm.verts.new(p0 + n1 + n2), bm.verts.new(p0 - n1 + n2)]
    r1 = [bm.verts.new(p1 - n1 - n2), bm.verts.new(p1 + n1 - n2), bm.verts.new(p1 + n1 + n2), bm.verts.new(p1 - n1 + n2)]
    for j in range(4):
        jn = (j + 1) % 4
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


# 1. Stepped octagonal base + gracefully slender concave fluted bronze column (z=0..1.52, ref 65.jpg)
base_profile = [
    (0.56, 0.00), (0.54, 0.07), (0.43, 0.15), (0.36, 0.24),
    (0.28, 0.38), (0.21, 0.58), (0.175, 0.84), (0.160, 1.12),
    (0.165, 1.28), (0.20, 1.40), (0.28, 1.50), (0.34, 1.54),
]
add_lathe(base_profile, segs=16, phase=math.pi / 16.0, flute_amp=0.065, flute_z0=0.24, flute_z1=1.34)

# 2. Hexagonal lotus bowl collar & stepped lantern tray (z=1.52..1.80)
bowl_profile = [
    (0.32, 1.52), (0.45, 1.60), (0.53, 1.68), (0.56, 1.75),
    (0.50, 1.80), (0.44, 1.82),
]
add_lathe(bowl_profile, segs=6, phase=math.pi / 6.0)

# 3. Hexagonal bronze lantern chamber with fine pierced lattice grille mullions (z=1.80..2.54)
R_ch = 0.42
z_lo, z_hi = 1.80, 2.54
for k in range(6):
    a = math.pi / 6.0 + k * math.pi / 3.0
    a2 = math.pi / 6.0 + (k + 1) * math.pi / 3.0
    c0 = Vector((R_ch * math.cos(a), R_ch * math.sin(a), 0.0))
    c1 = Vector((R_ch * math.cos(a2), R_ch * math.sin(a2), 0.0))
    # Corner mullion post
    add_bar(Vector((c0.x, c0.y, z_lo)), Vector((c0.x, c0.y, z_hi)), 0.032, 0.032)
    # Top, bottom & 3 intermediate horizontal lattice bars per face
    for frac, thk in ((0.03, 0.024), (0.27, 0.012), (0.50, 0.012), (0.73, 0.012), (0.97, 0.024)):
        zb = z_lo + (z_hi - z_lo) * frac
        add_bar(Vector((c0.x, c0.y, zb)), Vector((c1.x, c1.y, zb)), thk, 0.016)
    # 3 vertical pierced lattice mullions per face so daytime chamber reads as dark bronze grille (65.jpg!)
    for frac in (0.25, 0.50, 0.75):
        p = c0.lerp(c1, frac)
        add_bar(Vector((p.x, p.y, z_lo + 0.02)), Vector((p.x, p.y, z_hi - 0.02)), 0.012, 0.015)

# 4. Sweeping hexagonal curved Tang canopy roof with upturned ridge scrolls (z=2.52..2.94)
roof_rings = []
roof_stations = [
    (0.00, 0.76, 2.58, 0.062),
    (0.18, 0.65, 2.56, 0.034),
    (0.42, 0.50, 2.64, 0.016),
    (0.70, 0.32, 2.76, 0.006),
    (0.92, 0.18, 2.88, 0.002),
    (1.00, 0.13, 2.94, 0.000),
]
for _, rad, zbase, flare in roof_stations:
    ring = []
    for k in range(12):
        a = math.pi / 6.0 + k * math.pi / 6.0
        is_corner = (k % 2 == 0)
        rr = rad * (1.07 if is_corner else 0.89)
        zz = zbase + (flare if is_corner else 0.0)
        ring.append(bm.verts.new(Vector((rr * math.cos(a), rr * math.sin(a), zz))))
    roof_rings.append(ring)
for i in range(len(roof_rings) - 1):
    r0, r1 = roof_rings[i], roof_rings[i + 1]
    for j in range(12):
        jn = (j + 1) % 12
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
bm.faces.new(list(reversed(roof_rings[0])))
bm.faces.new(roof_rings[-1])

# Curled corner scroll tips (蕨手)
for k in range(6):
    a = math.pi / 6.0 + k * math.pi / 3.0
    cx, cy = 0.82 * math.cos(a), 0.82 * math.sin(a)
    scroll_prof = [(0.024, 2.60), (0.048, 2.64), (0.045, 2.68), (0.016, 2.72)]
    s_rings = []
    for r, z in scroll_prof:
        s_rings.append([bm.verts.new(Vector((cx + r * math.cos(j * math.pi / 3.0), cy + r * math.sin(j * math.pi / 3.0), z))) for j in range(6)])
    for i in range(len(s_rings) - 1):
        for j in range(6):
            jn = (j + 1) % 6
            bm.faces.new((s_rings[i][j], s_rings[i][jn], s_rings[i + 1][jn], s_rings[i + 1][j]))
    bm.faces.new(list(reversed(s_rings[0])))
    bm.faces.new(s_rings[-1])

# 5. Carved lotus-bud crown finial (寶珠, z=2.93..3.28)
finial_profile = [
    (0.15, 2.93), (0.18, 2.97), (0.13, 3.02), (0.16, 3.09),
    (0.15, 3.16), (0.09, 3.22), (0.02, 3.28),
]
add_lathe(finial_profile, segs=12, phase=0.0)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.72]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("ChiLinBronzeLantern")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "chiLinBronzeLantern", sys.argv[sys.argv.index("--") + 1],
           "Chi Lin Nunnery Tang bronze lotus eternal lantern, Blender 5.2.6 LTS, 0.1 mm units.")
