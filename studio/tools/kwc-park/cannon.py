"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/kwc-park/cannon.py -- src/landmarks/kwc-park/close/cannon.js
Historic 1802 Qing coastal defense iron/bronze cannon barrel (嘉慶七年古炮) flanking the Yamen entrance.
Metres, origin at trunnion center (X=left/right, Y=forward muzzle in Blender -> -Z in Three.js, Z=up).
Barrel length ~2.26 m along +Y (breech at Y=-1.04 m, muzzle at Y=+1.22 m).
Ref: Cannon in front of the Yamen building.JPG & HK KCD ... R12S 329.jpg.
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


def add_barrel_lathe(profile, segs=24):
    """Lathe along Blender +Y axis (so barrel points along -Z in Three.js; rotate Y by pi to face +Z)."""
    rings = []
    for y, r in profile:
        ring = []
        for k in range(segs):
            a = k * 2.0 * math.pi / segs
            ring.append(bm.verts.new(Vector((r * math.cos(a), y, r * math.sin(a)))))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))
    bm.faces.new(rings[0])
    bm.faces.new(list(reversed(rings[-1])))


# Authentic 1802 Qing cannon profile from cascabel button (-1.04) through 5 reinforcement rings to recessed bore (+1.22)
barrel_profile = [
    (-1.04, 0.015), (-1.02, 0.055), (-0.98, 0.072), (-0.94, 0.058), (-0.90, 0.045),  # cascabel knob
    (-0.87, 0.098), (-0.82, 0.145), (-0.76, 0.175),                                   # breech dome
    (-0.74, 0.194), (-0.70, 0.194), (-0.68, 0.174),                                   # breech astragal ring 1
    (-0.46, 0.168), (-0.44, 0.184), (-0.40, 0.184), (-0.38, 0.165),                   # reinforcement ring 2
    (-0.16, 0.159), (-0.14, 0.175), (-0.10, 0.175), (-0.08, 0.156),                   # trunnion ring 3
    (0.22, 0.148), (0.24, 0.163), (0.28, 0.163), (0.30, 0.145),                       # chase ring 4
    (0.58, 0.137), (0.60, 0.152), (0.64, 0.152), (0.66, 0.134),                       # chase ring 5
    (0.94, 0.126), (0.97, 0.138), (1.00, 0.129),                                      # muzzle neck astragal
    (1.06, 0.140), (1.13, 0.168), (1.18, 0.172), (1.21, 0.158), (1.22, 0.130),        # tulip muzzle swell
    (1.22, 0.086), (1.18, 0.072), (0.88, 0.068), (0.88, 0.010),                       # deep hollow bore
]
add_barrel_lathe(barrel_profile, segs=22)


def add_trunnion(side_sign, y_pos=-0.04, z_pos=-0.02, r0=0.056, r1=0.052, x0=0.12, x1=0.31, segs=14):
    """Projecting side trunnions resting in the heavy timber gun carriage cheeks."""
    rings = []
    for x, r in [(x0, r0), (x1 - 0.015, r1), (x1, r1 * 0.85)]:
        ring = []
        for k in range(segs):
            a = k * 2.0 * math.pi / segs
            ring.append(bm.verts.new(Vector((side_sign * x, y_pos + r * math.cos(a), z_pos + r * math.sin(a)))))
        rings.append(ring)
    for i in range(len(rings) - 1):
        r0v, r1v = rings[i], rings[i + 1]
        for j in range(segs):
            jn = (j + 1) % segs
            if side_sign > 0:
                bm.faces.new((r0v[j], r0v[jn], r1v[jn], r1v[j]))
            else:
                bm.faces.new((r0v[j], r1v[j], r1v[jn], r0v[jn]))
    cap = rings[-1]
    bm.faces.new(cap if side_sign > 0 else list(reversed(cap)))


add_trunnion(1.0)
add_trunnion(-1.0)

# Raised touch-hole vent boss on top of breech
vent_rings = []
for z, r in [(0.145, 0.040), (0.186, 0.036), (0.194, 0.026)]:
    ring = [bm.verts.new(Vector((r * math.cos(k * 2.0 * math.pi / 10), -0.60 + r * math.sin(k * 2.0 * math.pi / 10), z))) for k in range(10)]
    vent_rings.append(ring)
for i in range(len(vent_rings) - 1):
    for j in range(10):
        jn = (j + 1) % 10
        bm.faces.new((vent_rings[i][j], vent_rings[i][jn], vent_rings[i + 1][jn], vent_rings[i + 1][j]))
bm.faces.new(vent_rings[-1])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0.0) > 0.78]
if sharp:
    bmesh.ops.split_edges(bm, edges=sharp)

mesh = bpy.data.meshes.new("KwcParkCannon")
bm.to_mesh(mesh)
bm.free()

write_mesh(mesh, "kwcParkCannon", sys.argv[sys.argv.index("--") + 1],
           "Kowloon Walled City Park 1802 Qing coastal defense cannon barrel, Blender 5.2.6 LTS, 0.1 mm units.")
