"""King Yin Lei glazed ceramic lotus-and-pearl rooftop finial (寶珠蓮花頂).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/king-yin-lei/lotus_pearl_finial.py -- src/landmarks/king-yin-lei/close/lotus-pearl-finial.js
Local metres: origin at roof ridge/apex socket base, +Z up, total height ~1.25 m (scalable).
Explicit deterministic lathe & lotus-petal geometry (100% byte-for-byte reproducible).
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


def add_lathe(profile, segs=20, flute_amp=0.0, flute_freq=8):
    """Revolve (r, z) profile around +Z with optional petal fluting."""
    rings = []
    for r, z in profile:
        ring = []
        for i in range(segs):
            th = 2.0 * math.pi * i / segs
            rr = max(0.002, r * (1.0 + flute_amp * math.cos(flute_freq * th)))
            ring.append(bm.verts.new(Vector((rr * math.cos(th), rr * math.sin(th), z))))
        rings.append(ring)
    c_bot = bm.verts.new(Vector((0.0, 0.0, profile[0][1])))
    c_top = bm.verts.new(Vector((0.0, 0.0, profile[-1][1])))
    for i in range(segs):
        i2 = (i + 1) % segs
        bm.faces.new((c_bot, rings[0][i2], rings[0][i]))
        bm.faces.new((c_top, rings[-1][i], rings[-1][i2]))
    for j in range(len(rings) - 1):
        r0, r1 = rings[j], rings[j + 1]
        for i in range(segs):
            i2 = (i + 1) % segs
            bm.faces.new((r0[i], r0[i2], r1[i2], r1[i]))


def add_petal(angle, z0, r0, length, width, thickness, tilt_out):
    """Add a single upturned sculpted ceramic lotus petal."""
    # 4 longitudinal cross-sections from base to pointed tip
    sec_t = [0.0, 0.35, 0.72, 1.0]
    sec_w = [0.65, 1.0, 0.72, 0.14]
    sec_d = [0.85, 1.0, 0.75, 0.25]
    rings = []
    ca, sa = math.cos(angle), math.sin(angle)
    rad_dir = Vector((ca, sa, 0.0))
    tan_dir = Vector((-sa, ca, 0.0))
    for k in range(4):
        t = sec_t[k]
        # Curve outward then cup gently inward at tip
        rr = r0 + tilt_out * (math.sin(t * math.pi * 0.72))
        zz = z0 + length * t
        hw = 0.5 * width * sec_w[k]
        ht = 0.5 * thickness * sec_d[k]
        ctr = rad_dir * rr + Vector((0.0, 0.0, zz))
        # 6-point lenticular petal cross section
        pts = [
            ctr + tan_dir * hw,
            ctr + tan_dir * (hw * 0.45) + rad_dir * ht,
            ctr - tan_dir * (hw * 0.45) + rad_dir * ht,
            ctr - tan_dir * hw,
            ctr - tan_dir * (hw * 0.45) - rad_dir * (ht * 0.65),
            ctr + tan_dir * (hw * 0.45) - rad_dir * (ht * 0.65),
        ]
        rings.append([bm.verts.new(p) for p in pts])
    c_bot = bm.verts.new(rad_dir * r0 + Vector((0.0, 0.0, z0)))
    c_top = bm.verts.new(rad_dir * (r0 + tilt_out * math.sin(0.72 * math.pi)) + Vector((0.0, 0.0, z0 + length)))
    m = 6
    for i in range(m):
        i2 = (i + 1) % m
        bm.faces.new((c_bot, rings[0][i2], rings[0][i]))
        bm.faces.new((c_top, rings[-1][i], rings[-1][i2]))
    for k in range(len(rings) - 1):
        rA, rB = rings[k], rings[k + 1]
        for i in range(m):
            i2 = (i + 1) % m
            bm.faces.new((rA[i], rA[i2], rB[i2], rB[i]))


# 1. Stepped octagonal/molded ceramic plinth & cloud-scroll saddle (DM085_2, 11_076)
base_prof = [
    (0.28, 0.00),
    (0.29, 0.05),
    (0.25, 0.09),
    (0.26, 0.14),
    (0.21, 0.19),
    (0.16, 0.24),
    (0.18, 0.29),
    (0.13, 0.35),
    (0.11, 0.44),
    (0.15, 0.50),
    (0.19, 0.56),
    (0.15, 0.62),
    (0.12, 0.68),
]
add_lathe(base_prof, segs=16, flute_amp=0.04, flute_freq=8)

# 2. Lower ring of 8 upturned lotus petals cradling the pedestal
for k in range(8):
    ang = 2.0 * math.pi * k / 8.0
    add_petal(ang, 0.18, 0.17, 0.22, 0.13, 0.048, 0.075)

# 3. Upper blooming double-ring lotus calyx (8 outer + 8 inner staggered petals) cradling the pearl
for k in range(8):
    ang = 2.0 * math.pi * k / 8.0
    add_petal(ang, 0.50, 0.14, 0.25, 0.135, 0.046, 0.095)
    add_petal(ang + math.pi / 8.0, 0.54, 0.12, 0.23, 0.115, 0.042, 0.068)

# 4. Prominent glossy spherical glazed pearl (寶珠 · 03.jpg / 48.jpg: fat round orb atop lotus calyx, no tall cone spire)
orb_prof = []
cz, rz, rx = 0.88, 0.22, 0.225
for j in range(15):
    t = j / 14.0
    phi = math.pi * (1.0 - t)
    r = max(0.014, rx * math.sin(phi))
    z = cz + rz * math.cos(phi)
    orb_prof.append((r, z))
# Tiny glazed button finial crown (matches 03.jpg round bead silhouette)
orb_prof.extend([
    (0.032, 1.11),
    (0.012, 1.14),
])
add_lathe(orb_prof, segs=18)

mesh = bpy.data.meshes.new("KylLotusPearlFinial")
bm.to_mesh(mesh)
bm.free()

write_mesh(
    mesh,
    "kylLotusPearlFinial",
    sys.argv[sys.argv.index("--") + 1],
    "King Yin Lei glazed lotus-and-pearl rooftop finial, Blender 5.2.6 deterministic, 0.1 mm units.",
)
