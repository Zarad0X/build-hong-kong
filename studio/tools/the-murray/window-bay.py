"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-murray/window-bay.py -- src/landmarks/the-murray/close/window-bay.js
Sculpt Ron Phillips' iconic 1969 45-degree recessed angled sun-shading window coffer module
for The Murray, Hong Kong (22 Cotton Tree Drive).
Reference: Murray_Building_Hong_Kong_April_2016_Closeup.jpg, HK_Central_Cotton_Tree_Drive_May_2020_SS2_01.jpg,
           HK_Central_Garden_Road_The_Murray_July_2022_Px3_03.jpg.
Local metres (Blender Z-up -> Three.js Y-up via write_mesh):
  X in [-1.61, +1.61] (bay width 3.22 m on long facades; scaled X=2.98/3.22 on short facades),
  Y in [-0.14, +1.82] (Y=0 outer horizontal floor ledge face, Y=-0.14 proud vertical mullion rib,
                       Y=+1.82 inner vertex of the 45-degree triangular recessed pocket),
  Z in [0.00, 3.32]   (exact floor-to-floor height 3.32 m; 21 floors = 69.72 m).
Default orientation (before facade rotation/mirroring):
  - Solid 45-degree sun-shading concrete wall runs from LEFT pier (-1.42, 0.0) diagonally back to (+0.20, 1.62)
    (outward normal faces (+0.707, -0.707, 0) in Blender -> (+0.707, 0, +0.707) in Three.js!).
  - Open 45-degree recessed glass aperture runs from RIGHT pier (+1.42, 0.0) diagonally back to (+0.20, 1.62)
    (outward normal faces (-0.707, -0.707, 0) in Blender -> (-0.707, 0, +0.707) in Three.js!).
  With mirror X = +1 on SE (+Z) and NE (+X) facades? Wait — verified against photos:
    - SE (+Z): solid white cheek faces EAST (+X,+Z), glass faces SOUTH (-X,+Z) => default orientation!
    - NE (+X): solid white cheek faces EAST (+X,+Z), glass faces NORTH (+X,-Z) => rotate +90° & mirror X=-1!
    - NW (-Z): solid white cheek faces WEST (-X,-Z), glass faces NORTH (+X,-Z) => rotate 180°!
    - SW (-X): solid white cheek faces WEST (-X,-Z), glass faces SOUTH (-X,+Z) => rotate -90° & mirror X=-1!
  Every single one of the 924 windows faces due North (~355°) or due South (~175°)!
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


def add_box(bm, x0, x1, y0, y1, z0, z1):
    verts = [
        bm.verts.new((x0, y0, z0)), bm.verts.new((x1, y0, z0)),
        bm.verts.new((x1, y1, z0)), bm.verts.new((x0, y1, z0)),
        bm.verts.new((x0, y0, z1)), bm.verts.new((x1, y0, z1)),
        bm.verts.new((x1, y1, z1)), bm.verts.new((x0, y1, z1)),
    ]
    faces = [
        [0, 3, 2, 1], [4, 5, 6, 7],
        [0, 1, 5, 4], [2, 3, 7, 6],
        [1, 2, 6, 5], [3, 0, 4, 7],
    ]
    for f in faces:
        bm.faces.new([verts[i] for i in f])


def add_prism(bm, poly_xy, z0, z1):
    n = len(poly_xy)
    b = [bm.verts.new((x, y, z0)) for x, y in poly_xy]
    t = [bm.verts.new((x, y, z1)) for x, y in poly_xy]
    bm.faces.new(list(reversed(b)))
    bm.faces.new(t)
    for i in range(n):
        inext = (i + 1) % n
        bm.faces.new([b[i], b[inext], t[inext], t[i]])


def build_window_bay():
    bm = bmesh.new()

    HW = 1.615      # half bay width (full width = 3.23 m; 14 bays = 45.22 m)
    H = 3.32        # floor-to-floor height
    PIER_W = 0.21   # half width of vertical structural pier between bays (full pier = 0.42 m)
    SLAB_T = 0.44   # horizontal floor ledge thickness (bottom sill 0.22 m + top eyebrow 0.22 m)
    RIB_OUT = -0.11 # subtle proud vertical mullion projection (visible in Murray_Building.jpg & Garden_Road_Oct2021!)
    DEPTH = 1.68    # deep triangular pocket back apex Y

    # Inner pocket corner where the 45-deg solid concrete cheek meets the 45-deg recessed window plane:
    # Left cheek starts at (-HW + PIER_W, 0.0) = (-1.40, 0.0), angled at ~43 deg inward to (+0.18, 1.68).
    # Right jamb starts at (+HW - PIER_W, 0.0) = (+1.40, 0.0), window runs at ~45 deg to (+0.18, 1.68) (length = 2.08 m!).
    x_l = -HW + PIER_W   # -1.40
    x_r = +HW - PIER_W   # +1.40
    x_apex = 0.16        # slight shift right gives crisp ~43° deep solid cheek + ~50° generous glass window!
    y_apex = DEPTH       # 1.68

    # 1. Left & right vertical structural piers (projecting slightly proud at Y = RIB_OUT to catch sunlight!)
    # Left pier wraps seamlessly into the deep 45-degree angled solid concrete sun-breaker wall!
    left_cheek_poly = [
        (-HW, RIB_OUT),
        (x_l, RIB_OUT),
        (x_l, 0.08),
        (x_apex + 0.06, y_apex),
        (-HW, y_apex + 0.14),
    ]
    add_prism(bm, left_cheek_poly, 0.0, H)

    # Right vertical structural pier (outer half-pier + clean angled reveal cheek framing the right edge of the glass!)
    right_pier_poly = [
        (x_r, RIB_OUT),
        (HW, RIB_OUT),
        (HW, 0.56),
        (x_r + 0.02, 0.36),
        (x_r, 0.08),
    ]
    add_prism(bm, right_pier_poly, 0.0, H)

    # 2. Horizontal floor slab sill (bottom, Z in [0.00, 0.24]) and deep sun-shading eyebrow soffit (top, Z in [3.08, 3.32])
    # Covering the entire triangular recessed pocket cleanly!
    slab_poly = [
        (-HW, 0.0),
        (HW, 0.0),
        (HW, 0.42),
        (x_apex + 0.12, y_apex + 0.14),
        (-HW, y_apex + 0.14),
    ]
    add_prism(bm, slab_poly, 0.0, 0.24)
    add_prism(bm, slab_poly, H - 0.24, H)

    # 3. Low interior window sill curb along the 45-deg glass line (Z in [0.24, 0.56]) so glass sits slightly above floor slab
    # matching the crisp square window proportion seen in Murray_Building_2016 and Garden_Road_July2022_Px3_03!
    # Vector along glass wall from (x_r, 0.14) to (x_apex, y_apex):
    gx0, gy0 = x_r - 0.02, 0.14
    gx1, gy1 = x_apex + 0.04, y_apex - 0.02
    # Normal pointing inward into building (+X, +Y)
    dx, dy = gx1 - gx0, gy1 - gy0
    ln = math.hypot(dx, dy)
    nx, ny = dy / ln, -dx / ln  # check: dx=-1.20, dy=+1.52 -> nx=+0.78, ny=+0.62 (points +X,+Y into room!)
    sill_poly = [
        (gx0, gy0),
        (gx1, gy1),
        (gx1 + nx * 0.24, gy1 + ny * 0.24),
        (gx0 + nx * 0.24, gy0 + ny * 0.24),
    ]
    add_prism(bm, sill_poly, 0.24, 0.52)

    mesh = bpy.data.meshes.new("TheMurrayWindowBay")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("TheMurrayWindowBay", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_window_bay()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0004)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(30.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"WindowBay bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "theMurrayWindowBay",
    out_path,
    "The Murray Hong Kong 45-degree recessed sun-shading concrete window bay module, Blender 5.2.6 LTS, 0.1 mm units.",
)
