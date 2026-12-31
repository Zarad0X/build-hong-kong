"""Seated stone lion at the door of The Peninsula, read off the photograph of 2025-09 named in studio/landmarks/peninsula.md.
A distance field in metres (x forward, y to the lion's left, z up; 1.6 m tall), meshed on a 1 cm grid, then thinned.
Three outputs: makeHotelLion(T) the body with worn hollows as vertex colour; .curls: [x,y,z, nx,ny,nz, size, spin] for the mane.
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/hotel-stone.py -- src/landmarks/peninsula/close/hotel-stone.js
"""
import bpy, sys, base64, json
import numpy as np
from pathlib import Path

V = .0095
lo, hi = np.array([-.72, -.47, -.03]), np.array([.74, .47, 1.68])

def length(*a): return np.sqrt(sum(q * q for q in a))
def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ball(p, c, r, pitch=0, roll=0):
    """An ellipsoid; `pitch` turns it about y (nose up), `roll` about z."""
    x, y, z = p[0] - c[0], p[1] - c[1], p[2] - c[2]
    if roll:
        x, y = x * np.cos(roll) + y * np.sin(roll), -x * np.sin(roll) + y * np.cos(roll)
    if pitch:
        x, z = x * np.cos(pitch) + z * np.sin(pitch), -x * np.sin(pitch) + z * np.cos(pitch)
    k = length(x / r[0], y / r[1], z / r[2])
    return (k - 1) * k / np.maximum(length(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2), 1e-6)
def limb(p, a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); d = b - a
    t = np.clip(sum((p[i] - a[i]) * d[i] for i in range(3)) / d.dot(d), 0, 1)
    return length(*[p[i] - a[i] - d[i] * t for i in range(3)]) - (ra + (rb - ra) * t)
def rope(p, pts, r0, r1):
    n = len(pts) - 1; out = None
    for i in range(n):
        q = limb(p, pts[i], pts[i + 1], r0 + (r1 - r0) * i / n, r0 + (r1 - r0) * (i + 1) / n)
        out = q if out is None else np.minimum(out, q)
    return out
def spiral(cx, cz, y, r, turns, sign=1, start=0., tall=.0, n=16):
    t = np.linspace(0, 1, n)
    return [(cx + r * (1 - .85 * u) * np.cos(start + sign * u * turns * 6.283), y + tall * u, cz + r * (1 - .85 * u) * np.sin(start + sign * u * turns * 6.283)) for u in t]

def mane(p):
    d = smin(ball(p, (.05, 0, 1.19), (.36, .35, .385)), ball(p, (-.09, 0, 1.0), (.27, .33, .25)), .12)
    return smin(d, ball(p, (.2, 0, .93), (.24, .29, .17)), .1)
def crown(p):
    """What the curls lie on: the mane and, in front of the ears, the skull."""
    return smin(mane(p), ball(p, (.33, 0, 1.30), (.24, .24, .22)), .06)

def lion(p):
    x, y, z = p; ay = abs(y); s = [x, ay, z]
    # trunk: a sloping back, a full chest, the haunches
    d = smin(limb(p, (.14, 0, .78), (-.36, 0, .42), .27, .25), ball(p, (.23, 0, .66), (.23, .25, .27)), .12)
    d = smin(d, mane(p), .05)
    d = smin(d, ball(s, (-.3, .2, .36), (.25, .15, .27), -.25), .05)
    # near fore leg lifted on to the ball, the other straight
    fore = limb(p, (.17, .23, .67), (.35, .25, .43), .125, .095); fore = smin(fore, limb(p, (.35, .25, .43), (.47, .24, .35), .09, .085), .05)
    far = smin(limb(p, (.2, -.23, .66), (.33, -.24, .3), .125, .09), limb(p, (.33, -.24, .3), (.38, -.24, .08), .09, .085), .05)
    d = smin(smin(d, fore, .045), far, .045)
    toes = None
    for c, base in ((.24, (.56, .335)), (-.24, (.47, .055))):
        for j in range(4):
            q = ball(p, (base[0] - .012 * abs(j - 1.5), c + (j - 1.5) * .052, base[1]), (.085, .031, .055), .25 if c > 0 else 0)
            toes = q if toes is None else np.minimum(toes, q)
    d = smin(d, toes, .015)
    d = smin(d, ball(p, (.4, -.24, .085), (.1, .1, .07)), .03)
    # hind feet with toes
    hind = smin(limb(s, (-.2, .27, .2), (-.02, .28, .075), .1, .075), ball(s, (-.12, .27, .07), (.2, .095, .07)), .04)
    for j in range(4): hind = smin(hind, ball(s, (.075, .27 + (j - 1.5) * .046, .05), (.065, .027, .05)), .014)
    d = smin(d, hind, .03)
    d = np.minimum(d, rope(s, spiral(-.31, .47, .345, .1, 1.4, -1, .3, .012), .021, .012))   # volute on the haunch
    d = np.minimum(d, rope(s, spiral(.13, .69, .34, .075, 1.3, 1, 2.2, .012), .02, .011))      # volute at the elbow
    # skull, muzzle, open jaws
    skull = smin(ball(s, (.33, 0, 1.30), (.24, .24, .22)), ball(s, (.45, .1, 1.17), (.16, .12, .1)), .07)
    upper = smin(ball(p, (.52, 0, 1.17), (.15, .17, .085), -.1), ball(p, (.61, 0, 1.2), (.055, .095, .055)), .03)
    skull = smin(skull, upper, .04)
    skull = smin(skull, ball(s, (.655, .042, 1.2), (.026, .032, .026)), .014)
    skull = smax(skull, -ball(s, (.668, .045, 1.186), (.012, .012, .01)), .006)
    jaw = smin(ball(p, (.47, 0, .985), (.13, .145, .05), .16), limb(s, (.45, .1, .98), (.3, .19, 1.07), .045, .06), .035)
    head = smin(skull, jaw, .03)
    mouth = ball(p, (.52, 0, 1.075), (.235, .19, .048), .16)
    head = smax(head, -mouth, .012)
    head = smin(head, ball(p, (.42, 0, 1.03), (.13, .075, .022), .1), .012)                      # tongue
    lip = rope(s, [(.655, 0, 1.115), (.62, .09, 1.112), (.52, .155, 1.108), (.4, .19, 1.09), (.325, .2, 1.055), (.36, .185, 1.0), (.47, .145, .995), (.575, .075, 1.0), (.595, 0, 1.0)], .017, .017)
    head = smin(head, lip, .012)
    for j in range(5):
        a = .16 + j * .23; head = np.minimum(head, ball(s, (.42 + .19 * np.cos(a * 1.25), .15 * np.sin(a * 1.25), 1.098), (.017, .015, .03 if j != 1 else .045)))
        head = np.minimum(head, ball(s, (.41 + .15 * np.cos(a * 1.25), .12 * np.sin(a * 1.25), 1.018), (.015, .014, .022)))
    # eye under a brow of small rolls
    head = smax(head, -ball(s, (.515, .135, 1.268), (.055, .05, .035)), .012)
    head = np.minimum(head, ball(s, (.488, .125, 1.265), (.043, .036, .03)))
    head = np.minimum(head, rope(s, [(.54, .1, 1.243), (.53, .135, 1.238), (.49, .163, 1.244), (.445, .168, 1.262)], .01, .009))
    for j in range(6):
        a = j / 5; head = smin(head, ball(s, (.565 - .15 * a ** 1.5, .045 + .145 * a, 1.312 + .02 * np.sin(a * 3.1)), (.037, .027, .034)), .008)
    d = smin(d, head, .03)
    # ears: a leaf with a hollow
    ear = ball(s, (.225, .255, 1.36), (.105, .038, .068), .75, -.3); ear = smax(ear, -ball(s, (.225, .287, 1.358), (.076, .026, .038), .75, -.3), .01)
    d = np.minimum(d, ear)
    # beard rolls under the jaw, down the chest
    for j in range(3):
        for i in range(3): d = smin(d, ball(s, (.41 - .02 * j - .025 * i, .035 + .075 * i, .9 - .085 * j - .012 * i), (.06, .044, .05)), .008)
    # collar band and the bell with its tassel on the near side
    band = np.abs(length((x - .1) / 1.0, (z - 1.42) / 1.05) - .705) - .017
    d = np.where((z < .84) & (z > .62) & (x > .05), np.minimum(d, smax(band, d - .016, .006)), d)
    def vase(sd):
        q = [x - .25, (y * sd) - .375, z]; r = length(q[0], q[1])
        prof = np.interp(z, [.36, .4, .47, .54, .555, .575, .6, .62, .66, .7], [.008, .036, .08, .094, .08, .1, .084, .03, .042, .014])
        ribs = np.where(z < .54, .008 * np.cos(np.arctan2(q[1], q[0]) * 14), 0)
        return np.maximum((r - prof - ribs) * .7, np.maximum(.36 - z, z - .7))
    d = np.minimum(d, np.minimum(vase(1), vase(-1)))
    d = np.minimum(d, rope(s, [(.2, .33, .8), (.24, .372, .75), (.25, .378, .69)], .03, .022))           # the ribbon it hangs from
    # tail: long combed locks over the hind quarter, ending in curls
    for k, (a, b, c) in enumerate([(-.5, .2, .56), (-.52, .1, .6), (-.53, 0, .62), (-.44, .28, .53)]):
        lock = rope(s, [(a, b, c), (a - .06, b + .02, c - .16), (a - .035, b + .045, c - .33), (a + .05, b + .06, .08)], .075, .05)
        comb = .014 * np.cos((np.arctan2(s[1] - b, x - a) * 9) + z * 14); d = smin(d, lock + comb, .014)
    for q in [(-.61, .1, .47), (-.63, .0, .33), (-.62, .17, .3), (-.6, .07, .17), (-.56, .23, .14), (-.52, .3, .36)]: d = smin(d, ball(s, q, (.068, .066, .068)), .012)
    # incised hair of the hind leg
    hair = ((x > -.52) & (x < -.18) & (z > .08) & (z < .42) & (ay > .24)); d = d + np.where(hair, .015 * np.cos((x + .06 * np.sin(z * 19)) * 112), 0) * np.clip((ay - .24) * 25, 0, 1)
    # the ball under the paw, with ribbons
    orb = length(x - .485, y - .24, z - .15) - .15; orb -= .007 * np.sign(np.cos(np.arctan2(z - .15, x - .485) * 4 + 9 * (y - .24))) * (np.abs(y - .24) < .13)
    d = np.minimum(d, orb)
    d = smin(d, smax(ball(p, (.0, 0, .0), (.72, .42, .05)), z - .035, .01), .02)
    return smax(d, -z, .004)

n = np.ceil((hi - lo) / V).astype(int) + 1
ax = [lo[i] + V * np.arange(n[i]) for i in range(3)]
F = np.empty(n, np.float32)
for i in range(0, n[0], 24):                                        # in slabs, to stay small in memory
    P = np.meshgrid(ax[0][i:i + 24], ax[1], ax[2], indexing="ij"); F[i:i + 24] = lion(P)

def nets(F):
    """Naive surface nets: one vertex in every cell the surface crosses."""
    c = F < 0; m = n - 1
    pts = np.zeros((*m, 3), np.float32); cnt = np.zeros(m, np.float32)
    cr = lambda q: tuple(slice(a, a + b) for a, b in zip(q, m))
    for a in range(3):
        o = [b for b in range(3) if b != a]
        for u in (0, 1):
            for v in (0, 1):
                p = [0, 0, 0]; p[o[0]], p[o[1]] = u, v; q = p.copy(); q[a] = 1
                f, g = F[cr(p)], F[cr(q)]; k = (f < 0) != (g < 0); t = np.where(k, f / np.where(k, f - g, 1), 0)
                pts[..., a] += t; pts[..., o[0]] += u * k; pts[..., o[1]] += v * k; cnt += k
    on = cnt > 0; ids = -np.ones(m, np.int64); ids[on] = np.arange(on.sum()); cell = np.argwhere(on)
    verts = lo + V * (cell + pts[on] / cnt[on][:, None]); quads = []
    for a in range(3):
        o = [(a + 1) % 3, (a + 2) % 3]; s = [slice(1, m[b]) for b in range(3)]; s[a] = slice(0, m[a]); t = s.copy(); t[a] = slice(1, m[a] + 1)
        f, g = c[tuple(s)], c[tuple(t)]; e = np.argwhere(f != g); base = e.copy(); base[:, o[0]] += 1; base[:, o[1]] += 1
        inside = f[tuple(e.T)]; get = lambda u, v: ids[tuple((base - np.eye(3, dtype=int)[o[0]] * u - np.eye(3, dtype=int)[o[1]] * v).T)]
        Q = np.stack([get(1, 1), get(0, 1), get(0, 0), get(1, 0)], 1); Q[~inside] = Q[~inside][:, ::-1]; quads.append(Q)
    return verts, np.concatenate(quads)

verts, quads = nets(F)
me = bpy.data.meshes.new("lion"); me.from_pydata(verts.tolist(), [], quads.tolist()); me.update()
ob = bpy.data.objects.new("lion", me); bpy.context.collection.objects.link(ob); bpy.context.view_layer.objects.active = ob
dec = ob.modifiers.new("thin", "DECIMATE"); dec.ratio = 21000 / (len(quads) * 2)
out = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); out.calc_loop_triangles()
v = np.array([q.co for q in out.vertices]); nor = np.array([q.normal for q in out.vertices]); t = np.array([q.vertices for q in out.loop_triangles])
order = np.lexsort(np.round(v * 1e4).astype(int).T); place = np.empty(len(order), int); place[order] = np.arange(len(order)); v, nor, t = v[order], nor[order], place[t]
t = np.array(sorted(tuple(np.roll(r, -int(np.argmin(r)))) for r in t))
at = lambda q: lion([q[:, 0], q[:, 1], q[:, 2]])
# hollows: how much stone lies within a few centimetres in front of the surface
shade = np.zeros(len(v))
for r in (.015, .035, .07): shade += np.clip(1 - at(v + nor * r) / r, 0, 1.4) / 3
cav = np.clip(255 * (1.06 - .95 * shade), 70, 255).astype(np.uint8)
# the mane in rows of curls, from the crown to the shoulders; the face and the chest are left free
curls = []
def curl(o, d0, size, spin):
    s = .7
    for _ in range(70): s -= float(crown([np.array(q) for q in o + d0 * s])) * .8
    p = o + d0 * s; e = 1e-3; g = np.array([float(crown([np.array(q) for q in p + e * b])) - float(crown([np.array(q) for q in p - e * b])) for b in np.eye(3)]); g /= np.linalg.norm(g)
    x, y, z = p; face = x > .5 or (x > .3 and z < 1.3 + .5 * (x - .3)) or (abs(y) > .2 and .15 < x < .33 and 1.27 < z < 1.45) or (x > .16 and z < 1.27)
    if face or any(np.linalg.norm(p - c[0]) < .062 for c in curls): return
    curls.append((p, [round(float(q), 3) for q in (x, z, -y, g[0], g[2], -g[1], size, spin % 6.28)]))
for row, th in enumerate(np.linspace(.0, 2.35, 12)):
    k = max(1, int(round(2 * np.pi * np.sin(th) * .37 / .138)))
    for i in range(k):
        ph = (i + .5 * (row % 2)) / k * 2 * np.pi; d0 = np.array([np.sin(th) * np.cos(ph), np.sin(th) * np.sin(ph), np.cos(th)])
        if d0[2] < -.45 and d0[0] > .1: continue
        curl(np.array([.0, 0, 1.17]), d0, .09 + .012 * np.sin(row * 2.1 + i * 1.7), i * 2.4 + row)
for row, x in enumerate((.3, .39, .47)):                             # smaller ones over the crown, in front of the ears, down to the brow
    for i in range(-3, 4):
        a = (i + .5 * (row % 2)) * .42; curl(np.array([x, 0, 1.28]), np.array([.12 * row, np.sin(a), np.cos(a)]) / np.linalg.norm([.12 * row, 1]), .068 - .006 * row, i * 2.4 + row)
curls = [c[1] for c in curls]
raw = b"".join([np.round(v[:, [0, 2, 1]] * [1, 1, -1] * 1e4).astype("<i2").tobytes(), t.astype("<u2").tobytes(), cav.tobytes()])
print("lion", len(v), "vertices", len(t), "triangles", len(curls), "curls")
Path(sys.argv[-1]).write_text("""// Generated by studio/tools/hotel-stone.py from an original distance field.
window.makeHotelLion=function(T){
  const [n,t,data]=[%d,%d,'%s'];
  const b=Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer,g=new T.BufferGeometry(),c=new Uint8Array(b,n*6+t*6,n),col=new Float32Array(n*3);
  g.setAttribute("position",new T.Float32BufferAttribute(Float32Array.from(new Int16Array(b,0,n*3),x=>x*.0001),3));
  for(let i=0;i<n;i++){const k=c[i]/255;col[i*3]=k;col[i*3+1]=k*(.97+.03*k);col[i*3+2]=k*(.9+.1*k);}
  g.setAttribute("color",new T.BufferAttribute(col,3));
  g.setIndex(new T.BufferAttribute(new Uint16Array(b,n*6,t*3),1));g.computeVertexNormals();
  g.userData.curls=%s;
  return g;
};
""" % (len(v), len(t), base64.b64encode(raw).decode(), json.dumps(curls, separators=(",", ":"))))
