"""Export an original, evaluated Blender mesh as a synchronous Three.js factory.

Apply object transforms and modifiers first. Coordinates are local metres about
the chosen attachment point. By default the position/index format smooths shared
vertices: split sharp edges before exporting. It carries no skin or material slots.

uv=True also writes the active UV layer (1/4096 steps) and normals=True writes
Blender's corner normals (sharp edges and smoothing kept, 1/127 steps). With
either, a vertex is split wherever its corners differ, so seams cost vertices.
write_meshes() puts several factories in one file.

stable=True writes vertices and triangles in the order of their coordinates. Use it
when a Boolean, a remesh or a decimate precedes the export: Blender may then number
the same mesh differently from run to run, and the rebuild check fails.
"""
import json
from pathlib import Path
import re

LIMIT = 400 * 1024


def _pack(values):
    return json.dumps(values, separators=(",", ":"))


def _ordered(pos, nor, tex, idx):
    """The same mesh with vertices, then triangles, sorted; winding is kept."""
    part = lambda a, n, i: tuple(a[i * n:i * n + n]) if a else ()
    rows = [(part(pos, 3, i), part(nor, 3, i), part(tex, 2, i)) for i in range(len(pos) // 3)]
    order = sorted(range(len(rows)), key=rows.__getitem__)
    place = {old: new for new, old in enumerate(order)}
    tris = []
    for k in range(0, len(idx), 3):
        t = [place[i] for i in idx[k:k + 3]]
        s = t.index(min(t))
        tris.append(tuple(t[s:] + t[:s]))
    flat = lambda n: [v for i in order for v in rows[i][n]]
    return flat(0), flat(1) if nor else nor, flat(2) if tex else tex, [i for t in sorted(tris) for i in t]


def mesh_js(mesh, factory, comment="Original Blender geometry, 0.1 mm units.", uv=False, normals=False, stable=False):
    """The text of one factory, window.<factory>=T=>BufferGeometry."""
    if not re.fullmatch(r"[a-zA-Z_$][a-zA-Z0-9_$]*", factory) or len(comment.splitlines()) != 1:
        raise ValueError("Use a JavaScript identifier and a one-line comment")
    mesh.calc_loop_triangles()
    # Right-handed Z-up -> right-handed Y-up, with no winding reversal.
    swap = lambda v: (v[0], v[2], -v[1])
    if not uv and not normals:
        pos = [round(t * 10000) for v in mesh.vertices for t in swap(v.co)]
        idx = [i for tri in mesh.loop_triangles for i in tri.vertices]
        nor = tex = None
    else:
        if uv and mesh.uv_layers.active is None:
            raise ValueError(factory + ": uv=True needs a UV layer")
        # Copy both out first: reading one may reallocate the other.
        corner = [tuple(c.vector) for c in mesh.corner_normals] if normals else None
        layer = [tuple(d.uv) for d in mesh.uv_layers.active.data] if uv else None
        keys, pos, nor, tex, idx = {}, [], [], [], []
        for tri in mesh.loop_triangles:
            for li in tri.loops:
                vi = mesh.loops[li].vertex_index
                n = tuple(round(t * 127) for t in swap(corner[li])) if normals else ()
                t = (round(layer[li][0] * 4096), round(layer[li][1] * 4096)) if uv else ()
                key = (vi, n, t)
                if key not in keys:
                    keys[key] = len(keys)
                    pos.extend(round(c * 10000) for c in swap(mesh.vertices[vi].co))
                    nor.extend(n)
                    tex.extend(t)
                idx.append(keys[key])
    if not idx or min(idx) < 0 or max(idx) >= len(pos) // 3:
        raise ValueError("Empty or invalid triangulation")
    if stable:
        pos, nor, tex, idx = _ordered(pos, nor, tex, idx)
    lines = [f"// {comment}", f"window.{factory}=T=>{{", "  const g=new T.BufferGeometry();",
             f"  g.setAttribute(\"position\",new T.Float32BufferAttribute({_pack(pos)},3));"]
    if tex:
        lines.append(f"  g.setAttribute(\"uv\",new T.Float32BufferAttribute({_pack(tex)}.map(v=>v/4096),2));")
    if nor:
        lines.append(f"  g.setAttribute(\"normal\",new T.Float32BufferAttribute({_pack(nor)},3));")
    lines.append(f"  g.setIndex({_pack(idx)});")
    lines.append("  g.scale(.0001,.0001,.0001);")
    lines.append("  return g;" if nor else "  g.computeVertexNormals();return g;")
    lines.append("};")
    print(factory, "vertices", len(pos) // 3, "triangles", len(idx) // 3)
    return "\n".join(lines) + "\n"


def _write(text, output):
    if len(text.encode()) > LIMIT:
        raise ValueError("Above the repository limit. Simplify the mesh or split independent parts.")
    Path(output).write_text(text, encoding="utf8", newline="\n")


def write_mesh(mesh, factory, output, comment="Original Blender geometry, 0.1 mm units.", uv=False, normals=False, stable=False):
    _write(mesh_js(mesh, factory, comment, uv, normals, stable), output)


def write_meshes(parts, output, comment, stable=False):
    """parts: [(mesh, factory, uv, normals)], written as one file under a shared comment."""
    if len(comment.splitlines()) != 1:
        raise ValueError("Use a one-line comment")
    body = "".join(mesh_js(mesh, factory, "Factory " + factory + ".", uv, normals, stable) for mesh, factory, uv, normals in parts)
    _write(f"// {comment}\n" + body, output)
