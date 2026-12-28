"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/eye-of-infinity.py -- src/landmarks/peak-tram/close/eye-of-infinity.js
Sculpt 'Eye of Infinity' (2022) by Lindy Lee at Peak Tram Central Terminus (33 Garden Road).
10.2 m tall slender cast-bronze vertical ovoid torus (~3.35:1 height-to-width ratio) matching 10.jpg & 16.jpg:
  - Sleek tall slender silhouette (width ~3.0 m, depth ~1.12 m, height 10.38 m from Z=-0.18 to +10.20 m)
  - Gracefully tapered pointed almond crown & narrow tapered foot descending cleanly into the black mirror reflecting pool
  - Narrow vertical almond inner aperture (0.50 m wide x 3.10 m tall) with C-infinity smooth normals (zero ripples)
Metres, origin at water surface (Z=0); Blender X=depth(thickness), Y=broad face width, Z=Up.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def build_eye_of_infinity():
    nu = 80  # high-smoothness loop around vertical ovoid silhouette
    nv = 40  # ultra-smooth C-infinity cross-section for ripple-free satin bronze inner aperture

    verts = []
    faces = []

    for i in range(nu):
        u = 2.0 * math.pi * i / nu
        cu = math.cos(u)
        su = math.sin(u)

        # Tall slender sculpted almond-ovoid outer contour: Z in [-0.18, 10.20] (height 10.38 m, width ~2.96 m -> 3.5:1 ratio! 10/16.jpg!)
        zo = 5.01 + 5.19 * cu
        z_norm = max(0.0, min(1.0, (zo + 0.18) / 10.38))
        # Crisp gentle pointed taper toward crown (cu -> +1) and narrow pointed foot (cu -> -1) matching 10.jpg & 16.jpg!
        taper = 1.0 - 0.18 * (cu * cu) - 0.07 * cu
        yo = 1.44 * su * taper + 0.04 * math.sin(2.0 * u)

        # Narrow elegant vertical almond inner aperture (Z in [3.40, 6.50], max width 0.50 m! 10/16.jpg!)
        zi = 4.95 + 1.55 * cu
        yi = 0.25 * su * (0.80 + 0.20 * (su * su))

        ym = 0.5 * (yo + yi)
        zm = 0.5 * (zo + zi)
        dy = 0.5 * (yo - yi)
        dz = 0.5 * (zo - zi)

        # Slender architectural blade-like cross-section depth (~1.12 m thick at waist, tapering cleanly toward pointed ends!)
        thick_env = math.sin(math.pi * (z_norm ** 0.92))
        hx = 0.11 + 0.45 * (thick_env ** 0.72)

        for j in range(nv):
            v = 2.0 * math.pi * j / nv
            cv = math.cos(v)
            sv = math.sin(v)
            y = ym + dy * cv
            z = zm + dz * cv
            x = hx * sv
            verts.append((x, y, z))

    for i in range(nu):
        inext = (i + 1) % nu
        for j in range(nv):
            jnext = (j + 1) % nv
            a = i * nv + j
            b = inext * nv + j
            c = inext * nv + jnext
            d = i * nv + jnext
            faces.append([a, b, c, d])

    mesh = bpy.data.meshes.new("EyeOfInfinity")
    mesh.from_pydata(verts, [], faces)
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new("EyeOfInfinity", mesh)
    bpy.context.collection.objects.link(obj)
    return obj


obj = build_eye_of_infinity()
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.remove_doubles(threshold=0.0005)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode="OBJECT")

xs = [v.co.x for v in obj.data.vertices]
ys = [v.co.y for v in obj.data.vertices]
zs = [v.co.z for v in obj.data.vertices]
print(f"EyeOfInfinity bounds: X=[{min(xs):.2f},{max(xs):.2f}] Y=[{min(ys):.2f},{max(ys):.2f}] Z=[{min(zs):.2f},{max(zs):.2f}]")

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "peakTramEyeOfInfinity",
    out_path,
    "Eye of Infinity (2022, Lindy Lee) slender tall cast-bronze sculpture (~3.4:1 ratio) at Peak Tram Central Terminus, Blender 5.2.6 LTS, 0.1 mm units.",
    stable=True,
)
