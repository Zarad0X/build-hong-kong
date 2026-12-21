"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chi-lin/chiwen.py -- src/landmarks/chi-lin/close/chiwen.js
Tang-dynasty gilded chiwen (鎏金鴟尾) ridge finial for Tianwangdian & Hall of Sakyamuni.
Metres, origin at base centre on roof ridge; +X faces inward along ridge, Z up.
Unit height ~1.0 m (scale per hall in Three.js).
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def add_loft(rings, cap_start=True, cap_end=True):
    """Connect closed rings of identical vertex count into a solid tube."""
    verts_rings = []
    for ring in rings:
        verts_rings.append([bm.verts.new(p) for p in ring])
    n = len(rings[0])
    for i in range(len(verts_rings) - 1):
        r0, r1 = verts_rings[i], verts_rings[i + 1]
        for j in range(n):
            jn = (j + 1) % n
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    if cap_start:
        bm.faces.new(list(reversed(verts_rings[0])))
    if cap_end:
        bm.faces.new(verts_rings[-1])


# 1. Saddle base straddling the main roof ridge (sits from z=0 to z=0.14)
base_rings = []
for z, x0, x1, yw in [
    (0.00, -0.34, 0.36, 0.165),
    (0.06, -0.33, 0.34, 0.155),
    (0.14, -0.30, 0.24, 0.132),
]:
    pts = [
        Vector((x0, -yw, z)), Vector((x1, -yw, z)),
        Vector((x1 + 0.02, -yw * 0.6, z)), Vector((x1 + 0.02, yw * 0.6, z)),
        Vector((x1, yw, z)), Vector((x0, yw, z)),
        Vector((x0 - 0.02, yw * 0.6, z)), Vector((x0 - 0.02, -yw * 0.6, z)),
    ]
    base_rings.append(pts)
add_loft(base_rings)

# 2. Sweeping curved crescent owl-tail body (ref: Detail_of_the_roof_of_Chi-Lin_nunnery.JPG)
# Outer back edge sweeps vertically then arches forward (+X) to an overhanging horn tip.
# Inner throat curves deeply inward (-X) then flares forward to meet the flat top lip.
spine_steps = 22
profile_n = 14
body_rings = []
for i in range(spine_steps + 1):
    t = i / spine_steps
    # Back spine curve (x_back, z_back)
    ang = t * math.pi * 0.56
    xb = -0.30 + 0.44 * (1.0 - math.cos(ang)) + 0.16 * (t ** 2.4)
    zb = 0.10 + 0.78 * math.sin(ang) + 0.11 * t
    # Front throat curve (x_front, z_front)
    xf = 0.24 * (1.0 - t) ** 1.7 - 0.07 * math.sin(t * math.pi * 0.92) + 0.34 * (t ** 2.1)
    zf = 0.10 + 0.64 * t + 0.24 * (t ** 2.2)
    if t > 0.88:
        # Sharp upward-angled horn tip
        u = (t - 0.88) / 0.12
        xf += 0.08 * u
        zf += 0.04 * u
    # Cross-section width tapers from saddle base to thin top crest
    half_y = 0.128 * (1.0 - 0.52 * t) + 0.014 * math.sin(t * math.pi)
    cx = 0.5 * (xb + xf)
    cz = 0.5 * (zb + zf)
    dx = xf - xb
    dz = zf - zb
    ring = []
    for k in range(profile_n):
        a = k * 2.0 * math.pi / profile_n
        ca, sa = math.cos(a), math.sin(a)
        # Slightly pinched back ridge, rounded belly
        u_along = 0.5 * ca
        px = cx + dx * u_along
        pz = cz + dz * u_along
        py = half_y * sa * (0.72 + 0.28 * (0.5 + 0.5 * ca))
        ring.append(Vector((px, py, pz)))
    body_rings.append(ring)
add_loft(body_rings)

# 3. Serrated fluted golden outer fin crest running along the back & top edge
fin_segs = 16
for i in range(fin_segs):
    t0 = (i + 0.08) / fin_segs
    t1 = (i + 0.90) / fin_segs
    tm = 0.5 * (t0 + t1)
    ang = tm * math.pi * 0.56
    xb = -0.30 + 0.44 * (1.0 - math.cos(ang)) + 0.16 * (tm ** 2.4)
    zb = 0.10 + 0.78 * math.sin(ang) + 0.11 * tm
    # Normal pointing outward from curved spine
    ang0 = t0 * math.pi * 0.56
    ang1 = t1 * math.pi * 0.56
    tx = (0.44 * math.sin(ang1) - 0.44 * math.sin(ang0)) + 0.16 * (t1 ** 2.4 - t0 ** 2.4)
    tz = (0.78 * (math.sin(ang1) - math.sin(ang0))) + 0.11 * (t1 - t0)
    # Tangent vector
    tlen = math.hypot(tx, tz) or 1.0
    nx, nz = -tz / tlen, tx / tlen  # outward normal (mostly -X at bottom, +Z at top)
    fin_len = 0.115 + 0.025 * math.sin(tm * math.pi)
    fin_thk = 0.026 * (1.0 - 0.25 * tm)
    rib_w = 0.042
    # Create an individual fluted fin feather prism
    p0 = Vector((xb, 0.0, zb))
    p1 = Vector((xb + nx * fin_len, 0.0, zb + nz * fin_len))
    tvec = Vector((tx / tlen, 0.0, tz / tlen))
    r0 = [
        p0 - tvec * (rib_w * 0.5) + Vector((0, -fin_thk, 0)),
        p0 + tvec * (rib_w * 0.5) + Vector((0, -fin_thk, 0)),
        p0 + tvec * (rib_w * 0.5) + Vector((0, fin_thk, 0)),
        p0 - tvec * (rib_w * 0.5) + Vector((0, fin_thk, 0)),
    ]
    r1 = [
        p1 - tvec * (rib_w * 0.42) + Vector((0, -fin_thk * 0.55, 0)),
        p1 + tvec * (rib_w * 0.42) + Vector((0, -fin_thk * 0.55, 0)),
        p1 + tvec * (rib_w * 0.42) + Vector((0, fin_thk * 0.55, 0)),
        p1 - tvec * (rib_w * 0.42) + Vector((0, fin_thk * 0.55, 0)),
    ]
    add_loft([r0, r1])

# 4. Embossed circular lotus medallions along both flanks of the curved spine
for i in range(11):
    t = 0.10 + 0.78 * (i / 10.0)
    ang = t * math.pi * 0.56
    xb = -0.30 + 0.44 * (1.0 - math.cos(ang)) + 0.16 * (t ** 2.4)
    zb = 0.10 + 0.78 * math.sin(ang) + 0.11 * t
    xf = 0.24 * (1.0 - t) ** 1.7 - 0.07 * math.sin(t * math.pi * 0.92) + 0.34 * (t ** 2.1)
    zf = 0.10 + 0.64 * t + 0.24 * (t ** 2.2)
    mx = xb * 0.78 + xf * 0.22
    mz = zb * 0.78 + zf * 0.22
    half_y = 0.128 * (1.0 - 0.52 * t) + 0.014 * math.sin(t * math.pi)
    rad = 0.036 * (1.0 - 0.2 * t)
    for side in (-1.0, 1.0):
        y0 = side * (half_y * 0.80)
        y1 = side * (half_y * 0.80 + 0.022)
        seg = 10
        ring_a = [Vector((mx + rad * math.cos(k * 2 * math.pi / seg), y0, mz + rad * math.sin(k * 2 * math.pi / seg))) for k in range(seg)]
        ring_b = [Vector((mx + rad * 0.78 * math.cos(k * 2 * math.pi / seg), y1, mz + rad * 0.78 * math.sin(k * 2 * math.pi / seg))) for k in range(seg)]
        if side < 0:
            ring_a.reverse()
            ring_b.reverse()
        add_loft([ring_a, ring_b])

# 5. Raised cloud-scroll relief bosses on lower/mid cheek
for cx, cz, rad in [(-0.08, 0.30, 0.055), (-0.09, 0.45, 0.050), (-0.03, 0.58, 0.044)]:
    for side in (-1.0, 1.0):
        y0 = side * 0.085
        y1 = side * 0.115
        seg = 10
        ra = [Vector((cx + rad * math.cos(k * 2 * math.pi / seg), y0, cz + rad * math.sin(k * 2 * math.pi / seg))) for k in range(seg)]
        rb = [Vector((cx + rad * 0.62 * math.cos(k * 2 * math.pi / seg), y1, cz + rad * 0.62 * math.sin(k * 2 * math.pi / seg))) for k in range(seg)]
        if side < 0:
            ra.reverse()
            rb.reverse()
        add_loft([ra, rb])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.72]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("ChiLinChiwen")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "chiLinChiwen", sys.argv[sys.argv.index("--") + 1],
           "Chi Lin Nunnery gilded Tang chiwen ridge finial, Blender 5.2.6 LTS, 0.1 mm units.")
