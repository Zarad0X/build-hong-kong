"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/yamen-ridge.py -- src/landmarks/kwc-park/close/yamen-ridge.js
Lingnan boat-shaped grey-plaster roof ridge with upturned scroll terminals (嶺南灰塑船脊翹角)
crowning the 1847 Former Yamen Building halls.
Metres, normalized to 13.4 m span along X (origin at ridge bottom center), Z up.
Ref: Former Yamen Building of Kowloon Walled City, front view, Kowloon Walled City Park (Hong Kong).jpg.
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


def add_swept_profile(spine_pts, profile_2d):
    """Sweep a 2D cross-section (y_width, z_height) along a curved spine in the X-Z plane."""
    rings = []
    n = len(spine_pts)
    for i, (x, z, scale_z, scale_y) in enumerate(spine_pts):
        if i == 0:
            tx, tz = spine_pts[1][0] - x, spine_pts[1][1] - z
        elif i == n - 1:
            tx, tz = x - spine_pts[i - 1][0], z - spine_pts[i - 1][1]
        else:
            tx, tz = spine_pts[i + 1][0] - spine_pts[i - 1][0], spine_pts[i + 1][1] - spine_pts[i - 1][1]
        tl = math.hypot(tx, tz) or 1.0
        nx, nz = -tz / tl, tx / tl  # upward normal in X-Z plane
        ring = []
        for py, pz in profile_2d:
            vx = x + nx * (pz * scale_z)
            vy = py * scale_y
            vz = z + nz * (pz * scale_z)
            ring.append(bm.verts.new(Vector((vx, vy, vz))))
        rings.append(ring)
    m = len(profile_2d)
    for i in range(n - 1):
        for j in range(m):
            jn = (j + 1) % m
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# Main concave Lingnan boat-ridge spine spanning X = -6.70 .. +6.70 m
half_span = 6.70
steps = 36
spine = []
for i in range(steps + 1):
    u = -1.0 + 2.0 * i / steps
    x = u * half_span
    au = abs(u)
    # Gentle boat sag across main roof, then graceful sweeping flare at both gable ends
    lift = 0.04 * (au ** 2) + 0.56 * (max(0.0, (au - 0.62) / 0.38) ** 2.3)
    sz = 1.0 + 0.55 * (max(0.0, (au - 0.65) / 0.35) ** 1.7)
    sy = 1.0 + 0.32 * (max(0.0, (au - 0.72) / 0.28) ** 1.4)
    spine.append((x, lift, sz, sy))

# Moulded Lingnan ridge cross-section (stepped plinth, recessed plaster scroll panel, overhanging coping cap)
ridge_profile = [
    (-0.22, -0.06), (0.22, -0.06),
    (0.20, 0.08), (0.14, 0.14), (0.14, 0.34),
    (0.22, 0.42), (0.18, 0.50), (0.00, 0.54),
    (-0.18, 0.50), (-0.22, 0.42),
    (-0.14, 0.34), (-0.14, 0.14), (-0.20, 0.08),
]
add_swept_profile(spine, ridge_profile)

# Sculpted upturned coiled plaster scroll finials (博古灰塑翹頭) at both ends X = +-6.70 m
for sign in (-1.0, 1.0):
    curl_pts = []
    for k in range(14):
        t = k / 13.0
        # Spiral inward curl rising gracefully above the upturned ridge tip
        ang = t * 1.45 * math.pi
        rad = 0.38 * (1.0 - 0.58 * t)
        cx = sign * (half_span + 0.08 + rad * math.cos(ang - 0.55))
        cz = 0.72 + 0.34 * t + rad * math.sin(ang - 0.55)
        w = 0.17 * (1.0 - 0.55 * t)
        curl_pts.append((cx, cz, 0.55 * (1.0 - 0.45 * t), w / 0.16))
    scroll_sec = [(-0.14, -0.10), (0.14, -0.10), (0.16, 0.00), (0.12, 0.12), (0.00, 0.16), (-0.12, 0.12), (-0.16, 0.00)]
    add_swept_profile(curl_pts, scroll_sec)

# Decorative central Lingnan pearl / ridge crest boss (脊心寶珠)
pearl_profile = [
    (0.0, 0.48), (0.24, 0.52), (0.28, 0.62), (0.18, 0.72), (0.20, 0.80), (0.11, 0.88), (0.02, 0.94)
]
p_rings = []
for r, z in pearl_profile:
    if r < 0.005:
        continue
    p_rings.append([bm.verts.new(Vector((r * math.cos(k * 2.0 * math.pi / 12), r * math.sin(k * 2.0 * math.pi / 12), z))) for k in range(12)])
for i in range(len(p_rings) - 1):
    for j in range(12):
        jn = (j + 1) % 12
        bm.faces.new((p_rings[i][j], p_rings[i][jn], p_rings[i + 1][jn], p_rings[i + 1][j]))
bm.faces.new(p_rings[-1])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.70]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("KwcParkYamenRidge")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkYamenRidge", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park Yamen Lingnan boat-shaped grey-plaster roof ridge, Blender 5.2.6 LTS, 0.1 mm units.")
