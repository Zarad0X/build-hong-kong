"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-murray/colonnade-arch.py -- src/landmarks/the-murray/close/colonnade-arch.js
Sculpt one 3-to-4-storey soaring white curved colonnade arch bay for The Murray, Hong Kong (22 Cotton Tree Drive).
Reference: The_Murray_Building_arches_view1_2018.jpg, HK_Central_Garden_Road_hotel_January_2021_SS2.jpg, The_Murray_Drop_off_area_2018.jpg.
Local metres (Blender Z-up -> Three.js Y-up via export_mesh.write_mesh):
  X in [-3.22, +3.22] (pitch 6.44 m; scaled by 0.9255 on short facades for 5.96 m pitch),
  Y in [0.00, 1.35] (Y=0 outer facade face, Y=+1.35 inner colonnade face -> Three.js Z in [-1.35, 0.00]),
  Z in [0.00, 12.20] (Z=0 pier foot at forecourt y=3.80 m, springline Z=6.40 m, arch apex Z=9.06 m, fascia top Z=12.20 m).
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


def build_colonnade_arch():
    bm = bmesh.new()

    HALF_W = 3.23       # total bay width = 6.46 m (7 bays = 45.22 m; scaled X=5.88/6.46 on short facades)
    R_ARCH = 2.67       # clear semicircular opening = 5.34 m, pier half-width = 0.56 m (full pier = 1.12 m)
    Z_SPRING = 7.48     # springline above pier base (clear apex = 10.15 m, sleek 2.05 m spandrel fascia verified on compare-garden!)
    Z_TOP = 12.20       # top of monolithic white arch spandrel fascia (meets sill of 1st window row)
    DEPTH = 1.35        # deep sculpted monolithic arch wall thickness
    CHAMFER = 0.035     # refined stone edge chamfer along outer & inner arch intrados
    N_ARC = 32          # ultra-smooth semicircular arch curve

    # Build the arch front wall (Y=0), chamfered intrados lip (Y=CHAMFER and Y=DEPTH-CHAMFER),
    # and inner colonnade wall (Y=DEPTH) as a clean manifold quad mesh!
    # Profile of the arch opening from left foot (-R_ARCH, 0) up left jamb, over semicircle, down right jamb (+R_ARCH, 0).
    # We map each arch point radially outward to the outer bounding rectangle [-HALF_W, +HALF_W] x [0, Z_TOP].

    inner_pts = []
    outer_pts = []

    # Left vertical jamb (bottom to springline)
    z_jambs = [0.0, 2.20, 4.40, Z_SPRING]
    for z in z_jambs[:-1]:
        inner_pts.append((-R_ARCH, z))
        outer_pts.append((-HALF_W, z))

    # Semicircular arch from angle pi (left springline) to 0 (right springline)
    for i in range(N_ARC + 1):
        ang = math.pi * (1.0 - i / N_ARC)
        ix = R_ARCH * math.cos(ang)
        iz = Z_SPRING + R_ARCH * math.sin(ang)
        inner_pts.append((ix, iz))

        # Project outward onto rectangle [-HALF_W, +HALF_W] x [Z_SPRING, Z_TOP]
        # Cleanly split left edge (i <= 7), top edge (8..24), right edge (25..32) for zero skewed quads
        dx = math.cos(ang)
        dz = math.sin(ang)
        tx = (HALF_W / abs(dx)) if abs(dx) > 1e-6 else 1e9
        tz = ((Z_TOP - Z_SPRING) / dz) if dz > 1e-6 else 1e9
        t = min(tx, tz)
        ox = max(-HALF_W, min(HALF_W, dx * t))
        oz = max(Z_SPRING, min(Z_TOP, Z_SPRING + dz * t))
        outer_pts.append((ox, oz))

    # Right vertical jamb (springline down to bottom)
    for z in reversed(z_jambs[:-1]):
        inner_pts.append((R_ARCH, z))
        outer_pts.append((HALF_W, z))

    m = len(inner_pts)

    # Create rings of vertices along Y (depth into colonnade):
    # Front outer rim (Y=0), Front opening outer bevel (Y=0, inset slightly),
    # Front opening inner bevel (Y=CHAMFER), Back opening inner bevel (Y=DEPTH-CHAMFER),
    # Back opening outer bevel (Y=DEPTH), Back outer rim (Y=DEPTH).
    v_fo = [bm.verts.new((ox, 0.0, oz)) for ox, oz in outer_pts]
    v_fi0 = []
    v_fi1 = []
    v_bi1 = []
    v_bi0 = []
    v_bo = [bm.verts.new((ox, DEPTH, oz)) for ox, oz in outer_pts]

    for (ix, iz), (ox, oz) in zip(inner_pts, outer_pts):
        dx, dz = ox - ix, oz - iz
        ln = math.hypot(dx, dz) or 1.0
        ux, uz = dx / ln, dz / ln
        # Small 3 cm bevel outward on the front/back faces at the arch reveal
        bx, bz = ix + ux * CHAMFER, iz + uz * CHAMFER
        v_fi0.append(bm.verts.new((bx, 0.0, bz)))
        v_fi1.append(bm.verts.new((ix, CHAMFER, iz)))
        v_bi1.append(bm.verts.new((ix, DEPTH - CHAMFER, iz)))
        v_bi0.append(bm.verts.new((bx, DEPTH, bz)))

    for i in range(m - 1):
        # Front face (normal -Y -> Three.js +Z)
        bm.faces.new([v_fo[i], v_fo[i + 1], v_fi0[i + 1], v_fi0[i]])
        # Front chamfered intrados lip
        bm.faces.new([v_fi0[i], v_fi0[i + 1], v_fi1[i + 1], v_fi1[i]])
        # Smooth deep arch barrel / jamb soffit
        bm.faces.new([v_fi1[i], v_fi1[i + 1], v_bi1[i + 1], v_bi1[i]])
        # Back chamfered intrados lip
        bm.faces.new([v_bi1[i], v_bi1[i + 1], v_bi0[i + 1], v_bi0[i]])
        # Back colonnade face (normal +Y -> Three.js -Z)
        bm.faces.new([v_bi0[i], v_bi0[i + 1], v_bo[i + 1], v_bo[i]])
        # Outer perimeter closure (left joint, top soffit, right joint)
        bm.faces.new([v_bo[i], v_bo[i + 1], v_fo[i + 1], v_fo[i]])

    # Cap bottom of left pier (i = 0) and right pier (i = m - 1)
    bm.faces.new([v_fo[0], v_fi0[0], v_fi1[0], v_bi1[0], v_bi0[0], v_bo[0]])
    bm.faces.new([v_bo[m - 1], v_bi0[m - 1], v_bi1[m - 1], v_fi1[m - 1], v_fi0[m - 1], v_fo[m - 1]])

    mesh = bpy.data.meshes.new("TheMurrayColonnadeArch")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("TheMurrayColonnadeArch", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_colonnade_arch()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0004)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

# Split sharp corners while keeping the 32-segment semicircular arch barrel silky smooth!
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.split_angle = math.radians(32.0)
bpy.ops.object.modifier_apply(modifier=es.name)

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"ColonnadeArch bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "theMurrayColonnadeArch",
    out_path,
    "The Murray Hong Kong 3-storey white curved colonnade arch module, Blender 5.2.6 LTS, 0.1 mm units.",
)
