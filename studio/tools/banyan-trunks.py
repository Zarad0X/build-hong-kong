"""Rebuild the Chinese banyan trunks used by the shared tree prop (src/shared/props/tree.js).

  blender -b --factory-startup --python-exit-code 1 -P studio/tools/banyan-trunks.py -- src/shared/props/tree-trunks.js

A Ficus microcarpa trunk in Hong Kong is not a cylinder: it is a bundle of aerial roots that
reached the ground and fused, so it shows rounded ridges and deep furrows, spreads into
buttresses and a net of surface roots at the foot, and splits at the fork into limbs that are
bundles too (Kowloon Park, Nathan Road, temple yards). Each variant here is built the same way:
strands as bevelled curves (roots, trunk ridges, limbs, free pillar roots), a core to close the
inside, one voxel remesh to fuse them, smoothing, a cut at ground level and a decimate to the
close-model budget. Ambient occlusion is ray-cast per vertex in Blender and shipped as one byte
per vertex, so furrows and the underside of limbs are dark in the browser without baking UVs.

Each variant records sockets (position, direction, radius in metres), where the generator
continues the limbs into the crown; they are measured on the fused mesh, so the branch grown
there matches the limb's real cross-section. Local metres, base centre at
the origin. Written in Three.js axes (Blender X, Z, -Y). Original geometry; no reference
photograph or third-party mesh is used.
"""
import base64, json, math, random, struct, sys
from pathlib import Path

import bmesh, bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

bpy.ops.wm.read_factory_settings(use_empty=True)
TAU = math.tau

# name, strands, trunk radius at 1 m, fork height, twist (rad/m), lean (m/m), limbs
# (azimuth, rise from horizontal, length), free pillar roots (azimuth, distance, top height),
# surface-root reach (m), seed.
VARIANTS = [
    dict(name="column", wraps=4, strands=18, radius=.56, fork=2.9, twist=.16, lean=(.02, 0),
         limbs=[(.3, .62, 2.3), (2.2, .5, 2.4), (4.1, .7, 2.1), (5.4, .9, 1.8)],
         pillars=[], reach=(1.2, 2.4), seed=11),
    dict(name="twin", wraps=3, strands=20, radius=.6, fork=2.2, twist=-.12, lean=(0, .04),
         limbs=[(.9, .72, 2.6), (2.4, .45, 2.5), (3.9, .78, 2.4), (5.3, .5, 2.3), (.2, 1.05, 2.0)],
         pillars=[(3.1, 1.15, 2.4)], reach=(1.0, 2.2), seed=23),
    dict(name="cluster", wraps=6, strands=16, radius=.5, fork=2.6, twist=.22, lean=(-.03, .02),
         limbs=[(1.1, .55, 2.4), (3.0, .62, 2.4), (4.9, .5, 2.5)],
         pillars=[(.4, 1.05, 2.5), (1.6, 1.4, 2.8), (2.9, .95, 2.2), (4.3, 1.3, 2.6), (5.6, 1.1, 2.4)],
         reach=(1.4, 2.8), seed=37),
    dict(name="buttress", wraps=3, strands=22, radius=.66, fork=2.5, twist=.08, lean=(.06, -.02),
         limbs=[(.5, .48, 2.6), (2.0, .66, 2.3), (3.6, .44, 2.7), (5.0, .7, 2.2)],
         pillars=[(2.7, 1.5, 2.3)], reach=(1.6, 3.0), seed=53),
]
VOXEL = .034
TARGET_TRIANGLES = 6800


def curve_object(name, paths):
    """paths: lists of (point, radius). One NURBS spline each, bevelled round with caps."""
    data = bpy.data.curves.new(name, "CURVE")
    data.dimensions = "3D"
    data.bevel_depth = 1
    data.bevel_resolution = 3
    data.resolution_u = 5
    data.use_fill_caps = True  # closed ends for the voxel remesh; ends taper, so caps are tiny
    for path in paths:
        spline = data.splines.new("NURBS")
        spline.points.add(len(path) - 1)
        for point, (co, r) in zip(spline.points, path):
            point.co = (co.x, co.y, co.z, 1)
            point.radius = r
        spline.order_u = 4
        spline.use_endpoint_u = True
    ob = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(ob)
    return ob


def to_mesh(ob):
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get())
    return bpy.data.meshes.new_from_object(ev)


def build(v):
    rnd = random.Random(v["seed"])
    R, F, N = v["radius"], v["fork"], v["strands"]
    lx, ly = v["lean"]
    axis = lambda z: Vector((lx * z, ly * z, z))
    limbs = []
    for az, rise, length in v["limbs"]:
        d = Vector((math.cos(az) * math.cos(rise), math.sin(az) * math.cos(rise), math.sin(rise)))
        limbs.append(dict(az=az, dir=d, length=length, strands=[]))
    paths, sockets = [], []
    rs = math.pi * R / N * 1.25  # strand radius in the trunk: neighbours overlap a little

    for i in range(N):
        th = TAU * i / N + rnd.uniform(-.12, .12)
        # Some strands stand proud of the others as ribs, some sink into furrows.
        ri = R * rnd.uniform(.56, .92)
        r_i = rs * rnd.uniform(.7, 1.45)
        # Limb whose azimuth is nearest the strand's azimuth at the fork.
        th_f = th + v["twist"] * F
        limb = min(limbs, key=lambda L: abs(math.remainder(th_f - L["az"], TAU)))
        limb["strands"].append(i)
        pts = []
        # Surface root: half buried, snaking out, ending under the ground.
        reach = rnd.uniform(*v["reach"]) * (1.3 if rnd.random() < .25 else 1)
        bend = rnd.uniform(-.35, .35)
        for t, z, rr in ((1, -.04, .5), (.72, .02, .66), (.45, .05, .8), (.22, .16, .95)):
            a = th + bend * t + .1 * math.sin(7 * t + i)
            d = R + (reach - R) * t
            pts.append((Vector((math.cos(a) * d, math.sin(a) * d, z)) + axis(0), r_i * rr * 1.3))
        # Buttress: the strand climbs steeply out of the root flare into the trunk.
        a = th
        pts.append((Vector((math.cos(a) * R * 1.12, math.sin(a) * R * 1.12, 0)) + axis(.42), r_i * 1.15))
        for z in (.9, 1.5, 2.1):
            if z > F - .35:
                break
            a = th + v["twist"] * z
            wob = 1 + .06 * math.sin(z * 3.1 + i * 1.7)
            pts.append((Vector((math.cos(a) * ri * wob, math.sin(a) * ri * wob, 0)) + axis(z), r_i * (1 - .06 * z)))
        # Into the limb: the strand joins the limb's bundle and runs out along it.
        # Leaning out toward its limb from below the fork, so the trunk widens into the limbs
        # with no shoulder where the strands turn.
        a = th_f
        flat = Vector((limb["dir"].x, limb["dir"].y, 0)).normalized()
        start = axis(F - .25) + Vector((math.cos(a), math.sin(a), 0)) * ri * .75 + flat * R * .25
        pts.append((start, r_i * .9))
        k = len(limb["strands"]) - 1
        off_a = TAU * k / 6 + rnd.uniform(-.3, .3)
        side = limb["dir"].cross(Vector((0, 0, 1))).normalized()
        up = side.cross(limb["dir"]).normalized()
        # The strands gather round the limb's core and sink into it before the socket, so the
        # limb leaves the trunk as one bundle and ends as one round branch.
        for s, spread, rr in ((.3, R * .32, .82), (.6, R * .18, .62), (.9, R * .06, .42)):
            base = axis(F) + limb["dir"] * (s * limb["length"]) + Vector((0, 0, .15 * s))
            p = base + (side * math.cos(off_a) + up * math.sin(off_a)) * spread
            pts.append((p, r_i * rr))
        paths.append(pts)

    # Wrapping roots: thinner strands that climbed the trunk the other way round and fused on
    # its surface, the net seen on old trees.
    for k in range(v["wraps"]):
        th = rnd.uniform(0, TAU)
        tw = -v["twist"] * rnd.uniform(1.5, 3) - .25
        r_w = rs * rnd.uniform(.35, .6)
        top = rnd.uniform(.5, .9) * F
        pts = [(Vector((math.cos(th) * R * 1.7, math.sin(th) * R * 1.7, -.06)), r_w * 1.1)]
        for z in [.25 + j * (top - .25) / 4 for j in range(5)]:
            a = th + tw * z
            rad = R * (.95 + .1 * math.sin(z * 4 + k)) * (1.35 if z < .4 else 1)
            pts.append((Vector((math.cos(a) * rad, math.sin(a) * rad, 0)) + axis(z), r_w))
        # The top sinks into the trunk and thins away, as a fused root does: no end to see.
        for dz, k_r, k_w in ((.2, .72, .55), (.34, .5, .18)):
            a = th + tw * (top + dz)
            pts.append((Vector((math.cos(a) * R * k_r, math.sin(a) * R * k_r, 0)) + axis(top + dz), r_w * k_w))
        paths.append(pts)

    # Each limb: a core along its axis, which the strands wrap; its end is the socket.
    for L in limbs:
        n = max(1, len(L["strands"]))
        lr = rs * math.sqrt(n) * .95
        end = axis(F) + L["dir"] * L["length"] + Vector((0, 0, .15))
        # The core closes in a short round end just past the socket. The socket itself is
        # placed and sized after the remesh, from the real cross-section of the fused limb.
        # Its base is as wide as the bundle where the strands turn, a shoulder that fills the
        # bend, so from any side the trunk swells into the limb instead of showing strand ends.
        flat = Vector((L["dir"].x, L["dir"].y, 0)).normalized()
        paths.append([(axis(F - .9), R * .5), (axis(F - .35) + flat * R * .3, max(lr * 1.2, R * .5)),
                      (axis(F) + L["dir"] * (L["length"] * .2) + Vector((0, 0, .04)), max(lr * 1.1, R * .42)),
                      (axis(F) + L["dir"] * (L["length"] * .55) + Vector((0, 0, .08)), lr * .92),
                      (end, lr * .78), (end + L["dir"] * .14, lr * .5), (end + L["dir"] * .24, lr * .12)])
        sockets.append((end, L["dir"], lr * .78))

    # Core: closes the inside of the bundle so no light shows through the furrows.
    # It rises into a broad dome between the limbs, filling the crotch so the strands that
    # turn into the limbs read as one fork, not as separate posts.
    paths.append([(axis(-.1), R * .78), (axis(.5), R * .7), (axis(F * .5), R * .62), (axis(F - .3), R * .6),
                  (axis(F + .15), R * .5), (axis(F + .45), R * .32), (axis(F + .62), R * .1)])

    # Free pillar roots: aerial roots that reached the ground away from the trunk and thickened,
    # rising to fuse with a limb.
    for az, dist, top in v["pillars"]:
        L = min(limbs, key=lambda L: abs(math.remainder(az - L["az"], TAU)))
        foot = Vector((math.cos(az) * dist, math.sin(az) * dist, -.12))
        s = min(.9, max(.25, (dist - R * .5) / L["length"]))
        join = axis(F) + L["dir"] * (s * L["length"])
        rp = rs * rnd.uniform(.8, 1.2)
        mid = foot.lerp(join, .5) + Vector((rnd.uniform(-.08, .08), rnd.uniform(-.08, .08), 0))
        paths.append([(foot + Vector((.25, .1, -.04)), rp * .5), (foot + Vector((0, 0, .12)), rp * 1.7),
                      (foot + Vector((0, 0, .5)), rp * 1.15), (mid, rp), (join, rp * .9)])
        # Some pillars come as a pair that has half fused.
        if rnd.random() < .5:
            o = Vector((math.cos(az + 1.6), math.sin(az + 1.6), 0)) * rp * 1.6
            paths.append([(foot + o + Vector((0, 0, -.04)), rp * .9), (foot + o + Vector((0, 0, .6)), rp * .7),
                          (mid + o * .5, rp * .6), (join, rp * .5)])

    ob = curve_object(v["name"], paths)
    mesh = to_mesh(ob)
    bpy.data.objects.remove(ob)
    host = bpy.data.objects.new(v["name"] + "-fused", mesh)
    bpy.context.collection.objects.link(host)
    bpy.context.view_layer.objects.active = host
    host.select_set(True)
    mesh.remesh_voxel_size = VOXEL
    mesh.remesh_voxel_adaptivity = 0
    bpy.ops.object.voxel_remesh()
    smooth = host.modifiers.new("Bark", "SMOOTH")
    smooth.iterations = 6
    smooth.factor = .6
    fused = to_mesh(host)

    # Cut at the ground: nothing below -5 cm is ever seen.
    bm = bmesh.new()
    bm.from_mesh(fused)
    geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
    bmesh.ops.bisect_plane(bm, geom=geom, plane_co=(0, 0, -.05), plane_no=(0, 0, 1), clear_inner=True)
    bm.to_mesh(fused)
    bm.free()
    cut = bpy.data.objects.new(v["name"] + "-cut", fused)
    bpy.context.collection.objects.link(cut)
    dec = cut.modifiers.new("Budget", "DECIMATE")
    dec.ratio = min(1, TARGET_TRIANGLES / max(1, sum(len(p.vertices) - 2 for p in fused.polygons)))
    tri = cut.modifiers.new("Triangles", "TRIANGULATE")
    final = to_mesh(cut)
    final.calc_loop_triangles()

    # Ambient occlusion per vertex: 32 cosine-weighted rays out to 0.9 m.
    bm = bmesh.new()
    bm.from_mesh(final)
    bm.normal_update()
    tree = BVHTree.FromBMesh(bm)
    dirs = []
    golden = math.pi * (3 - math.sqrt(5))
    for k in range(32):
        z = math.sqrt(1 - (k + .5) / 32)
        r = math.sqrt(max(0, 1 - z * z))
        dirs.append(Vector((math.cos(golden * k) * r, math.sin(golden * k) * r, z)))
    ao = []
    for vert in bm.verts:
        n = vert.normal
        t = n.orthogonal().normalized()
        b = n.cross(t)
        o = vert.co + n * .012
        hit = 0
        for d in dirs:
            w = t * d.x + b * d.y + n * d.z
            if tree.ray_cast(o, w, .9)[0] is not None:
                hit += 1
            elif w.z < -.2 and o.z + w.z * .9 < 0:
                hit += .6  # the ground closes the view downward
        ao.append(1 - hit / len(dirs))
    bm.free()

    # Sockets measured on the fused mesh: 0.45 m back from each limb's end, rays across the
    # limb find its real outline; the socket goes to the outline's centre with the radius
    # that just covers it, so the branch the generator grows there wraps the limb's end.
    measured = []
    for end, d, r0 in sockets:
        side = d.cross(Vector((0, 0, 1))).normalized()
        up = side.cross(d).normalized()
        m = end - d * .45
        hits = []
        for k in range(16):
            a = TAU * k / 16
            w = side * math.cos(a) + up * math.sin(a)
            # From outside inward, so the first hit is the outer skin.
            o = m + w * 1.6
            loc = tree.ray_cast(o, -w, 1.6)[0]
            if loc is not None:
                hits.append(loc)
        if len(hits) < 8:
            measured.append((m, d, r0))
            continue
        c = sum(hits, Vector()) / len(hits)
        c = m + (c - m) - d * (c - m).dot(d)
        dist = sorted((h - c - d * (h - c).dot(d)).length for h in hits)
        measured.append((c, d, dist[int(len(dist) * .8)]))
    sockets = measured

    tris = [t.vertices[:] for t in final.loop_triangles]
    verts = [vv.co.copy() for vv in final.vertices]
    for name in (v["name"] + "-fused", v["name"] + "-cut"):
        bpy.data.objects.remove(bpy.data.objects[name])
    print(v["name"], "vertices", len(verts), "triangles", len(tris))
    return verts, tris, ao, sockets


def y_up(p):
    return (p.x, p.z, -p.y)


entries = []
for v in VARIANTS:
    verts, tris, ao, sockets = build(v)
    if len(verts) >= 65536:
        raise ValueError("Too many vertices for 16-bit indices")
    raw = b"".join(struct.pack("<hhh", *(round(c * 1000) for c in y_up(p))) for p in verts)
    raw += bytes(max(0, min(255, round(a * 255))) for a in ao) + (b"\0" if len(verts) % 2 else b"")
    raw += b"".join(struct.pack("<HHH", *t) for t in tris)
    xs = [p.x for p in verts] + [p.y for p in verts]
    entries.append(dict(
        name=v["name"], vertices=len(verts), triangles=len(tris),
        radius=v["radius"], fork=v["fork"], spread=round(max(abs(c) for c in xs), 3),
        sockets=[[*(round(c, 3) for c in y_up(p)), *(round(c, 4) for c in y_up(d)), round(r, 3)] for p, d, r in sockets],
        data=base64.b64encode(raw).decode()))

lines = ",\n".join("  " + json.dumps(e, separators=(",", ":")) for e in entries)
text = f"""// Generated by studio/tools/banyan-trunks.py in Blender. Do not edit by hand.
// Four banyan trunk variants: fused root strands, buttresses, surface roots, limb stubs.
// data: Int16 positions in mm (x,y,z, y up), one AO byte per vertex (padded to even), Uint16 triangles.
// sockets: [x,y,z, dx,dy,dz, radius] where each limb continues into the crown.
window.HK_BANYAN_TRUNKS=[
{lines}
];
"""
out = Path(sys.argv[-1])
if len(text.encode()) > 400 * 1024:
    raise ValueError("Above the repository limit. Lower TARGET_TRIANGLES or split the variants.")
out.write_text(text, encoding="utf8", newline="\n")
print("wrote", out, len(text.encode()) // 1024, "KB")
