"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/west-kowloon-stn/v_column.py -- src/landmarks/west-kowloon-stn/close/v-column.js
Sculpted colossal leaning white multi-branched V/Y-shaped tubular steel tree column of Hong Kong West Kowloon Station
(Andrew Bromberg at Aedas, 2018; verified from ref_07_atrium_1, ref_08_atrium_2, ref_09_south_night).
Origin (0, 0, 0) at concourse floor base; reaches Y = 22.0 m to meet curving roof soffit ribs.
Exports window.wksVColumn(T) in Three.js local metres.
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


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_curved_branch(ctrl_pts, r_start, r_end, n_steps=18, segs=12, collar_every=4):
    """Build a smoothly curving tapered white steel mega-trunk with crisp architectural cladding seam rings."""
    rings = []
    for i in range(n_steps + 1):
        t = i / n_steps
        p = to_bl(*M.catmull_rom(ctrl_pts, t))
        p_prev = to_bl(*M.catmull_rom(ctrl_pts, max(0.0, t - 0.02)))
        p_next = to_bl(*M.catmull_rom(ctrl_pts, min(1.0, t + 0.02)))
        d = p_next - p_prev
        if d.length < 1e-6:
            d = Vector((0, 0, 1))
        d.normalize()
        ref = Vector((1, 0, 0)) if abs(d.x) < 0.85 else Vector((0, 1, 0))
        u = d.cross(ref).normalized()
        v = d.cross(u).normalized()
        # Smooth organic radius taper + subtle architectural cladding seam bulge (ref_08_atrium_2!)
        rad = r_start + (r_end - r_start) * t
        if collar_every and i > 0 and i < n_steps and (i % collar_every == 0):
            rad += 0.045
        ring = []
        for s in range(segs):
            a = (2.0 * math.pi * s) / segs
            off = (u * math.cos(a) + v * math.sin(a)) * rad
            ring.append(bm.verts.new(p + off))
        rings.append(ring)

    for i in range(n_steps):
        for s in range(segs):
            sn = (s + 1) % segs
            bm.faces.new((rings[i][s], rings[i][sn], rings[i + 1][sn], rings[i + 1][s]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# 1. Primary Sweeping Trunk A: leans boldly +X/+Z then curves upward to support main ceiling arch
add_curved_branch(
    [
        (-0.55,  0.0,  0.0),
        ( 0.45,  5.5,  0.55),
        ( 1.95, 11.8,  1.25),
        ( 3.90, 17.5,  1.95),
        ( 5.45, 22.0,  2.30),
    ],
    r_start=0.92, r_end=0.62, n_steps=18, segs=12, collar_every=4,
)

# 2. Twin Intertwined Counter-Leaning Trunk B: springs from shared base collar, crosses & sweeps -X/-Z!
# Reproduces the exact sculpted intertwined dual-trunk tree column seen in ref_07_atrium_1 & ref_08_atrium_2!
add_curved_branch(
    [
        ( 0.50,  0.0, -0.25),
        (-0.35,  5.6, -0.35),
        (-1.65, 11.5, -0.85),
        (-3.55, 17.2, -1.65),
        (-5.15, 22.0, -2.10),
    ],
    r_start=0.88, r_end=0.60, n_steps=18, segs=12, collar_every=4,
)

# 3. Third Secondary Sculpted Branch C: forks out forward-south from the mid-trunk saddle junction (y=7.5..21.5m)
add_curved_branch(
    [
        ( 0.25,  7.2,  0.30),
        ( 0.90, 11.8,  1.85),
        ( 1.55, 16.8,  3.75),
        ( 1.95, 21.6,  5.25),
    ],
    r_start=0.68, r_end=0.50, n_steps=14, segs=10, collar_every=4,
)

# 4. Sculpted architectural cast-steel oval base plinth collar at concourse floor (y=0..0.95m)
def add_oval_collar(cx, cz, y0, y1, rx0, rz0, rx1, rz1, segs=14):
    r0, r1 = [], []
    for s in range(segs):
        a = (2.0 * math.pi * s) / segs
        ca, sa = math.cos(a), math.sin(a)
        r0.append(bm.verts.new(to_bl(cx + rx0 * ca, y0, cz + rz0 * sa)))
        r1.append(bm.verts.new(to_bl(cx + rx1 * ca, y1, cz + rz1 * sa)))
    for s in range(segs):
        sn = (s + 1) % segs
        bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    bm.faces.new(list(reversed(r0)))
    bm.faces.new(r1)


add_oval_collar(0.0, -0.10, 0.0, 0.85, 1.72, 1.25, 1.48, 1.08, segs=14)
# Splayed roof-bearing steel capital plates at the 3 branch tips
add_oval_collar( 5.45,  2.30, 21.55, 22.15, 0.65, 0.65, 1.05, 1.05, segs=10)
add_oval_collar(-5.15, -2.10, 21.55, 22.15, 0.63, 0.63, 1.02, 1.02, segs=10)
add_oval_collar( 1.95,  5.25, 21.20, 21.80, 0.54, 0.54, 0.88, 0.88, segs=10)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("WKSVColumn")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("WKSVColumn", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "wksVColumn",
    out_path,
    "Original Blender 5.2.6 sculpted multi-branched V/Y-shaped tubular steel tree column for Hong Kong West Kowloon Station.",
)
