"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-center/spire_mast.py -- src/landmarks/the-center/close/spire-mast.js
Sculpted 51.5 m steel lattice spire mast of The Center (中環中心, 99 Queen's Road Central, DLN Architects 1998).
Verified from File:The Center 201108.jpg, File:The Center lights.JPG, and HK LandsD Z19 orthophoto:
- Cruciform (+) 4-leg inclined steel base frame rising from recessed roof pit (y = 0..7.0 m local, 294.5..301.5 m world)
- Lower inverted-cone 4-strut flare basket expanding to circular steel halo ring collar (y = 7.0..18.0 m, R = 2.65 m)
- Tapered 4-sided open X-braced lattice steel truss tower (y = 18.0..31.0 m)
- Upper sculpted communication drum with twin parabolic microwave dish collars & brackets (y = 31.0..37.0 m)
- Tapered tubular steel lightning pinnacle mast rising to y = 51.5 m (346.0 m world tip).
Three.js output coordinates: origin at roof pit center (0, 294.5, 0), Y up [0..51.5 m].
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

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

def add_cyl(p0, p1, r0, r1=None, segs=12, cap=True):
    if r1 is None:
        r1 = r0
    d = p1 - p0
    if d.length < 0.01:
        return
    dn = d.normalized()
    ref = Vector((0.0, 0.0, 1.0)) if abs(dn.z) < 0.92 else Vector((1.0, 0.0, 0.0))
    u = dn.cross(ref).normalized()
    v = dn.cross(u).normalized()
    a0, a1 = [], []
    for i in range(segs):
        ang = 2.0 * math.pi * i / segs
        off = u * math.cos(ang) + v * math.sin(ang)
        a0.append(bm.verts.new(p0 + off * r0))
        a1.append(bm.verts.new(p1 + off * r1))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((a0[i], a0[j], a1[j], a1[i]))
    if cap:
        bm.faces.new(list(reversed(a0)))
        bm.faces.new(a1)

def add_beam(p0, p1, w, h):
    d = p1 - p0
    if d.length < 0.01:
        return
    dn = d.normalized()
    ref = Vector((0.0, 0.0, 1.0)) if abs(dn.z) < 0.92 else Vector((1.0, 0.0, 0.0))
    u = dn.cross(ref).normalized() * (w * 0.5)
    v = dn.cross(u).normalized() * (h * 0.5)
    offs = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
    r0 = [bm.verts.new(p0 + u * sx + v * sy) for sx, sy in offs]
    r1 = [bm.verts.new(p1 + u * sx + v * sy) for sx, sy in offs]
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)

def add_torus_ring(ty, rad, tube_r, major_segs=28, minor_segs=8):
    rings = []
    for i in range(major_segs):
        th = 2.0 * math.pi * i / major_segs
        cx, cz = math.cos(th), math.sin(th)
        ring = []
        for j in range(minor_segs):
            ph = 2.0 * math.pi * j / minor_segs
            r_cur = rad + tube_r * math.cos(ph)
            y_cur = ty + tube_r * math.sin(ph)
            ring.append(bm.verts.new(to_bl(r_cur * cx, y_cur, r_cur * cz)))
        rings.append(ring)
    for i in range(major_segs):
        inext = (i + 1) % major_segs
        for j in range(minor_segs):
            jnext = (j + 1) % minor_segs
            bm.faces.new((rings[i][j], rings[inext][j], rings[inext][jnext], rings[i][jnext]))

def add_parabolic_dish(center_ty, side_sign, dish_r=1.85, depth=0.62, rad_segs=16, ring_steps=4):
    # Sculpted curved microwave radome / dish collar mounted laterally on upper communication pod
    # Dish axis points along +-X (side_sign = +-1)
    cx_base = side_sign * 0.95
    # Mount stalk
    add_cyl(to_bl(0.0, center_ty, 0.0), to_bl(cx_base + side_sign * 0.25, center_ty, 0.0), 0.24, 0.20, 8)
    # Build convex front & concave back parabolic shell
    front_rings = []
    back_rings = []
    for k in range(1, ring_steps + 1):
        frac = k / ring_steps
        rr = dish_r * frac
        dx_f = cx_base + side_sign * (0.22 + depth * (frac * frac))
        dx_b = dx_f - side_sign * 0.14
        fr, br = [], []
        for s in range(rad_segs):
            ang = 2.0 * math.pi * s / rad_segs
            py = center_ty + rr * math.sin(ang) * 1.15
            pz = rr * math.cos(ang) * 0.92
            fr.append(bm.verts.new(to_bl(dx_f, py, pz)))
            br.append(bm.verts.new(to_bl(dx_b, py, pz)))
        front_rings.append(fr)
        back_rings.append(br)
    vf_hub = bm.verts.new(to_bl(cx_base + side_sign * 0.22, center_ty, 0.0))
    vb_hub = bm.verts.new(to_bl(cx_base + side_sign * 0.08, center_ty, 0.0))
    for s in range(rad_segs):
        sn = (s + 1) % rad_segs
        if side_sign > 0:
            bm.faces.new((vf_hub, front_rings[0][s], front_rings[0][sn]))
            bm.faces.new((vb_hub, back_rings[0][sn], back_rings[0][s]))
        else:
            bm.faces.new((vf_hub, front_rings[0][sn], front_rings[0][s]))
            bm.faces.new((vb_hub, back_rings[0][s], back_rings[0][sn]))
    for k in range(ring_steps - 1):
        for s in range(rad_segs):
            sn = (s + 1) % rad_segs
            if side_sign > 0:
                bm.faces.new((front_rings[k][s], front_rings[k+1][s], front_rings[k+1][sn], front_rings[k][sn]))
                bm.faces.new((back_rings[k][sn], back_rings[k+1][sn], back_rings[k+1][s], back_rings[k][s]))
            else:
                bm.faces.new((front_rings[k][sn], front_rings[k+1][sn], front_rings[k+1][s], front_rings[k][s]))
                bm.faces.new((back_rings[k][s], back_rings[k+1][s], back_rings[k+1][sn], back_rings[k][sn]))
    # Rim closure
    for s in range(rad_segs):
        sn = (s + 1) % rad_segs
        if side_sign > 0:
            bm.faces.new((front_rings[-1][s], back_rings[-1][s], back_rings[-1][sn], front_rings[-1][sn]))
        else:
            bm.faces.new((front_rings[-1][sn], back_rings[-1][sn], back_rings[-1][s], front_rings[-1][s]))

# 1. Cruciform (+) 4-leg structural steel base springing from roof pit (verified in LandsD Z19 aerial!)
# Arms run along +X, -X, +Z, -Z from r = 7.1 m at y = 0.0 up to central hub at y = 7.2 m
base_dirs = [(1, 0), (-1, 0), (0, 1), (0, -1)]
for dx, dz in base_dirs:
    p_foot = to_bl(dx * 7.1, 0.0, dz * 7.1)
    p_hub = to_bl(dx * 0.45, 7.2, dz * 0.45)
    # Main twin-chord inclined box leg + flat roof tie arm + anchor plinth pad
    add_beam(p_foot, p_hub, 0.68, 0.82)
    add_beam(to_bl(dx * 7.1, 0.35, dz * 7.1), to_bl(dx * 1.1, 0.35, dz * 1.1), 0.55, 0.45)
    add_beam(to_bl(dx * 7.35, -0.1, dz * 7.35), to_bl(dx * 7.35, 0.75, dz * 7.35), 1.4, 1.4)
    # Mid-span knee brace from horizontal arm up to inclined leg
    add_cyl(to_bl(dx * 3.8, 0.4, dz * 3.8), to_bl(dx * 3.4, 3.8, dz * 3.4), 0.16, 0.16, 8)

# Central structural spine column from roof pit (y = 0) through hub & flare basket up to y = 37.0 m
add_cyl(to_bl(0, 0.0, 0), to_bl(0, 7.5, 0), 0.72, 0.62, 14)
add_cyl(to_bl(0, 7.2, 0), to_bl(0, 18.2, 0), 0.52, 0.48, 12)
# Hub collar ring at y = 7.2 m
add_torus_ring(7.2, 0.75, 0.24, 20, 8)

# 2. Lower inverted-cone 4-strut flare basket (y = 7.2 .. 18.0 m) expanding to circular halo ring platform
halo_y = 18.0
halo_r = 2.65
add_torus_ring(halo_y, halo_r, 0.26, 28, 8)
add_torus_ring(halo_y + 0.55, halo_r * 0.92, 0.12, 24, 6)
# Circular platform walkway deck disc at halo_y
add_cyl(to_bl(0, halo_y - 0.12, 0), to_bl(0, halo_y + 0.12, 0), halo_r * 0.92, halo_r * 0.92, 24)
# 8 flaring diagonal struts from central hub (y = 7.2) out to the circular halo ring
for k in range(8):
    ang = math.pi * 0.25 * k
    p0 = to_bl(0.55 * math.cos(ang), 7.2, 0.55 * math.sin(ang))
    p1 = to_bl(halo_r * 0.90 * math.cos(ang), halo_y, halo_r * 0.90 * math.sin(ang))
    add_cyl(p0, p1, 0.16 if k % 2 == 0 else 0.10, 0.14 if k % 2 == 0 else 0.09, 8)
# Intermediate horizontal stiffening ring halfway up basket (y = 13.0 m)
add_torus_ring(13.0, 1.55, 0.10, 20, 6)

# 3. Middle 4-sided tapered open X-braced lattice steel truss tower (y = 18.0 .. 31.2 m)
# Square cross section rotated 45 deg or aligned with faces: 4 corner chords + 4 tiers of X-bracing
lat_levels = [
    (18.0, 2.05),
    (21.4, 1.72),
    (24.8, 1.38),
    (28.0, 1.08),
    (31.2, 0.84),
]
def sq_pts(y, r):
    return [
        to_bl( r, y,  r),
        to_bl(-r, y,  r),
        to_bl(-r, y, -r),
        to_bl( r, y, -r),
    ]
for lv in range(len(lat_levels) - 1):
    y0, r0 = lat_levels[lv]
    y1, r1 = lat_levels[lv + 1]
    c0, c1 = sq_pts(y0, r0), sq_pts(y1, r1)
    for s in range(4):
        sn = (s + 1) % 4
        # Corner main chord
        add_cyl(c0[s], c1[s], 0.16, 0.14, 8)
        # Horizontal tie girt at top of bay
        add_cyl(c1[s], c1[sn], 0.10, 0.10, 6)
        # X-bracing diagonals on all 4 faces
        add_cyl(c0[s], c1[sn], 0.085, 0.085, 6)
        add_cyl(c0[sn], c1[s], 0.085, 0.085, 6)

# Central core tube continuing through lattice tower
add_cyl(to_bl(0, 18.0, 0), to_bl(0, 31.5, 0), 0.34, 0.30, 10)

# 4. Upper sculpted communication drum + twin parabolic dish collars (y = 31.2 .. 36.8 m)
add_torus_ring(31.4, 1.18, 0.18, 22, 8)
add_cyl(to_bl(0, 31.2, 0), to_bl(0, 36.6, 0), 0.86, 0.72, 14)
add_torus_ring(34.0, 1.02, 0.14, 20, 6)
add_torus_ring(36.5, 0.94, 0.16, 20, 8)
# Iconic paired parabolic dishes facing +-X (clearly visible in File:The Center 201108.jpg!)
add_parabolic_dish(33.9,  1.0, dish_r=1.80, depth=0.58)
add_parabolic_dish(33.9, -1.0, dish_r=1.80, depth=0.58)
# Secondary smaller side radome pods along +-Z
for sz in (-1.0, 1.0):
    add_cyl(to_bl(0.0, 34.4, sz * 0.75), to_bl(0.0, 34.4, sz * 1.35), 0.52, 0.64, 12)
    add_cyl(to_bl(0.0, 34.4, sz * 1.35), to_bl(0.0, 34.4, sz * 1.52), 0.64, 0.25, 12)

# 5. Slender tapered white steel lightning pinnacle needle (y = 36.6 .. 51.5 m -> world 346.0 m!)
add_cyl(to_bl(0, 36.6, 0), to_bl(0, 42.5, 0), 0.50, 0.34, 12)
add_torus_ring(42.5, 0.48, 0.09, 16, 6)
add_cyl(to_bl(0, 42.5, 0), to_bl(0, 48.0, 0), 0.34, 0.20, 10)
add_torus_ring(48.0, 0.30, 0.06, 14, 6)
add_cyl(to_bl(0, 48.0, 0), to_bl(0, 51.5, 0), 0.20, 0.06, 10)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("TheCenterSpireMast")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("TheCenterSpireMast", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "theCenterSpireMast",
    sys.argv[sys.argv.index("--") + 1],
    "The Center 51.5m cruciform steel lattice spire mast with halo ring and dish collars (Blender 5.2.6, 0.1 mm units).",
)
