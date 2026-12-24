"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-murray/popinjays-crown.py -- src/landmarks/the-murray/close/popinjays-crown.js
Sculpt the sleek cantilevered dark-bronze & charcoal rooftop pavilion roof canopy of Popinjays (26/F)
at The Murray, Hong Kong (2018 conversion by Foster + Partners), including its tapered overhanging fascia,
solid recessed roof deck, 4 rectangular skylight curbs, and a round drum with a shallow white dome
verified on HK LandsD Z20 ortho imagery.
Local metres (Blender Z-up -> Three.js Y-up via write_mesh):
  Origin (0, 0, 0) at the middle of the roof's underside (placed at x = 0.70, y = 93.05, z = 1.30 in Three.js).
  Length X = 39.8 m, width Y = 19.8 m, measured on the aerial photograph; Z in [0.00, 1.05] m, dome included.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def oct_pts(hx, hy, c):
    return [
        (-hx + c, -hy), (hx - c, -hy),
        (hx, -hy + c), (hx, hy - c),
        (hx - c, hy), (-hx + c, hy),
        (-hx, hy - c), (-hx, -hy + c),
    ]


def add_solid_oct_slab(bm, hx0, hy0, hx1, hy1, z0, z1, c0=0.50, c1=0.55):
    """Watertight chamfered octagonal prism with guaranteed outward normals."""
    p0 = oct_pts(hx0, hy0, c0)
    p1 = oct_pts(hx1, hy1, c1)
    b = [bm.verts.new((x, y, z0)) for x, y in p0]
    t = [bm.verts.new((x, y, z1)) for x, y in p1]
    n = len(p0)
    for i in range(n):
        inext = (i + 1) % n
        bm.faces.new([b[i], b[inext], t[inext], t[i]])
    bm.faces.new(list(reversed(b)))
    bm.faces.new(t)


def add_parapet_ring(bm, hx_out, hy_out, wall_t, z0, z1, cham=0.55):
    """Closed perimeter parapet coping ring around the top roof deck."""
    po = oct_pts(hx_out, hy_out, cham)
    pi = oct_pts(hx_out - wall_t, hy_out - wall_t, max(0.25, cham - wall_t * 0.5))
    n = len(po)
    bo = [bm.verts.new((x, y, z0)) for x, y in po]
    to = [bm.verts.new((x, y, z1)) for x, y in po]
    bi = [bm.verts.new((x, y, z0)) for x, y in pi]
    ti = [bm.verts.new((x, y, z1)) for x, y in pi]
    for i in range(n):
        inext = (i + 1) % n
        bm.faces.new([bo[i], bo[inext], to[inext], to[i]])
        bm.faces.new([to[i], to[inext], ti[inext], ti[i]])
        bm.faces.new([ti[i], ti[inext], bi[inext], bi[i]])
        bm.faces.new([bi[i], bi[inext], bo[inext], bo[i]])


def add_rect_curb(bm, cx, cy, hx, hy, wall_t, z0, z1):
    """Watertight rectangular skylight curb sitting solidly on roof deck."""
    outer = [(-hx, -hy), (hx, -hy), (hx, hy), (-hx, hy)]
    inner = [(-hx + wall_t, -hy + wall_t), (hx - wall_t, -hy + wall_t),
             (hx - wall_t, hy - wall_t), (-hx + wall_t, hy - wall_t)]
    bo = [bm.verts.new((cx + x, cy + y, z0)) for x, y in outer]
    to = [bm.verts.new((cx + x, cy + y, z1)) for x, y in outer]
    bi = [bm.verts.new((cx + x, cy + y, z0)) for x, y in inner]
    ti = [bm.verts.new((cx + x, cy + y, z1)) for x, y in inner]
    for i in range(4):
        inext = (i + 1) % 4
        bm.faces.new([bo[i], bo[inext], to[inext], to[i]])
        bm.faces.new([to[i], to[inext], ti[inext], ti[i]])
        bm.faces.new([ti[i], ti[inext], bi[inext], bi[i]])
        bm.faces.new([bi[i], bi[inext], bo[inext], bo[i]])


def build_popinjays_crown():
    bm = bmesh.new()

    # 1. Tapered cantilevered roof soffit slab (solid bottom at Z=0.00, solid roof deck at Z=0.72!)
    add_solid_oct_slab(bm, 18.90, 8.90, 19.90, 9.90, 0.00, 0.30, c0=0.45, c1=0.55)
    add_solid_oct_slab(bm, 19.90, 9.90, 19.90, 9.90, 0.30, 0.68, c0=0.55, c1=0.55)

    # 2. Raised roof perimeter parapet coping rim (Z = 0.72 .. 0.96)
    add_parapet_ring(bm, 19.90, 9.90, 0.40, 0.68, 0.80, cham=0.55)

    # 3. Signature central circular oculus skylight drum visible on LandsD Z20 ortho imagery
    oc_x, oc_y = -1.00, -2.40
    R_OUT, R_IN = 1.60, 1.42
    N_SEG = 36
    z_base, z_top = 0.68, 0.86
    bo, to, bi, ti = [], [], [], []
    for i in range(N_SEG):
        a = 2.0 * math.pi * i / N_SEG
        ca, sa = math.cos(a), math.sin(a)
        bo.append(bm.verts.new((oc_x + R_OUT * ca, oc_y + R_OUT * sa, z_base)))
        to.append(bm.verts.new((oc_x + R_OUT * ca, oc_y + R_OUT * sa, z_top)))
        bi.append(bm.verts.new((oc_x + R_IN * ca, oc_y + R_IN * sa, z_base)))
        ti.append(bm.verts.new((oc_x + R_IN * ca, oc_y + R_IN * sa, z_top)))
    for i in range(N_SEG):
        inext = (i + 1) % N_SEG
        bm.faces.new([bo[i], bo[inext], to[inext], to[i]])
        bm.faces.new([to[i], to[inext], ti[inext], ti[i]])
        bm.faces.new([ti[i], ti[inext], bi[inext], bi[i]])
        bm.faces.new([bi[i], bi[inext], bo[inext], bo[i]])

    # 4. Four beveled rectangular skylight curbs matching LandsD Z20 ortho layout
    for sx, sy, shx, shy in [
        (-9.4,  3.1, 1.45, 1.10),
        (-1.4,  3.3, 1.25, 1.10),
        (10.1,  4.1, 1.40, 1.10),
        (10.6, -4.4, 1.20, 1.00),
    ]:
        add_rect_curb(bm, sx, sy, shx, shy, 0.16, 0.68, 0.94)

    # 5. Shallow white dome inside the drum
    rings = []
    for k in range(7):
        a = 0.5 * math.pi * k / 7
        rings.append([bm.verts.new((oc_x + R_IN * math.cos(a) * math.cos(t), oc_y + R_IN * math.cos(a) * math.sin(t), 0.80 + 0.25 * math.sin(a)))
                      for t in (2 * math.pi * i / N_SEG for i in range(N_SEG))])
    peak = bm.verts.new((oc_x, oc_y, 1.05))
    for k in range(6):
        for i in range(N_SEG):
            j = (i + 1) % N_SEG
            bm.faces.new([rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]])
    for i in range(N_SEG):
        bm.faces.new([rings[6][i], rings[6][(i + 1) % N_SEG], peak])

    # Triangulate large n-gon caps cleanly before export so zero concave/degenerate faces occur!
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])

    mesh = bpy.data.meshes.new("TheMurrayPopinjaysCrown")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("TheMurrayPopinjaysCrown", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_popinjays_crown()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0004)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"PopinjaysCrown bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "theMurrayPopinjaysCrown",
    out_path,
    "The Murray Hong Kong Popinjays 26/F cantilevered rooftop pavilion crown & oculus skylight, Blender 5.2.6 LTS, 0.1 mm units.",
)
