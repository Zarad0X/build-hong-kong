"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/street_lamp.py -- src/landmarks/cwb-sogo/close/street-lamp.js
Causeway Bay / East Point Road & Lockhart Road classic black cast-iron gooseneck heritage street lamp
(refs/curated/02.jpg, curated/04.jpg, curated/05.jpg, refs/38.jpg).
Origin at ground base (0,0,0); post rises to 5.45 m, gooseneck curves smoothly outward along +Z
(radius 0.58 m) supporting a flared bell-dome shade at (0, 5.25, +1.16) in Three.js metres.
"""
import sys

sys.dont_write_bytecode = True

from math import cos, sin, pi, radians
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

bm = bmesh.new()

def V(x, y_three, z_three):
    return bm.verts.new((x, -z_three, y_three))

def add_lathe(profile, cx=0.0, cz=0.0, segs=14):
    """Lathe a list of (radius, y_three) pairs around vertical axis at (cx, cz)."""
    rings = []
    for r, y in profile:
        if r <= 1e-4:
            rings.append([V(cx, y, cz)])
        else:
            ring = [V(cx + r * cos(2 * pi * i / segs), y, cz + r * sin(2 * pi * i / segs)) for i in range(segs)]
            rings.append(ring)
    for k in range(len(rings) - 1):
        a, b = rings[k], rings[k + 1]
        if len(a) == 1 and len(b) > 1:
            for i in range(segs):
                bm.faces.new((a[0], b[(i + 1) % segs], b[i]))
        elif len(b) == 1 and len(a) > 1:
            for i in range(segs):
                bm.faces.new((a[i], a[(i + 1) % segs], b[0]))
        elif len(a) > 1 and len(b) > 1:
            for i in range(segs):
                ni = (i + 1) % segs
                bm.faces.new((a[i], a[ni], b[ni], b[i]))

# 1. Stepped cast-iron pedestal base, decorative collar rings & tapered shaft
post_profile = [
    (0.00, 0.00),
    (0.18, 0.00),
    (0.18, 0.22),
    (0.145, 0.30),
    (0.135, 1.05),
    (0.155, 1.12),
    (0.110, 1.24),
    (0.092, 1.38),
    (0.072, 4.95),
    (0.095, 5.04),
    (0.068, 5.14),
    (0.052, 5.45),
]
add_lathe(post_profile, 0.0, 0.0, segs=12)

# 2. Smooth sweeping semicircular gooseneck arm arching from (0, 5.45, 0) to (0, 5.45, +1.16)
R_ARC = 0.58
ARC_SEGS = 16
TUBE_SEGS = 10
TUBE_R = 0.040
arc_rings = []
for i in range(ARC_SEGS + 1):
    theta = pi * i / ARC_SEGS  # 0 at post (z=0), pi at lamp end (z=+2*R_ARC)
    cy = 5.45 + R_ARC * sin(theta)
    cz = R_ARC * (1.0 - cos(theta))
    # Tangent in YZ plane: dy = cos(theta), dz = sin(theta)
    # Normal in YZ plane pointing radially outward: ny = sin(theta), nz = -cos(theta)
    ny, nz = sin(theta), -cos(theta)
    ring = []
    for j in range(TUBE_SEGS):
        phi = 2.0 * pi * j / TUBE_SEGS
        rx = TUBE_R * cos(phi)
        rn = TUBE_R * sin(phi)
        ring.append(V(rx, cy + ny * rn, cz + nz * rn))
    arc_rings.append(ring)

for k in range(ARC_SEGS):
    r0, r1 = arc_rings[k], arc_rings[k + 1]
    for j in range(TUBE_SEGS):
        nj = (j + 1) % TUBE_SEGS
        bm.faces.new((r0[j], r0[nj], r1[nj], r1[j]))

# 3. Classic heritage bell-dome luminaire shade hanging at (0, 5.45, +1.16)
shade_profile = [
    (0.00, 5.50),
    (0.065, 5.46),
    (0.085, 5.36),
    (0.24, 5.26),
    (0.295, 5.16),
    (0.295, 5.13),
    (0.26, 5.13),
    (0.20, 5.23),
    (0.00, 5.26),
]
add_lathe(shade_profile, 0.0, R_ARC * 2.0, segs=16)

# 4. Small decorative banner bracket collar halfway up post (visible in 38.jpg & curated/02.jpg)
add_lathe([(0.082, 3.05), (0.105, 3.08), (0.105, 3.16), (0.082, 3.19)], 0.0, 0.0, segs=12)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > radians(42.0)]
bmesh.ops.split_edges(bm, edges=sharp)
bmesh.ops.triangulate(bm, faces=bm.faces)

me = bpy.data.meshes.new("SogoStreetLamp")
bm.to_mesh(me)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(me, "sogoStreetLamp", out, "Causeway Bay gooseneck cast-iron heritage street lamp (Blender 5.2).")
