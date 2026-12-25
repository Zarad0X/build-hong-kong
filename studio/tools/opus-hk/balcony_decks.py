"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/opus-hk/balcony_decks.py -- src/landmarks/opus-hk/close/balcony-decks.js
Sculpted ivory-white organic curved balcony slab fascias & cantilevered angular 'boat-deck' balconies
of Opus Hong Kong (傲璇):
- All 12 storeys + roof slab across the 5 curved glass petals (Petals 1,2,3,4,6), each slab sculpted
  with Frank Gehry's signature stepped beveled architectural fascia profile (upper projecting drip lip
  + recessed lower soffit band, total depth 0.66m — matching opus05.jpg, opus16b.jpg, OPUS-9581.jpg).
- Staggered cantilevered rectangular 'boat-deck' balcony decks gliding helically around each petal from
  1/F to 12/F (matching opus07.jpg, OPUS-9581.jpg, plan_l2..plan_l12).
- Thick sculptural transfer cantilever slab & haunch at Level 2 (y=10.60m) under Petal 3 resting directly
  on the monumental cylindrical stone pier (matching opus01a.jpg & opus15a.jpg).
Exports window.opusBalconyDecks(T) in Three.js local metres.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
from export_mesh import write_mesh
import _opus_math as M

bpy.ops.wm.read_factory_settings(use_empty=True)
bm = bmesh.new()


def to_bl(tx, ty, tz):
    return Vector((tx, -tz, ty))


def add_stepped_curved_slab(petal, k, thick_mult=1.0):
    """Sweep a silky-smooth watertight thick 2-tier stepped Gehry curved slab around a petal.
    Substantial continuous creamy off-white ribbon (0.84m deep = 0.28m upper drip fascia + 0.56m recessed band)
    wrapping continuously into the stone core (matches Opus_Hong_Kong_(full_view).JPG & OPUS-9581.jpg!).
    """
    y_top = M.level_y(k)
    lip_h = 0.28 * thick_mult
    low_h = 0.56 * thick_mult
    y_lip = y_top - lip_h
    y_bot = y_lip - low_h

    n_u = 9 if petal["id"] == "south" else 12
    # Slightly extended wrap (-0.035..1.035) makes each curved balcony ribbon read continuous into the stone core!
    us = [-0.035 + 1.07 * (i / n_u) for i in range(n_u + 1)]
    outer_top = [M.petal_arc_pt(petal, u, k, 0.13) for u in us]
    outer_low = [M.petal_arc_pt(petal, u, k, -0.04) for u in us]
    inner_pts = [M.petal_arc_pt(petal, u, k, -(petal["balc_pad"] + 1.35)) for u in us]

    # 6-point stepped architectural fascia profile; skip unseen back-wall face (j=5->0) to keep n_u=14 well under 400KB!
    rings = []
    for i in range(n_u + 1):
        ix, iz = inner_pts[i]
        ox, oz = outer_top[i]
        lx, lz = outer_low[i]
        prof = [
            (ix, y_top, iz),
            (ox, y_top, oz),
            (ox, y_lip, oz),
            (lx, y_lip, lz),
            (lx, y_bot, lz),
            (ix, y_bot + 0.03, iz),
        ]
        rings.append([bm.verts.new(to_bl(*p)) for p in prof])
    for i in range(n_u):
        for j in range(5):
            bm.faces.new((rings[i][j], rings[i][j + 1], rings[i + 1][j + 1], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def add_boat_deck_prow(quad, y_top, thick_mult=1.0):
    """Build a crisp thick 2-stepped cantilevered angular 'boat-deck' balcony slab with deep recessed soffit coffer."""
    lip_h = 0.28 * thick_mult
    low_h = 0.56 * thick_mult
    y_mid = y_top - lip_h
    y_bot = y_top - (lip_h + low_h)
    y_cof = y_bot + 0.14 * thick_mult

    cx = sum(p[0] for p in quad) / 4.0
    cz = sum(p[1] for p in quad) / 4.0

    def inset_quad(q, amt):
        out = []
        for x, z in q:
            vx, vz = x - cx, z - cz
            vl = math.hypot(vx, vz) or 1.0
            out.append((x - (vx / vl) * amt, z - (vz / vl) * amt))
        return out

    q_low = inset_quad(quad, 0.14)
    q_cof = inset_quad(quad, 0.34)

    # Watertight 2-tier stepped fascia + deep underside recessed soffit border & coffer panel (matches opus05 & opus07!)
    r_top = [bm.verts.new(to_bl(x, y_top, z)) for x, z in quad]
    r_lip = [bm.verts.new(to_bl(x, y_mid, z)) for x, z in quad]
    r_step = [bm.verts.new(to_bl(x, y_mid, z)) for x, z in q_low]
    r_bot = [bm.verts.new(to_bl(x, y_bot, z)) for x, z in q_low]
    r_cof = [bm.verts.new(to_bl(x, y_cof, z)) for x, z in q_cof]
    for j in range(4):
        nj = (j + 1) % 4
        bm.faces.new((r_lip[j], r_lip[nj], r_top[nj], r_top[j]))
        bm.faces.new((r_step[j], r_step[nj], r_lip[nj], r_lip[j]))
        bm.faces.new((r_bot[j], r_bot[nj], r_step[nj], r_step[j]))
        bm.faces.new((r_cof[j], r_cof[nj], r_bot[nj], r_bot[j]))
    bm.faces.new(r_top)
    bm.faces.new(list(reversed(r_cof)))


for petal in M.PETALS:
    for k in range(petal["start_k"], M.N_STOREYS + 1):
        t_mult = 1.45 if (petal["id"] == "nw_harbour" and k == 2) else (1.05 if k == M.N_STOREYS else 1.0)
        add_stepped_curved_slab(petal, k, thick_mult=t_mult)
        if 1 <= k <= M.N_STOREYS - 1:
            q = M.petal_prow_quad(petal, k)
            if q:
                add_boat_deck_prow(q, M.level_y(k), thick_mult=1.18 if (petal["id"] == "nw_harbour" and k == 2) else 1.0)

# Sculpted curved soffit haunch under Petal 3's transfer slab over the cylindrical stone pier!
pcx, pcz = M.TRANSFER_PIER["cx"], M.TRANSFER_PIER["cz"]
y_tr_bot = M.level_y(2) - 1.15
y_tr_top = M.level_y(2) - 0.10
r_rings = []
for rr, yy in [(1.48, y_tr_bot - 0.35), (2.25, y_tr_bot + 0.15), (3.85, y_tr_top)]:
    ring = []
    for j in range(14):
        ang = 2.0 * math.pi * j / 14.0
        ring.append(bm.verts.new(to_bl(pcx + rr * math.cos(ang), yy, pcz + rr * math.sin(ang))))
    r_rings.append(ring)
for s in range(len(r_rings) - 1):
    for j in range(14):
        nj = (j + 1) % 14
        bm.faces.new((r_rings[s][j], r_rings[s][nj], r_rings[s + 1][nj], r_rings[s + 1][j]))
bm.faces.new(list(reversed(r_rings[0])))
bm.faces.new(r_rings[-1])

bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
mesh = bpy.data.meshes.new("OpusBalconyDecks")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("OpusBalconyDecks", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

split = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
split.split_angle = math.radians(52.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "opusBalconyDecks",
    out_path,
    "Original Blender 5.2.6 sculpted Opus Hong Kong stepped curved balcony slabs, staggered cantilevered boat decks & Petal 3 transfer soffit.",
)
