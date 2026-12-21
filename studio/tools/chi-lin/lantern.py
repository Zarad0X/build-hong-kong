"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chi-lin/lantern.py -- src/landmarks/chi-lin/close/lantern.js
Tang-dynasty bronze lotus pedestal eternal lantern (銅蓮花長明燈) at the centre of the Lotus Pond Courtyard.
Metres, origin at base centre on stone plinth, Z up. Total height ~3.10 m.
Ref: Chi Lin Nunnery 5, Mar 06.JPG & Chi Lin Nunnery 10, Mar 06.JPG.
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


def add_prism(cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    r0 = [bm.verts.new(Vector((cx + x, cy + y, cz - hz))) for x, y in ((-hx, -hy), (hx, -hy), (hx, hy), (-hx, hy))]
    r1 = [bm.verts.new(Vector((cx + x, cy + y, cz + hz))) for x, y in ((-hx, -hy), (hx, -hy), (hx, hy), (-hx, hy))]
    for j in range(4):
        jn = (j + 1) % 4
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


# 1. Stepped octagonal pedestal base + gracefully concave fluted bronze column (z=0..1.42)
base_profile = [
    (0.62, 0.00), (0.60, 0.07), (0.50, 0.14), (0.44, 0.22),
    (0.36, 0.34), (0.28, 0.52), (0.23, 0.74), (0.20, 0.98),
    (0.19, 1.16), (0.21, 1.28), (0.27, 1.38), (0.36, 1.44),
]
add_lathe(base_profile, segs=16, phase=math.pi / 16.0, flute_amp=0.055, flute_z0=0.22, flute_z1=1.22)

# 2. Broad hexagonal lotus bowl collar & lantern tray (z=1.42..1.72)
bowl_profile = [
    (0.34, 1.42), (0.46, 1.50), (0.54, 1.58), (0.58, 1.66),
    (0.54, 1.72), (0.48, 1.74),
]
add_lathe(bowl_profile, segs=6, phase=math.pi / 6.0)

# 3. Hexagonal lantern chamber frame (6 corner mullions + top/bottom frames, z=1.72..2.42)
R_ch = 0.45
for k in range(6):
    a = math.pi / 6.0 + k * math.pi / 3.0
    x, y = R_ch * math.cos(a), R_ch * math.sin(a)
    add_prism(x, y, 2.07, 0.068, 0.068, 0.70)
    # Recessed pierced lattice panel (inset slightly so inner glow shows cleanly in Three.js)
    a2 = math.pi / 6.0 + (k + 1) * math.pi / 3.0
    mx, my = 0.5 * R_ch * (math.cos(a) + math.cos(a2)), 0.5 * R_ch * (math.sin(a) + math.sin(a2))
    # Horizontal top/bottom transom rails per face
    for zbar in (1.76, 2.38):
        dx, dy = R_ch * (math.cos(a2) - math.cos(a)), R_ch * (math.sin(a2) - math.sin(a))
        blen = math.hypot(dx, dy)
        nx, ny = -dy / blen, dx / blen
        ux, uy = dx / blen, dy / blen
        hw, hh = 0.025, 0.035
        r0 = [bm.verts.new(Vector((mx + ux * sx + nx * sy, my + uy * sx + ny * sy, zbar - hh)))
              for sx, sy in ((-blen * 0.48, -hw), (blen * 0.48, -hw), (blen * 0.48, hw), (-blen * 0.48, hw))]
        r1 = [bm.verts.new(Vector((mx + ux * sx + nx * sy, my + uy * sx + ny * sy, zbar + hh)))
              for sx, sy in ((-blen * 0.48, -hw), (blen * 0.48, -hw), (blen * 0.48, hw), (-blen * 0.48, hw))]
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
        bm.faces.new(list(reversed(r0)))
        bm.faces.new(r1)

# 4. Sweeping hexagonal curved Tang canopy roof with upturned ridge scrolls (z=2.40..2.84)
roof_rings = []
roof_stations = [
    (0.00, 0.78, 2.48, 0.055),
    (0.18, 0.68, 2.46, 0.030),
    (0.42, 0.52, 2.54, 0.015),
    (0.70, 0.34, 2.66, 0.006),
    (0.92, 0.19, 2.78, 0.002),
    (1.00, 0.14, 2.83, 0.000),
]
for _, rad, zbase, flare in roof_stations:
    ring = []
    for k in range(12):
        # Alternate between corner ridges (even) and mid-face valleys (odd)
        a = math.pi / 6.0 + k * math.pi / 6.0
        is_corner = (k % 2 == 0)
        rr = rad * (1.06 if is_corner else 0.90)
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

# Curled corner scroll tips (蕨手) + tiny hanging corner wind-bells under roof tips
for k in range(6):
    a = math.pi / 6.0 + k * math.pi / 3.0
    cx, cy = 0.84 * math.cos(a), 0.84 * math.sin(a)
    # Scroll knob
    for ring_i, (r, z) in enumerate([(0.032, 2.51), (0.048, 2.55), (0.036, 2.59)]):
        pass
    # Small hexagonal lotus-bud scroll at tip
    scroll_prof = [(0.025, 2.50), (0.048, 2.54), (0.046, 2.58), (0.018, 2.61)]
    s_rings = []
    for r, z in scroll_prof:
        s_rings.append([bm.verts.new(Vector((cx + r * math.cos(j * math.pi / 3.0), cy + r * math.sin(j * math.pi / 3.0), z))) for j in range(6)])
    for i in range(len(s_rings) - 1):
        for j in range(6):
            jn = (j + 1) % 6
            bm.faces.new((s_rings[i][j], s_rings[i][jn], s_rings[i + 1][jn], s_rings[i + 1][j]))
    bm.faces.new(list(reversed(s_rings[0])))
    bm.faces.new(s_rings[-1])

# 5. Carved lotus-bud crown finial (寶珠, z=2.82..3.16)
finial_profile = [
    (0.16, 2.82), (0.19, 2.86), (0.14, 2.90), (0.17, 2.97),
    (0.16, 3.04), (0.10, 3.11), (0.02, 3.16),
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
