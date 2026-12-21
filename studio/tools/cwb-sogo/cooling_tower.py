"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cwb-sogo/cooling_tower.py -- src/landmarks/cwb-sogo/close/cooling-tower.js
East Point Centre rooftop circular FRP cooling tower drum, flared venturi fan shroud,
intake louver ribs, and 6-blade axial fan assembly (verified from LandsD Z19 orthophoto & refs/18.jpg).
Origin at roof deck contact (0,0,0), outer diameter = 4.20 m, height = 3.55 m.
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

def add_lathe(profile, segs=24):
    rings = []
    for r, y in profile:
        if r <= 1e-4:
            rings.append([V(0.0, y, 0.0)])
        else:
            rings.append([V(r * cos(2 * pi * i / segs), y, r * sin(2 * pi * i / segs)) for i in range(segs)])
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

# 1. Main circular FRP cooling tower basin, intake louver ring, tapered shell, and flared fan stack
shell_profile = [
    (0.00, 0.00),
    (2.05, 0.00),
    (2.10, 0.55),   # Cold water basin lip
    (1.92, 0.62),   # Recessed air-intake louver zone
    (1.92, 1.45),
    (2.12, 1.54),   # Mid fiberglass casing flare
    (2.05, 2.38),   # Upper tapered drum
    (1.38, 2.75),   # Shoulder cone into fan shroud
    (1.26, 3.18),   # Venturi throat
    (1.42, 3.55),   # Flared exhaust lip outer
    (1.32, 3.55),   # Flared exhaust lip inner
    (1.16, 3.16),   # Inner shroud throat
    (1.16, 2.55),   # Fan well interior
    (0.00, 2.55),
]
add_lathe(shell_profile, segs=24)

# 2. Horizontal intake louver fins around the recessed belt (y = 0.78, 1.00, 1.22)
for ly in (0.78, 1.00, 1.22):
    add_lathe([
        (1.90, ly),
        (2.08, ly - 0.04),
        (2.08, ly + 0.03),
        (1.90, ly + 0.07),
    ], segs=24)

# 3. 12 external vertical structural support struts around intake zone
for i in range(12):
    a = 2.0 * pi * i / 12
    ca, sa = cos(a), sin(a)
    px, pz = 2.03 * ca, 2.03 * sa
    tx, tz = -sa * 0.05, ca * 0.05
    nx, nz = ca * 0.06, sa * 0.06
    p00 = V(px - tx - nx, 0.52, pz - tz - nz)
    p10 = V(px + tx - nx, 0.52, pz + tz - nz)
    p11 = V(px + tx + nx, 0.52, pz + tz + nz)
    p01 = V(px - tx + nx, 0.52, pz - tz + nz)
    q00 = V(px - tx - nx, 1.56, pz - tz - nz)
    q10 = V(px + tx - nx, 1.56, pz + tz - nz)
    q11 = V(px + tx + nx, 1.56, pz + tz + nz)
    q01 = V(px - tx + nx, 1.56, pz - tz + nz)
    bm.faces.new((p00, p10, q10, q00))
    bm.faces.new((p10, p11, q11, q10))
    bm.faces.new((p11, p01, q01, q11))
    bm.faces.new((p01, p00, q00, q01))

# 4. Central motor hub + 6 pitched axial fan blades inside fan stack (y = 2.98)
add_lathe([(0.0, 2.65), (0.30, 2.65), (0.30, 3.16), (0.20, 3.24), (0.0, 3.24)], segs=12)

for i in range(6):
    a = 2.0 * pi * i / 6
    ca, sa = cos(a), sin(a)
    tx, tz = -sa, ca
    # Blade spans r = 0.28..1.10 with aerodynamic pitch tilt
    r0, r1 = 0.26, 1.10
    w0, w1 = 0.11, 0.16
    yb = 2.98
    tilt = 0.065
    v0 = V(r0 * ca - w0 * tx, yb - tilt * 0.7, r0 * sa - w0 * tz)
    v1 = V(r0 * ca + w0 * tx, yb + tilt * 0.7, r0 * sa + w0 * tz)
    v2 = V(r1 * ca + w1 * tx, yb + tilt,       r1 * sa + w1 * tz)
    v3 = V(r1 * ca - w1 * tx, yb - tilt,       r1 * sa - w1 * tz)
    # Give blade 0.03 m thickness
    u0 = V(r0 * ca - w0 * tx, yb - tilt * 0.7 - 0.03, r0 * sa - w0 * tz)
    u1 = V(r0 * ca + w0 * tx, yb + tilt * 0.7 - 0.03, r0 * sa + w0 * tz)
    u2 = V(r1 * ca + w1 * tx, yb + tilt - 0.03,       r1 * sa + w1 * tz)
    u3 = V(r1 * ca - w1 * tx, yb - tilt - 0.03,       r1 * sa - w1 * tz)
    bm.faces.new((v0, v1, v2, v3))
    bm.faces.new((u3, u2, u1, u0))
    bm.faces.new((v0, u0, u1, v1))
    bm.faces.new((v1, u1, u2, v2))
    bm.faces.new((v2, u2, u3, v3))
    bm.faces.new((v3, u3, u0, v0))

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > radians(38.0)]
bmesh.ops.split_edges(bm, edges=sharp)
bmesh.ops.triangulate(bm, faces=bm.faces)

me = bpy.data.meshes.new("SogoCoolingTower")
bm.to_mesh(me)
bm.free()

out = sys.argv[sys.argv.index("--") + 1]
write_mesh(me, "sogoCoolingTower", out, "East Point Centre rooftop circular FRP cooling tower with axial fan (Blender 5.2).")
