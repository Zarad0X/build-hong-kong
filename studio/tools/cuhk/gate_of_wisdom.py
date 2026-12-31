"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/cuhk/gate_of_wisdom.py -- src/landmarks/cuhk/close/gate-of-wisdom.js

Sculpt Ju Ming's bronze "Gate of Wisdom" (仲門, 1986; unveiled Dec 1987; renamed 2006/2007)
at CUHK University Forum, calibrated directly to CUHK_GateOfWisdom.JPG (2008),
CUHK_仲門.jpg (2008), CUHK_UniversityLibrary.JPG (2008), and CUHK_Gate01.jpg (2006).
Local metres, origin at granite podium center:
  Blender +X -> Three.js +X (East, along University Mall)
  Blender +Y -> Three.js -Z (North; right side when looking West toward Library, left when looking East)
  Blender +Z -> Three.js +Y (Up)
Walkthrough arch opens along +-X (clear width ~2.45 m, height ~2.55..3.15 m rising toward south slit)
between two razor-sharp chiseled Taiji bronze monoliths with crisp angular canted shoulder block
on the North prow (+Y) and deep carved lower hollow on the South monolith (-Y).
"""
import sys
sys.dont_write_bytecode = True
import bpy
import bmesh
import math
from mathutils import Vector
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_loft(bm, sections, close_ends=True):
    """Create a closed crisp faceted prism loft through a sequence of quad/poly rings."""
    rings = []
    for ring_pts in sections:
        rings.append([bm.verts.new(Vector(p)) for p in ring_pts])
    n = len(rings[0])
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(n):
            jn = (j + 1) % n
            bm.faces.new((r0[j], r0[jn], r1[jn], r1[j]))
    if close_ends:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])


def ring_rect(cx, cy, cz, hx, hy, skew_x=0.0, skew_y=0.0, bevel=0.03):
    """Razor-sharp chamfered 8-vert cross-section in XY at height cz."""
    b = min(bevel, hx * 0.35, hy * 0.35)
    pts = [
        (-hx + b, -hy), (hx - b, -hy),
        (hx, -hy + b), (hx, hy - b),
        (hx - b, hy), (-hx + b, hy),
        (-hx, hy - b), (-hx, -hy + b),
    ]
    return [(cx + x + skew_x * (y / max(hy, 0.1)), cy + y + skew_y * (x / max(hx, 0.1)), cz) for x, y in pts]


def ring_yz(cx, cy, cz, hx, hz, tilt=0.0, bevel=0.03):
    """Razor-sharp chamfered 8-vert cross-section in XZ along Y axis."""
    b = min(bevel, hx * 0.35, hz * 0.35)
    pts = [
        (-hx + b, -hz), (hx - b, -hz),
        (hx, -hz + b), (hx, hz - b),
        (hx - b, hz), (-hx + b, hz),
        (-hx, hz - b), (-hx, -hz + b),
    ]
    return [(cx + x, cy + tilt * (z / max(hz, 0.1)), cz + z) for x, z in pts]


def add_canted_block(bm, center, half_sizes, rot_x_deg, rot_y_deg=0.0, rot_z_deg=0.0):
    """Add a sharp Ju Ming chiseled oblique cuboid block (e.g., the iconic tilted North prow cube!)."""
    hx, hy, hz = half_sizes
    cx, cy, cz = center
    rx, ry, rz = map(math.radians, (rot_x_deg, rot_y_deg, rot_z_deg))
    cx0, sx0 = math.cos(rx), math.sin(rx)
    cy0, sy0 = math.cos(ry), math.sin(ry)
    cz0, sz0 = math.cos(rz), math.sin(rz)

    def xform(x, y, z):
        # Rotate X -> Y -> Z
        y1, z1 = y * cx0 - z * sx0, y * sx0 + z * cx0
        x2, z2 = x * cy0 + z1 * sy0, -x * sy0 + z1 * cy0
        x3, y3 = x2 * cz0 - y1 * sz0, x2 * sz0 + y1 * cz0
        return (cx + x3, cy + y3, cz + z2)

    corners = [
        (-hx, -hy, -hz), (hx, -hy, -hz), (hx, hy, -hz), (-hx, hy, -hz),
        (-hx, -hy, hz), (hx, -hy, hz), (hx, hy, hz), (-hx, hy, hz),
    ]
    vs = [bm.verts.new(Vector(xform(*p))) for p in corners]
    faces = [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (2, 3, 7, 6),
        (1, 2, 6, 5), (3, 0, 4, 7),
    ]
    for f in faces:
        bm.faces.new([vs[i] for i in f])


def chisel_displace(bm, seed_offset=0.0):
    """Deterministic sharp stepped Ju Ming chisel-cut planes & bold linear woodblock grooves."""
    for v in bm.verts:
        x, y, z = v.co.x, v.co.y, v.co.z
        if z < 0.03:
            v.co.z = 0.0
            continue
        # Keep the iconic narrow vertical sky-slit razor sharp
        if -1.18 < y < -0.84 and z > 2.40:
            continue
        # Sharp stepped plane facets (quantized aggressively so planes stay flat & angular, never mushy clay!)
        if z > 2.45 and -1.6 < y < 2.2:
            grain = math.sin(y * 19.0 + z * 1.8 + seed_offset) * 0.028
            step_cut = math.cos(y * 6.5 - z * 5.2) * 0.034
            v.co.x += (round((grain + step_cut) * 10.0) / 10.0) * 0.90
            v.co.z += (round(math.sin(y * 9.0 + x * 4.0) * 8.0) / 8.0) * 0.022
        else:
            grain = math.sin(z * 17.5 + y * 1.5 + seed_offset) * 0.026
            step_cut = math.cos(z * 5.2 + y * 6.0 - x * 3.8) * 0.034
            v.co.x += (round((grain + step_cut) * 10.0) / 10.0) * 0.88
            v.co.y += (round(step_cut * 8.0) / 8.0) * 0.36


bm = bmesh.new()

# -------------------------------------------------------------------------
# 1. NORTH MONOLITH (+Y side: left in 25.jpg GateOfWisdom, right in 24.jpg/26.jpg)
#    Massive grounded block, sharp cantilevered rocky hip ledge, BOLD tilted rhomboid
#    prow block jutting out to Y = +3.95 / Z = 4.18 (clearly seen in 24.jpg, 25.jpg, 26.jpg!),
#    and long crisp rising lintel beam reaching the razor-sharp slit at Y = -0.92.
# -------------------------------------------------------------------------
north_pillar = [
    ring_rect(0.00, 1.98, 0.00, 0.72, 0.78, skew_x=0.05, bevel=0.025),
    ring_rect(0.02, 1.98, 0.82, 0.70, 0.76, skew_x=-0.04, bevel=0.025),
    ring_rect(0.04, 2.02, 1.55, 0.74, 0.78, skew_x=0.05, bevel=0.03),
    ring_rect(0.00, 2.12, 2.15, 0.82, 0.88, skew_x=-0.05, bevel=0.03),
    ring_rect(-0.04, 2.16, 2.60, 0.80, 0.88, skew_x=0.03, bevel=0.03),
]
add_loft(bm, north_pillar)

# Bold angular overhanging rocky horizontal hip slab on outer north flank (25.jpg left / 26.jpg right!)
north_ledge = [
    ring_yz(0.04, 1.80, 2.10, 0.78, 0.36, tilt=0.10, bevel=0.025),
    ring_yz(0.10, 2.55, 2.22, 0.86, 0.44, tilt=-0.08, bevel=0.025),
    ring_yz(0.08, 3.22, 2.40, 0.76, 0.38, tilt=0.12, bevel=0.025),
    ring_yz(0.02, 3.62, 2.52, 0.46, 0.24, tilt=0.05, bevel=0.02),
]
add_loft(bm, north_ledge)

# Robust chamfered Taiji prow shoulder block (+Y, 24.jpg/25.jpg/26.jpg — natural truncated chisel angle, NOT a sharp needle spike!)
add_canted_block(bm, center=(-0.02, 2.92, 3.16), half_sizes=(0.74, 0.62, 0.56), rot_x_deg=24.0, rot_y_deg=-5.0, rot_z_deg=3.0)
add_canted_block(bm, center=(0.04, 2.48, 3.08), half_sizes=(0.76, 0.64, 0.62), rot_x_deg=10.0, rot_y_deg=3.0, rot_z_deg=-2.0)

# Sweeping crisp upward-sloping Taiji Lintel Beam (Y = +2.20 -> -0.92; clean underside rising 2.46 -> 3.00)
north_lintel = [
    ring_yz(-0.02, 2.22, 2.98, 0.76, 0.66, tilt=0.06, bevel=0.025),
    ring_yz(0.01, 1.48, 3.12, 0.72, 0.64, tilt=-0.06, bevel=0.025),
    ring_yz(0.03, 0.74, 3.26, 0.68, 0.62, tilt=0.05, bevel=0.025),
    ring_yz(0.01, 0.02, 3.40, 0.64, 0.60, tilt=-0.04, bevel=0.025),
    ring_yz(-0.01, -0.52, 3.52, 0.62, 0.62, tilt=0.02, bevel=0.02),
    ring_yz(-0.01, -0.92, 3.60, 0.60, 0.64, tilt=0.0, bevel=0.015),
]
add_loft(bm, north_lintel)

# Angular stepped Taiji diagonal haunch wedge at north arch spring
north_haunch = [
    ring_yz(0.02, 1.66, 2.50, 0.70, 0.40, bevel=0.025),
    ring_yz(0.05, 1.15, 2.70, 0.62, 0.32, bevel=0.025),
    ring_yz(0.02, 0.50, 2.94, 0.48, 0.22, bevel=0.02),
]
add_loft(bm, north_haunch)

# -------------------------------------------------------------------------
# 2. SOUTH MONOLITH (-Y side: right in 25.jpg, left in 24.jpg/26.jpg)
#    Carved lower monolith with crisp deep angular shadow hollow, dramatic sharp
#    stepped Taiji elbow block jutting outward to Y = -2.85 and rising to Z = 4.22,
#    reaching back to the razor-sharp vertical sky-slit at Y = -1.06 (0.14 m gap).
# -------------------------------------------------------------------------
south_pillar_inner = [
    ring_rect(0.04, -1.62, 0.00, 0.66, 0.40, skew_x=-0.05, bevel=0.02),
    ring_rect(0.06, -1.60, 0.75, 0.64, 0.40, skew_x=0.04, bevel=0.025),
    ring_rect(0.06, -1.64, 1.50, 0.66, 0.44, skew_x=-0.04, bevel=0.025),
    ring_rect(0.02, -1.78, 2.20, 0.64, 0.54, skew_x=0.03, bevel=0.025),
    ring_rect(0.00, -1.86, 2.56, 0.58, 0.50, skew_x=-0.02, bevel=0.025),
]
add_loft(bm, south_pillar_inner)

# Crisp chiseled ribs framing the deep lower shadow hollow on South monolith
south_flank_west = [
    ring_rect(-0.34, -2.26, 0.00, 0.34, 0.44, bevel=0.02),
    ring_rect(-0.32, -2.40, 0.90, 0.36, 0.50, bevel=0.025),
    ring_rect(-0.24, -2.36, 1.66, 0.40, 0.48, bevel=0.025),
    ring_rect(-0.10, -2.06, 2.28, 0.42, 0.38, bevel=0.025),
]
add_loft(bm, south_flank_west)

south_flank_outer = [
    ring_rect(0.24, -2.32, 0.00, 0.32, 0.24, bevel=0.02),
    ring_rect(0.26, -2.46, 0.88, 0.30, 0.22, bevel=0.02),
    ring_rect(0.18, -2.38, 1.68, 0.34, 0.26, bevel=0.025),
    ring_rect(0.06, -2.06, 2.26, 0.38, 0.34, bevel=0.025),
]
add_loft(bm, south_flank_outer)

# Sharp angular folded Taiji elbow & protruding oblique shoulder cube (-Y side, 26.jpg left!)
south_elbow = [
    ring_rect(0.00, -1.96, 2.20, 0.62, 0.54, bevel=0.025),
    ring_rect(0.03, -2.52, 2.70, 0.68, 0.62, skew_y=-0.08, bevel=0.025),
    ring_rect(0.01, -2.68, 3.28, 0.70, 0.64, skew_y=0.06, bevel=0.025),
    ring_rect(-0.02, -2.46, 3.84, 0.66, 0.60, bevel=0.025),
    ring_rect(-0.02, -2.04, 4.22, 0.60, 0.48, bevel=0.02),
]
add_loft(bm, south_elbow)
add_canted_block(bm, center=(0.02, -2.42, 2.74), half_sizes=(0.64, 0.52, 0.48), rot_x_deg=-28.0, rot_y_deg=6.0)

# South Upper Arch Arm reaching north to the razor-sharp vertical slit at Y = -1.06
south_arm = [
    ring_yz(-0.02, -2.32, 3.62, 0.64, 0.58, tilt=0.06, bevel=0.025),
    ring_yz(-0.01, -1.66, 3.62, 0.62, 0.62, tilt=-0.03, bevel=0.02),
    ring_yz(-0.01, -1.06, 3.60, 0.60, 0.64, tilt=0.0, bevel=0.015),
]
add_loft(bm, south_arm)

# Recessed bronze tie-pin bridging the narrow sky-slit near top
tie_pin = [
    ring_yz(0.0, -1.08, 3.86, 0.055, 0.075, bevel=0.01),
    ring_yz(0.0, -0.90, 3.86, 0.055, 0.075, bevel=0.01),
]
add_loft(bm, tie_pin)

# Subdivide once for fine sharp chiseled facets, displace with stepped planes
bmesh.ops.subdivide_edges(bm, edges=list(bm.edges), cuts=1, use_grid_fill=True)
chisel_displace(bm, seed_offset=1.73)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

mesh = bpy.data.meshes.new("GateOfWisdom")
bm.to_mesh(mesh)
bm.free()

obj = bpy.data.objects.new("GateOfWisdom", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Crisp 22-degree hard edge split so every Ju Ming chisel plane catches bright directional light!
split = obj.modifiers.new("ChiselSplit", "EDGE_SPLIT")
split.split_angle = math.radians(22.0)
bpy.ops.object.modifier_apply(modifier=split.name)

out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    obj.data,
    "makeCuhkGateOfWisdom",
    out_path,
    "Ju Ming Gate of Wisdom (仲門, 1986/1987) razor-sharp chiseled twin bronze Taiji arch, Blender 5.2, 0.1 mm units.",
    stable=True,
)
