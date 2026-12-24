"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/ocean-park/fountain_fish.py -- src/landmarks/ocean-park/close/fountain-fish.js
Sculpt Ocean Park Hong Kong Main Entrance Plaza iconic ceramic mosaic leaping Fish fountain centerpiece
(verified 1:1 against 2024-04-11 dated close-up photograph 13.jpg & 12.jpg / 14.jpg).
Metres, origin at pool floor center beneath fish belly (z=0..4.05m);
Blender -Y=North(+Z Three.js facing plaza viewer), +X=West(+X Three.js, tail), -X=East(-X Three.js, smiling head), +Z=Up.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_lofted_tube(bm, uv_layer, pts, radii_xy, segs=16, u_range=(0.0, 1.0), v_range=(0.0, 1.0), cap_start=True, cap_end=True):
    n = len(pts)
    rings = []
    for i in range(n):
        p = Vector(pts[i])
        if i == 0:
            tang = (Vector(pts[1]) - p).normalized()
        elif i == n - 1:
            tang = (p - Vector(pts[-2])).normalized()
        else:
            tang = (Vector(pts[i + 1]) - Vector(pts[i - 1])).normalized()
        up_ref = Vector((0.0, 0.0, 1.0))
        if abs(tang.dot(up_ref)) > 0.92:
            up_ref = Vector((0.0, 1.0, 0.0))
        side = tang.cross(up_ref).normalized()
        up = side.cross(tang).normalized()
        if up.z < 0 and abs(tang.z) < 0.85:
            up = -up
            side = -side
        rx, rz = radii_xy[i]
        rings.append([
            bm.verts.new(p + side * (math.cos(2.0 * math.pi * s / segs) * rx) + up * (math.sin(2.0 * math.pi * s / segs) * rz))
            for s in range(segs)
        ])

    u0, u1 = u_range
    v0, v1 = v_range
    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        ua = u0 + (u1 - u0) * (i / (n - 1))
        ub = u0 + (u1 - u0) * ((i + 1) / (n - 1))
        for s in range(segs):
            sn = (s + 1) % segs
            va = v0 + (v1 - v0) * (s / segs)
            vb = v0 + (v1 - v0) * ((s + 1) / segs)
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = True
            for lp, uv in zip(f.loops, ((ua, va), (ua, vb), (ub, vb), (ub, va))):
                lp[uv_layer].uv = uv

    if cap_start:
        c0 = bm.verts.new(Vector(pts[0]))
        for s in range(segs):
            sn = (s + 1) % segs
            f = bm.faces.new((c0, rings[0][sn], rings[0][s]))
            f.smooth = True
            for lp in f.loops:
                lp[uv_layer].uv = (u0, 0.5 * (v0 + v1))
    if cap_end:
        c1 = bm.verts.new(Vector(pts[-1]))
        for s in range(segs):
            sn = (s + 1) % segs
            f = bm.faces.new((c1, rings[-1][s], rings[-1][sn]))
            f.smooth = True
            for lp in f.loops:
                lp[uv_layer].uv = (u1, 0.5 * (v0 + v1))


def add_uv_sphere(bm, uv_layer, center, rx, ry, rz, u_box, seg_u=14, seg_v=9, front_pole=False):
    """Smooth ellipsoid; when front_pole=True, pole faces -Y (directly toward viewer for bullseye iris/pupil!)."""
    cx, cy, cz = center
    u0, v0, u1, v1 = u_box
    rings = []
    for iv in range(1, seg_v):
        phi = math.pi * iv / seg_v
        sp, cp = math.sin(phi), math.cos(phi)
        ring = []
        for iu in range(seg_u):
            th = 2.0 * math.pi * iu / seg_u
            if front_pole:
                # Pole along -Y (North toward camera): center of iris sits squarely on -Y!
                x = cx + rx * sp * math.cos(th)
                y = cy - ry * cp
                z = cz + rz * sp * math.sin(th)
            else:
                x = cx + rx * sp * math.cos(th)
                y = cy + ry * sp * math.sin(th)
                z = cz + rz * cp
            ring.append(bm.verts.new((x, y, z)))
        rings.append(ring)
    top = bm.verts.new((cx, cy - ry, cz) if front_pole else (cx, cy, cz + rz))
    bot = bm.verts.new((cx, cy + ry, cz) if front_pole else (cx, cy, cz - rz))

    def set_uvs(face, pts_uv):
        face.smooth = True
        for lp, uv in zip(face.loops, pts_uv):
            lp[uv_layer].uv = uv

    for iu in range(seg_u):
        iun = (iu + 1) % seg_u
        ua = u0 + (u1 - u0) * (iu / seg_u)
        ub = u0 + (u1 - u0) * ((iu + 1) / seg_u)
        vm = v1 - (v1 - v0) * (1 / seg_v)
        vb = v0 + (v1 - v0) * (1 / seg_v)
        set_uvs(bm.faces.new((top, rings[0][iu], rings[0][iun])), ((0.5 * (ua + ub), v1), (ua, vm), (ub, vm)))
        set_uvs(bm.faces.new((bot, rings[-1][iun], rings[-1][iu])), ((0.5 * (ua + ub), v0), (ub, vb), (ua, vb)))

    for iv in range(len(rings) - 1):
        va = v1 - (v1 - v0) * ((iv + 1) / seg_v)
        vb = v1 - (v1 - v0) * ((iv + 2) / seg_v)
        for iu in range(seg_u):
            iun = (iu + 1) % seg_u
            ua = u0 + (u1 - u0) * (iu / seg_u)
            ub = u0 + (u1 - u0) * ((iu + 1) / seg_u)
            set_uvs(bm.faces.new((rings[iv][iu], rings[iv + 1][iu], rings[iv + 1][iun], rings[iv][iun])),
                    ((ua, va), (ua, vb), (ub, vb), (ub, va)))


def main():
    out_path = sys.argv[sys.argv.index("--") + 1]
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    # UV Atlas regions (1024x512 painted in close/details.js):
    #   u [0.00..0.56], v [0.00..1.00] : Red-and-white ceramic mosaic with recessed dark pebble-stone medallions (body & crests)
    #   u [0.56..0.78], v [0.00..1.00] : Navy-blue & crisp white vertical stripes + pebble bands (open-heart tail & pectoral loops)
    #   u [0.78..0.90], v [0.50..1.00] : Pure glossy ivory-white snout & mouth interior
    #   u [0.90..1.00], v [0.50..1.00] : Deep glossy emerald-teal thick smiling lips
    #   u [0.78..0.89], v [0.00..0.50] : Vivid emerald-green eyelid cup rim
    #   u [0.89..1.00], v [0.00..0.50] : Bright orange eyeball (v=0.5 top pole = black pupil inside crisp white iris!)

    # 1. Plump, upright playful fish torso curving from forward-facing head (-X, -Y) down into pool belly & sweeping back-right (+X)
    body_pts = [
        (-1.10, -1.32, 2.38),   # Upper white brow / face
        (-0.98, -1.10, 1.88),   # Plump chest directly beneath chin (facing viewer in 13.jpg!)
        (-0.62, -0.58, 1.28),   # Deep broad submerged chest-belly
        ( 0.08, -0.05, 1.06),   # Mid belly resting cleanly in pool
        ( 0.82,  0.34, 1.24),   # Sweeping hind body curving right-back
        ( 1.50,  0.56, 1.54),   # Tapering tail peduncle
        ( 2.08,  0.64, 1.78),   # Tail base
    ]
    body_r = [
        (0.76, 0.72),
        (1.06, 1.04),
        (1.26, 1.22),
        (1.22, 1.18),
        (0.96, 0.94),
        (0.66, 0.68),
        (0.46, 0.52),
    ]
    add_lofted_tube(bm, uv_layer, body_pts, body_r, segs=20, u_range=(0.02, 0.54), v_range=(0.0, 1.0))

    # Glossy white sculpted face/cheek dome & smiling open mouth cavity facing viewer (-Y)
    add_uv_sphere(bm, uv_layer, (-1.12, -1.42, 2.32), 0.78, 0.64, 0.66, (0.79, 0.52, 0.89, 0.98), 14, 9)

    # 2. ICONIC THICK WAVY TURQUOISE-TEAL SMILING LIPS framing a big cheerful grinning mouth (13.jpg!)
    # Upper Cupid's-bow thick teal lip curving wide across the front face (-Y)
    ulip_pts = [
        (-1.74, -1.62, 2.48),
        (-1.46, -1.94, 2.66),
        (-1.14, -2.02, 2.58),   # Cupid's bow center dip
        (-0.82, -1.92, 2.66),
        (-0.56, -1.58, 2.48),
    ]
    add_lofted_tube(bm, uv_layer, ulip_pts, [(0.14, 0.14), (0.20, 0.22), (0.20, 0.20), (0.20, 0.22), (0.14, 0.14)],
                    segs=10, u_range=(0.91, 0.99), v_range=(0.54, 0.96))
    # Broad smiling lower thick teal lip curving underneath the grin
    llip_pts = [
        (-1.76, -1.58, 2.38),
        (-1.52, -1.92, 2.02),
        (-1.14, -2.02, 1.88),
        (-0.76, -1.90, 2.04),
        (-0.54, -1.56, 2.38),
    ]
    add_lofted_tube(bm, uv_layer, llip_pts, [(0.15, 0.15), (0.22, 0.24), (0.24, 0.26), (0.22, 0.24), (0.15, 0.15)],
                    segs=10, u_range=(0.91, 0.99), v_range=(0.54, 0.96))

    # 3. BIG COMICAL PERCHED EYES FACING DIRECTLY FORWARD (-Y) WITH EMERALD RIM & ORANGE EYEBALL + PUPIL (13.jpg!)
    for (ex, ey, ez, hood_r, eye_r) in [
        (-1.68, -1.48, 3.06, 0.44, 0.34),
        (-0.62, -1.46, 3.12, 0.48, 0.37),
    ]:
        # Deep emerald-green cupped eyelid rim sitting right behind the eyeball
        add_uv_sphere(bm, uv_layer, (ex, ey + 0.14, ez + 0.04), hood_r, hood_r * 0.72, hood_r,
                      (0.79, 0.04, 0.88, 0.46), 14, 8, front_pole=False)
        # Bright orange protruding eyeball with front_pole=True so white iris + black pupil stare right at viewer!
        add_uv_sphere(bm, uv_layer, (ex, ey - 0.14, ez - 0.02), eye_r, eye_r * 0.88, eye_r,
                      (0.90, 0.02, 0.99, 0.48), 14, 9, front_pole=True)

    # 4. HUGE OPEN-HEART FORKED BLUE-AND-WHITE STRIPED TAIL FIN sweeping right-upward (+X, 13.jpg!)
    tail_loop = [
        (1.96, 0.62, 1.88),
        (2.48, 0.56, 2.38),
        (3.16, 0.44, 2.74),
        (3.54, 0.34, 2.48),
        (3.58, 0.28, 1.88),
        (3.38, 0.26, 1.24),
        (3.04, 0.30, 0.78),
        (2.54, 0.42, 0.98),
        (2.02, 0.58, 1.54),
    ]
    tail_r = [(0.26, 0.34), (0.24, 0.38), (0.22, 0.36), (0.24, 0.34), (0.24, 0.32),
              (0.26, 0.34), (0.26, 0.36), (0.24, 0.32), (0.26, 0.32)]
    add_lofted_tube(bm, uv_layer, tail_loop, tail_r, segs=12, u_range=(0.58, 0.77), v_range=(0.02, 0.98), cap_start=False, cap_end=False)

    # 5. Twin broad sculpted white-and-navy striped arched pectoral loop fins hugging each flank (13.jpg!)
    for sgn, x_sh in ((-1.0, 0.0), (1.0, 0.25)):
        fin_pts = [
            (-0.26 + x_sh, -0.78 + sgn * 0.42, 1.86),
            ( 0.44 + x_sh, -0.74 + sgn * 0.84, 1.98),
            ( 1.16 + x_sh, -0.44 + sgn * 0.92, 1.72),
            ( 1.44 + x_sh, -0.02 + sgn * 0.74, 1.22),
            ( 0.96 + x_sh,  0.14 + sgn * 0.56, 0.88),
        ]
        add_lofted_tube(bm, uv_layer, fin_pts, [(0.26, 0.24), (0.24, 0.28), (0.22, 0.28), (0.22, 0.24), (0.24, 0.22)],
                        segs=10, u_range=(0.58, 0.77), v_range=(0.05, 0.95))

    # 6. Three whimsical tall crimson-red pebbled coral-club dorsal crests rising behind the brow (13.jpg!)
    crests = [
        [(-0.76, -0.42, 2.38), (-0.82, -0.26, 3.12), (-0.78, -0.14, 3.68)],
        [(-0.18, -0.12, 2.28), (-0.16,  0.06, 3.22), (-0.12,  0.18, 3.92)],
        [( 0.46,  0.18, 2.18), ( 0.58,  0.34, 3.04), ( 0.72,  0.46, 3.60)],
    ]
    for cpts in crests:
        add_lofted_tube(bm, uv_layer, cpts, [(0.26, 0.26), (0.24, 0.24), (0.38, 0.36)],
                        segs=10, u_range=(0.04, 0.52), v_range=(0.05, 0.95))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("FountainFish")
    bm.to_mesh(mesh)
    bm.free()

    write_mesh(
        mesh,
        "oceanParkFountainFish",
        out_path,
        "Ocean Park Main Entrance Plaza sculpted mosaic smiling leaping Fish fountain centerpiece, Blender 5.2.6 LTS.",
        uv=True,
        normals=True,
        stable=True,
    )


if __name__ == "__main__":
    main()
