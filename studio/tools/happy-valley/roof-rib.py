"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/happy-valley/roof-rib.py -- src/landmarks/happy-valley/close/roof-rib.js
Sweeping cantilevered arched grandstand roof rib for Happy Valley Racecourse.
Metres. Rear wall anchor at Y=0, Z=0; cantilevers forward along +Y (Three.js -Z) to 23.5 m.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

# Flanged I-box profile in (x, v_norm in [-1, 0]) where v=0 is top roof chord and v=-1 is soffit chord.
# Half-width flange 0.28 m, recessed web 0.14 m for architectural shadow relief.
def section_pts(y, z_top, depth, flange_w=0.28, web_w=0.14, flange_t=0.18):
    z_bot = z_top - depth
    ft = min(flange_t, depth * 0.28)
    return [
        (-flange_w, y, z_top),
        (flange_w, y, z_top),
        (flange_w, y, z_top - ft),
        (web_w, y, z_top - ft),
        (web_w, y, z_bot + ft),
        (flange_w, y, z_bot + ft),
        (flange_w, y, z_bot),
        (-flange_w, y, z_bot),
        (-flange_w, y, z_bot + ft),
        (-web_w, y, z_bot + ft),
        (-web_w, y, z_top - ft),
        (-flange_w, y, z_top - ft),
    ]

# Parametric cantilever spine from rear support (y = -1.2) to front aerodynamic prow (y = 23.5).
stations = []
n_steps = 18
for i in range(n_steps + 1):
    t = i / n_steps
    y = -1.2 + t * 24.7
    # Sweeping gentle upward curve (concave-to-convex lift toward track prow)
    z_top = 0.0 + 1.15 * t + 1.65 * (t ** 1.75)
    # Deep haunch at rear (2.65 m), gracefully tapering to crisp 0.56 m prow nose
    depth = 2.65 * ((1.0 - t) ** 1.35) + 0.56
    # Slight flare at rear support bracket
    fw = 0.34 if t < 0.08 else 0.27 - 0.04 * t
    ww = fw * 0.48
    stations.append(section_pts(y, z_top, depth, fw, ww, 0.16))

# Add angled cantilevered prow fascia tip (sharp aerodynamic rake forward by 0.85 m at top)
y_tip = 23.5
z_tip = 2.80
stations.append([
    (-0.22, y_tip + 0.85, z_tip + 0.14),
    (0.22, y_tip + 0.85, z_tip + 0.14),
    (0.22, y_tip + 0.72, z_tip - 0.02),
    (0.11, y_tip + 0.72, z_tip - 0.02),
    (0.11, y_tip + 0.35, z_tip - 0.44),
    (0.22, y_tip + 0.35, z_tip - 0.44),
    (0.22, y_tip + 0.20, z_tip - 0.56),
    (-0.22, y_tip + 0.20, z_tip - 0.56),
    (-0.22, y_tip + 0.35, z_tip - 0.44),
    (-0.11, y_tip + 0.35, z_tip - 0.44),
    (-0.11, y_tip + 0.72, z_tip - 0.02),
    (-0.22, y_tip + 0.72, z_tip - 0.02),
])

bm = bmesh.new()
rings = [[bm.verts.new(co) for co in st] for st in stations]
n_ring = len(rings[0])
for i in range(len(rings) - 1):
    r0, r1 = rings[i], rings[i + 1]
    for j in range(n_ring):
        jn = (j + 1) % n_ring
        bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))

# Cap rear and front ends cleanly
bm.faces.new(list(reversed(rings[0])))
bm.faces.new(rings[-1])

# Add 3 transverse structural web stiffener ribs along the underside haunch for close-up realism
for frac in (0.18, 0.42, 0.68):
    y_st = -1.2 + frac * 24.7
    z_top = 1.15 * frac + 1.65 * (frac ** 1.75)
    depth = 2.65 * ((1.0 - frac) ** 1.35) + 0.56
    z_mid = z_top - depth * 0.5
    bmesh.ops.create_cube(
        bm,
        size=1.0,
        matrix=(
            bpy.data.objects.new("_t", None).matrix_world
            if False
            else __import__("mathutils").Matrix.Translation((0.0, y_st, z_mid))
            @ __import__("mathutils").Matrix.Diagonal((0.50, 0.14, depth * 0.86, 1.0))
        ),
    )

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("HVRoofRib")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("HVRoofRib", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bevel = obj.modifiers.new("EdgeBevel", "BEVEL")
bevel.width = 0.022
bevel.segments = 1
bevel.angle_limit = 0.6
bpy.ops.object.modifier_apply(modifier=bevel.name)

# Split sharp edges so curved soffit stays smooth while flanged edges remain crisp
edge_split = obj.modifiers.new("SharpSplit", "EDGE_SPLIT")
edge_split.split_angle = math.radians(38)
bpy.ops.object.modifier_apply(modifier=edge_split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(obj.data, "hvRoofRib", out_path,
           "Happy Valley Racecourse cantilevered curved roof rib. Blender 5.2.6 LTS, 0.1 mm units.")
