import sys
sys.dont_write_bytecode = True

"""Shared deterministic DTM reader and cohesive Kowloon Granite sculpting helpers for Lion Rock."""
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


def dtm_gradient(y_dtm, x, z, h=5.0):
    """Return local DTM slope partial derivatives (dy/dx, dy/dz)."""
    gx = (y_dtm(x + h, z) - y_dtm(x - h, z)) / (2.0 * h)
    gz = (y_dtm(x, z + h) - y_dtm(x, z - h)) / (2.0 * h)
    return gx, gz


def to_blender(tx, ty, tz):
    """Map Three.js (X, Y-up, Z-south) -> Blender (X, Y-north=-Z, Z-up=Y)."""
    return (tx, -tz, ty)


def smoothstep(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0)))
    return t * t * (3.0 - 2.0 * t)


def fbm3(x, y, z, seed=0):
    """Deterministic multi-octave 3D fractal noise for natural weathered granite relief."""
    s = seed * 1.371
    v = 0.0
    amp = 0.50
    freq = 1.0
    for o in range(4):
        p = s + o * 2.13
        v += amp * (
            math.sin(x * freq * 0.83 + z * freq * 0.37 + p)
            * math.cos(y * freq * 0.71 - x * freq * 0.29 + p * 0.7)
            + 0.46 * math.sin((x - z) * freq * 1.19 + y * freq * 0.61 - p * 1.3)
        )
        freq *= 1.97
        amp *= 0.48
    return v


def ridged3(x, y, z, seed=0):
    """Soft-ridged granite crevice noise producing rounded-edge joint clefts without razor spikes."""
    s = seed * 1.73
    v = 0.0
    amp = 0.52
    freq = 1.0
    for o in range(3):
        p = s + o * 2.41
        n = math.sin(x * freq * 1.13 + z * freq * 0.57 + p) * math.cos(
            y * freq * 0.89 - z * freq * 0.43 + p * 0.6
        )
        r = 1.0 - abs(n)
        v += amp * (r * r - 0.52)
        freq *= 2.07
        amp *= 0.46
    return v


def fracture_block(bm, bmesh_mod, center_t, radii_t, yaw=0.0, pitch=0.0, roll=0.0,
                   subdiv=3, seed=1, cleave=0.20, flat_top=0.10, overhang_x=0.0,
                   flare_base=0.0):
    """Create one organically weathered, rounded-faceted Hong Kong Kowloon Granite boulder/crag.

    Round 3 upgrade: softer planar bevels & organic weathered shoulders so boulders read as
    spheroidally weathered Hong Kong granite tors (refs/30.jpg, 02.jpg, 01.jpg, 24.jpg) rather
    than flat-cut tabletops or sharp low-poly pyramids.
    """
    from mathutils import Euler, Vector

    res = bmesh_mod.ops.create_icosphere(bm, subdivisions=subdiv, radius=1.0)
    verts = res["verts"]
    rot = Euler((pitch, yaw, roll), "YXZ").to_matrix()
    cx, cy, cz = center_t
    rx, ry, rz = radii_t

    planes = [
        (Vector((0.90, 0.22, 0.38)).normalized(), 0.80 + 0.08 * math.sin(seed * 1.7)),
        (Vector((-0.88, 0.24, 0.40)).normalized(), 0.81 + 0.08 * math.cos(seed * 2.3)),
        (Vector((0.18, 0.26, 0.94)).normalized(), 0.80 + 0.08 * math.sin(seed * 3.1)),
        (Vector((-0.20, 0.22, -0.94)).normalized(), 0.82 + 0.08 * math.cos(seed * 4.7)),
        (Vector((0.06, 0.99, 0.12)).normalized(), 0.88 - flat_top * 0.16),
    ]

    for v in verts:
        p = v.co.copy()
        n = fbm3(p.x * 2.1, p.y * 2.4, p.z * 2.1, seed)
        rg = ridged3(p.x * 2.9, p.y * 3.1, p.z * 2.9, seed + 31)
        v_rib = 0.065 * math.sin(p.x * 6.8 + p.z * 3.2 + seed * 1.9)
        h_step = 0.050 * math.sin(p.y * 7.4 + p.x * 1.6 + seed * 0.7)
        p *= 1.0 + cleave * (0.68 * n + 0.42 * rg) + v_rib + h_step

        # Soft spheroidal weathering along joint planes (0.52 blend keeps curved granite edges!)
        for pn, d in planes:
            proj = p.dot(pn)
            if proj > d:
                excess = proj - d
                p -= pn * (excess * 0.56)

        if overhang_x != 0.0:
            upper = smoothstep(-0.24, 0.34, p.y)
            cap_round = 1.0 - 0.36 * smoothstep(0.50, 0.96, p.y)
            p.x += overhang_x * upper * cap_round
            if p.y < -0.18 and p.x < 0.05:
                p.x -= overhang_x * 0.46 * smoothstep(-0.18, -0.76, p.y)

        if flare_base > 0.0 and p.y < 0.0:
            fl = 1.0 + flare_base * smoothstep(0.0, -0.95, p.y)
            p.x *= fl
            p.z *= fl

        q = Vector((p.x * rx, p.y * ry, p.z * rz))
        q = rot @ q
        tx, ty, tz = cx + q.x, cy + q.y, cz + q.z
        v.co = Vector(to_blender(tx, ty, tz))

    return verts


def sculpted_cliff_curtain(bm, y_dtm, ox, oy, oz, x_pts, z_top_pts, z_span_pts,
                           nu=36, nv=14, seed=500, out_lift=1.8):
    """Build ONE seamless, terrain-hugging sculpted granite cliff escarpment sheet.

    Eliminates floating stuck-on polygonal rock blobs on steep hillsides:
    - Hugs y_dtm(x, z) seamlessly along its perimeter (edges tuck -2.8 m beneath DTM!)
    - Sculpts organic vertical columnar granite ribs, recessed joint gullies, and horizontal
      unloading ledges directly into the continuous escarpment surface!
    """
    def interp_list(arr, t):
        f = max(0.0, min(len(arr) - 1.0001, t * (len(arr) - 1)))
        i = int(math.floor(f))
        u = f - i
        return arr[i] * (1.0 - u) + arr[i + 1] * u

    grid = []
    for iv in range(nv + 1):
        tv = iv / nv
        row = []
        for iu in range(nu + 1):
            tu = iu / nu
            wx = interp_list(x_pts, tu)
            zt = interp_list(z_top_pts, tu)
            zspan = interp_list(z_span_pts, tu)
            wz = zt + tv * zspan
            yg = y_dtm(wx, wz)

            # Smooth perimeter feather tucking all 4 borders deeply beneath DTM terrain (zero gaps!)
            edge_u = smoothstep(0.0, 0.14, tu) * smoothstep(1.0, 0.86, tu)
            edge_v = smoothstep(0.0, 0.16, tv) * smoothstep(1.0, 0.82, tv)
            env = edge_u * edge_v

            # Vertical columnar granite ribs & natural stepped horizontal ledges
            rib1 = math.sin(wx * 0.42 + wz * 0.16 + seed) * 0.55 + math.sin(wx * 0.88 - wz * 0.22 + seed * 1.7) * 0.30
            ledge = math.sin(yg * 0.32 + wx * 0.08 + seed * 0.6) * 0.45
            n_big = fbm3(wx * 0.085, yg * 0.095, wz * 0.085, seed)
            n_rg = ridged3(wx * 0.14, yg * 0.16, wz * 0.14, seed + 19)

            # Outward protrusion along local south/up normal direction
            gx, gz = dtm_gradient(y_dtm, wx, wz, 5.0)
            nx, ny, nz = -gx, 1.0, -gz
            nlen = math.hypot(nx, ny, nz) or 1.0
            nx, ny, nz = nx / nlen, ny / nlen, nz / nlen

            relief = (out_lift + 1.45 * rib1 + 0.85 * ledge + 1.55 * n_big + 1.15 * n_rg) * env
            tuck = -2.8 * (1.0 - env)
            disp = relief + tuck

            px = wx + nx * disp
            py = yg + ny * disp
            pz = wz + nz * disp
            row.append(bm.verts.new(to_blender(px - ox, py - oy, pz - oz)))
        grid.append(row)

    for iv in range(nv):
        for iu in range(nu):
            a = grid[iv][iu]
            b = grid[iv][iu + 1]
            c = grid[iv + 1][iu + 1]
            d = grid[iv + 1][iu]
            bm.faces.new((a, d, c, b))


def finalize_and_export(bpy_mod, bm, bmesh_mod, name, factory, output, comment,
                        split_angle_deg=46.0, decimate_ratio=None, split_uv_cones=False):
    """Recalculate normals, apply smooth edge split & deterministic export with stable=True."""
    bmesh_mod.ops.recalc_face_normals(bm, faces=bm.faces)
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
    write_mesh(eval_mesh, factory, output, comment, stable=True)
    eval_obj.to_mesh_clear()
