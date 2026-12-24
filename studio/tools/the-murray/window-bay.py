"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-murray/window-bay.py -- src/landmarks/the-murray/close/window-bay.js
One window bay of The Murray, long faces, 3.38 m wide: a concrete cheek on the left runs back to an apex, and the pane
returns from there to the right-hand rib, so that every window looks north or south.
Measured together on "Murray Building 2007", "HK Central Garden Road The Murray July 2022" and "HK Central
Garden Road hotel January 2021 SS2": 20 storeys of 3.43 m, an opening of 2.33 m under a band of 1.10 m, whose
underside is a level triangle about 1.3 m deep. The ribs between the bays run through all storeys; tower.js adds them.
Local metres (Blender Z-up -> Three.js Y-up): y = 0 is the face of the bands, z = 0 the sill, which is the
top of the band below.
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

HAND = 1          # which side the cheek stands on
HALF = 1.69        # half the bay
RIB = 0.25         # half the rib
OPEN, STOREY = 2.33, 3.43
APEX, DEEP = 0.05, 1.34
DRIP = 0.035       # bevel along the lower edge of the band; it catches the light

bm = bmesh.new()


def prism(plan, z0, z1):
    plan = [(HAND * x, y) for x, y in plan]
    low, high = [[bm.verts.new((x, y, z)) for x, y in plan] for z in (z0, z1)]
    bm.faces.new(low)
    bm.faces.new(high)
    for i in range(len(plan)):
        j = (i + 1) % len(plan)
        bm.faces.new([low[i], low[j], high[j], high[i]])


left, right = -HALF + RIB, HALF - RIB
# The slanted cheek, solid back to the wall of the room.
prism([(-HALF, 0), (left, 0), (APEX, DEEP), (-HALF, DEEP)], 0, OPEN)
# The band, as deep as the recess: soffit of this storey and sill of the next. Its lower front edge is bevelled.
prism([(-HALF, 0), (HALF, 0), (HALF, 0.30), (APEX + 0.10, DEEP), (-HALF, DEEP)], OPEN + DRIP, STOREY)
prism([(-HALF, DRIP), (HALF, DRIP), (HALF, 0.30), (APEX + 0.10, DEEP), (-HALF, DEEP)], OPEN, OPEN + DRIP)
front = [bm.verts.new(q) for q in ((-HALF, 0, OPEN + DRIP), (HALF, 0, OPEN + DRIP), (HALF, DRIP, OPEN), (-HALF, DRIP, OPEN))]
bm.faces.new(front if HAND > 0 else list(reversed(front)))
# A low upstand under the pane.
a, b = (right - 0.02, 0.14), (APEX + 0.03, DEEP - 0.02)
length = math.hypot(b[0] - a[0], b[1] - a[1])
nx, ny = (b[1] - a[1]) / length * 0.2, -(b[0] - a[0]) / length * 0.2
prism([a, b, (b[0] + nx, b[1] + ny), (a[0] + nx, a[1] + ny)], 0, 0.10)

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
front_face = [f for f in bm.faces if len(f.verts) == 4 and abs(f.normal.y * f.normal.z) > 0.2]
for f in front_face:
    if f.normal.y > 0:
        f.normal_flip()
bmesh.ops.split_edges(bm, edges=bm.edges)
mesh = bpy.data.meshes.new("Bay")
bm.to_mesh(mesh)
bm.free()
write_mesh(mesh, "theMurrayWindowBay", sys.argv[sys.argv.index("--") + 1],
           "The Murray: window bay of the long faces, 0.1 mm units.")
