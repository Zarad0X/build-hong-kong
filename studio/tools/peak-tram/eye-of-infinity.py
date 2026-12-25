"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/eye-of-infinity.py -- src/landmarks/peak-tram/close/eye-of-infinity.js
Sculpt 'Eye of Infinity' (2022) by Lindy Lee at Peak Tram Central Terminus (33 Garden Road).
10.0 m tall cast-bronze smooth elongated ovoid torus with central vertical ovoid aperture.
High-smoothness 80x40 C-infinity mesh with uniform gentle inner-aperture normals (zero reflection ripples),
softly rounded crown, and tapered foot descending to Z=-0.18 m into the dark mirror reflecting pool.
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

        # Plump softly rounded ovoid outer contour: Z in [-0.18, 10.00]
        zo = 4.91 + 5.09 * cu
        z_norm = max(0.0, min(1.0, (zo + 0.18) / 10.18))
        width_env = 1.0 + 0.14 * (su * su) - 0.08 * cu + 0.03 * math.sin(2.0 * u)
        yo = 1.72 * su * width_env

        # Smooth rounded vertical inner aperture (Z in [3.20, 6.20], gentle curvature)
        zi = 4.70 + 1.50 * cu
        yi = 0.46 * su

        ym = 0.5 * (yo + yi)
        zm = 0.5 * (zo + zi)
        dy = 0.5 * (yo - yi)
        dz = 0.5 * (zo - zi)

        thick_env = math.sin(math.pi * (z_norm ** 0.90))
        hx = 0.18 + 0.68 * (thick_env ** 0.62)

        for j in range(nv):
            v = 2.0 * math.pi * j / nv
            cv = math.cos(v)
            sv = math.sin(v)
            y = ym + dy * cv
            z = zm + dz * cv
            # Pure smooth elliptical tube section with gentle uniform curvature across inner eye tunnel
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
    "Eye of Infinity (2022, Lindy Lee) ultra-smooth cast-bronze sculpture at Peak Tram Central Terminus, Blender 5.2.6 LTS, 0.1 mm units.",
)
