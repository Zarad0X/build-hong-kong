"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/chungking/portal_sign.py -- src/landmarks/chungking/close/portal-sign.js
Sculpted 3D extruded beveled brass lettering "重 慶 大 廈 / CHUNGKING MANSIONS",
mitered metallic portal border cornice & jamb moldings, and 14 recessed soffit downlight brass bezels.
Local coords match portal_canopy.py: u along facade (+X), y up from lintel underside (+Y), d outward (+Z).
"""
from math import cos, sin, pi
from pathlib import Path
import sys
import bpy
import bmesh

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

ZH_FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/arphic/ukai.ttc",
    "/usr/share/fonts/opentype/noto/NotoSerifCJK-Black.ttc",
]
EN_FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
]


def load_font(candidates):
    for p in candidates:
        if Path(p).exists():
            return bpy.data.fonts.load(p)
    raise RuntimeError("No suitable serif font found for portal_sign.py")


zh_font = load_font(ZH_FONT_CANDIDATES)
en_font = load_font(EN_FONT_CANDIDATES)

mesh_objs = []


def add_text_row(text, font, size, u_center, y_base, d_face, extrude, space_char=1.0, res_u=1, offset=0.0):
    """Create 3D extruded beveled text in architectural (u, y, d) -> Blender (u, -d, y)."""
    curve = bpy.data.curves.new(name=f"txt_{text[:4]}", type="FONT")
    curve.body = text
    curve.font = font
    curve.size = size
    curve.space_character = space_char
    curve.align_x = "CENTER"
    curve.align_y = "BOTTOM"
    curve.offset = offset
    curve.extrude = extrude
    curve.bevel_depth = 0.008
    curve.bevel_resolution = 0
    curve.resolution_u = res_u

    obj = bpy.data.objects.new(curve.name, curve)
    bpy.context.collection.objects.link(obj)
    # Font lies in Blender XY plane facing +Z. Rotate +90 deg around X so it stands vertically
    # facing -Y_Blender (= +Z_Three = +d outward!).
    obj.rotation_euler = (pi / 2.0, 0.0, 0.0)
    obj.location = (u_center, -(d_face + extrude), y_base)
    bpy.context.view_layer.update()

    # Convert to evaluated mesh with baked world transform
    deps = bpy.context.evaluated_depsgraph_get()
    eval_obj = obj.evaluated_get(deps)
    me = bpy.data.meshes.new_from_object(eval_obj)
    me.transform(obj.matrix_world)
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(curve, do_unlink=True)

    mobj = bpy.data.objects.new(f"mesh_{text[:4]}", me)
    bpy.context.collection.objects.link(mobj)
    mesh_objs.append(mobj)


# 1. Iconic two-line 3D brass signage mounted on front granite fascia (d = 1.595)
# Matches 09_may2021_sign.jpg proportions:
#   Top line: "重 慶 大 廈" in bold Kai calligraphy spanning ~5.1 m wide, ~0.85 m tall (y = 0.88..1.74)
#   Bottom line: "CHUNGKING MANSIONS" in bold Roman serif capitals spanning ~5.8 m wide, ~0.40 m tall (y = 0.29..0.69)
add_text_row("重 慶 大 廈", zh_font, size=1.00, u_center=0.0, y_base=0.92, d_face=1.595, extrude=0.045, space_char=1.08, res_u=1, offset=0.012)
add_text_row("CHUNGKING MANSIONS", en_font, size=0.58, u_center=0.0, y_base=0.29, d_face=1.595, extrude=0.036, space_char=1.10, res_u=1, offset=0.0)

# 2. Build beveled brass perimeter border moldings, jamb trim bars, and 14 soffit downlight bezel rings
bm = bmesh.new()


def add_box(u0, y0, d0, w, h, dep):
    """Add axis-aligned box in arch coords (u, y, d) -> Blender (u, -d, y)."""
    hw, hh, hd = w / 2.0, h / 2.0, dep / 2.0
    pts = [
        (u0 - hw, -(d0 - hd), y0 - hh),
        (u0 + hw, -(d0 - hd), y0 - hh),
        (u0 + hw, -(d0 - hd), y0 + hh),
        (u0 - hw, -(d0 - hd), y0 + hh),
        (u0 - hw, -(d0 + hd), y0 - hh),
        (u0 + hw, -(d0 + hd), y0 - hh),
        (u0 + hw, -(d0 + hd), y0 + hh),
        (u0 - hw, -(d0 + hd), y0 + hh),
    ]
    vs = [bm.verts.new(p) for p in pts]
    for f in (
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7),
    ):
        bm.faces.new([vs[i] for i in f])


# Mitered stepped brass cornice & lower lip band wrapping front & side edges of the canopy hood
add_box(0.0, 1.94, 0.82, 6.96, 0.09, 1.66)   # top crown brass trim
add_box(0.0, 1.88, 1.60, 6.90, 0.05, 0.07)   # front upper stepped fillet
add_box(0.0, 0.04, 0.82, 6.96, 0.09, 1.66)   # bottom prominent brass lip bar (very prominent in 09_may2021_sign.jpg!)
add_box(0.0, 0.11, 1.60, 6.90, 0.045, 0.07)  # front lower stepped fillet
for s in (-1.0, 1.0):
    add_box(s * 3.45, 0.99, 1.56, 0.08, 1.86, 0.14)    # front outer vertical brass border
    # Vertical brass reveal trim strips framing the open entrance jambs (visible in 09_may2021_sign.jpg!)
    add_box(s * 2.91, -1.85, 0.44, 0.06, 3.70, 0.88)
    add_box(s * 3.45, -1.85, 0.82, 0.05, 3.70, 0.09)
# Horizontal brass lintel trim bar above entrance opening
add_box(0.0, -0.02, 0.56, 5.92, 0.055, 0.07)

# 14 sculpted circular brass downlight bezel rings (2 rows x 7 across soffit underside!)
segs = 14
for row_d in (0.48, 1.08):
    for j in range(7):
        u_pos = -2.70 + j * 0.90
        r_out, r_in = 0.082, 0.052
        y_top, y_bot = 0.10, 0.068
        rings = []
        for i in range(segs):
            ang = 2.0 * pi * i / segs
            ca, sa = cos(ang), sin(ang)
            v0 = bm.verts.new((u_pos + r_out * ca, -(row_d + r_out * sa), y_top))
            v1 = bm.verts.new((u_pos + r_out * ca, -(row_d + r_out * sa), y_bot))
            v2 = bm.verts.new((u_pos + r_in * ca, -(row_d + r_in * sa), y_bot))
            v3 = bm.verts.new((u_pos + r_in * ca, -(row_d + r_in * sa), y_top))
            rings.append((v0, v1, v2, v3))
        for i in range(segs):
            a = rings[i - 1]
            c = rings[i]
            for k in range(4):
                kn = (k + 1) % 4
                bm.faces.new([a[k], a[kn], c[kn], c[k]])

# Merge text meshes into bmesh
for mobj in mesh_objs:
    bm.from_mesh(mobj.data)
    bpy.data.objects.remove(mobj, do_unlink=True)

bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-4)
bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

final_mesh = bpy.data.meshes.new("ChungkingPortalSign")
bm.to_mesh(final_mesh)
bm.free()

obj = bpy.data.objects.new("ChungkingPortalSign", final_mesh)
bpy.context.collection.objects.link(obj)
es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
es.use_edge_angle = True
es.split_angle = 0.58

deps = bpy.context.evaluated_depsgraph_get()
eval_obj = obj.evaluated_get(deps)
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    eval_obj.data,
    "ckPortalSign",
    out_path,
    "Chungking Mansions. Generated from studio/tools/chungking/portal_sign.py",
)
