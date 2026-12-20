"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hkia/dropoff_canopy.py -- src/landmarks/hkia/close/dropoff-canopy.js
Sculpted Cheong Hong Road (L7 Departures Viaduct) butterfly-wing tensile drop-off shelter canopy bay
(verified from ref_20.jpg, ref_21.jpg, ref_23.jpg, ref_24.jpg).
Three.js output coordinates: X along viaduct [-6..+6] (12m bay), Y up from L7 island deck [0..~6.6], Z across roadway [-5.6..+5.6].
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

BAY_HALF = 6.0       # 12m longitudinal bay along X
WING_HALF = 5.4      # cantilevers 5.4m over inner and outer drop-off lanes (10.8m total width)
EAVE_Y = 4.55        # clear clearance for 4.4m HK double-decker buses (ref_20.jpg)
VALLEY_Y = 4.40      # central spine gutter height above L7 island
MAST_TOP = 6.35      # central cylindrical steel tension mast peak

def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))

bm = bmesh.new()

def add_tube(p0, p1, r0, r1=None, segs=8):
    if r1 is None:
        r1 = r0
    d = p1 - p0
    L = d.length
    if L < 0.04:
        return
    d.normalize()
    ref = Vector((0, 0, 1)) if abs(d.z) < 0.9 else Vector((1, 0, 0))
    u = d.cross(ref).normalized()
    v = d.cross(u).normalized()
    ring0, ring1 = [], []
    for i in range(segs):
        a = (2.0 * math.pi * i) / segs
        ca, sa = math.cos(a), math.sin(a)
        ring0.append(bm.verts.new(p0 + (u * ca + v * sa) * r0))
        ring1.append(bm.verts.new(p1 + (u * ca + v * sa) * r1))
    for i in range(segs):
        j = (i + 1) % segs
        bm.faces.new((ring0[i], ring0[j], ring1[j], ring1[i]))
    bm.faces.new(list(reversed(ring0)))
    bm.faces.new(ring1)

def add_box(cx, cy, cz, sx, sy, sz):
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    pts = [
        to_bl(cx - hx, cy - hy, cz - hz),
        to_bl(cx + hx, cy - hy, cz - hz),
        to_bl(cx + hx, cy - hy, cz + hz),
        to_bl(cx - hx, cy - hy, cz + hz),
        to_bl(cx - hx, cy + hy, cz - hz),
        to_bl(cx + hx, cy + hy, cz - hz),
        to_bl(cx + hx, cy + hy, cz + hz),
        to_bl(cx - hx, cy + hy, cz + hz),
    ]
    vs = [bm.verts.new(p) for p in pts]
    for f in ((0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)):
        bm.faces.new([vs[i] for i in f])

# 1. Central cylindrical steel columns (2 per 12m bay at X = -3.0 and +3.0, matching ref_20/21/23 tight column rhythm!)
for xc in (-3.0, 3.0):
    # Flared base plinth + main dark-grey cylindrical steel shaft + upper tension mast extension
    add_tube(to_bl(xc, 0.0, 0.0), to_bl(xc, 0.35, 0.0), 0.42, 0.34, 12)
    add_tube(to_bl(xc, 0.35, 0.0), to_bl(xc, VALLEY_Y + 0.35, 0.0), 0.28, 0.28, 12)
    add_tube(to_bl(xc, VALLEY_Y + 0.35, 0.0), to_bl(xc, MAST_TOP, 0.0), 0.20, 0.16, 10)
    # Cast steel mast cap ring
    add_tube(to_bl(xc, MAST_TOP - 0.18, 0.0), to_bl(xc, MAST_TOP + 0.08, 0.0), 0.25, 0.22, 10)

    # Twin gull-wing cantilevered steel outrigger arms + diagonal cable tension rods (ref_20.jpg!)
    for side in (-1.0, 1.0):
        # Tapered curved lower steel outrigger arm rising gently outward then dipping at bullnose tip
        p_root = to_bl(xc, VALLEY_Y, side * 0.25)
        p_mid  = to_bl(xc, EAVE_Y + 0.35, side * 2.95)
        p_tip  = to_bl(xc, EAVE_Y + 0.08, side * WING_HALF)
        add_tube(p_root, p_mid, 0.15, 0.13, 6)
        add_tube(p_mid, p_tip, 0.13, 0.09, 6)
        # Diagonal steel tension stay rod from mast top down to outer rib!
        add_tube(to_bl(xc, MAST_TOP - 0.10, side * 0.14), to_bl(xc, EAVE_Y + 0.32, side * 4.45), 0.048, 0.048, 6)
        # Secondary knee brace under outrigger
        add_tube(to_bl(xc, VALLEY_Y - 0.85, side * 0.24), to_bl(xc, VALLEY_Y + 0.15, side * 1.45), 0.08, 0.08, 6)

# 2. Longitudinal central spine box gutter & twin outer bullnose fascia edge beams
add_box(0.0, VALLEY_Y + 0.06, 0.0, 2.0 * BAY_HALF, 0.42, 0.68)

# Sweeping rounded aluminum bullnose fascia edges along both outer sides (z = +-WING_HALF)
for side in (-1.0, 1.0):
    z_edge = side * WING_HALF
    # Rounded tube bullnose edge beam (ref_20.jpg, ref_21.jpg!)
    add_tube(to_bl(-BAY_HALF, EAVE_Y + 0.08, z_edge), to_bl(BAY_HALF, EAVE_Y + 0.08, z_edge), 0.22, 0.22, 10)
    # Intermediate longitudinal purlin ladders supporting the tensile pillows (visible in ref_21.jpg!)
    for zp in (1.45, 2.95, 4.35):
        yp = VALLEY_Y + 0.18 + 0.28 * math.sin((zp / WING_HALF) * math.pi)
        add_tube(to_bl(-BAY_HALF, yp, side * zp), to_bl(BAY_HALF, yp, side * zp), 0.075, 0.075, 6)

# 3. Sculpted doubly-curved billowing translucent tensile membrane pillows (2 bays x 2 sides = 4 sculptural vaults!)
# Look at ref_06.jpg & ref_20.jpg: bright white arched tensile sails pillowing UP between the structural ribs!
NX = 8
NZ = 8
for bx0 in (-BAY_HALF, 0.0):
    bx1 = bx0 + BAY_HALF
    for side in (-1.0, 1.0):
        top_g, bot_g = [], []
        for ix in range(NX + 1):
            fx = ix / NX
            x = bx0 + fx * BAY_HALF
            # Arch pillow rises cleanly in middle of each 6m sub-bay
            arch_x = math.sin(fx * math.pi)
            tr, br = [], []
            for iz in range(NZ + 1):
                fz = iz / NZ
                z = side * (0.36 + fz * (WING_HALF - 0.56))
                # Gently billowing double-curved membrane dome (ref_06.jpg & ref_23.jpg!)
                arch_z = math.sin(fz * math.pi)
                base_y = VALLEY_Y + 0.22 + 0.34 * arch_z + 0.06 * fz
                pillow = 0.56 * (arch_x ** 0.75) * (arch_z ** 0.75)
                y_val = base_y + pillow
                tr.append(bm.verts.new(to_bl(x, y_val + 0.06, z)))
                br.append(bm.verts.new(to_bl(x, y_val - 0.04, z)))
            top_g.append(tr)
            bot_g.append(br)
        for ix in range(NX):
            for iz in range(NZ):
                if side > 0:
                    bm.faces.new((top_g[ix][iz], top_g[ix+1][iz], top_g[ix+1][iz+1], top_g[ix][iz+1]))
                    bm.faces.new((bot_g[ix][iz], bot_g[ix][iz+1], bot_g[ix+1][iz+1], bot_g[ix+1][iz]))
                else:
                    bm.faces.new((top_g[ix][iz], top_g[ix][iz+1], top_g[ix+1][iz+1], top_g[ix+1][iz]))
                    bm.faces.new((bot_g[ix][iz], bot_g[ix+1][iz], bot_g[ix+1][iz+1], bot_g[ix][iz+1]))

# Transverse intermediate arch framing ribs at x = -6, 0, +6
for xr in (-BAY_HALF, 0.0, BAY_HALF):
    for side in (-1.0, 1.0):
        add_tube(
            to_bl(xr, VALLEY_Y + 0.14, side * 0.32),
            to_bl(xr, EAVE_Y + 0.38, side * 2.95),
            0.09, 0.09, 6
        )
        add_tube(
            to_bl(xr, EAVE_Y + 0.38, side * 2.95),
            to_bl(xr, EAVE_Y + 0.08, side * WING_HALF),
            0.09, 0.08, 6
        )

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HKIADropoffCanopy")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HKIADropoffCanopy", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(38.0)
bpy.ops.object.modifier_apply(modifier=split.name)

write_mesh(
    obj.data,
    "hkiaDropoffCanopy",
    sys.argv[sys.argv.index("--") + 1],
    "HKIA Terminal 1 Cheong Hong Road butterfly-wing tensile drop-off shelter bay (Blender 5.2.6, 0.1 mm units).",
)
