"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/peak-tram/eye-of-infinity.py -- src/landmarks/peak-tram/close/eye-of-infinity.js
Sculpt 'Eye of Infinity' (2022) by Lindy Lee at Peak Tram Central Terminus (33 Garden Road).
10.0 m tall cast-bronze elongated ovoid torus with central vertical almond/eye void.
Metres, origin at pool plinth contact point (Z=0); Blender X=depth(thickness), Y=broad face width, Z=Up.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def sgn_pow(val, p):
    return math.copysign(abs(val) ** p, val)


def build_eye_of_infinity():
    # Genus-1 elongated ovoid monolith matching official 10 m height and Wikimedia photos
    # (Peak_Tram_Central_Terminus_27-08-2022(2).jpg & Peak_Tram_Central_Terminus_202610.jpg).
    nu = 64  # loop around vertical silhouette (0=top apex, pi/2=right flank, pi=bottom foot)
    nv = 28  # tube cross-section (0=outer rim, pi=inner eye aperture, +-pi/2=front/back cheeks)

    verts = []
    faces = []

    for i in range(nu):
        u = 2.0 * math.pi * i / nu
        cu = math.cos(u)
        su = math.sin(u)

        # Outer vertical almond/ovoid contour:
        # Height Z in [0.00, 10.00]; widest around Z ~ 4.4 m (slightly below mid-height),
        # sleek rounded top crest, delicate tapering bottom foot meeting the dark granite plinth.
        zo = 5.00 + 5.00 * cu - 0.34 * (su * su)
        # Taper cleanly at top & bottom while fuller in lower-mid belly
        belly = 1.0 - 0.14 * cu - 0.08 * (cu * cu)
        yo = 1.78 * su * belly

        # Inner central vertical Eye/Seed void:
        # Height Z in [2.95, 6.25] (~3.30 m tall aperture), width ~0.94 m (almond profile).
        zi = 4.60 + 1.64 * cu
        yi = 0.47 * sgn_pow(su, 1.08)

        ym = 0.5 * (yo + yi)
        zm = 0.5 * (zo + zi)
        dy = 0.5 * (yo - yi)
        dz = 0.5 * (zo - zi)

        # Thickness perpendicular to the broad face (X_blender):
        # Photos (202610.jpg) show ~1.58 m thick at mid-belly, tapering smoothly to ~0.46 m near crown
        # and ~0.34 m at delicate bottom contact foot.
        z_norm = max(0.0, min(1.0, zo / 10.0))
        # Asymmetric smooth profile peaking near z_norm = 0.44
        thick_env = math.sin(math.pi * (z_norm ** 0.86))
        hx = 0.19 + 0.61 * (thick_env ** 0.72)

        for j in range(nv):
            v = 2.0 * math.pi * j / nv
            cv = math.cos(v)
            sv = math.sin(v)
            # Subtle taut superelliptic section for crisp sculpted bronze massing
            rc = sgn_pow(cv, 0.94)
            rs = sgn_pow(sv, 0.94)

            y = ym + dy * rc
            z = zm + dz * rc
            # Slightly flatter sculpted cheeks near the inner eye lip transitioning cleanly through the tunnel
            cheek_pinch = 0.84 + 0.16 * (1.0 - 0.35 * (1.0 - cv))
            x = hx * rs * cheek_pinch

            # Seat base cleanly flush at Z = 0.00 so bottom tip rests firmly on pool plinth
            if z < 0.04:
                z = 0.0
                x *= 0.85
                y *= 0.85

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
    "Eye of Infinity (2022, Lindy Lee) cast-bronze sculpture at Peak Tram Central Terminus, Blender 5.2.6 LTS, 0.1 mm units.",
)
