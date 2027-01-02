"""Sha Tin Che Kung Temple courtyard standing stone civil & military official statues (沙田車公廟庭院四款文武石像).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/warrior_statue.py -- src/landmarks/che-kung-temple/close/warrior-statue.js
Local metres: origin at pedestal base (Z=0), total height ~4.05 m (tall square pedestal 1.48 m + slender 1:7.8 figure 2.57 m),
facing -Y in Blender (+Z in Three.js).
Matches 15.jpg, 17.jpg & 32.jpg (4 distinct historic civil/military poses mirrored on East & West courtyard rows):
  - cheKungWarriorStatue  (Pose A): Bearded military general holding vertical straight sword down center-front;
  - cheKungWarriorStatueB (Pose B): Armoured warrior in Song cap leaning both hands over diagonally-angled broadsword;
  - cheKungWarriorStatueC (Pose C): Clean-shaven young official in flat square cap holding ceremonial tablet (笏板);
  - cheKungWarriorStatueD (Pose D): Senior bearded civil scholar-official in tall crown with clasped wide draped sleeves.
100% deterministic explicit construction exported via write_meshes() in a single file (<200 KB).
"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
import math
import bpy
import bmesh
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_meshes

bpy.ops.wm.read_factory_settings(use_empty=True)


def make_statue(pose):
    bm = bmesh.new()

    def cap_ring(ring, flip=False):
        pts = [v.co.copy() for v in ring]
        ctr = sum(pts, Vector((0.0, 0.0, 0.0))) / len(pts)
        cv = bm.verts.new(ctr)
        vs = [bm.verts.new(p) for p in pts]
        n = len(vs)
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((cv, vs[j], vs[i]) if flip else (cv, vs[i], vs[j]))

    def add_chamfer_stack(tiers):
        rings = []
        for hx, hy, ch, z in tiers:
            pts = [
                (hx - ch, -hy), (hx, -hy + ch),
                (hx, hy - ch), (hx - ch, hy),
                (-hx + ch, hy), (-hx, hy - ch),
                (-hx, -hy + ch), (-hx + ch, -hy),
            ]
            rings.append([bm.verts.new((x, y, z)) for x, y in pts])
        for k in range(len(rings) - 1):
            r0, r1 = rings[k], rings[k + 1]
            n = len(r0)
            for i in range(n):
                j = (i + 1) % n
                bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
        cap_ring(rings[0], flip=True)
        cap_ring(rings[-1], flip=False)

    def add_elliptic_loft(profile, segs=14):
        rings = []
        for cx, cy, rx, ry, z in profile:
            ring = []
            for i in range(segs):
                a = 2.0 * math.pi * i / segs
                ring.append(bm.verts.new((cx + rx * math.cos(a), cy + ry * math.sin(a), z)))
            rings.append(ring)
        for k in range(len(rings) - 1):
            r0, r1 = rings[k], rings[k + 1]
            for i in range(segs):
                j = (i + 1) % segs
                bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
        cap_ring(rings[0], flip=True)
        cap_ring(rings[-1], flip=False)

    def add_sweep(path, rx_list, ry_list, segs=8):
        rings = []
        for idx, p in enumerate(path):
            p = Vector(p)
            if idx == 0:
                t = (Vector(path[1]) - p).normalized()
            elif idx == len(path) - 1:
                t = (p - Vector(path[-2])).normalized()
            else:
                t = (Vector(path[idx + 1]) - Vector(path[idx - 1])).normalized()
            ref = Vector((1.0, 0.0, 0.0)) if abs(t.x) < 0.85 else Vector((0.0, 0.0, 1.0))
            u = ref.cross(t).normalized()
            v = t.cross(u).normalized()
            rx, ry = rx_list[idx], ry_list[idx]
            ring = []
            for i in range(segs):
                a = 2.0 * math.pi * i / segs
                pt = p + u * (rx * math.cos(a)) + v * (ry * math.sin(a))
                ring.append(bm.verts.new(pt))
            rings.append(ring)
        for k in range(len(rings) - 1):
            r0, r1 = rings[k], rings[k + 1]
            for i in range(segs):
                j = (i + 1) % segs
                bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
        cap_ring(rings[0], flip=True)
        cap_ring(rings[-1], flip=False)

    def add_ellipsoid(pos, scale, rot=(0.0, 0.0, 0.0), u=10, v=6):
        M = (
            Matrix.Translation(pos)
            @ Matrix.Rotation(rot[2], 4, "Z")
            @ Matrix.Rotation(rot[1], 4, "Y")
            @ Matrix.Rotation(rot[0], 4, "X")
            @ Matrix.Diagonal((*scale, 1.0))
        )
        rings = []
        for iv in range(1, v):
            phi = math.pi * iv / v
            sp, cp = math.sin(phi), math.cos(phi)
            ring = []
            for iu in range(u):
                th = 2.0 * math.pi * iu / u
                pt = M @ Vector((sp * math.cos(th), sp * math.sin(th), cp))
                ring.append(bm.verts.new(pt))
            rings.append(ring)
        top = bm.verts.new(M @ Vector((0.0, 0.0, 1.0)))
        bot = bm.verts.new(M @ Vector((0.0, 0.0, -1.0)))
        for iu in range(u):
            ju = (iu + 1) % u
            bm.faces.new((top, rings[0][iu], rings[0][ju]))
            bm.faces.new((bot, rings[-1][ju], rings[-1][iu]))
        for iv in range(len(rings) - 1):
            r0, r1 = rings[iv], rings[iv + 1]
            for iu in range(u):
                ju = (iu + 1) % u
                bm.faces.new((r0[iu], r1[iu], r1[ju], r0[ju]))

    def add_box(pos, half, rot=(0.0, 0.0, 0.0)):
        M = (
            Matrix.Translation(pos)
            @ Matrix.Rotation(rot[2], 4, "Z")
            @ Matrix.Rotation(rot[1], 4, "Y")
            @ Matrix.Rotation(rot[0], 4, "X")
            @ Matrix.Diagonal((half[0] * 2.0, half[1] * 2.0, half[2] * 2.0, 1.0))
        )
        bmesh.ops.create_cube(bm, size=1.0, matrix=M)

    # 1. TALL CRISP VERTICAL SQUARE GRANITE PEDESTAL WITH CARVED CLOUD/RUYI APRONS (15/17.jpg, Z = 0.00 .. 1.48 m)
    add_chamfer_stack([
        (0.72, 0.72, 0.03, 0.00),
        (0.72, 0.72, 0.03, 0.14),
        (0.64, 0.64, 0.03, 0.20),
        (0.62, 0.62, 0.025, 0.30),
        (0.53, 0.53, 0.02, 0.36),
        (0.52, 0.52, 0.02, 1.26),   # tall straight vertical square granite die (NOT stubby trapezoid!)
        (0.59, 0.59, 0.03, 1.33),   # stepped cornice lip
        (0.59, 0.59, 0.03, 1.40),
        (0.46, 0.46, 0.03, 1.48),   # crisp square statue plinth
    ])
    # Carved recessed panel frame, cloud-scroll aprons & corner lotus reliefs on all 4 vertical die faces (15/17.jpg)
    for fa in (0.0, math.pi / 2, math.pi, 3 * math.pi / 2):
        ca, sa = math.cos(fa), math.sin(fa)
        # Rectangular recessed panel border moulding
        p_tl = (-0.42 * ca - 0.53 * sa, -0.42 * sa + 0.53 * ca, 1.22)
        p_tr = (0.42 * ca - 0.53 * sa, 0.42 * sa + 0.53 * ca, 1.22)
        p_bl = (-0.42 * ca - 0.53 * sa, -0.42 * sa + 0.53 * ca, 0.44)
        p_br = (0.42 * ca - 0.53 * sa, 0.42 * sa + 0.53 * ca, 0.44)
        add_sweep([p_tl, p_tr, p_br, p_bl, p_tl], [0.020] * 5, [0.020] * 5, segs=4)
        # Hanging carved cloud-ruyi scroll festoon inside panel
        p_l = (-0.34 * ca - 0.535 * sa, -0.34 * sa + 0.535 * ca, 1.18)
        p_ml = (-0.18 * ca - 0.542 * sa, -0.18 * sa + 0.542 * ca, 0.86)
        p_b = (-0.545 * sa, 0.545 * ca, 0.64)
        p_mr = (0.18 * ca - 0.542 * sa, 0.18 * sa + 0.542 * ca, 0.86)
        p_r = (0.34 * ca - 0.535 * sa, 0.34 * sa + 0.535 * ca, 1.18)
        add_sweep([p_l, p_ml, p_b, p_mr, p_r], [0.022, 0.026, 0.032, 0.026, 0.022], [0.020, 0.024, 0.028, 0.024, 0.020], segs=4)
        add_ellipsoid((-0.535 * sa, 0.535 * ca, 1.02), (0.11, 0.11, 0.085), u=8, v=5)
        for sx_c in (-0.22, 0.22):
            add_ellipsoid((sx_c * ca - 0.532 * sa, sx_c * sa + 0.532 * ca, 1.08), (0.065, 0.065, 0.055), u=6, v=4)

    # 2. SLENDER REALISTIC 1:7.8 PROPORTION SONG FIGURE (Z = 1.48 .. 4.05 m; head ~0.30 m tall!)
    #    Notice: narrower torso (rx=0.29..0.35), taller legs & robes, slender realistic neck & head!
    if pose in ("A", "B"):
        # Military general layered armoured war-tunic & flared battle-skirt
        add_elliptic_loft([
            (0.0, 0.00, 0.31, 0.23, 1.48),  # plinth foot & boots
            (0.0, 0.00, 0.30, 0.22, 1.72),  # lower hem
            (0.0, 0.01, 0.28, 0.21, 2.08),  # knee-level armoured skirt
            (0.0, 0.01, 0.32, 0.23, 2.38),  # layered tunic hem flare
            (0.0, 0.00, 0.27, 0.21, 2.66),  # cinched war-belt waist
            (0.0, -0.01, 0.32, 0.23, 3.00), # chest armour
            (0.0, -0.01, 0.37, 0.22, 3.30), # sloped armoured shoulders
            (0.0, 0.00, 0.22, 0.17, 3.48),  # high collar
            (0.0, 0.00, 0.11, 0.11, 3.58),  # slender neck
        ], segs=14)
        # Armoured belt & central hanging apron
        add_elliptic_loft([
            (0.0, -0.01, 0.30, 0.235, 2.60),
            (0.0, -0.01, 0.305, 0.240, 2.71),
        ], segs=14)
        # Deep vertical battle-skirt & tunic pleats on front/back
        for ox in (-0.18, -0.09, 0.09, 0.18):
            add_sweep([(ox, -0.21, 1.54), (ox * 0.92, -0.22, 2.34)], [0.028, 0.024], [0.022, 0.020], segs=5)
        for s in (-1.0, 1.0):
            add_ellipsoid((s * 0.35, -0.01, 3.24), (0.10, 0.13, 0.13), (0.0, s * 0.26, 0.0), u=8, v=5)
            add_ellipsoid((s * 0.13, -0.20, 1.55), (0.085, 0.13, 0.065), u=8, v=5)
    else:
        # Civil official / scholar tall flowing straight-pleated court robe (15/17.jpg right statues!)
        add_elliptic_loft([
            (0.0, 0.00, 0.32, 0.24, 1.48),  # broad robe base
            (0.0, 0.00, 0.30, 0.22, 1.85),  # long straight lower robe
            (0.0, 0.00, 0.29, 0.22, 2.35),  # mid-robe
            (0.0, 0.00, 0.28, 0.22, 2.72),  # belted court waist
            (0.0, -0.01, 0.31, 0.23, 3.06), # draped scholar chest
            (0.0, -0.01, 0.34, 0.22, 3.32), # gentle sloped shoulders
            (0.0, 0.00, 0.20, 0.16, 3.48),  # court collar
            (0.0, 0.00, 0.105, 0.105, 3.58),# slender neck
        ], segs=14)
        # Rich vertical scholar-robe drapery folds front & sides
        for ox in (-0.18, -0.09, 0.0, 0.09, 0.18):
            add_sweep([(ox, -0.22, 1.52), (ox * 0.9, -0.22, 2.62)], [0.032, 0.026], [0.024, 0.022], segs=5)
        add_elliptic_loft([
            (0.0, -0.01, 0.30, 0.24, 2.68),
            (0.0, -0.01, 0.305, 0.245, 2.78),
        ], segs=14)
        for s in (-1.0, 1.0):
            add_ellipsoid((s * 0.12, -0.21, 1.54), (0.08, 0.12, 0.06), u=8, v=5)

    # 3. POSE-SPECIFIC ARMS, HANDS, WEAPONS & COURT ATTRIBUTES (matching all 4 statues in 15.jpg & 17.jpg!)
    if pose == "A":
        # Military general holding tall vertical straight halberd/broadsword down center-front
        for s in (-1.0, 1.0):
            add_sweep(
                [(s * 0.33, 0.00, 3.26), (s * 0.35, -0.08, 2.98), (s * 0.26, -0.24, 2.78), (s * 0.08, -0.29, 2.78)],
                [0.105, 0.11, 0.095, 0.068], [0.10, 0.105, 0.09, 0.065], segs=8,
            )
        add_sweep([(0.0, -0.32, 1.52), (0.0, -0.32, 2.86), (0.0, -0.32, 3.16)], [0.040, 0.044, 0.032], [0.022, 0.024, 0.024], segs=6)
        add_ellipsoid((0.0, -0.32, 2.84), (0.095, 0.042, 0.032), u=8, v=5)

    elif pose == "B":
        # Armoured warrior leaning both hands over a long DIAGONALLY-ANGLED sheathed broadsword (15.jpg 2nd from left!)
        add_sweep(
            [(-0.33, 0.00, 3.26), (-0.36, -0.08, 2.96), (-0.22, -0.24, 2.82), (-0.06, -0.29, 2.88)],
            [0.105, 0.11, 0.095, 0.068], [0.10, 0.105, 0.09, 0.065], segs=8,
        )
        add_sweep(
            [(0.33, 0.00, 3.26), (0.34, -0.10, 2.94), (0.18, -0.26, 2.78), (0.02, -0.30, 2.76)],
            [0.105, 0.11, 0.095, 0.068], [0.10, 0.105, 0.09, 0.065], segs=8,
        )
        # Long angled sword sweeping from (-0.06, 2.98) diagonally down-right to (+0.26, 1.62)
        add_sweep([(-0.06, -0.31, 3.04), (0.04, -0.31, 2.66), (0.24, -0.26, 1.62)], [0.034, 0.045, 0.038], [0.024, 0.026, 0.022], segs=6)
        add_ellipsoid((-0.02, -0.31, 2.82), (0.09, 0.04, 0.032), (0.0, 0.24, 0.0), u=8, v=5)

    elif pose == "C":
        # Young clean-shaven official holding ceremonial vertical tablet (笏板 / scroll) with right hand, left arm straight down (15.jpg 3rd!)
        add_sweep(
            [(-0.31, 0.00, 3.28), (-0.33, -0.06, 2.94), (-0.20, -0.24, 2.84), (-0.04, -0.28, 2.92)],
            [0.10, 0.11, 0.095, 0.065], [0.095, 0.105, 0.09, 0.06], segs=8,
        )
        # Left arm draped naturally downward along side of robe
        add_sweep(
            [(0.31, 0.00, 3.28), (0.35, -0.04, 2.90), (0.32, -0.08, 2.52), (0.26, -0.14, 2.34)],
            [0.10, 0.115, 0.105, 0.072], [0.095, 0.11, 0.10, 0.068], segs=8,
        )
        # Flat vertical ceremonial court tablet (笏板) held upright before chest
        add_box((0.00, -0.31, 3.12), (0.045, 0.016, 0.24), rot=(0.12, 0.0, 0.0))

    else:
        # Pose D: Senior bearded civil official with BOTH hands clasped serenely inside wide draped sleeves (15.jpg foreground right!)
        for s in (-1.0, 1.0):
            add_sweep(
                [(s * 0.32, 0.00, 3.28), (s * 0.36, -0.08, 2.94), (s * 0.22, -0.24, 2.86), (s * 0.04, -0.28, 2.88)],
                [0.11, 0.14, 0.145, 0.115], [0.10, 0.135, 0.14, 0.11], segs=8,
            )
        # Wide hanging scholar sleeve cuff draping down in front of waist
        add_ellipsoid((0.0, -0.27, 2.74), (0.24, 0.09, 0.17), u=10, v=6)

    # 4. REALISTIC SLENDER CARVED HEAD, FACIAL FEATURES & DISTINCT SONG HEADGEAR (Z = 3.56 .. 4.05 m)
    #    Realistic head size (rx=0.135, rz=0.165 -> NOT oversized cartoonish bobblehead!)
    add_ellipsoid((0.0, -0.02, 3.74), (0.135, 0.148, 0.168), u=10, v=7)       # slender realistic head
    add_ellipsoid((0.0, -0.162, 3.75), (0.028, 0.034, 0.040), u=6, v=4)      # carved nose bridge
    for s in (-1.0, 1.0):
        add_ellipsoid((s * 0.056, -0.148, 3.79), (0.040, 0.020, 0.018), (0.0, s * 0.16, 0.0), u=6, v=4)  # brows
        add_ellipsoid((s * 0.052, -0.148, 3.76), (0.022, 0.016, 0.015), u=6, v=4)  # eyes
        add_ellipsoid((s * 0.132, 0.00, 3.74), (0.032, 0.038, 0.054), u=6, v=4)    # ears

    if pose in ("A", "B", "D"):
        # Sculpted flowing Song beard (clean-shaven on Pose C!)
        b_len = 0.135 if pose == "D" else 0.110
        add_ellipsoid((0.0, -0.135, 3.60), (0.078, 0.068, b_len), u=8, v=5)

    # Distinct Song-dynasty headgear per statue (matching 15.jpg & 17.jpg!)
    if pose == "A":
        # Military topknot warrior crown (武冠)
        add_elliptic_loft([
            (0.0, -0.01, 0.145, 0.155, 3.84),
            (0.0, 0.00, 0.150, 0.158, 3.94),
            (0.0, 0.02, 0.115, 0.120, 4.02),
            (0.0, 0.02, 0.080, 0.085, 4.06),
        ], segs=12)
    elif pose == "B":
        # Rounded peaked Song warrior helmet cap (戰帽)
        add_elliptic_loft([
            (0.0, -0.01, 0.148, 0.158, 3.83),
            (0.0, 0.00, 0.142, 0.152, 3.93),
            (0.0, 0.01, 0.105, 0.115, 4.01),
            (0.0, 0.01, 0.045, 0.050, 4.06),
        ], segs=12)
    elif pose == "C":
        # Crisp flat-topped Song square official cap (方帽, 15.jpg 3rd statue!)
        add_chamfer_stack([
            (0.142, 0.150, 0.025, 3.83),
            (0.148, 0.156, 0.025, 3.97),
            (0.130, 0.138, 0.025, 4.00),
        ])
    else:
        # Tall ribbed Song civil court crown (梁冠, 15.jpg foreground statue!)
        add_chamfer_stack([
            (0.145, 0.155, 0.028, 3.84),
            (0.154, 0.162, 0.028, 3.96),
            (0.142, 0.150, 0.025, 4.04),
            (0.125, 0.132, 0.025, 4.08),
        ])

    # Deterministic multi-ray BVH Ambient Occlusion packed into UV (u = AO crevice..ridge, v = height)!
    bm.normal_update()
    bvh = BVHTree.FromBMesh(bm)
    golden = math.pi * (3.0 - math.sqrt(5.0))
    hemi_dirs = []
    N_RAYS = 16
    for i in range(N_RAYS):
        z = (i + 0.5) / N_RAYS
        r = math.sqrt(max(0.0, 1.0 - z * z))
        th = i * golden
        hemi_dirs.append((r * math.cos(th), r * math.sin(th), z))

    uv_layer = bm.loops.layers.uv.new("UVMap")
    vert_uv = {}
    for v in bm.verts:
        n = v.normal
        n = Vector((0.0, 0.0, 1.0)) if n.length < 1e-6 else n.normalized()
        ref = Vector((1.0, 0.0, 0.0)) if abs(n.x) < 0.85 else Vector((0.0, 1.0, 0.0))
        t1 = ref.cross(n).normalized()
        t2 = n.cross(t1).normalized()
        orig = v.co + n * 0.014
        occ = 0.0
        for dx, dy, dz in hemi_dirs:
            d = (t1 * dx + t2 * dy + n * dz).normalized()
            hit = bvh.ray_cast(orig, d, 0.80)
            if hit[0] is not None:
                occ += 1.0 - 0.55 * (hit[3] / 0.80)
        ao = 1.0 - occ / N_RAYS
        u_ao = max(0.02, min(0.98, (ao - 0.14) / 0.82))
        v_h = max(0.02, min(0.98, v.co.z / 4.08))
        vert_uv[v] = (u_ao, v_h)

    for f in bm.faces:
        for loop in f.loops:
            loop[uv_layer].uv = vert_uv[loop.vert]

    mesh = bpy.data.meshes.new(f"CheKungWarrior_{pose}")
    bm.to_mesh(mesh)
    bm.free()
    return mesh


parts = [
    (make_statue("A"), "cheKungWarriorStatue", True, False),
    (make_statue("B"), "cheKungWarriorStatueB", True, False),
    (make_statue("C"), "cheKungWarriorStatueC", True, False),
    (make_statue("D"), "cheKungWarriorStatueD", True, False),
]

out = sys.argv[sys.argv.index("--") + 1]
write_meshes(
    parts,
    out,
    "Sha Tin Che Kung Temple 4 distinct courtyard granite civil & military statues (Blender 5.2.6 LTS), 0.1 mm units.",
)
