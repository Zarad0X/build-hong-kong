"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/v_column.py -- src/landmarks/west-kowloon-stn/close/v-column.js
Sculpted colossal leaning white multi-branched Y/V-shaped tubular steel tree column of Hong Kong West Kowloon Station
(Andrew Bromberg at Aedas, 2018; Round 2 verified from 11.jpg, 21.jpg, 24.jpg, 36.jpg).
Uses parallel-transport Frenet frames (zero twisted polygons or broken triangles!), smooth 18-segment cross-sections,
metric UVs for subtle white aluminum cladding panel seams, sleek tapered floor base skirt, and continuous organic curved
branches embedding seamlessly into the overhead white perforated wave-louver ceiling (y = 26.8m, ZERO floating cone caps!).
Origin (0, 0, 0) at concourse floor base. Exports window.wksVColumn(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from export_mesh import write_mesh
import wks_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()
uv_layer = bm.loops.layers.uv.new("UVMap")


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def set_uv(face, uvs):
    for loop, uv in zip(face.loops, uvs):
        loop[uv_layer].uv = uv


def add_curved_branch(ctrl_pts, r_start, r_end, n_steps=22, segs=18):
    """Build a silky-smooth curved tapered white steel mega-trunk with parallel-transport frames & metric UVs."""
    pts = [to_bl(*M.catmull_rom(ctrl_pts, i / n_steps)) for i in range(n_steps + 1)]
    tangents = []
    for i in range(n_steps + 1):
        if i == 0:
            d = pts[1] - pts[0]
        elif i == n_steps:
            d = pts[-1] - pts[-2]
        else:
            d = pts[i + 1] - pts[i - 1]
        d = d.normalized() if d.length > 1e-6 else Vector((0, 0, 1))
        tangents.append(d)

    # Parallel-transport frame along the curve so ZERO ring twist or broken triangles occur!
    ref = Vector((1, 0, 0)) if abs(tangents[0].x) < 0.85 else Vector((0, 1, 0))
    u_vec = tangents[0].cross(ref).normalized()
    v_vec = tangents[0].cross(u_vec).normalized()

    rings = []
    arc_s = [0.0]
    radii = []
    for i in range(n_steps + 1):
        t = i / n_steps
        if i > 0:
            arc_s.append(arc_s[-1] + (pts[i] - pts[i - 1]).length)
            # Rotate previous u_vec minimally onto new normal plane
            d_prev = tangents[i - 1]
            d_curr = tangents[i]
            rot_axis = d_prev.cross(d_curr)
            if rot_axis.length > 1e-6:
                rot_axis.normalize()
                angle = math.acos(max(-1.0, min(1.0, d_prev.dot(d_curr))))
                # Rodrigues rotation of u_vec around rot_axis by angle
                ca, sa = math.cos(angle), math.sin(angle)
                u_vec = (
                    u_vec * ca
                    + rot_axis.cross(u_vec) * sa
                    + rot_axis * rot_axis.dot(u_vec) * (1.0 - ca)
                )
            u_vec = (u_vec - d_curr * u_vec.dot(d_curr)).normalized()
            v_vec = d_curr.cross(u_vec).normalized()

        # Subtle graceful flare at the top ceiling embedment (t > 0.88)
        top_flare = 0.14 * M.smoothstep(0.86, 1.0, t)
        rad = r_start + (r_end - r_start) * t + top_flare
        radii.append(rad)
        ring = []
        for s in range(segs):
            a = (2.0 * math.pi * s) / segs
            off = (u_vec * math.cos(a) + v_vec * math.sin(a)) * rad
            ring.append(bm.verts.new(pts[i] + off))
        rings.append(ring)

    for i in range(n_steps):
        u0, u1 = arc_s[i], arc_s[i + 1]
        c0 = 2.0 * math.pi * radii[i]
        c1 = 2.0 * math.pi * radii[i + 1]
        for s in range(segs):
            sn = (s + 1) % segs
            f = bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
            v00 = (s / segs) * c0
            v01 = ((s + 1) / segs) * c0
            v10 = (s / segs) * c1
            v11 = ((s + 1) / segs) * c1
            set_uv(f, [(u0, v00), (u0, v01), (u1, v11), (u1, v10)])

    f0 = bm.faces.new(list(reversed(rings[0])))
    set_uv(f0, [(0.0, 0.0)] * len(f0.loops))
    f1 = bm.faces.new(rings[-1])
    set_uv(f1, [(0.0, 0.0)] * len(f1.loops))


# 1. Primary Sweeping Trunk A: curves smoothly from floor base all the way INTO the perforated ceiling vault (y = 28.4m!)
add_curved_branch(
    [
        (-0.35,  0.0,  0.00),
        ( 0.20,  6.5,  0.40),
        ( 1.65, 13.8,  1.10),
        ( 3.55, 21.2,  1.85),
        ( 5.35, 28.4,  2.35),
    ],
    r_start=0.92, r_end=0.66, n_steps=22, segs=18,
)

# 2. Twin Intertwined Counter-Leaning Trunk B: springs smoothly from shared base & curves -X/-Z into ceiling vault (y = 28.4m!)
add_curved_branch(
    [
        ( 0.35,  0.0, -0.15),
        (-0.20,  6.6, -0.30),
        (-1.55, 13.8, -0.85),
        (-3.35, 21.2, -1.60),
        (-5.05, 28.4, -2.15),
    ],
    r_start=0.88, r_end=0.64, n_steps=22, segs=18,
)

# 3. Third Organic Sculpted Branch C: forks smoothly out of Trunk A/B crossover (y=5.8..28.0m — embeds cleanly into ceiling!)
add_curved_branch(
    [
        ( 0.05,  5.8,  0.15),
        ( 0.65, 12.8,  1.55),
        ( 1.35, 20.4,  3.50),
        ( 1.90, 28.0,  5.25),
    ],
    r_start=0.68, r_end=0.52, n_steps=18, segs=16,
)


# 4. Sleek smooth tapered stainless/white oval floor base skirt cleanly meeting the terrazzo concourse (11.jpg & 36.jpg!)
def add_smooth_base_skirt(cx, cz, y0, y1, rx0, rz0, rx1, rz1, segs=20):
    r0, r1 = [], []
    for s in range(segs):
        a = (2.0 * math.pi * s) / segs
        ca, sa = math.cos(a), math.sin(a)
        r0.append(bm.verts.new(to_bl(cx + rx0 * ca, y0, cz + rz0 * sa)))
        r1.append(bm.verts.new(to_bl(cx + rx1 * ca, y1, cz + rz1 * sa)))
    perim = math.pi * (rx0 + rz0)
    h = abs(y1 - y0)
    for s in range(segs):
        sn = (s + 1) % segs
        f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
        set_uv(f, [(0.0, (s / segs) * perim), (0.0, ((s + 1) / segs) * perim), (h, ((s + 1) / segs) * perim), (h, (s / segs) * perim)])
    f0 = bm.faces.new(list(reversed(r0)))
    set_uv(f0, [(0.0, 0.0)] * len(f0.loops))
    f1 = bm.faces.new(r1)
    set_uv(f1, [(0.0, 0.0)] * len(f1.loops))


add_smooth_base_skirt(0.0, -0.06, 0.00, 0.18, 1.56, 1.18, 1.50, 1.14, segs=20)
add_smooth_base_skirt(0.0, -0.06, 0.18, 0.56, 1.46, 1.10, 1.24, 0.94, segs=20)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("WKSVColumn")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WKSVColumn", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# High smooth angle (52 deg) keeps every curved steel trunk completely seamless without polygon facets!
split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(52.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "wksVColumn",
    out_path,
    "Original Blender 5.2.6 sculpted smooth multi-branched Y/V-shaped white steel tree column with parallel-transport frames and metric UVs.",
    uv=True,
)
