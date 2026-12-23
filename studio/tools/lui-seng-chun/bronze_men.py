"""Shared modelling of the two bronze men in the yard; run by seated_patient.py and seated_physician.py.

After December_2020_SS2_06.jpg and December_2022_Px3_21.jpg. Left: the patient, leaning forward, one hand at his chest, the
other held out palm up. Right: the physician, upright and broader, fingers on that wrist, pointing with the other hand.
Each man is modelled as distance fields (rounded parts melted together, sockets and folds cut in), meshed with OpenVDB:
robe, head and hands apart, so that the faces get the finer grid. Local metres: ground at y = 0, midway between the two,
u right, d to the viewer; both men share this origin.
"""
import sys
sys.dont_write_bytecode = True

from pathlib import Path
import bpy
import numpy as np
import openvdb

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from export_mesh import write_mesh

A = lambda *p: np.array(p, float)


# ---- Distance fields on arrays of points P (n, 3).
def ball(P, c, r):
    return np.linalg.norm(P - A(*c), axis=1) - r


def egg(P, c, r, turn=None):
    q = P - A(*c)
    if turn is not None:
        q = q @ turn
    r = A(*r)
    k0 = np.linalg.norm(q / r, axis=1)
    k1 = np.linalg.norm(q / (r * r), axis=1)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)


def rod(P, a, b, ra, rb=None):
    """Round cone (radius ra at a, rb at b)."""
    a, b = A(*a), A(*b)
    rb = ra if rb is None else rb
    ab = b - a
    t = np.clip(((P - a) @ ab) / (ab @ ab), 0, 1)
    return np.linalg.norm(P - a - t[:, None] * ab, axis=1) - (ra + (rb - ra) * t)


def chain(P, pts, radii, k=0.02):
    d = None
    for i in range(len(pts) - 1):
        e = rod(P, pts[i], pts[i + 1], radii[i], radii[i + 1])
        d = e if d is None else add(d, e, k)
    return d


def add(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def cut(a, b, k):
    return -add(-a, b, k)


def block(P, c, half, r, turn=None):
    q = P - A(*c)
    if turn is not None:
        q = q @ turn
    q = np.abs(q) - (A(*half) - r)
    return np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(axis=1), 0) - r


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def crest(x, sharp=2.5):
    """Folds: broad hollows between narrower crests, 0..1, period 1."""
    return (0.5 + 0.5 * np.cos(2 * np.pi * x)) ** sharp


def yaw(a):
    c, s = np.cos(a), np.sin(a)
    return np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]])      # rows: images of x, y, z


def pitch(a):
    c, s = np.cos(a), np.sin(a)
    return np.array([[1, 0, 0], [0, c, s], [0, -s, c]])


PARTS = []


def soften(f, sigma):
    """Gaussian blur of the sampled field, sigma in cells: melts hard creases as wax does before casting."""
    if not sigma:
        return f
    n = int(np.ceil(sigma * 3))
    k = np.exp(-0.5 * (np.arange(-n, n + 1) / sigma) ** 2)
    k /= k.sum()
    for axis in range(3):
        g = np.pad(f, [(n, n) if i == axis else (0, 0) for i in range(3)], mode="edge")
        out = np.zeros_like(f)
        for i, w in enumerate(k):
            out += w * np.take(g, np.arange(i, i + f.shape[axis]), axis=axis)
        f = out
    return f


def sample(f, q):
    """Trilinear value of the grid f at the points q, in cells."""
    q = np.clip(q, 0, A(*f.shape) - 1.001)
    i = q.astype(int)
    t = q - i
    v = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1):
                w = (t[:, 0] if a else 1 - t[:, 0]) * (t[:, 1] if b else 1 - t[:, 1]) * (t[:, 2] if c else 1 - t[:, 2])
                v = v + w * f[i[:, 0] + a, i[:, 1] + b, i[:, 2] + c]
    return v


def solid(field, lo, hi, voxel, faces, place, melt=0.0, reach=0.7):
    """Mesh field(P) over a box, thin it to about `faces` triangles and put it into place. The normals are the slope of
    the field itself, so that thinning leaves no facets in the shine."""
    lo, hi = A(*lo), A(*hi)
    n = np.ceil((hi - lo) / voxel).astype(int) + 1
    axes = [lo[i] + voxel * np.arange(n[i]) for i in range(3)]
    out = np.empty(n, np.float32)
    Y, Z = np.meshgrid(axes[1], axes[2], indexing="ij")
    step = 8
    for i in range(0, n[0], step):
        x = axes[0][i:i + step]
        P = np.stack([np.repeat(x, Y.size), np.tile(Y.ravel(), len(x)), np.tile(Z.ravel(), len(x))], 1)
        out[i:i + step] = field(P).reshape(len(x), n[1], n[2])
    out = soften(out, melt)
    walls = [round(float(out.take(i, axis=k).min()), 4) for k in range(3) for i in (0, -1)]
    if min(walls) <= 0:
        raise ValueError(f"The box cuts the part (x, y, z; low, high): {walls}")
    grid = openvdb.FloatGrid(background=float(voxel * 4))
    grid.copyFromArray(np.clip(out, -voxel * 4, voxel * 4))
    pts, tris, quads = grid.convertToPolygons(isovalue=0.0, adaptivity=0.0)
    pts = np.asarray(pts, float) * voxel + lo
    mesh = bpy.data.meshes.new("part")
    mesh.from_pydata([(p[0], -p[2], p[1]) for p in pts], [], [list(map(int, f)) for f in quads] + [list(map(int, f)) for f in tris])
    mesh.update()
    obj = bpy.data.objects.new("part", mesh)
    bpy.context.collection.objects.link(obj)
    mod = obj.modifiers.new("Thin", "DECIMATE")
    mod.ratio = min(1.0, faces / max(1, len(quads) * 2 + len(tris)))
    done = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    # Outside must be outside: compare one face with the field's own slope through the signed volume.
    done.calc_loop_triangles()
    co = np.array([v.co[:] for v in done.vertices])
    t = np.array([f.vertices[:] for f in done.loop_triangles])
    if np.einsum("ij,ij->i", co[t[:, 0]], np.cross(co[t[:, 1]], co[t[:, 2]])).sum() < 0:
        done.flip_normals()
    bpy.data.objects.remove(obj)
    local = np.stack([co[:, 0], co[:, 2], -co[:, 1]], 1)
    cell, e = (local - lo) / voxel, np.eye(3) * reach
    slope = np.stack([sample(out, cell + e[i]) - sample(out, cell - e[i]) for i in range(3)], 1)
    slope = place(slope) - place(np.zeros((1, 3)))
    slope /= np.maximum(np.linalg.norm(slope, axis=1), 1e-9)[:, None]
    PARTS.append((place(local), slope, [tuple(f.vertices) for f in done.polygons]))


# ---- Head. Frame: x to his left, y up, z the way he looks; origin between the ears. Chin at -0.118, crown at 0.135.
def head(P, old, nape):
    x, y, z = P.T
    X = np.abs(x)
    M = np.stack([X, y, z], 1)                                # mirrored, for paired features
    d = egg(P, (0, 0.040, -0.012), (0.080, 0.095, 0.098))
    d = add(d, egg(P, (0, -0.030, 0.026), (0.062 if old else 0.068, 0.082, 0.066)), 0.030)
    d = add(d, ball(P, (0, -0.096, 0.064), 0.021), 0.026)
    d = add(d, rod(M, (0.030, -0.094, 0.050), (0.060, -0.055, 0.004), 0.018), 0.026)        # jaw line
    d = add(d, ball(M, (0.047, -0.016, 0.062), 0.019), 0.022 if old else 0.030)              # cheek bones
    if old:
        d = cut(d, egg(M, (0.058, -0.056, 0.062), (0.018, 0.024, 0.024)), 0.026)            # hollow cheeks
    d = cut(d, egg(M, (0.072, 0.040, 0.066), (0.012, 0.030, 0.026)), 0.030)                 # temples
    # Brow, sockets, eyes with lids.
    d = add(d, chain(M, [(0.008, 0.024, 0.090), (0.030, 0.034, 0.087), (0.054, 0.024, 0.064)], [0.0085, 0.009, 0.007], 0.01), 0.012)
    d = cut(d, egg(M, (0.031, 0.006, 0.098), (0.021, 0.0125, 0.020)), 0.010)
    d = add(d, ball(M, (0.032, 0.003, 0.0705), 0.0150), 0.003)
    d = add(d, chain(M, [(0.0145, 0.001, 0.0800), (0.025, 0.0095, 0.0868), (0.038, 0.0095, 0.0840), (0.050, 0.001, 0.0715)], [0.0024, 0.0034, 0.0034, 0.0026], 0.003), 0.004)
    d = add(d, chain(M, [(0.0145, 0.000, 0.0800), (0.026, -0.0065, 0.0848), (0.039, -0.0060, 0.0815), (0.050, 0.001, 0.0715)], [0.0020, 0.0028, 0.0028, 0.0022], 0.003), 0.004)
    d = add(d, rod(M, (0.020, -0.017, 0.084), (0.044, -0.014, 0.074), 0.0045), 0.010)        # pouch below the eye
    # Eyebrows as raised tufts.
    d = add(d, chain(M, [(0.011, 0.0275, 0.0985), (0.031, 0.0400, 0.0945), (0.060, 0.0300, 0.0665)], [0.0030, 0.0042, 0.0018], 0.004), 0.004)
    # Nose, nostrils, folds beside the mouth.
    d = add(d, chain(P, [(0, 0.018, 0.089), (0, -0.012, 0.103), (0, -0.032, 0.114)], [0.0075, 0.0085, 0.0110], 0.006), 0.012)
    d = add(d, ball(M, (0.0125, -0.036, 0.1015), 0.0085), 0.007)
    d = cut(d, ball(M, (0.0070, -0.0455, 0.1060), 0.0034), 0.004)
    d = cut(d, rod(M, (0.021, -0.034, 0.099), (0.036, -0.066, 0.083), 0.0032), 0.010)
    # Mouth: the patient's is open.
    d = add(d, egg(P, (0, -0.064, 0.078), (0.028, 0.020, 0.018)), 0.014)
    d = add(d, chain(M, [(0, -0.0590, 0.0980), (0.012, -0.0590, 0.0955), (0.024, -0.0655, 0.0845)], [0.0042, 0.0042, 0.0018], 0.004), 0.004)
    low = -0.0745 if old else -0.0715
    d = add(d, chain(M, [(0, low, 0.0955), (0.012, low + 0.001, 0.0930), (0.023, -0.0665, 0.0845)], [0.0052, 0.0046, 0.0018], 0.004), 0.004)
    d = cut(d, egg(P, (0, -0.0662, 0.100), (0.021, 0.0056 if old else 0.0024, 0.016)), 0.003)
    d = cut(d, rod(P, (-0.010, -0.085, 0.096), (0.010, -0.085, 0.096), 0.0035), 0.008)
    # Moustache and beard, combed in strands.
    comb = 0.0022 * crest(x / 0.0085 + 0.6 * np.sin(y * 60))
    m = chain(M, [(0.003, -0.0510, 0.1010), (0.017, -0.0545, 0.0965), (0.031, -0.0660, 0.0850), (0.037, -0.0830, 0.0760)], [0.0040, 0.0056, 0.0048, 0.0016], 0.005)
    d = add(d, m, 0.004)
    if old:
        b = chain(P, [(0, -0.094, 0.074), (0, -0.118, 0.086), (0, -0.142, 0.096), (0.003, -0.166, 0.098)], [0.0205, 0.0205, 0.0135, 0.0030], 0.01)
    else:
        b = chain(P, [(0, -0.092, 0.074), (0, -0.120, 0.082), (0, -0.148, 0.084), (-0.004, -0.182, 0.078)], [0.0215, 0.0235, 0.0165, 0.0030], 0.01)
    d = add(d, b - comb * smooth(-0.088, -0.104, y), 0.006)
    # Ears.
    lean = pitch(-0.20)
    e = egg(M, (0.083, -0.004, -0.014), (0.0095, 0.034, 0.0205), lean)
    e = cut(e, egg(M, (0.0915, 0.002, -0.011), (0.0070, 0.0215, 0.0115), lean), 0.004)
    e = add(e, ball(M, (0.0855, -0.012, -0.003), 0.0050), 0.004)
    d = add(d, e, 0.005)
    # Neck: round, running down to `nape`, a point deep inside the collar, so that its end never shows.
    top = A(0, -0.050, -0.020)
    d = add(d, rod(P, top, nape, 0.0500, 0.0540), 0.030)
    if old:
        for s in (-1, 1):
            d = add(d, rod(P, (s * 0.050, -0.055, -0.010), top + (nape - top) * 0.80 + A(s * 0.022, 0, 0.040), 0.0065), 0.018)
    # Hair drawn back to a knot, in strands; the hairline runs from the forehead past the front of the ear to the nape.
    knot = A(0, 0.118, -0.078) if old else A(0, 0.142, -0.030)
    axis = (knot - A(0, 0.02, -0.01)) / np.linalg.norm(knot - A(0, 0.02, -0.01))
    q = P - A(0, 0.02, -0.01)
    side = A(1, 0, 0)
    up = np.cross(axis, side)
    ang = np.arctan2(q @ side, q @ up)
    h = egg(P, (0, 0.036, -0.018), (0.0865, 0.1010, 0.1000)) - 0.0034 * crest(ang * 34 / (2 * np.pi))
    h = np.maximum(h, (z - (0.026 if old else 0.018) - 0.46 * y + 0.35 * np.maximum(X - 0.06, 0)) * 0.9)
    h = np.maximum(h, -0.074 - y)
    ear = (X > 0.060) & (y < 0.030) & (z > -0.036)
    h = np.where(ear, np.maximum(h, 0.004), h)
    d = add(d, h, 0.003)
    # The knot, wrapped in cloth, with the ends of its band.
    r = 0.0375
    c = knot + axis * 0.028
    w = P - c
    a2 = np.arctan2(w @ side, w @ up)
    along = w @ axis
    if old:
        k = add(egg(P, tuple(c), (0.0340, 0.0350, 0.0345)), ball(P, tuple(knot + axis * 0.046), 0.0300), 0.014)
    else:
        k = np.linalg.norm(w, axis=1) - r - 0.0060 * np.cos(a2 * 6) * smooth(-0.02, 0.02, along)
        # The stub that joins knot and head is a short cylinder: closed below too, or it would run out through the neck.
        k = add(k, -add(-np.maximum(along - 0.026, -0.030 - along), -(np.linalg.norm(w - np.outer(along, axis), axis=1) - 0.034), 0.010), 0.008)
    d = add(d, k, 0.005)
    ring = np.sqrt((np.linalg.norm(P - knot - np.outer((P - knot) @ axis, axis), axis=1) - 0.034) ** 2 + ((P - knot) @ axis - 0.004) ** 2) - 0.0065
    d = add(d, ring, 0.003)
    for s, l in ((-1, 0.050), (1, 0.042)):
        tip = knot + side * s * l - axis * 0.004 - up * 0.022
        d = add(d, rod(P, tuple(knot + side * s * 0.026), tuple(tip), 0.0105, 0.0035), 0.005)
    # Lines of the forehead.
    d = d + 0.0016 * crest(y / 0.013 + 0.3 * np.cos(X * 40)) * smooth(0.046, 0.056, y) * smooth(0.090, 0.078, y) * smooth(0.06, 0.03, X) * smooth(0.04, 0.06, z)
    return d


# ---- Hand. Frame: origin at the wrist, x along the hand, y out of its back, z towards the thumb.
def hand(P, curl, thumb=0.5, point=False):
    d = block(P, (0.046, 0, 0), (0.046, 0.0145, 0.040), 0.013)
    d = add(d, rod(P, (-0.05, 0, 0), (0.02, 0, 0), 0.0255, 0.0250), 0.020)
    d = add(d, egg(P, (0.030, -0.008, 0.026), (0.034, 0.014, 0.016)), 0.012)
    for i, (z, l) in enumerate(((0.030, 0.88), (0.0100, 1.0), (-0.0105, 0.94), (-0.0300, 0.76))):
        c = curl if not (point and i == 0) else 0.06
        c = c * (1 + 0.10 * i)
        p, a, pts = A(0.086, 0.001, z), 0.0, [A(0.086, 0.001, z)]
        for seg, bend in ((0.044, 0.7), (0.028, 1.15), (0.022, 0.8)):
            a -= c * bend
            p = p + A(np.cos(a), np.sin(a), 0.05 * np.sign(z) * (i in (0, 3))) * seg * l
            pts.append(p)
        f = chain(P, pts, [0.0112, 0.0100, 0.0092, 0.0074], 0.003)
        f = add(f, ball(P, tuple(pts[0] + A(0, 0.0045, 0)), 0.0098), 0.006)
        d = add(d, f, 0.0045)
    t = [A(0.018, -0.006, 0.034), A(0.048, -0.010 - 0.012 * thumb, 0.060), A(0.078, -0.012 - 0.026 * thumb, 0.066 - 0.012 * thumb), A(0.100, -0.012 - 0.036 * thumb, 0.062 - 0.026 * thumb)]
    return add(d, chain(P, t, [0.0170, 0.0135, 0.0112, 0.0085], 0.006), 0.008)


# ---- Robe: skirt over thighs and shins, blousing body, girdle, collar, wide sleeves. Frame as the head's, ground at y = 0.
def table(y, rows):
    r = np.array(rows, float)
    return [np.interp(y, r[:, 0], r[:, i]) for i in range(1, r.shape[1])]


def robe(P, man):
    x, y, z = P.T
    X = np.abs(x)
    M = np.stack([X, y, z], 1)
    w, lean = man["wide"], man["bend"](y)
    zz = z - lean
    # Body above the girdle.
    rx, rz, cz = table(y, [(0.40, 0.215, 0.180, 0.00), (0.58, 0.205, 0.165, 0.00), (0.64, 0.188, 0.150, 0.0), (0.72, 0.205, 0.160, 0.005), (0.84, 0.215, 0.158, 0.005),
                           (0.94, 0.215, 0.138, -0.005), (1.00, 0.180, 0.112, -0.012), (1.045, 0.105, 0.088, -0.012), (1.10, 0.075, 0.075, -0.010), (1.20, 0.070, 0.070, -0.010)])
    rx, rz = rx * w, rz * (0.5 + 0.5 * w)
    k = np.sqrt((x / rx) ** 2 + ((zz - cz) / rz) ** 2)
    front = smooth(-0.02, 0.08, zz)
    d = np.maximum((k - 1) * np.minimum(rx, rz), np.maximum(y - 1.072, 0.40 - y)) * 0.9
    d = add(d, rod(M, (0.05, 0.985, man["bend"](0.98) - 0.01), (0.180 * w, 0.912, man["bend"](0.91) - 0.01), 0.070, 0.072), 0.05)
    # Hanging folds of the chest, gathered at the girdle.
    # They fan out from the girdle and die away on the chest; two long ones cross the back from the shoulders.
    d = d - 0.014 * crest(x * (11 - 6 * smooth(0.64, 0.92, y)) + 0.35 * np.sin(y * 6 + man["seed"]) + man["seed"], 1.5) * smooth(0.93, 0.68, y) * smooth(0.60, 0.66, y) * (0.25 + 0.75 * front)
    d = d - 0.010 * crest((y + 0.9 * X) * 4.2 + man["seed"], 1.3) * smooth(0.66, 0.78, y) * smooth(1.00, 0.90, y) * smooth(0.02, -0.06, zz)
    # Collar: standing band, crossed fronts.
    neck = np.sqrt(x ** 2 + (zz + man["set"] - man["collar"] * np.maximum(y - 1.02, 0)) ** 2)
    # A solid plug fills it to just below the lip: the neck comes out of it, and no thin shell is left to break up.
    ring, tall = neck - 0.080 - 0.10 * (y - 1.06), y - 1.075 + 0.22 * (zz + 0.01)
    band = np.minimum(np.maximum(np.abs(ring) - 0.0100, np.abs(tall) - 0.042) - 0.004, np.maximum(ring, np.abs(tall + 0.010) - 0.042))
    if man["round"]:
        # Yoke of the physician: a raised round edge on chest and shoulders.
        yoke = np.sqrt(x ** 2 + (zz + 0.03) ** 2 + ((y - 1.09) * 0.9) ** 2)
        d = d - 0.006 * smooth(0.196, 0.190, yoke) * smooth(0.80, 0.86, y)
    else:
        for s, up in ((1, 0.0), (-1, 0.004)):
            t = np.clip((1.09 - y) / 0.34, 0, 1)
            line = x * s - (0.078 - 0.175 * t)
            d = d - (0.008 + up) * smooth(0.024, 0.017, np.abs(line)) * smooth(0.745, 0.76, y) * smooth(1.10, 1.07, y) * smooth(0.0, 0.05, zz)
    d = add(d, band, 0.010)
    # Girdle, two turns.
    for yb, rb in ((0.628, 0.018), (0.600, 0.017)):
        rx2, rz2 = 0.196 * w, 0.160 * (0.5 + 0.5 * w)
        kk = np.sqrt((x / rx2) ** 2 + ((z - man["bend"](0.61) - 0.005) / rz2) ** 2)
        d = add(d, np.sqrt(((kk - 1) * min(rx2, rz2)) ** 2 + (y - yb + 0.10 * (z - 0.0)) ** 2) - rb, 0.010)
    w = 1.06
    # Skirt: one cloth over lap and shins, nearly full between the knees, wider towards the ground.
    kx, kz, fx = 0.140 * w, 0.395, 0.165 * w
    s = egg(P, (0, 0.470, -0.030), (0.235 * w, 0.150, 0.200))
    # Behind, the cloth settles on the stone and spreads a little.
    s = add(s, block(P, (0, 0.400, -0.030), (0.205 * w, 0.050, 0.175), 0.050), 0.10)
    s = add(s, rod(M, (0.095, 0.490, 0.02), (kx, 0.490, kz), 0.115, 0.100), 0.06)
    s = add(s, rod(M, (kx, 0.490, kz), (fx, 0.070, kz + 0.055), 0.100, 0.118), 0.05)
    s = add(s, block(P, (0, 0.320, 0.225), (0.200 * w, 0.265, 0.250), 0.10), 0.07)
    s = add(s, block(P, (0, 0.120, 0.225), (0.265 * w, 0.120, 0.275), 0.11), 0.12)
    out = smooth(0.40, 0.05, y)
    # Swags hung between the knees, long folds falling from each knee and round the sides, a few across the lap.
    mid = smooth(0.17 * w, 0.06 * w, X) * smooth(0.28, 0.42, z)
    s = s + 0.016 * mid * smooth(0.02, 0.12, y) * smooth(0.60, 0.44, y)
    s = s - 0.030 * crest((y - 5.0 * x * x - 0.25 * x * man["side"]) / 0.135 + man["seed"]) * mid * smooth(0.05, 0.13, y) * smooth(0.54, 0.42, y)
    fall = np.arctan2(X - 0.05, np.maximum(z - 0.10, 0.0) + 0.02)
    s = s - 0.032 * crest(fall * 2.6 + 0.22 * np.sin(y * 4 + man["seed"] + x * 2) + man["seed"] * 0.3, 1.7) * smooth(0.52, 0.22, y) * (1 - 0.85 * mid) * smooth(-0.02, 0.10, z)
    s = s - 0.010 * crest((z + 0.55 * X * man["side"] * np.sign(x)) * 6.5 + man["seed"]) * smooth(0.50, 0.56, y) * smooth(0.02, 0.10, z) * smooth(0.40, 0.30, z)
    # Hem: thick, waved, lifted over the shoes.
    hem = 0.030 + 0.028 * np.exp(-((X - fx) / 0.07) ** 2) * smooth(0.30, 0.45, z) + 0.007 * np.sin(x * 21 + z * 15)
    s = s - 0.016 * np.exp(-((y - hem - 0.022) / 0.020) ** 2) * out
    s = np.maximum(s, hem - y)
    d = add(d, s, 0.030)
    for q in (-1, 1):
        d = add(d, block(P, (q * fx, 0.034, kz + 0.105), (0.052, 0.036, 0.085), 0.016), 0.004)
        d = d - 0.004 * smooth(0.004, 0.0, np.abs(np.abs(x - q * fx) - 0.036)) * smooth(0.10, 0.07, y) * smooth(kz + 0.10, kz + 0.13, z)
    # Sleeves: wide, with the cuff hollowed out and cloth hanging below the forearm.
    for S, E, W, drop in man["arms"]:
        S, E, W = A(*S), A(*E), A(*W)
        a = rod(P, S, E, 0.077, 0.084)
        f = rod(P, E, W, 0.081, 0.064)
        low = (E * 0.45 + W * 0.55) - A(0, drop, 0)
        f = add(f, egg(P, tuple(low), (0.075, 0.075 + drop * 0.6, 0.085)), 0.05)
        a = add(a, f, 0.04)
        u = (W - E) / np.linalg.norm(W - E)
        v = (E - S) / np.linalg.norm(E - S)
        t1, t2 = (P - E) @ u, (P - S) @ v
        # Folds run round the arm, slanting, and crowd at the elbow.
        side = np.cross(u, v)
        side /= np.linalg.norm(side)
        g = (P - E) @ side
        near = np.exp(-(np.linalg.norm(P - E, axis=1) / 0.15) ** 2)
        a = a - 0.018 * crest((t2 * 0.8 - t1 * 0.9 + 0.55 * g) * 9.5 + man["seed"], 1.6) * near
        # Long folds from the elbow to the hanging cuff.
        a = a - 0.010 * crest(((P - E) @ np.cross(u, side) + 0.30 * t1) * 13 + man["seed"], 1.5) * smooth(0.04, 0.16, t1)
        hole = np.maximum(rod(P, tuple(W - u * 0.045), tuple(W + u * 0.10), 0.046, 0.056), -(t1 - np.linalg.norm(W - E) + 0.045))
        a = np.maximum(a, t1 - np.linalg.norm(W - E) - 0.012)
        lip = np.linalg.norm(W - E) - 0.010
        a = a - 0.006 * smooth(0.020, 0.008, np.abs(t1 - lip)) * (np.abs(t1 - lip) < 0.03)
        a = cut(a, hole, 0.006)
        d = add(d, a, 0.030)
    return d * 0.8


def frame(wrist, along, back):
    """Rows of the hand's axes in the man's frame."""
    a = A(*along) / np.linalg.norm(along)
    b = A(*back)
    b = b - a * (a @ b)
    b /= np.linalg.norm(b)
    return np.array([a, b, np.cross(a, b)]), A(*wrist)


def man(u, d, angle, look, tilt, centre, data, old, hands, share):
    base = yaw(angle)
    world = lambda Q: Q @ base + A(u, 0, d)
    solid(lambda P: robe(P, data), (-0.50, -0.02, -0.34), (0.50, 1.18, 0.70), 0.0058, share[0], world, 1.15, 1.8)
    R = pitch(tilt) @ yaw(look)
    c = A(*centre)
    nape = (A(0, 0.995, data["bend"](0.995) + data["nape"]) - c) / 1.13 @ R.T
    lo, hi = np.minimum((-0.105, -0.205, -0.185), nape - 0.066), np.maximum((0.105, 0.250, 0.140), nape + 0.066)
    solid(lambda P: head(P, old, nape), lo, hi, 0.0021, share[1], lambda Q: world(Q @ R * 1.13 + c), 0.5)
    for (wrist, along, back), flip, curl, thumb, point in hands:
        F, o = frame(wrist, along, back)
        m = A(1, 1, flip)
        solid(lambda P: hand(P * m, curl, thumb, point), (-0.085, -0.15, -0.095), (0.21, 0.04, 0.095), 0.0021, share[2], lambda Q: world(Q @ F + o), 0.6)


def finish(name):
    """Join the parts and write the factory luiSengChun<name>."""
    verts, slopes, faces = [], [], []
    for pts, slope, polys in PARTS:
        n = len(verts)
        verts += [(p[0], -p[2], p[1]) for p in pts]
        slopes += [(p[0], -p[2], p[1]) for p in slope]
        faces += [[n + i for i in p] for p in polys]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    mesh.shade_smooth()
    mesh.normals_split_custom_set_from_vertices(slopes)
    script = Path(sys.argv[sys.argv.index("-P") + 1]).name
    write_mesh(mesh, "luiSengChun" + name, sys.argv[sys.argv.index("--") + 1], f"Lui Seng Chun. Generated from studio/tools/lui-seng-chun/{script}", normals=True)


bow = lambda y: 0.42 * np.maximum(0.0, y - 0.60) ** 1.35
still = lambda y: 0.03 * np.maximum(0.0, y - 0.60)
