"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chi-lin/dougong.py -- src/landmarks/chi-lin/close/dougong.js
Tang-dynasty interlocking cypress dougong bracket cluster (唐式斗拱鋪作).
Metres, origin at column cap centre; +Y in Blender (-> -Z in Three.js) is inward, -Y (-> +Z in Three.js) projects outward toward eave, Z up.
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


def add_block(cx, cy, cz, sx, sy, sz, bevel_bottom=0.0):
    """Axis-aligned dou (bearing block) with optional Tang curved/chamfered lower waist (欹)."""
    hx, hy, hz = sx * 0.5, sy * 0.5, sz * 0.5
    if bevel_bottom > 0.0:
        bx, by = hx * (1.0 - bevel_bottom), hy * (1.0 - bevel_bottom)
        zm = cz - hz + sz * 0.42
        r0 = [Vector((cx - bx, cy - by, cz - hz)), Vector((cx + bx, cy - by, cz - hz)),
              Vector((cx + bx, cy + by, cz - hz)), Vector((cx - bx, cy + by, cz - hz))]
        r1 = [Vector((cx - hx, cy - hy, zm)), Vector((cx + hx, cy - hy, zm)),
              Vector((cx + hx, cy + hy, zm)), Vector((cx - hx, cy + hy, zm))]
        r2 = [Vector((cx - hx, cy - hy, cz + hz)), Vector((cx + hx, cy - hy, cz + hz)),
              Vector((cx + hx, cy + hy, cz + hz)), Vector((cx - hx, cy + hy, cz + hz))]
        rings = [[bm.verts.new(p) for p in r] for r in (r0, r1, r2)]
        for i in range(2):
            for j in range(4):
                jn = (j + 1) % 4
                bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[2])
    else:
        r0 = [Vector((cx - hx, cy - hy, cz - hz)), Vector((cx + hx, cy - hy, cz - hz)),
              Vector((cx + hx, cy + hy, cz - hz)), Vector((cx - hx, cy + hy, cz - hz))]
        r1 = [Vector((cx - hx, cy - hy, cz + hz)), Vector((cx + hx, cy - hy, cz + hz)),
              Vector((cx + hx, cy + hy, cz + hz)), Vector((cx - hx, cy + hy, cz + hz))]
        v0 = [bm.verts.new(p) for p in r0]
        v1 = [bm.verts.new(p) for p in r1]
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((v0[j], v0[jn], v1[jn], v1[j]))
        bm.faces.new(list(reversed(v0)))
        bm.faces.new(v1)


def add_curved_arm(cx, cy, cz, length, width, height, along="x"):
    """Tang gong (拱) bracket arm with characteristic curved underside ends (卷殺)."""
    segs = 8
    hl = length * 0.5
    hw = width * 0.5
    rings = []
    for i in range(segs + 1):
        u = -1.0 + 2.0 * i / segs
        s = u * hl
        au = abs(u)
        # Curve upward on the bottom edge at the outer 35% of each arm end
        lift = height * 0.56 * (((au - 0.58) / 0.42) ** 1.85) if au > 0.58 else 0.0
        z_bot = cz - height * 0.5 + lift
        z_top = cz + height * 0.5
        if along == "x":
            ring = [
                Vector((cx + s, cy - hw, z_bot)),
                Vector((cx + s, cy + hw, z_bot)),
                Vector((cx + s, cy + hw, z_top)),
                Vector((cx + s, cy - hw, z_top)),
            ]
        else:
            ring = [
                Vector((cx - hw, cy + s, z_bot)),
                Vector((cx + hw, cy + s, z_bot)),
                Vector((cx + hw, cy + s, z_top)),
                Vector((cx - hw, cy + s, z_top)),
            ]
        rings.append([bm.verts.new(p) for p in ring])
    for i in range(segs):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(4):
            jn = (j + 1) % 4
            if along == "x":
                bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
            else:
                bm.faces.new((r0[jn], r0[j], r1[j], r1[jn]))
    bm.faces.new(list(reversed(rings[0])) if along == "x" else rings[0])
    bm.faces.new(rings[-1] if along == "x" else list(reversed(rings[-1])))


def add_ang_beak(cx, y_back, z_back, y_front, z_front, width, height):
    """Tang inclined cantilever lever arm (批竹昂) with crisp chisel-cut downward tip."""
    hw = width * 0.5
    # 3 stations along beam: rear anchor, mid body, sharp diagonal chisel tip
    pts = [
        (y_back, z_back - height * 0.5, z_back + height * 0.5),
        (y_front + 0.14, z_front - height * 0.46, z_front + height * 0.52),
        (y_front, z_front - height * 0.52, z_front - height * 0.12),
    ]
    rings = []
    for y, zb, zt in pts:
        rings.append([bm.verts.new(p) for p in [
            Vector((cx - hw, y, zb)), Vector((cx + hw, y, zb)),
            Vector((cx + hw, y, zt)), Vector((cx - hw, y, zt)),
        ]])
    for i in range(2):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(4):
            jn = (j + 1) % 4
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


# Tier 0: Ludou (櫨斗) capital block seated directly on the column top (z=0..0.24)
add_block(0.0, 0.0, 0.12, 0.44, 0.44, 0.24, bevel_bottom=0.26)

# Tier 1: Nidaogong (泥道拱, transverse along X) & first Huagong (第一跳華拱, projecting -Y outward)
add_curved_arm(0.0, 0.0, 0.34, 1.38, 0.18, 0.22, along="x")
add_curved_arm(0.0, -0.10, 0.34, 1.18, 0.18, 0.22, along="y")
for sx in (-0.56, 0.56):
    add_block(sx, 0.0, 0.51, 0.20, 0.20, 0.14, bevel_bottom=0.22)
# Jiaohuadou (交互斗) at front & rear of first huagong
add_block(0.0, -0.58, 0.51, 0.24, 0.24, 0.14, bevel_bottom=0.22)
add_block(0.0, 0.38, 0.51, 0.22, 0.22, 0.14, bevel_bottom=0.22)

# Tier 2: Guazigong (瓜子拱) transverse on first jump + second Huagong (第二跳華拱) projecting further out
add_curved_arm(0.0, -0.58, 0.67, 1.24, 0.16, 0.20, along="x")
add_curved_arm(0.0, 0.0, 0.67, 1.80, 0.18, 0.22, along="x")  # ManGong (慢拱) along wall plane
add_curved_arm(0.0, -0.30, 0.67, 1.56, 0.18, 0.22, along="y")  # 2nd tier projecting out to -1.08
for sx in (-0.50, 0.50):
    add_block(sx, -0.58, 0.83, 0.18, 0.18, 0.13, bevel_bottom=0.22)
for sx in (-0.76, 0.76):
    add_block(sx, 0.0, 0.83, 0.19, 0.19, 0.13, bevel_bottom=0.22)
add_block(0.0, -0.96, 0.83, 0.24, 0.24, 0.14, bevel_bottom=0.22)

# Tier 3: Slanted Ang lever beam (批竹昂) projecting steeply outward to -1.36 + outer Linggong (令拱)
add_ang_beak(0.0, 0.48, 1.12, -1.36, 0.90, 0.18, 0.21)
add_curved_arm(0.0, -0.96, 0.99, 1.48, 0.16, 0.20, along="x")
for sx in (-0.60, 0.60):
    add_block(sx, -0.96, 1.15, 0.19, 0.19, 0.13, bevel_bottom=0.22)
add_block(0.0, -0.96, 1.15, 0.24, 0.24, 0.13, bevel_bottom=0.22)

# Tier 4: Upper Linggong (令拱) & Timu (替木) supporting eave purlin at -1.24
add_curved_arm(0.0, -1.24, 1.24, 1.62, 0.17, 0.20, along="x")
add_block(0.0, -1.24, 1.42, 1.76, 0.22, 0.16, bevel_bottom=0.0)
# Cross beam stub tying back to main wall
add_block(0.0, -0.45, 1.26, 0.20, 1.65, 0.20, bevel_bottom=0.0)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.55]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("ChiLinDougong")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "chiLinDougong", sys.argv[sys.argv.index("--") + 1],
           "Chi Lin Nunnery Tang multi-tier interlocking dougong bracket, Blender 5.2.6 LTS, 0.1 mm units.")
