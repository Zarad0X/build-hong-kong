import sys
sys.dont_write_bytecode = True

"""Shared deterministic DTM reader and rock-sculpting helpers for Lion Rock Blender recipes."""
import base64
import math
import re
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DTM_FILE = ROOT / "src" / "landmarks" / "lion-rock" / "close" / "dtm-5m.js"
TOOLS_DIR = ROOT / "studio" / "tools"
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))
from export_mesh import write_mesh  # noqa: E402


def load_dtm():
    src = DTM_FILE.read_text(encoding="utf8")
    x0 = int(re.search(r"\bx:\s*(-?\d+)", src).group(1))
    z0 = int(re.search(r"\bz:\s*(-?\d+)", src).group(1))
    step = int(re.search(r"\bstep:\s*(\d+)", src).group(1))
    width = int(re.search(r"\bwidth:\s*(\d+)", src).group(1))
    rows = int(re.search(r"\brows:\s*(\d+)", src).group(1))
    block = src.split("heights:", 1)[1].split("bareSouth:", 1)[0]
    b64 = "".join(re.findall(r'"([A-Za-z0-9+/=]+)"', block))
    vals = struct.unpack(f"<{width * rows}h", base64.b64decode(b64))

    def y_at(x, z):
        fx = (x - x0) / step
        fz = (z - z0) / step
        i = max(0, min(width - 2, int(math.floor(fx))))
        j = max(0, min(rows - 2, int(math.floor(fz))))
        u = max(0.0, min(1.0, fx - i))
        v = max(0.0, min(1.0, fz - j))
        k = j * width + i
        a = vals[k] * (1.0 - u) + vals[k + 1] * u
        b = vals[k + width] * (1.0 - u) + vals[k + width + 1] * u
        return (a * (1.0 - v) + b * v) * 0.1

    return y_at


def to_blender(tx, ty, tz):
    """Map Three.js (X, Y-up, Z-south) -> Blender (X, Y-north=-Z, Z-up=Y)."""
    return (tx, -tz, ty)


def smoothstep(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0)))
    return t * t * (3.0 - 2.0 * t)


def fbm3(x, y, z, seed=0):
    """Deterministic trigonometric fractal noise for granite fracture and stratification."""
    s = seed * 1.371
    v = 0.0
    amp = 0.52
    freq = 1.0
    for o in range(4):
        p = s + o * 2.13
        v += amp * (
            math.sin(x * freq * 0.83 + z * freq * 0.37 + p)
            * math.cos(y * freq * 0.71 - x * freq * 0.29 + p * 0.7)
            + 0.45 * math.sin((x - z) * freq * 1.19 + y * freq * 0.61 - p * 1.3)
        )
        freq *= 1.93
        amp *= 0.49
    return v


def fracture_block(bm, bmesh_mod, center_t, radii_t, yaw=0.0, pitch=0.0, roll=0.0,
                   subdiv=2, seed=1, cleave=0.26, flat_top=0.0, overhang_x=0.0):
    """Create one faceted Kowloon Granite fracture block in Three.js coords inside bm."""
    from mathutils import Euler, Vector

    res = bmesh_mod.ops.create_icosphere(bm, subdivisions=subdiv, radius=1.0)
    verts = res["verts"]
    rot = Euler((pitch, yaw, roll), "YXZ").to_matrix()
    cx, cy, cz = center_t
    rx, ry, rz = radii_t

    # Deterministic cleavage plane normals (jointing directions typical of Kowloon Granite)
    planes = [
        (Vector((0.88, 0.24, 0.41)).normalized(), 0.74 + 0.12 * math.sin(seed * 1.7)),
        (Vector((-0.82, 0.31, 0.48)).normalized(), 0.76 + 0.10 * math.cos(seed * 2.3)),
        (Vector((0.18, 0.36, 0.91)).normalized(), 0.72 + 0.12 * math.sin(seed * 3.1)),
        (Vector((-0.24, 0.28, -0.93)).normalized(), 0.78 + 0.10 * math.cos(seed * 4.7)),
        (Vector((0.12, 0.96, 0.22)).normalized(), 0.76 - flat_top * 0.22),
    ]

    for v in verts:
        p = v.co.copy()
        # Stepped vertical granite jointing & horizontal strata displacement
        n = fbm3(p.x * 2.1, p.y * 2.5, p.z * 2.1, seed)
        # Quantized vertical joint ribs
        rib = 0.08 * math.sin(p.x * 7.5 + seed * 1.9) + 0.06 * math.sin(p.y * 9.0 + seed * 0.7)
        p *= 1.0 + cleave * n + rib

        # Planarize along cleavage planes for crisp angular granite blocks
        for pn, d in planes:
            proj = p.dot(pn)
            if proj > d:
                p -= pn * ((proj - d) * 0.78)

        # Optional overhanging prow (e.g. Lion Head snout jutting -X at upper half!)
        if overhang_x != 0.0:
            upper = smoothstep(-0.25, 0.55, p.y)
            snout_band = 1.0 - smoothstep(0.55, 0.95, p.y)
            p.x += overhang_x * upper * (0.45 + 0.55 * snout_band)
            # Undercut chin beneath snout
            if p.y < -0.1 and p.x < 0.0:
                p.x -= overhang_x * 0.35 * smoothstep(-0.1, -0.75, p.y)

        # Scale into Three.js local metres, rotate, then place at center_t
        q = Vector((p.x * rx, p.y * ry, p.z * rz))
        q = rot @ q
        tx, ty, tz = cx + q.x, cy + q.y, cz + q.z
        v.co = Vector(to_blender(tx, ty, tz))

    return verts


def _uv_cone_and_margin(face):
    """Map a Blender face normal to its Three.js box-UV octant cone and boundary margin."""
    # Blender (bx, by, bz) -> Three.js (bx, bz, -by)
    nx, ny, nz = face.normal.x, face.normal.z, -face.normal.y
    ax, ay, az = abs(nx), abs(ny), abs(nz)
    if ay >= ax and ay >= az:
        cone = 0 if ny >= 0.0 else 1
        margin = ay - max(ax, az)
    elif ax >= az:
        cone = 2 if nx >= 0.0 else 3
        margin = ax - max(ay, az)
    else:
        cone = 4 if nz >= 0.0 else 5
        margin = az - max(ax, ay)
    return cone, margin


def finalize_and_export(bpy_mod, bm, bmesh_mod, name, factory, output, comment,
                        split_angle_deg=36.0, decimate_ratio=None, split_uv_cones=False):
    """Recalculate normals, apply optional UV-cone/edge split & decimate, and write Three.js factory."""
    bmesh_mod.ops.recalc_face_normals(bm, faces=bm.faces)
    if split_uv_cones:
        bm.normal_update()
        seam_edges = []
        for e in bm.edges:
            if len(e.link_faces) == 2:
                c0, m0 = _uv_cone_and_margin(e.link_faces[0])
                c1, m1 = _uv_cone_and_margin(e.link_faces[1])
                if c0 != c1 or m0 < 0.035 or m1 < 0.035:
                    seam_edges.append(e)
        if seam_edges:
            bmesh_mod.ops.split_edges(bm, edges=seam_edges)
    mesh = bpy_mod.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy_mod.data.objects.new(name, mesh)
    bpy_mod.context.collection.objects.link(obj)

    if decimate_ratio is not None and decimate_ratio < 0.999:
        dec = obj.modifiers.new("Decimate", "DECIMATE")
        dec.ratio = decimate_ratio

    if split_angle_deg is not None:
        es = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
        es.use_edge_angle = True
        es.split_angle = math.radians(split_angle_deg)
        es.use_edge_sharp = False

    deps = bpy_mod.context.evaluated_depsgraph_get()
    eval_obj = obj.evaluated_get(deps)
    eval_mesh = eval_obj.to_mesh()
    write_mesh(eval_mesh, factory, output, comment)
    eval_obj.to_mesh_clear()
