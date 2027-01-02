r"""Sha Tin Che Kung Temple colossal gilded General Che Kung statue (沙田車公大元帥金身立像).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/che_kung_statue.py -- src/landmarks/che-kung-temple/close/che-kung-statue.js

Local metres: origin at pedestal base bottom (Z=0 in Blender, Y=0 in Three.js), total height ~7.28 m
(standing on the ~1.12 m sanctuary altar for the documented 27-foot / ~8.4 m total sanctuary presence),
facing -Y in Blender (+Z in Three.js).
Matches 202511_Che_Kung_Temple,_Sha_Tin_03.jpg (30.jpg) & Che_Kung_Temple_Interior_201810.jpg:
- Tall, slender, heroic Song-dynasty standing general silhouette (身形修長, ~8-head proportion);
- Explicitly separated crisp multi-part bmesh geometry (zero OpenVDB voxel melting):
  1. Stepped octagonal-oval pedestal base;
  2. Upturned-toe armoured war boots (雲頭戰靴) & ridged shin greaves (脛甲);
  3. Crisp vertical-pleated lower war-robe (下擺袍角) with rolled hem & flowing back cloak;
  4. Sweeping curved fish-scale thigh tasset shields (魚鱗腿甲) with crisp beveled gold borders
     & central hanging battle apron (蔽膝), beneath parted layered diagonal hip flaps (上戰裙 /\);
  5. Proud stepped jade-plaque waist belt (玉帶) with central beast buckle;
  6. Lean V-tapered Song warrior cuirass with SINGLE upper-center chest mirror-plate (護心鏡),
     broad flat draped silk war-sash, subtle curved abdominal lames & layered collar (護領);
  7. Sculpted beast-head shoulder pauldrons (吞肩獸) & bell-shaped fish-scale shoulder sleeves (披膊);
  8. Natural downward-angled arms with continuous sculpted wide pleated silk sleeves, tapered
     armoured forearm cuffs (護腕) & 5-fingered hands clasping the grounded Song broadsword (鎮殿長劍);
  9. Noble slender sculpted stern Song warrior face (倒八字劍眉、丹鳳眼與眼瞼、挺直鼻樑鼻翼、
     威嚴雙唇、八字鬚與貼頷飄逸美髯);
 10. Snug cheek-hugging winged Song battle helmet (鳳翅戰盔) with crisp arched upturned brow frontlet,
     ribbed dome, compact lotus finial, sleek swept cheek-wings & armoured nape-guard.

100% deterministic bmesh construction (`stable=True`):
- Smooth gold parts & draped robes carry 24-ray cosine-weighted BVH Ambient Occlusion in UV.u;
- Scale-armour zones carry continuous 2D cylindrical UV coordinates mapped into the fine chased
  Song fish-scale armour band of cheKungGoldTex.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

# UV.v zone IDs matching cheKungGoldTex (Three.js flipY=true: v=0 bottom, v=1 top):
#   v in [0.00..0.24]: smooth polished imperial gold BVH-AO ramp (face, helmet, trims, hands, boots, sword)
#   v in [0.26..0.74]: 2D tiled fine chased Song fish-scale armour + bump relief (pauldrons, torso, thighs)
#   v in [0.76..1.00]: rich satin imperial brocade BVH-AO ramp (sleeves, war-sash, hip flaps, pleated robe, cloak)
Z_SMOOTH = 0.12
Z_SCALE = 0.50
Z_ROBE = 0.88


def rot_mat(yaw=0.0, pitch=0.0, roll=0.0):
    """Rotation matrix in Blender local space (X right, -Y front, +Z up)."""
    return Matrix.Rotation(yaw, 4, "Z") @ Matrix.Rotation(pitch, 4, "X") @ Matrix.Rotation(roll, 4, "Y")


def build_statue():
    bm = bmesh.new()
    zone_layer = bm.faces.layers.float.new("zone")

    def mark(faces, zone, smooth=True):
        for f in faces:
            f[zone_layer] = zone
            f.smooth = smooth

    def add_face(verts, zone, smooth=True):
        try:
            f = bm.faces.new(verts)
        except ValueError:
            return None
        f[zone_layer] = zone
        f.smooth = smooth
        return f

    def cap_ring(ring, zone, flip=False, smooth=False):
        ctr = sum((v.co for v in ring), Vector((0.0, 0.0, 0.0))) / len(ring)
        cv = bm.verts.new(ctr)
        n = len(ring)
        for i in range(n):
            j = (i + 1) % n
            add_face((cv, ring[j], ring[i]) if flip else (cv, ring[i], ring[j]), zone, smooth=smooth)

    def add_loft(rings_pts, zone=Z_SMOOTH, closed_u=True, cap_bot=True, cap_top=True, smooth=True, sharp_caps=True):
        """Build a clean watertight lofted mesh from a list of rings."""
        rings = [[bm.verts.new(p) for p in r] for r in rings_pts]
        n = len(rings[0])
        for k in range(len(rings) - 1):
            r0, r1 = rings[k], rings[k + 1]
            cnt = n if closed_u else n - 1
            for i in range(cnt):
                j = (i + 1) % n
                add_face((r0[i], r0[j], r1[j], r1[i]), zone, smooth=smooth)
        if closed_u:
            if cap_bot:
                cap_ring(rings[0], zone, flip=True, smooth=not sharp_caps)
            if cap_top:
                cap_ring(rings[-1], zone, flip=False, smooth=not sharp_caps)
        return rings

    def add_box(center, half, xform=None, zone=Z_SMOOTH, bevel=0.0, smooth=True):
        """Crisp rectangular or beveled prism block (deterministic ordering)."""
        hx, hy, hz = half
        m = Matrix.Translation(Vector(center))
        if xform is not None:
            m = m @ xform
        ret = bmesh.ops.create_cube(bm, size=2.0)
        verts = ret["verts"]
        for v in verts:
            v.co = Vector((v.co.x * hx, v.co.y * hy, v.co.z * hz))
        faces = []
        seen_f = set()
        edges = []
        seen_e = set()
        for v in verts:
            for f in v.link_faces:
                if f not in seen_f:
                    seen_f.add(f)
                    faces.append(f)
            for e in v.link_edges:
                if e not in seen_e:
                    seen_e.add(e)
                    edges.append(e)
        if bevel > 1e-4:
            res = bmesh.ops.bevel(
                bm, geom=edges, offset=bevel, segments=1,
                affect="EDGES", clamp_overlap=True,
            )
            all_f = [f for f in faces if f.is_valid] + [f for f in res["faces"] if f.is_valid]
            faces = []
            seen_f = set()
            for f in all_f:
                if f not in seen_f:
                    seen_f.add(f)
                    faces.append(f)
            verts = []
            seen_v = set()
            for f in faces:
                for v in f.verts:
                    if v not in seen_v:
                        seen_v.add(v)
                        verts.append(v)
        for v in verts:
            v.co = m @ v.co
        mark(faces, zone, smooth=smooth)

    def add_ellipsoid(center, radii, xform=None, segs=10, rings=6, zone=Z_SMOOTH, smooth=True):
        """Smooth UV-sphere ellipsoid in Blender space."""
        rx, ry, rz = radii
        m = Matrix.Translation(Vector(center))
        if xform is not None:
            m = m @ xform
        ret = bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
        verts = ret["verts"]
        for v in verts:
            v.co = m @ Vector((v.co.x * rx, v.co.y * ry, v.co.z * rz))
        faces = []
        seen = set()
        for v in verts:
            for f in v.link_faces:
                if f not in seen:
                    seen.add(f)
                    faces.append(f)
        mark(faces, zone, smooth=smooth)

    def add_tube(path, radii, segs=8, zone=Z_SMOOTH, smooth=True, cap0=True, cap1=True):
        """Clean swept tube along 3D path; radii entries may be float or (rx, ry) tuple."""
        rings = []
        last_u = None
        for idx, p in enumerate(path):
            p = Vector(p)
            if idx == 0:
                t = (Vector(path[1]) - p).normalized()
            elif idx == len(path) - 1:
                t = (p - Vector(path[-2])).normalized()
            else:
                t = (Vector(path[idx + 1]) - Vector(path[idx - 1])).normalized()
            if last_u is None:
                ref = Vector((1.0, 0.0, 0.0)) if abs(t.x) < 0.85 else Vector((0.0, 1.0, 0.0))
                u = ref.cross(t).normalized()
            else:
                u = last_u - t * last_u.dot(t)
                if u.length < 1e-5:
                    ref = Vector((1.0, 0.0, 0.0)) if abs(t.x) < 0.85 else Vector((0.0, 1.0, 0.0))
                    u = ref.cross(t).normalized()
                else:
                    u.normalize()
            last_u = u
            v_ax = t.cross(u).normalized()
            r = radii[idx]
            rx, ry = (r, r) if isinstance(r, (int, float)) else r
            ring = []
            for i in range(segs):
                a = 2.0 * math.pi * i / segs
                ring.append(p + u * (rx * math.cos(a)) + v_ax * (ry * math.sin(a)))
            rings.append(ring)
        add_loft(rings, zone=zone, closed_u=True, cap_bot=cap0, cap_top=cap1, smooth=smooth)

    def add_curved_plate(z0, z1, th0, th1, r_fn, thick=0.052, nu=10, nv=6, zone=Z_SMOOTH, smooth=True):
        """Thick curved armour shell plate spanning theta in [th0..th1] with crisp tucked 3D rim."""
        out_grid = []
        for j in range(nv + 1):
            tv = j / nv
            z = z0 + (z1 - z0) * tv
            orow = []
            for i in range(nu + 1):
                tu = i / nu
                th = th0 + (th1 - th0) * tu
                rx, ry, cx, cy, dz = r_fn(tu, tv, th, z)
                sx, sy = math.sin(th), -math.cos(th)
                po = Vector((cx + rx * sx, cy + ry * sy, z + dz))
                pi = Vector((cx + max(0.05, rx - thick) * sx, cy + max(0.05, ry - thick) * sy, z + dz))
                orow.append((bm.verts.new(po), pi))
            out_grid.append(orow)
        for j in range(nv):
            for i in range(nu):
                add_face((out_grid[j][i][0], out_grid[j][i + 1][0], out_grid[j + 1][i + 1][0], out_grid[j + 1][i][0]), zone, smooth=smooth)
        bot_in = [bm.verts.new(out_grid[0][i][1]) for i in range(nu + 1)]
        top_in = [bm.verts.new(out_grid[nv][i][1]) for i in range(nu + 1)]
        left_in = [bot_in[0]] + [bm.verts.new(out_grid[j][0][1]) for j in range(1, nv)] + [top_in[0]]
        right_in = [bot_in[nu]] + [bm.verts.new(out_grid[j][nu][1]) for j in range(1, nv)] + [top_in[nu]]
        for i in range(nu):
            add_face((bot_in[i], bot_in[i + 1], out_grid[0][i + 1][0], out_grid[0][i][0]), Z_SMOOTH, smooth=True)
            add_face((out_grid[nv][i][0], out_grid[nv][i + 1][0], top_in[i + 1], top_in[i]), Z_SMOOTH, smooth=True)
        for j in range(nv):
            add_face((left_in[j], out_grid[j][0][0], out_grid[j + 1][0][0], left_in[j + 1]), Z_SMOOTH, smooth=True)
            add_face((out_grid[j][nu][0], right_in[j], right_in[j + 1], out_grid[j + 1][nu][0]), Z_SMOOTH, smooth=True)

    # =========================================================================
    # 1. CRISP STEPPED OCTAGONAL-OVAL PEDESTAL BASE (Z = 0.00 .. 0.34 m)
    # =========================================================================
    ped_rings = []
    for hx, hy, ch, z in [
        (1.06, 0.82, 0.22, 0.00),
        (1.06, 0.82, 0.22, 0.13),
        (0.98, 0.76, 0.20, 0.15),
        (0.98, 0.76, 0.20, 0.25),
        (0.90, 0.68, 0.18, 0.27),
        (0.90, 0.68, 0.18, 0.34),
    ]:
        ped_rings.append([
            Vector((hx - ch, -hy, z)), Vector((hx, -hy + ch, z)),
            Vector((hx, hy - ch, z)), Vector((hx - ch, hy, z)),
            Vector((-hx + ch, hy, z)), Vector((-hx, hy - ch, z)),
            Vector((-hx, -hy + ch, z)), Vector((-hx + ch, -hy, z)),
        ])
    add_loft(ped_rings, zone=Z_SMOOTH, closed_u=True, cap_bot=True, cap_top=True, smooth=False)

    # =========================================================================
    # 2. COMMANDING CONTRAPPOSTO WAR BOOTS (雲頭戰靴) & SHIN GREAVES (脛甲)
    # =========================================================================
    for s, bx, by, yaw in [(-1.0, -0.36, 0.02, -0.30), (1.0, 0.34, -0.12, 0.22)]:
        bm_foot = rot_mat(yaw=yaw)
        add_box((bx + s * 0.04, by - 0.15, 0.39), (0.165, 0.33, 0.050), xform=bm_foot, zone=Z_SMOOTH, bevel=0.015, smooth=True)
        add_box((bx + s * 0.04, by - 0.13, 0.47), (0.152, 0.30, 0.058), xform=bm_foot, zone=Z_SMOOTH, bevel=0.030, smooth=True)
        toe_pos = Vector((bx, by, 0.45)) + (bm_foot @ Vector((0.0, -0.43, 0.045)))
        add_ellipsoid(toe_pos, (0.135, 0.155, 0.100), xform=bm_foot @ rot_mat(pitch=0.36), segs=10, rings=6, zone=Z_SMOOTH, smooth=True)
        greave_rings = []
        for z, rx, ry, cy_off in [
            (0.50, 0.160, 0.180, -0.02),
            (0.60, 0.188, 0.200, -0.03),
            (0.66, 0.165, 0.175, -0.03),
            (1.06, 0.190, 0.200, -0.05),
            (1.48, 0.220, 0.220, -0.05),
            (1.68, 0.245, 0.245, -0.03),
        ]:
            ring = []
            for i in range(10):
                a = 2.0 * math.pi * i / 10
                ridge = 0.022 * max(0.0, -math.sin(a)) ** 4
                p = bm_foot @ Vector((rx * math.cos(a), cy_off + (ry + ridge) * math.sin(a), 0.0))
                ring.append(Vector((bx + p.x, by + p.y, z)))
            greave_rings.append(ring)
        add_loft(greave_rings, zone=Z_SMOOTH, smooth=True)

    # =========================================================================
    # 3. DEEPLY PLEATED LOWER WAR-ROBE (下擺袍角) & FLOWING BACK CLOAK (披風)
    # =========================================================================
    robe_segs = 24
    robe_rings = []
    for z, rx, ry, cy, amp in [
        (0.76, 0.82, 0.49, 0.00, 0.024),
        (0.86, 0.84, 0.51, 0.00, 0.044),
        (0.92, 0.78, 0.48, 0.00, 0.074),
        (1.42, 0.75, 0.47, 0.00, 0.076),
        (1.96, 0.72, 0.45, 0.00, 0.066),
        (2.58, 0.69, 0.44, 0.00, 0.042),
        (3.32, 0.66, 0.43, 0.00, 0.018),
    ]:
        ring = []
        for i in range(robe_segs):
            a = 2.0 * math.pi * i / robe_segs
            pleat = amp * (0.72 * math.cos(10.0 * a + 0.25) + 0.28 * math.sin(5.0 * a))
            z_lift = 0.14 * max(0.0, -math.sin(a)) ** 2 if z < 1.05 else 0.0
            ring.append(Vector(((rx + pleat) * math.cos(a), cy + (ry + pleat * 0.90) * math.sin(a), z + z_lift)))
        robe_rings.append(ring)
    add_loft(robe_rings, zone=Z_ROBE, smooth=True)

    def cloak_fn(tu, tv, th, z):
        pleat = 0.042 * math.cos((tu - 0.5) * 7.0 * math.pi)
        flare = 1.0 + 0.18 * (1.0 - tv)
        return (0.76 * flare + pleat, 0.50 * flare + pleat, 0.0, 0.14, 0.0)

    add_curved_plate(0.56, 5.52, math.pi * 0.62, math.pi * 1.38, cloak_fn, thick=0.055, nu=10, nv=4, zone=Z_ROBE, smooth=True)

    # =========================================================================
    # 4. SLENDER CURVED FISH-SCALE THIGH TASSET SHIELDS (魚鱗腿甲) & LAYERED PARTED HIP FLAPS
    #    Matches 30.jpg: slender tapered scale thigh plates with crisp wide beveled gold rims
    #    and sweeping diagonal pleated hip-skirt panels parting cleanly at front!
    # =========================================================================
    # Central front battle apron panel (蔽膝, Z = 1.46 .. 3.58 m)
    def apron_fn(tu, tv, th, z):
        flare = 1.0 + 0.10 * (1.0 - tv)
        return (0.66 * flare, 0.52 * flare, 0.0, -0.02, 0.0)

    add_curved_plate(1.46, 3.58, -0.30, 0.30, apron_fn, thick=0.046, nu=6, nv=5, zone=Z_ROBE, smooth=True)
    for th_edge in (-0.28, 0.28):
        add_tube([
            (0.73 * math.sin(th_edge), -0.02 - 0.58 * math.cos(th_edge), 1.48),
            (0.70 * math.sin(th_edge), -0.02 - 0.55 * math.cos(th_edge), 2.52),
            (0.67 * math.sin(th_edge), -0.02 - 0.53 * math.cos(th_edge), 3.54),
        ], [0.028, 0.028, 0.026], segs=6, zone=Z_SMOOTH, smooth=True)
    add_curved_plate(
        1.42, 1.56, -0.31, 0.31,
        lambda tu, tv, th, z: (0.76, 0.59, 0.0, -0.02, 0.0),
        thick=0.052, nu=6, nv=1, zone=Z_SMOOTH, smooth=True,
    )

    # Left & Right Sweeping Curved Fish-Scale Thigh Tasset Shields (左右魚鱗腿甲, Z = 1.44 .. 3.42 m, 30.jpg!)
    for s in (-1.0, 1.0):
        th_in = s * 0.22
        th_out = s * 1.44
        th_lo, th_hi = (min(th_in, th_out), max(th_in, th_out))

        def tasset_fn(tu, tv, th, z):
            flare = 1.0 + 0.16 * (1.0 - tv)
            belly = 0.036 * math.sin(tu * math.pi) * math.sin(tv * math.pi)
            return (0.75 * flare + belly, 0.55 * flare + belly, 0.0, -0.02, 0.0)

        add_curved_plate(1.54, 3.40, th_lo, th_hi, tasset_fn, thick=0.052, nu=8, nv=6, zone=Z_SCALE, smooth=True)

        # Crisp wide smooth beveled border frame (寬滾邊, unmistakable in 30.jpg!)
        add_curved_plate(
            1.44, 1.62, th_lo - 0.03, th_hi + 0.03,
            lambda tu, tv, th, z: (0.90, 0.67, 0.0, -0.02, 0.0),
            thick=0.062, nu=6, nv=1, zone=Z_SMOOTH, smooth=True,
        )
        for th_b in (th_lo, th_hi):
            add_tube([
                (0.89 * math.sin(th_b), -0.02 - 0.66 * math.cos(th_b), 1.52),
                (0.83 * math.sin(th_b), -0.02 - 0.62 * math.cos(th_b), 2.46),
                (0.77 * math.sin(th_b), -0.02 - 0.58 * math.cos(th_b), 3.40),
            ], [0.048, 0.046, 0.042], segs=6, zone=Z_SMOOTH, smooth=True)

        # Sweeping Diagonal Parted Upper Hip Flap with bold sculptural drapery folds (30.jpg!)
        def flap_fn(tu, tv, th, z, sign=s):
            diag_u = tu if sign > 0 else (1.0 - tu)
            dz = -0.66 * diag_u
            flare = 1.0 + 0.15 * (1.0 - tv)
            fold = 0.056 * math.sin(tu * 5.0 * math.pi)
            return (0.82 * flare + fold, 0.62 * flare + fold, 0.0, -0.03, dz)

        add_curved_plate(3.16, 3.70, th_lo - 0.04, th_hi + 0.03, flap_fn, thick=0.055, nu=8, nv=3, zone=Z_ROBE, smooth=True)
        hem_pts = []
        for i in range(7):
            tu = i / 6
            th = (th_lo - 0.04) + ((th_hi + 0.03) - (th_lo - 0.04)) * tu
            diag_u = tu if s > 0 else (1.0 - tu)
            hem_pts.append((0.93 * math.sin(th), -0.03 - 0.70 * math.cos(th), 3.16 - 0.62 * diag_u))
        add_tube(hem_pts, [0.046] * len(hem_pts), segs=6, zone=Z_SMOOTH, smooth=True)

        # Second nested upper hip-drape fold cascading gracefully above the diagonal skirt (30.jpg!)
        def fold_fn(tu, tv, th, z, sign=s):
            diag_u = tu if sign > 0 else (1.0 - tu)
            dz = -0.34 * diag_u
            flare = 1.0 + 0.10 * (1.0 - tv)
            return (0.84 * flare, 0.63 * flare, 0.0, -0.03, dz)

        add_curved_plate(3.38, 3.74, th_lo + 0.04, th_hi - 0.04, fold_fn, thick=0.042, nu=6, nv=2, zone=Z_ROBE, smooth=True)

    # =========================================================================
    # 5. PROUD STEPPED JADE-PLAQUE WAIST BELT (玉帶 / 腰帶, Z = 3.62 .. 4.00 m)
    # =========================================================================
    belt_rings = []
    for z, rx, ry in [
        (3.60, 0.73, 0.53),
        (3.65, 0.78, 0.57),
        (3.70, 0.75, 0.55),
        (3.92, 0.75, 0.55),
        (3.97, 0.78, 0.57),
        (4.02, 0.73, 0.53),
    ]:
        belt_rings.append([Vector((rx * math.sin(2.0 * math.pi * i / 18), -0.03 - ry * math.cos(2.0 * math.pi * i / 18), z)) for i in range(18)])
    add_loft(belt_rings, zone=Z_SMOOTH, smooth=True)

    for k in range(-5, 6):
        ang = k * (math.pi / 6.0)
        px = 0.775 * math.sin(ang)
        py = -0.03 - 0.565 * math.cos(ang)
        if k == 0:
            add_box((px, py - 0.028, 3.81), (0.135, 0.052, 0.128), xform=rot_mat(yaw=0.0), zone=Z_SMOOTH, bevel=0.024, smooth=True)
            add_ellipsoid((px, py - 0.066, 3.81), (0.088, 0.042, 0.086), segs=8, rings=5, zone=Z_SMOOTH, smooth=True)
        else:
            add_box((px, py, 3.81), (0.078, 0.034, 0.098), xform=rot_mat(yaw=ang), zone=Z_SMOOTH, bevel=0.015, smooth=True)

    # =========================================================================
    # 6. COMMANDING 3/4-TURNED SONG WARRIOR CUIRASS (胸甲), CHEST MIRROR PLATE (護心鏡),
    #    BROAD FLAT DRAPED WAR-SASH & LAYERED COLLAR (護領) (Z = 3.96 .. 6.12 m)
    #    Strong heroic 3/4 martial turn (-0.26 rad / ~15° yaw toward sword side -X, 30.jpg!)
    # =========================================================================
    def twist_pt(pt, z_lo=3.40, z_hi=5.65, max_yaw=-0.26):
        t = max(0.0, min(1.0, (pt.z - z_lo) / (z_hi - z_lo)))
        a = max_yaw * (t * t * (3.0 - 2.0 * t))
        ca, sa = math.cos(a), math.sin(a)
        return Vector((pt.x * ca - pt.y * sa, pt.x * sa + pt.y * ca, pt.z))

    torso_rings = []
    for z, rx, ry, cy in [
        (3.94, 0.69, 0.49, -0.02),
        (4.38, 0.74, 0.53, -0.03),
        (4.88, 0.83, 0.57, -0.03),
        (5.36, 0.86, 0.56, -0.02),
        (5.66, 0.77, 0.46, 0.00),
        (5.88, 0.44, 0.36, 0.01),
        (6.14, 0.29, 0.29, 0.00),
    ]:
        ring = []
        for i in range(20):
            a = 2.0 * math.pi * i / 20
            front = max(0.0, math.cos(a))
            pect = 0.042 * front * math.exp(-((z - 5.22) / 0.40) ** 2)
            ab_rib = 0.018 * front * math.sin((z - 3.96) * 14.5) if 4.02 < z < 4.82 else 0.0
            ring.append(twist_pt(Vector(((rx + pect * 0.35) * math.sin(a), cy - (ry + pect + ab_rib) * math.cos(a), z))))
        torso_rings.append(ring)
    add_loft(torso_rings, zone=Z_SCALE, smooth=True)

    mm_c = rot_mat(yaw=-0.24, pitch=0.14)
    mc_pos = twist_pt(Vector((0.0, -0.575, 5.28)))
    add_ellipsoid(mc_pos, (0.220, 0.038, 0.220), xform=mm_c, segs=14, rings=6, zone=Z_SMOOTH, smooth=True)
    rim_m = [
        twist_pt(Vector((0.0, -0.586, 5.28))) + (mm_c @ Vector((0.218 * math.cos(2.0 * math.pi * i / 14), 0.0, 0.218 * math.sin(2.0 * math.pi * i / 14))))
        for i in range(15)
    ]
    add_tube(rim_m, [0.024] * len(rim_m), segs=5, zone=Z_SMOOTH, smooth=True, cap0=False, cap1=False)

    # Draped diagonal chest war-sash cleanly twisted with torso (no untwisted shard clipping!)
    sash_rings = []
    for k_v in range(5):
        tv = k_v / 4.0
        ring = []
        for k_u in range(11):
            tu = k_u / 10.0
            th = -0.95 + 2.15 * tu
            z_s = 4.34 + 0.34 * tv + 1.08 * (tu - 0.5)
            fold = 0.014 * math.sin(tv * 3.0 * math.pi)
            rx_s, ry_s = 0.87 + fold, 0.61 + fold
            ring.append(twist_pt(Vector((rx_s * math.sin(th), -0.02 - ry_s * math.cos(th), z_s))))
        sash_rings.append(ring)
    for k_v in range(len(sash_rings) - 1):
        for k_u in range(len(sash_rings[0]) - 1):
            add_face((
                bm.verts.new(sash_rings[k_v][k_u]),
                bm.verts.new(sash_rings[k_v][k_u + 1]),
                bm.verts.new(sash_rings[k_v + 1][k_u + 1]),
                bm.verts.new(sash_rings[k_v + 1][k_u]),
            ), Z_ROBE, smooth=True)

    add_tube(
        [twist_pt(Vector((0.0, -0.595, 5.04))), twist_pt(Vector((0.0, -0.602, 4.48))), twist_pt(Vector((0.0, -0.588, 3.98)))],
        [(0.098, 0.032), (0.108, 0.034), (0.098, 0.032)],
        segs=6, zone=Z_SMOOTH, smooth=True,
    )

    for cz, rx, ry, r_t in [(5.68, 0.45, 0.39, 0.078), (5.84, 0.36, 0.33, 0.068)]:
        pts = [twist_pt(Vector((rx * math.sin(2.0 * math.pi * i / 14), -0.02 - ry * math.cos(2.0 * math.pi * i / 14), cz - 0.065 * math.cos(2.0 * math.pi * i / 14)))) for i in range(15)]
        add_tube(pts, [r_t] * len(pts), segs=6, zone=Z_SMOOTH, smooth=True, cap0=False, cap1=False)

    # =========================================================================
    # 7. SCULPTED BEAST-HEAD SHOULDER PAULDRONS (吞肩獸) & BELL-SHAPED SCALE SLEEVES (披膊)
    # =========================================================================
    for s in (-1.0, 1.0):
        sh_ctr = twist_pt(Vector((s * 0.80, -0.02, 5.42)))
        add_ellipsoid(sh_ctr, (0.32, 0.32, 0.27), xform=rot_mat(yaw=-0.26, roll=s * 0.28), segs=10, rings=6, zone=Z_SMOOTH, smooth=True)
        bm_b = rot_mat(yaw=-0.26 - s * 1.08, pitch=0.08)
        b_ctr = twist_pt(Vector((s * 1.00, -0.13, 5.38)))
        add_ellipsoid(b_ctr, (0.172, 0.112, 0.182), xform=bm_b, segs=8, rings=5, zone=Z_SMOOTH, smooth=True)
        for es in (-1.0, 1.0):
            ep = b_ctr + (bm_b @ Vector((es * 0.070, -0.090, 0.048)))
            add_ellipsoid(ep, (0.034, 0.034, 0.032), segs=6, rings=4, zone=Z_SMOOTH, smooth=True)
            bp = b_ctr + (bm_b @ Vector((es * 0.074, -0.080, 0.090)))
            add_box(bp, (0.050, 0.032, 0.024), xform=bm_b, zone=Z_SMOOTH, bevel=0.007, smooth=True)
        snout_p = b_ctr + (bm_b @ Vector((0.0, -0.108, -0.028)))
        add_ellipsoid(snout_p, (0.072, 0.066, 0.050), xform=bm_b, segs=6, rings=4, zone=Z_SMOOTH, smooth=True)

        sh_rings = []
        for z, rx, ry, cx_s in [
            (4.58, 0.36, 0.34, s * 0.90),
            (4.76, 0.34, 0.32, s * 0.88),
            (4.98, 0.31, 0.30, s * 0.86),
            (5.18, 0.28, 0.27, s * 0.83),
            (5.36, 0.25, 0.24, s * 0.81),
        ]:
            ring = []
            for i in range(12):
                a = 2.0 * math.pi * i / 12
                ring.append(twist_pt(Vector((cx_s + rx * math.cos(a), -0.03 + ry * math.sin(a), z))))
            sh_rings.append(ring)
        add_loft(sh_rings, zone=Z_SCALE, smooth=True, cap_bot=False, cap_top=False)
        rim_pts = [twist_pt(Vector((s * 0.90 + 0.37 * math.cos(2.0 * math.pi * i / 12), -0.03 + 0.35 * math.sin(2.0 * math.pi * i / 12), 4.56))) for i in range(13)]
        add_tube(rim_pts, [0.042] * len(rim_pts), segs=5, zone=Z_SMOOTH, smooth=True, cap0=False, cap1=False)

    # =========================================================================
    # 8. COMMANDING ASYMMETRIC ARMS, DEEPLY CARVED MULTI-FOLD WIDE SLEEVES (6–8 RIDGES),
    #    & BROAD-SWORD PLANTED CLEARLY OFF-CENTER TO CHE KUNG'S RIGHT (-X, VIEWER LEFT, 30.jpg!)
    # =========================================================================
    sw_top = Vector((-0.30, -0.84, 4.02))
    sw_bot = Vector((-0.78, -0.52, 0.34))
    sw_vec = sw_top - sw_bot
    sw_tilt = rot_mat(
        roll=math.atan2(sw_vec.x, sw_vec.z),
        pitch=-math.atan2(sw_vec.y, sw_vec.z),
    )

    def sw_at(z):
        t = (z - sw_bot.z) / (sw_top.z - sw_bot.z)
        return sw_bot.lerp(sw_top, t)

    def add_sculpted_sleeve_arm(side_sign, elbow_pt, mid_pt, wrist_pt, hand_pt):
        """Continuous deeply pleated cascading Song brocade sleeve (8 crisp sculpted vertical drapery folds, zero blobs)."""
        sh0 = twist_pt(Vector((side_sign * 0.88, -0.02, 4.92)))
        sh1 = twist_pt(Vector((side_sign * 0.94, -0.15, 4.56)))
        pts = [
            (sh0, 0.23, 0.23, 0.28, 0.020),
            (sh1, 0.24, 0.22, 0.42, 0.045),
            (elbow_pt, 0.24, 0.21, 0.68, 0.078),
            (mid_pt, 0.22, 0.19, 0.72, 0.084),
            (wrist_pt.lerp(mid_pt, 0.30), 0.175, 0.160, 0.44, 0.052),
            (wrist_pt, 0.138, 0.130, 0.175, 0.014),
        ]
        rings = []
        segs = 26
        for idx, (p, rx, r_up, r_dn, p_amp) in enumerate(pts):
            if idx == 0:
                t = (pts[1][0] - p).normalized()
            elif idx == len(pts) - 1:
                t = (p - pts[-2][0]).normalized()
            else:
                t = (pts[idx + 1][0] - pts[idx - 1][0]).normalized()
            z_up = Vector((0.0, 0.0, 1.0)) - t * t.z
            if z_up.length < 1e-4:
                z_up = Vector((0.0, -1.0, 0.0))
            else:
                z_up.normalize()
            u_lat = z_up.cross(t).normalized()
            ring = []
            for i in range(segs):
                a = 2.0 * math.pi * i / segs
                ca, sa = math.cos(a), math.sin(a)
                rv = r_up if sa >= 0 else r_dn
                weight = max(0.0, min(1.0, (0.35 - sa) / 0.65))
                pleat = p_amp * weight * (0.72 * math.cos(8.0 * a + idx * 0.18) + 0.28 * math.sin(16.0 * a))
                ring.append(p + u_lat * ((rx + pleat) * ca) + z_up * ((rv + pleat * 0.90) * sa))
            rings.append(ring)
        add_loft(rings, zone=Z_ROBE, smooth=True)

        # Crisp tapered armoured forearm vambrace & flared wrist cuff (護腕)
        cuff_a = wrist_pt.lerp(mid_pt, 0.28)
        add_tube([cuff_a, hand_pt], [(0.155, 0.160), (0.120, 0.124)], segs=10, zone=Z_SMOOTH, smooth=True)
        add_tube([cuff_a, cuff_a.lerp(hand_pt, 0.18)], [(0.172, 0.176), (0.164, 0.168)], segs=10, zone=Z_SMOOTH, smooth=True)

    # Commanding asymmetric martial stance matching 30.jpg:
    #   Left arm (+X, foreground in 30.jpg) sweeps heroically forward & across waist with billowing sculpted wide sleeve;
    #   Right arm (-X) drops forcefully outward to Che Kung's right, clasping the slanted off-center broadsword!
    pom_p = sw_at(4.02)
    grip_p = sw_at(3.70)
    add_sculpted_sleeve_arm(
        +1.0,
        Vector((0.84, -0.60, 4.38)),
        Vector((0.36, -0.88, 4.18)),
        Vector((-0.06, -0.88, 4.06)),
        pom_p + Vector((0.11, -0.02, 0.02)),
    )
    add_sculpted_sleeve_arm(
        -1.0,
        Vector((-0.98, -0.16, 4.22)),
        Vector((-0.84, -0.50, 3.94)),
        Vector((-0.58, -0.74, 3.74)),
        grip_p + Vector((-0.10, 0.0, 0.00)),
    )

    # Sculpted Left Hand (+X) pressing firmly ATOP off-center sword pommel
    add_ellipsoid(pom_p + Vector((0.03, -0.02, 0.02)), (0.145, 0.118, 0.088), xform=rot_mat(yaw=0.22, pitch=0.14), segs=10, rings=6, zone=Z_SMOOTH, smooth=True)
    for fi in range(4):
        fx = pom_p.x - 0.064 + fi * 0.042
        add_tube([(fx, pom_p.y - 0.072, pom_p.z + 0.06), (fx, pom_p.y - 0.126, pom_p.z + 0.02), (fx, pom_p.y - 0.118, pom_p.z - 0.07)], [0.021, 0.020, 0.016], segs=6, zone=Z_SMOOTH, smooth=True)
    add_tube([(pom_p.x + 0.116, pom_p.y - 0.035, pom_p.z), (pom_p.x + 0.098, pom_p.y - 0.100, pom_p.z - 0.06)], [0.024, 0.019], segs=6, zone=Z_SMOOTH, smooth=True)

    # Sculpted Right Hand (-X) gripping firmly AROUND slanted sword hilt right above crossguard
    add_ellipsoid(grip_p + Vector((-0.03, -0.025, 0.0)), (0.130, 0.112, 0.108), segs=10, rings=6, zone=Z_SMOOTH, smooth=True)
    for fi in range(4):
        fz = grip_p.z + 0.08 - fi * 0.044
        gp = sw_at(fz)
        add_tube([(gp.x - 0.096, gp.y - 0.080, fz), (gp.x + 0.020, gp.y - 0.122, fz), (gp.x + 0.104, gp.y - 0.072, fz)], [0.021, 0.022, 0.018], segs=6, zone=Z_SMOOTH, smooth=True)

    # =========================================================================
    # 9. CLEARLY OFF-CENTER SLANTED CEREMONIAL SONG BROADSWORD (偏右斜撐鎮殿長劍, 30.jpg!)
    # =========================================================================
    add_ellipsoid(pom_p, (0.112, 0.102, 0.080), xform=sw_tilt, segs=10, rings=6, zone=Z_SMOOTH, smooth=True)
    add_tube([sw_at(3.52), sw_at(3.98)], [0.062, 0.062], segs=8, zone=Z_SMOOTH, smooth=True)
    cg_p = sw_at(3.48)
    add_box(cg_p, (0.28, 0.080, 0.062), xform=sw_tilt, zone=Z_SMOOTH, bevel=0.022, smooth=True)
    for s in (-1.0, 1.0):
        add_ellipsoid(cg_p + (sw_tilt @ Vector((s * 0.29, 0.0, 0.02))), (0.078, 0.068, 0.095), xform=sw_tilt @ rot_mat(roll=s * 0.42), segs=8, rings=5, zone=Z_SMOOTH, smooth=True)
    blade_rings = []
    for z, wx, wy in [(0.34, 0.112, 0.056), (0.48, 0.128, 0.062), (3.42, 0.144, 0.068)]:
        bp = sw_at(z)
        blade_rings.append([
            bp + (sw_tilt @ Vector((0.0, -wy, 0.0))),
            bp + (sw_tilt @ Vector((wx, 0.0, 0.0))),
            bp + (sw_tilt @ Vector((0.0, wy, 0.0))),
            bp + (sw_tilt @ Vector((-wx, 0.0, 0.0))),
        ])
    add_loft(blade_rings, zone=Z_SMOOTH, smooth=False)
    for sz in (0.46, 1.42, 2.40, 3.30):
        add_box(sw_at(sz), (0.154, 0.074, 0.044), xform=sw_tilt, zone=Z_SMOOTH, bevel=0.012, smooth=True)

    # =========================================================================
    # 10. BOLDER, LARGER (+18%) AUTHORITATIVE SCULPTED SONG WARRIOR FACE & BEARD (30.jpg!)
    #     Commanding 3/4 turn (-0.30 rad yaw toward sword side -X) & majestic downward gaze (+0.34 rad / ~20° pitch)!
    # =========================================================================
    hc = Vector((-0.02, -0.10, 6.46))
    hm = rot_mat(yaw=-0.30, pitch=0.34, roll=0.04)

    def hp(lx, ly, lz):
        return hc + (hm @ Vector((lx, ly, lz)))

    # Sculpted bold authoritative classical Song bronze warrior head (24 × 16, +18% scale!)
    nu_h, nv_h = 24, 16
    head_rings = []
    for j in range(nv_h + 1):
        tv = j / nv_h
        phi = -math.pi * 0.48 + tv * math.pi * 0.96
        cp, sp = math.cos(phi), math.sin(phi)
        rx = 0.382 * cp * (1.0 - 0.07 * max(0.0, -sp))
        ry = 0.412 * cp * (1.0 - 0.06 * max(0.0, -sp))
        lz = 0.512 * sp
        ring = []
        for i in range(nu_h):
            th = 2.0 * math.pi * i / nu_h
            sx, sy = math.sin(th), -math.cos(th)
            x0, y0 = rx * sx, ry * sy
            if sy < -0.12:
                eye_d = min(
                    math.hypot((x0 - 0.132) / 0.088, (lz - 0.036) / 0.054),
                    math.hypot((x0 + 0.132) / 0.088, (lz - 0.036) / 0.054),
                )
                socket = -0.064 * math.exp(-eye_d * eye_d * 1.55)
                cheek_d = min(
                    math.hypot((x0 - 0.218) / 0.122, (lz + 0.064) / 0.110),
                    math.hypot((x0 + 0.218) / 0.122, (lz + 0.064) / 0.110),
                )
                cheek = 0.044 * math.exp(-cheek_d * cheek_d * 1.35)
                jaw_d = min(
                    math.hypot((x0 - 0.192) / 0.110, (lz + 0.23) / 0.110),
                    math.hypot((x0 + 0.192) / 0.110, (lz + 0.23) / 0.110),
                )
                jaw = 0.028 * math.exp(-jaw_d * jaw_d * 1.4)
                chin_d = math.hypot(x0 / 0.155, (lz + 0.36) / 0.100)
                chin = 0.032 * math.exp(-chin_d * chin_d * 1.5)
                brow_d = math.hypot(x0 / 0.285, (lz - 0.126) / 0.052)
                brow_base = 0.042 * math.exp(-brow_d * brow_d * 1.65)
                y0 -= (socket + cheek + jaw + chin + brow_base)
            ring.append(hp(x0, y0, lz))
        head_rings.append(ring)
    add_loft(head_rings, zone=Z_SMOOTH, smooth=True, sharp_caps=False)

    # Commanding Deep-Carved Brow Ridge, Hooded Warrior Eyes & Strong Cheek/Ear Relief (30.jpg!)
    for s in (-1.0, 1.0):
        add_ellipsoid(hp(s * 0.132, -0.368, 0.034), (0.048, 0.038, 0.028), xform=hm, segs=10, rings=6, zone=Z_SMOOTH, smooth=True)
        add_tube(
            [hp(s * 0.068, -0.390, 0.032), hp(s * 0.132, -0.408, 0.060), hp(s * 0.204, -0.376, 0.044)],
            [0.015, 0.022, 0.015], segs=6, zone=Z_SMOOTH, smooth=True,
        )
        add_tube(
            [hp(s * 0.076, -0.386, 0.016), hp(s * 0.132, -0.398, 0.008), hp(s * 0.196, -0.370, 0.020)],
            [0.010, 0.013, 0.010], segs=6, zone=Z_SMOOTH, smooth=True,
        )
        # Fierce overhanging sculpted Song warrior sword-brow arch (30.jpg!)
        add_tube(
            [hp(s * 0.028, -0.430, 0.098), hp(s * 0.132, -0.438, 0.134), hp(s * 0.250, -0.382, 0.158)],
            [0.024, 0.028, 0.018], segs=6, zone=Z_SMOOTH, smooth=True,
        )
        add_ellipsoid(hp(s * 0.376, -0.02, -0.01), (0.048, 0.088, 0.138), xform=hm, segs=8, rings=5, zone=Z_SMOOTH, smooth=True)

    # Bold Authoritative Aquiline Nose Bridge & Sculpted Nostrils (ordered bottom->top for clean outward normals!)
    nose_rings = []
    for lz, ly, wx, wy in [
        (-0.128, -0.428, 0.038, 0.032),
        (-0.110, -0.478, 0.048, 0.044),
        (-0.072, -0.492, 0.050, 0.052),
        (0.022, -0.448, 0.044, 0.044),
        (0.118, -0.405, 0.038, 0.032),
    ]:
        nose_rings.append([hp(wx * math.cos(2.0 * math.pi * i / 8), ly + wy * math.sin(2.0 * math.pi * i / 8), lz) for i in range(8)])
    add_loft(nose_rings, zone=Z_SMOOTH, smooth=True)
    for s in (-1.0, 1.0):
        add_ellipsoid(hp(s * 0.056, -0.446, -0.106), (0.038, 0.034, 0.028), xform=hm, segs=8, rings=5, zone=Z_SMOOTH, smooth=True)

    # Stern Authoritative Sculpted Lips
    add_tube(
        [hp(-0.092, -0.404, -0.198), hp(-0.034, -0.436, -0.186), hp(0.0, -0.438, -0.194), hp(0.034, -0.436, -0.186), hp(0.092, -0.404, -0.198)],
        [0.014, 0.020, 0.018, 0.020, 0.014], segs=6, zone=Z_SMOOTH, smooth=True,
    )
    add_tube(
        [hp(-0.080, -0.400, -0.224), hp(0.0, -0.434, -0.236), hp(0.080, -0.400, -0.224)],
        [0.012, 0.022, 0.012], segs=6, zone=Z_SMOOTH, smooth=True,
    )

    # Dignified Curved Sweeping Moustache & Tiered Flowing Imperial Beard (ordered bottom->top for clean outward normals!)
    for s in (-1.0, 1.0):
        add_tube(
            [hp(s * 0.020, -0.442, -0.166), hp(s * 0.104, -0.430, -0.188), hp(s * 0.180, -0.382, -0.258), hp(s * 0.198, -0.336, -0.362)],
            [0.019, 0.022, 0.018, 0.011], segs=6, zone=Z_SMOOTH, smooth=True,
        )
    beard_rings = []
    for lz, wx, wy, cy_b, amp in [
        (-0.89, 0.032, 0.026, -0.284, 0.004),
        (-0.78, 0.076, 0.050, -0.298, 0.012),
        (-0.64, 0.120, 0.070, -0.308, 0.018),
        (-0.50, 0.152, 0.086, -0.304, 0.018),
        (-0.38, 0.174, 0.096, -0.286, 0.014),
        (-0.27, 0.182, 0.102, -0.260, 0.008),
    ]:
        ring = []
        for i in range(12):
            a = 2.0 * math.pi * i / 12
            flute = amp * math.cos(6.0 * a) if math.sin(a) < 0 else 0.0
            ring.append(hp(wx * math.cos(a), cy_b + (wy + flute) * math.sin(a), lz))
        beard_rings.append(ring)
    add_loft(beard_rings, zone=Z_SMOOTH, smooth=True)

    # =========================================================================
    # 11. LAYERED ORNATE WINGED SONG GENERAL HELMET (鳳翅戰盔 / 兜鍪, +18% scale, 30.jpg!)
    # =========================================================================
    helm_rings = []
    for lz, rx, ry in [
        (0.16, 0.448, 0.474),
        (0.29, 0.464, 0.490),
        (0.46, 0.418, 0.442),
        (0.62, 0.324, 0.346),
        (0.74, 0.190, 0.202),
        (0.81, 0.068, 0.072),
    ]:
        ring = []
        for i in range(14):
            a = 2.0 * math.pi * i / 14
            rib = 0.020 * (1.0 if i % 2 == 0 else 0.0)
            ring.append(hp((rx + rib) * math.sin(a), -(ry + rib) * math.cos(a), lz))
        helm_rings.append(ring)
    add_loft(helm_rings, zone=Z_SMOOTH, smooth=True)

    # Double-tiered sculpted brow frontlet & embossed dragon-crest medallion (眉庇, 30.jpg!)
    diadem_pts = [hp(0.480 * math.sin(2.0 * math.pi * i / 14), -0.500 * math.cos(2.0 * math.pi * i / 14), 0.195 + 0.064 * math.cos(2.0 * math.pi * i / 14)) for i in range(15)]
    add_tube(diadem_pts, [0.044] * len(diadem_pts), segs=6, zone=Z_SMOOTH, smooth=True, cap0=False, cap1=False)
    diadem_top = [hp(0.454 * math.sin(2.0 * math.pi * i / 14), -0.476 * math.cos(2.0 * math.pi * i / 14), 0.280 + 0.072 * math.cos(2.0 * math.pi * i / 14)) for i in range(15)]
    add_tube(diadem_top, [0.026] * len(diadem_top), segs=5, zone=Z_SMOOTH, smooth=True, cap0=False, cap1=False)
    add_ellipsoid(hp(0.0, -0.508, 0.292), (0.122, 0.044, 0.114), xform=hm, segs=8, rings=5, zone=Z_SMOOTH, smooth=True)
    add_ellipsoid(hp(0.0, -0.530, 0.292), (0.054, 0.028, 0.054), xform=hm, segs=8, rings=4, zone=Z_SMOOTH, smooth=True)

    # Stately 3-tier lotus crown finial
    fin_rings = []
    for lz, r in [(0.78, 0.162), (0.85, 0.190), (0.90, 0.138), (0.98, 0.124), (1.06, 0.080), (1.13, 0.026)]:
        fin_rings.append([hp(r * math.sin(2.0 * math.pi * i / 10), -r * math.cos(2.0 * math.pi * i / 10), lz) for i in range(10)])
    add_loft(fin_rings, zone=Z_SMOOTH, smooth=True)

    # Layered Phoenix-Wing Ear-Guards (鳳翅護耳) + sculpted rosette ear-bosses
    for s in (-1.0, 1.0):
        add_tube(
            [
                hp(s * 0.355, -0.08, -0.25),
                hp(s * 0.432, -0.06, -0.05),
                hp(s * 0.472, 0.00, 0.16),
                hp(s * 0.478, 0.07, 0.35),
                hp(s * 0.382, 0.12, 0.42),
            ],
            [(0.036, 0.088), (0.042, 0.118), (0.044, 0.122), (0.036, 0.100), (0.026, 0.065)],
            segs=8, zone=Z_SMOOTH, smooth=True,
        )
        add_ellipsoid(hp(s * 0.458, -0.05, 0.07), (0.030, 0.112, 0.112), xform=hm, segs=10, rings=6, zone=Z_SMOOTH, smooth=True)

    # Flared Armoured Nape-Guard Plates (頓項) scaled to match larger helmet
    for k_p in range(-2, 3):
        ang = math.pi + k_p * 0.36
        add_tube(
            [hp(0.42 * math.sin(ang), -0.42 * math.cos(ang), 0.18), hp(0.49 * math.sin(ang), -0.49 * math.cos(ang), -0.11), hp(0.55 * math.sin(ang), -0.55 * math.cos(ang), -0.38)],
            [(0.042, 0.115), (0.046, 0.135), (0.044, 0.145)],
            segs=6, zone=Z_SMOOTH, smooth=True,
        )

    # =========================================================================
    # 12. SHARP EDGE SPLITTING, 24-RAY BVH AO + 2D SCALE-ARMOUR UV & STABLE EXPORT
    # =========================================================================
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.normal_update()
    bvh = BVHTree.FromBMesh(bm)
    golden = math.pi * (3.0 - math.sqrt(5.0))
    N_RAYS = 24
    hemi_dirs = []
    for i in range(N_RAYS):
        z = (i + 0.5) / N_RAYS
        r = math.sqrt(max(0.0, 1.0 - z * z))
        th = i * golden
        hemi_dirs.append((r * math.cos(th), r * math.sin(th), z))

    sharp_edges = [
        e for e in bm.edges
        if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > math.radians(66.0)
    ]
    if sharp_edges:
        bmesh.ops.split_edges(bm, edges=sharp_edges)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.normal_update()

    uv_layer = bm.loops.layers.uv.new("UVMap")
    vert_ao = {}
    for v in bm.verts:
        n = v.normal
        n = Vector((0.0, 0.0, 1.0)) if n.length < 1e-6 else n.normalized()
        ref = Vector((1.0, 0.0, 0.0)) if abs(n.x) < 0.85 else Vector((0.0, 1.0, 0.0))
        t1 = ref.cross(n).normalized()
        t2 = n.cross(t1).normalized()
        orig = v.co + n * 0.015
        occ = 0.0
        for dx, dy, dz in hemi_dirs:
            d = (t1 * dx + t2 * dy + n * dz).normalized()
            hit = bvh.ray_cast(orig, d, 0.85)
            if hit[0] is not None:
                occ += 1.0 - 0.55 * (hit[3] / 0.85)
        ao = 1.0 - occ / N_RAYS
        vert_ao[v] = max(0.02, min(0.98, (ao - 0.12) / 0.84))

    for f in bm.faces:
        zv = float(f[zone_layer])
        for loop in f.loops:
            if abs(zv - Z_SCALE) < 0.05:
                co = loop.vert.co
                ang = math.atan2(co.x, -co.y)
                u_s = max(0.02, min(0.98, 0.5 + ang / (2.0 * math.pi)))
                v_s = max(0.27, min(0.73, 0.27 + ((co.z - 1.40) / 4.40) * 0.46))
                loop[uv_layer].uv = (u_s, v_s)
            else:
                loop[uv_layer].uv = (vert_ao[loop.vert], zv)

    bm.faces.layers.float.remove(zone_layer)
    mesh = bpy.data.meshes.new("CheKungDeityStatue")
    bm.to_mesh(mesh)
    bm.free()

    print(f"CheKungDeityStatue sculpted bmesh: {len(mesh.vertices)} verts, {len(mesh.polygons)} tris")
    return mesh


mesh = build_statue()
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "cheKungDeityStatue",
    out_path,
    "Sha Tin Che Kung Temple colossal gilded General Che Kung statue (Blender 5.2.6 LTS, slender sculpted bmesh with fine 2D scale-armour UV & BVH AO), 0.1 mm units.",
    uv=True,
    normals=False,
    stable=True,
)
