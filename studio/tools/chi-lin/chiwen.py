"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chi-lin/chiwen.py -- src/landmarks/chi-lin/close/chiwen.js
Tang-dynasty gilded chiwen (鎏金鴟尾) ridge finial for Tianwangdian & Hall of Sakyamuni.
Metres, origin at base centre on roof ridge; +X faces inward along ridge, Z up.
Plump Tang owl-tail silhouette with continuous fluted outer fin crest, circular lotus medallions,
and cheek cloud-scroll reliefs (ref: 12.jpg, 18.jpg, 65.jpg).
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


# 1. Broad sturdy saddle base gripping the stacked roof ridge (z=0..0.18)
base_rings = []
for z, x0, x1, yw in [
    (0.00, -0.36, 0.44, 0.195),
    (0.08, -0.35, 0.42, 0.185),
    (0.18, -0.32, 0.32, 0.162),
]:
    pts = [
        Vector((x0, -yw, z)), Vector((x1, -yw, z)),
        Vector((x1 + 0.02, -yw * 0.62, z)), Vector((x1 + 0.02, yw * 0.62, z)),
        Vector((x1, yw, z)), Vector((x0, yw, z)),
        Vector((x0 - 0.02, yw * 0.62, z)), Vector((x0 - 0.02, -yw * 0.62, z)),
    ]
    base_rings.append(pts)
add_loft(base_rings)


def spine_back(t):
    """Outer back spine curve: rises steeply at rear then sweeps cleanly forward to flat top crest (12.jpg)."""
    ang = t * math.pi * 0.54
    xb = -0.32 + 0.56 * (1.0 - math.cos(ang)) ** 1.15 + 0.16 * (t ** 2.6)
    zb = 0.14 + 0.66 * math.sin(ang) + 0.08 * t
    return xb, zb


def spine_front(t):
    """Inner concave throat curve flaring gracefully forward into the overhanging top lip (12.jpg)."""
    xf = 0.32 * (1.0 - t) ** 1.55 - 0.05 * math.sin(t * math.pi * 0.95) + 0.44 * (t ** 2.05)
    zf = 0.14 + 0.54 * t + 0.21 * (t ** 2.15)
    if t > 0.86:
        u = (t - 0.86) / 0.14
        xf += 0.09 * u
        zf += 0.03 * u
    return xf, zf


# 2. Plump Tang fish-tail main body (thicker, stockier, softer curvature than thin horn!)
spine_steps = 20
profile_n = 14
body_rings = []
for i in range(spine_steps + 1):
    t = i / spine_steps
    xb, zb = spine_back(t)
    xf, zf = spine_front(t)
    half_y = 0.158 * (1.0 - 0.46 * t) + 0.018 * math.sin(t * math.pi)
    cx, cz = 0.5 * (xb + xf), 0.5 * (zb + zf)
    dx, dz = xf - xb, zf - zb
    ring = []
    for k in range(profile_n):
        a = k * 2.0 * math.pi / profile_n
        ca, sa = math.cos(a), math.sin(a)
        px = cx + dx * 0.5 * ca
        pz = cz + dz * 0.5 * ca
        py = half_y * sa * (0.76 + 0.24 * (0.5 + 0.5 * ca))
        ring.append(Vector((px, py, pz)))
    body_rings.append(ring)
add_loft(body_rings)

# 3. Continuous smooth fluted outer fan crest web (12.jpg — solid scalloped ribbon, NO jagged teeth!)
crest_steps = 28
crest_rings = []
for i in range(crest_steps + 1):
    t = 0.01 + 0.98 * (i / crest_steps)
    xb, zb = spine_back(t)
    t_prev = max(0.0, t - 0.02)
    t_next = min(1.0, t + 0.02)
    x0, z0 = spine_back(t_prev)
    x1, z1 = spine_back(t_next)
    tx, tz = x1 - x0, z1 - z0
    tlen = math.hypot(tx, tz) or 1.0
    nx, nz = -tz / tlen, tx / tlen  # outward normal from spine
    # Smooth subtle scalloped fluting along the continuous solid crest (matches 12.jpg golden fin!)
    flute = 1.0 + 0.055 * math.sin(i * math.pi)
    fin_len = (0.115 + 0.024 * math.sin(t * math.pi)) * flute
    thk_in = 0.046 * (1.0 - 0.25 * t)
    thk_out = 0.020 * (1.0 - 0.20 * t)
    p_in = Vector((xb + nx * (-0.015), 0.0, zb + nz * (-0.015)))
    p_out = Vector((xb + nx * fin_len, 0.0, zb + nz * fin_len))
    crest_rings.append([
        Vector((p_in.x, -thk_in, p_in.z)),
        Vector((p_out.x, -thk_out, p_out.z)),
        Vector((p_out.x, thk_out, p_out.z)),
        Vector((p_in.x, thk_in, p_in.z)),
    ])
add_loft(crest_rings)

# 4. Embossed circular Tang lotus medallions (聯珠團花) along both flanks inside the outer rim
for i in range(10):
    t = 0.08 + 0.80 * (i / 9.0)
    xb, zb = spine_back(t)
    xf, zf = spine_front(t)
    mx = xb * 0.76 + xf * 0.24
    mz = zb * 0.76 + zf * 0.24
    half_y = 0.158 * (1.0 - 0.46 * t) + 0.018 * math.sin(t * math.pi)
    rad = 0.044 * (1.0 - 0.16 * t)
    for side in (-1.0, 1.0):
        y0 = side * (half_y * 0.82)
        y1 = side * (half_y * 0.82 + 0.024)
        seg = 8
        ra = [Vector((mx + rad * math.cos(k * 2 * math.pi / seg), y0, mz + rad * math.sin(k * 2 * math.pi / seg))) for k in range(seg)]
        rb = [Vector((mx + rad * 0.76 * math.cos(k * 2 * math.pi / seg), y1, mz + rad * 0.76 * math.sin(k * 2 * math.pi / seg))) for k in range(seg)]
        if side < 0:
            ra.reverse()
            rb.reverse()
        add_loft([ra, rb])

# 5. Sweeping cloud-scroll relief bosses on the plump lower/mid cheek (12.jpg)
for cx, cz, rad in [(-0.04, 0.29, 0.068), (-0.06, 0.44, 0.060), (0.02, 0.56, 0.052)]:
    for side in (-1.0, 1.0):
        y0 = side * 0.105
        y1 = side * 0.140
        seg = 8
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
