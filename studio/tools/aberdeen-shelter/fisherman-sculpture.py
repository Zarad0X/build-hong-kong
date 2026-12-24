"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/aberdeen-shelter/fisherman-sculpture.py -- src/landmarks/aberdeen-shelter/close/fisherman-sculpture.js
Sculpt the iconic Aberdeen Promenade bronze heritage fisherman statue (斗笠漁民與魚簍雕塑, Ref 11 & Ref 04).
Local metres: origin at top of granite plinth (Z=0.0), facing -X toward fish creel basket & twin-post wooden frame, height ~1.50 m.
UV split: u in [0.02..0.46] = bronze body, clothing folds & wooden frame; u in [0.54..0.98] = woven bamboo conical hat & fish creel basket.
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
weave_faces = set()


def add_limb(points, radii, sides=10, close_ends=True, fold_amp=0.0, fold_freq=4, is_weave=False):
    rings = []
    n = len(points)
    for i, (p, rad) in enumerate(zip(points, radii)):
        t_frac = i / max(1, n - 1)
        if i == 0:
            t = (points[1] - points[0]).normalized()
        elif i == n - 1:
            t = (points[-1] - points[-2]).normalized()
        else:
            t = (points[i + 1] - points[i - 1]).normalized()
        up = Vector((0, 0, 1)) if abs(t.z) < 0.90 else Vector((0, 1, 0))
        u = t.cross(up).normalized()
        v = u.cross(t).normalized()
        rx, ry = rad if isinstance(rad, tuple) else (rad, rad)
        ring = []
        for s in range(sides):
            ang = 2.0 * math.pi * s / sides
            # Organic fabric crease / muscle ripple modulation
            fold = 1.0 + fold_amp * math.sin(ang * fold_freq + t_frac * 5.2) * math.sin(t_frac * math.pi)
            ring.append(bm.verts.new(p + u * (math.cos(ang) * rx * fold) + v * (math.sin(ang) * ry * fold)))
        rings.append(ring)
    created = []
    for i in range(n - 1):
        for s in range(sides):
            sn = (s + 1) % sides
            created.append(bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s])))
    if close_ends:
        created.append(bm.faces.new(list(reversed(rings[0]))))
        created.append(bm.faces.new(rings[-1]))
    if is_weave:
        weave_faces.update(created)
    return created


def add_lathe(cx, cy, profile, sides=20, is_weave=False):
    rings = []
    for r, z in profile:
        ring = []
        for s in range(sides):
            ang = 2.0 * math.pi * s / sides
            ring.append(bm.verts.new((cx + math.cos(ang) * r, cy + math.sin(ang) * r, z)))
        rings.append(ring)
    created = []
    for i in range(len(rings) - 1):
        for s in range(sides):
            sn = (s + 1) % sides
            created.append(bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s])))
    created.append(bm.faces.new(list(reversed(rings[0]))))
    created.append(bm.faces.new(rings[-1]))
    if is_weave:
        weave_faces.update(created)
    return created


def add_ellipsoid(center, rx, ry, rz, u_seg=10, v_seg=7, yaw=0.0, pitch=0.0):
    cy, sy = math.cos(yaw), math.sin(yaw)
    cp, sp = math.cos(pitch), math.sin(pitch)
    rings = []
    for iv in range(1, v_seg):
        phi = -math.pi * 0.5 + math.pi * iv / v_seg
        c_p, s_p = math.cos(phi), math.sin(phi)
        ring = []
        for iu in range(u_seg):
            th = 2.0 * math.pi * iu / u_seg
            lx = math.cos(th) * c_p * rx
            ly = math.sin(th) * c_p * ry
            lz = s_p * rz
            # Pitch then yaw
            px = lx * cp + lz * sp
            pz = -lx * sp + lz * cp
            wx = px * cy - ly * sy
            wy = px * sy + ly * cy
            ring.append(bm.verts.new((center.x + wx, center.y + wy, center.z + pz)))
        rings.append(ring)
    bot = bm.verts.new((center.x - rz * sp * cy, center.y - rz * sp * sy, center.z - rz * cp))
    top = bm.verts.new((center.x + rz * sp * cy, center.y + rz * sp * sy, center.z + rz * cp))
    for iu in range(u_seg):
        iun = (iu + 1) % u_seg
        bm.faces.new((bot, rings[0][iun], rings[0][iu]))
        bm.faces.new((top, rings[-1][iu], rings[-1][iun]))
    for iv in range(len(rings) - 1):
        for iu in range(u_seg):
            iun = (iu + 1) % u_seg
            bm.faces.new((rings[iv][iu], rings[iv][iun], rings[iv + 1][iun], rings[iv + 1][iu]))


# 1) Bare Feet (planted flat front foot & pushing rear foot with sculpted arches & toes, Ref 11)
# Front/near foot (left leg in Ref 11 foreground, -Y side)
add_limb([
    Vector((0.20, -0.17, 0.045)),
    Vector((0.12, -0.17, 0.042)),
    Vector((0.02, -0.17, 0.032)),
    Vector((-0.05, -0.16, 0.022)),
], [(0.045, 0.048), (0.042, 0.052), (0.032, 0.056), (0.022, 0.050)], sides=8)
for ti, ty in enumerate((-0.205, -0.182, -0.160, -0.138, -0.120)):
    add_limb([Vector((-0.03, ty, 0.018)), Vector((-0.075 + ti * 0.004, ty, 0.014))], [0.013, 0.009], sides=5)

# Rear/far foot (right leg pushing off on ball of foot with raised heel, +Y side, Ref 11)
add_limb([
    Vector((0.52, 0.14, 0.115)),
    Vector((0.44, 0.14, 0.058)),
    Vector((0.36, 0.14, 0.028)),
    Vector((0.30, 0.14, 0.020)),
], [(0.042, 0.044), (0.040, 0.048), (0.030, 0.052), (0.020, 0.046)], sides=8)

# 2) Muscular Calves, Knees & Rolled-Up Loose Cantonese Fishing Shorts (短打褲, with cloth pleats!)
# Front/near bent leg (-Y)
add_limb([
    Vector((0.16, -0.17, 0.04)),
    Vector((0.17, -0.17, 0.24)),
    Vector((0.16, -0.17, 0.44)),
    Vector((0.22, -0.17, 0.56)),
], [(0.052, 0.052), (0.072, 0.068), (0.068, 0.066), (0.074, 0.072)], sides=10)
# Baggy shorts cuff & bent thigh (-Y)
add_limb([
    Vector((0.20, -0.17, 0.53)),
    Vector((0.28, -0.16, 0.66)),
    Vector((0.40, -0.14, 0.78)),
    Vector((0.50, -0.11, 0.87)),
], [(0.105, 0.100), (0.118, 0.112), (0.128, 0.122), (0.138, 0.128)], sides=12, fold_amp=0.09, fold_freq=5)

# Rear/far leg (+Y)
add_limb([
    Vector((0.46, 0.14, 0.09)),
    Vector((0.38, 0.15, 0.28)),
    Vector((0.33, 0.16, 0.48)),
    Vector((0.36, 0.16, 0.59)),
], [(0.050, 0.050), (0.070, 0.066), (0.066, 0.064), (0.072, 0.070)], sides=10)
# Baggy shorts cuff & bent thigh (+Y)
add_limb([
    Vector((0.35, 0.16, 0.56)),
    Vector((0.42, 0.15, 0.70)),
    Vector((0.50, 0.12, 0.82)),
    Vector((0.54, 0.09, 0.89)),
], [(0.102, 0.098), (0.116, 0.110), (0.126, 0.120), (0.135, 0.126)], sides=12, fold_amp=0.09, fold_freq=5)

# 3) Crouched Forward Torso & Draped Traditional Fishing Jacket (短打上衣) with realistic garment folds!
add_limb([
    Vector((0.56, 0.00, 0.87)),
    Vector((0.46, 0.00, 0.99)),
    Vector((0.30, 0.00, 1.07)),
    Vector((0.10, 0.00, 1.11)),
    Vector((-0.09, 0.00, 1.10)),
    Vector((-0.22, 0.00, 1.06)),
], [
    (0.185, 0.215), (0.195, 0.225), (0.205, 0.232),
    (0.210, 0.242), (0.195, 0.235), (0.135, 0.165),
], sides=14, fold_amp=0.075, fold_freq=6)
# Sculpted tunic hem flare & collar ridge
add_limb([Vector((0.42, 0.00, 0.84)), Vector((0.35, 0.00, 0.90))], [(0.21, 0.24), (0.20, 0.23)], sides=14, fold_amp=0.08, fold_freq=7)

# 4) Sculpted Neck, Head & Facial Features tucked beneath conical hat (brow, nose, cheeks, chin, ears)
add_limb([Vector((-0.19, 0.00, 1.07)), Vector((-0.28, 0.00, 1.11))], [0.078, 0.072], sides=10)
add_ellipsoid(Vector((-0.34, 0.00, 1.15)), 0.112, 0.092, 0.122, u_seg=12, v_seg=8, pitch=0.35)
# Jaw / chin, cheekbones, brow ridge, nose & ears looking down toward basket
add_ellipsoid(Vector((-0.41, 0.00, 1.07)), 0.052, 0.056, 0.058, u_seg=8, v_seg=5, pitch=0.25)
add_ellipsoid(Vector((-0.445, 0.00, 1.115)), 0.028, 0.018, 0.024, u_seg=6, v_seg=4)  # nose
add_ellipsoid(Vector((-0.425, 0.00, 1.160)), 0.032, 0.076, 0.022, u_seg=8, v_seg=4)  # brow ridge
for sy in (-0.090, 0.090):
    add_ellipsoid(Vector((-0.32, sy, 1.145)), 0.022, 0.016, 0.034, u_seg=6, v_seg=4)  # ears

# 5) Arms, Rolled Sleeves & Sculpted Hands with Fingers (EXACT Ref 11 pose!)
# Left arm (-Y near viewer): shoulder -> rolled sleeve -> muscular forearm resting horizontally across crossbar!
add_limb([
    Vector((-0.07, -0.22, 1.06)),
    Vector((-0.16, -0.27, 0.97)),
    Vector((-0.24, -0.26, 0.91)),
], [0.092, 0.098, 0.088], sides=10, fold_amp=0.08, fold_freq=5)  # rolled short sleeve
add_limb([
    Vector((-0.23, -0.25, 0.91)),
    Vector((-0.33, -0.14, 0.905)),
    Vector((-0.39,  0.02, 0.905)),
    Vector((-0.41,  0.14, 0.895)),
], [0.068, 0.062, 0.052, 0.042], sides=10)
# Left hand & curled fingers gripping over crossbar
add_ellipsoid(Vector((-0.43, 0.17, 0.875)), 0.048, 0.044, 0.032, u_seg=8, v_seg=5)
for fi in range(4):
    add_limb([
        Vector((-0.45, 0.145 + fi * 0.018, 0.875)),
        Vector((-0.48, 0.145 + fi * 0.018, 0.840)),
    ], [0.010, 0.008], sides=5)

# Right arm (+Y far side, reaching DOWN between the twin wooden frame legs toward basket, Ref 11!)
add_limb([
    Vector((-0.06, 0.22, 1.06)),
    Vector((-0.18, 0.25, 0.96)),
    Vector((-0.28, 0.20, 0.89)),
], [0.092, 0.098, 0.088], sides=10, fold_amp=0.08, fold_freq=5)  # rolled short sleeve
add_limb([
    Vector((-0.27, 0.18, 0.89)),
    Vector((-0.32, 0.06, 0.72)),
    Vector((-0.34, -0.02, 0.54)),
    Vector((-0.36, -0.05, 0.37)),
], [0.066, 0.060, 0.050, 0.040], sides=10)
# Right hand & curved fingers hovering beside basket
add_ellipsoid(Vector((-0.37, -0.06, 0.32)), 0.046, 0.042, 0.050, u_seg=8, v_seg=5)
for fi in range(4):
    add_limb([
        Vector((-0.39, -0.085 + fi * 0.018, 0.30)),
        Vector((-0.37, -0.085 + fi * 0.018, 0.255)),
    ], [0.010, 0.008], sides=5)

# 6) Wide Woven Bamboo Conical Hat (斗笠) with sculpted concentric rattan rings & rolled brim (Ref 11!)
hat_cx, hat_cy, hat_cz = -0.34, -0.01, 1.25
hat_pitch = -0.20
cp, sp = math.cos(hat_pitch), math.sin(hat_pitch)
hat_prof = [
    (0.015, 0.225),
    (0.085, 0.215),
    (0.135, 0.185),
    (0.155, 0.125),
    (0.195, 0.092),
    (0.245, 0.072),
    (0.295, 0.044),
    (0.345, 0.024),
    (0.395, -0.006),
    (0.440, -0.032),
    (0.452, -0.048),  # thick braided outer rim roll
    (0.432, -0.062),
    (0.360, -0.020),
    (0.240, 0.038),
    (0.130, 0.085),
    (0.020, 0.095),
]
hat_rings = []
sides_h = 26
for idx_r, (r, lz) in enumerate(hat_prof):
    ring = []
    # Subtle concentric bamboo weave ridge ripples across upper brim
    ridge = 0.006 if (4 <= idx_r <= 9 and idx_r % 2 == 0) else 0.0
    for s in range(sides_h):
        ang = 2.0 * math.pi * s / sides_h
        lx = math.cos(ang) * r
        ly = math.sin(ang) * r
        zz = lz + ridge
        rx = lx * cp + zz * sp
        rz = -lx * sp + zz * cp
        ring.append(bm.verts.new((hat_cx + rx, hat_cy + ly, hat_cz + rz)))
    hat_rings.append(ring)
hat_faces = []
for i in range(len(hat_rings) - 1):
    for s in range(sides_h):
        sn = (s + 1) % sides_h
        hat_faces.append(bm.faces.new((hat_rings[i][s], hat_rings[i][sn], hat_rings[i + 1][sn], hat_rings[i + 1][s])))
hat_faces.append(bm.faces.new(list(reversed(hat_rings[0]))))
hat_faces.append(bm.faces.new(hat_rings[-1]))
weave_faces.update(hat_faces)

# 7) Complete 2-Post Crossbar Wooden Fishing Support Frame (雙柱橫桿木架, clearly separated in Ref 11!)
# Near front leg (-Y) & far leg (+Y), slightly rough-hewn tapered timber poles + overhanging crossbar!
add_limb([
    Vector((-0.24, -0.25, 0.00)),
    Vector((-0.28, -0.23, 0.45)),
    Vector((-0.32, -0.21, 0.89)),
], [0.034, 0.030, 0.028], sides=8)
add_limb([
    Vector((-0.47,  0.19, 0.00)),
    Vector((-0.46,  0.17, 0.45)),
    Vector((-0.44,  0.16, 0.89)),
], [0.034, 0.030, 0.028], sides=8)
# Overhanging wooden crossbar linking both legs solidly beneath the fisherman's arms
add_limb([
    Vector((-0.26, -0.35, 0.885)),
    Vector((-0.33, -0.18, 0.888)),
    Vector((-0.43,  0.14, 0.888)),
    Vector((-0.49,  0.30, 0.885)),
], [0.028, 0.031, 0.031, 0.028], sides=8)

# 8) Bulbous Woven Bamboo Fish Creel Basket (編織魚簍) with horizontal woven rattan ribs & twin braided handles!
basket_prof = [
    (0.025, 0.000),
    (0.155, 0.008),
    (0.205, 0.055),
    (0.238, 0.110),
    (0.258, 0.165),
    (0.268, 0.220),
    (0.262, 0.275),
    (0.244, 0.330),
    (0.210, 0.382),
    (0.172, 0.422),
    (0.188, 0.458),  # thick braided neck lip
    (0.165, 0.468),
    (0.142, 0.452),
    (0.146, 0.390),
    (0.025, 0.340),
]
# Add subtle alternating woven hoop rib relief along outer basket wall
ribbed_prof = []
for idx_b, (r, z) in enumerate(basket_prof):
    if 2 <= idx_b <= 8:
        ribbed_prof.append((r + 0.007, z - 0.012))
        ribbed_prof.append((r - 0.004, z + 0.012))
    else:
        ribbed_prof.append((r, z))
add_lathe(-0.74, -0.04, ribbed_prof, sides=20, is_weave=True)
# Twin braided loop handles on basket rim
for sy in (-0.17, 0.17):
    add_limb([
        Vector((-0.74, -0.04 + sy * 0.82, 0.435)),
        Vector((-0.74, -0.04 + sy * 1.18, 0.510)),
        Vector((-0.74, -0.04 + sy * 0.62, 0.485)),
    ], [0.016, 0.017, 0.016], sides=6, is_weave=True)

# Assign clean split UVs: [0.02..0.46] bronze body/frame, [0.54..0.98] woven bamboo hat & basket!
uv_layer = bm.loops.layers.uv.new("UVMap")
for face in bm.faces:
    if face in weave_faces:
        c = face.calc_center_median()
        is_hat = c.z > 0.70
        cx_w, cy_w = (hat_cx, hat_cy) if is_hat else (-0.74, -0.04)
        for loop in face.loops:
            co = loop.vert.co
            ang = math.atan2(co.y - cy_w, co.x - cx_w)
            u = 0.54 + 0.44 * ((ang + math.pi) / (2.0 * math.pi))
            if is_hat:
                rad = math.hypot(co.x - cx_w, co.y - cy_w)
                v = max(0.02, min(0.98, rad / 0.46))
            else:
                v = max(0.02, min(0.98, co.z / 0.52))
            loop[uv_layer].uv = (u, v)
    else:
        for loop in face.loops:
            co = loop.vert.co
            u = 0.02 + 0.44 * max(0.0, min(1.0, (co.x + 1.05) / 1.75))
            v = max(0.02, min(0.98, co.z / 1.55))
            loop[uv_layer].uv = (u, v)

mesh = bpy.data.meshes.new("AberdeenFishermanSculpture")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("AberdeenFishermanSculpture", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

write_mesh(
    obj.data,
    "makeAberdeenFishermanSculpture",
    sys.argv[sys.argv.index("--") + 1],
    "Aberdeen Promenade bronze heritage fisherman with facial detail, garment folds, twin-post wooden frame, woven bamboo hat and ribbed fish basket. Blender 5.2 LTS, 0.1 mm units.",
    uv=True,
    stable=True,
)
