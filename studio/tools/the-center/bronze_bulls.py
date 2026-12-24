"""Blender -b --factory-startup --python-exit-code 1 -P studio/tools/the-center/bronze_bulls.py -- src/landmarks/the-center/close/bronze-bulls.js
Original reconstruction of Samues Leung's pair of cast-bronze water buffalo in the pool of The Center's
Queen's Road Central plaza (中環中心). The silhouettes were measured on the side views in
File:HK Central The Center square pool May-2013.JPG and
File:HK Central The Center 中環中心 square pool n OX sculpture Sep-2014.JPG:
- deep barrel bodies whose belly hangs to knee height, a hump over the shoulders, a heavy brisket;
- wedge-shaped heads built from flat planes: square brow, hard-edged nasal bridge, square muzzle,
  lidded eyes under an overhanging ridge, slanting nostrils;
- crescent horns that leave the poll sideways, sweep up and close in again at the tips;
- thick legs with clear elbows, knees, hocks and cloven hooves.
The rear buffalo stands square with its head raised; the front one strides, looks back over its right
shoulder and lifts its left foreleg high.
Each body is a signed distance field (smooth unions of ellipsoids and round cones, with carved mouth,
eye sockets and muscle grooves) meshed with OpenVDB and decimated, keeping more triangles in the head.
Skin folds, hair strokes, casting marks and patina are painted by the material in
close/ground-floor.js, not modelled.
Three.js output: origin on the top of the plinth, the buffalo face +Z, about 2 m nose to rump each.
"""
import sys
sys.dont_write_bytecode = True
import math
from pathlib import Path
import bpy
import bmesh
import numpy as np
import openvdb

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from export_mesh import write_mesh

bpy.ops.wm.read_factory_settings(use_empty=True)

STEP = 0.009
TARGET = 6300          # triangles per buffalo
V = lambda *p: np.array(p, dtype=np.float32)


def rot(yaw=0.0, pitch=0.0, roll=0.0):
    """Columns are the local x, y, z axes. Yaw turns +z towards +x, pitch lowers +z, roll lifts +x."""
    cy, sy, cp, sp, cr, sr = math.cos(yaw), math.sin(yaw), math.cos(pitch), math.sin(pitch), math.cos(roll), math.sin(roll)
    ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
    rx = np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]])
    rz = np.array([[cr, -sr, 0], [sr, cr, 0], [0, 0, 1]])
    return (ry @ rx @ rz).astype(np.float32)


class Field:
    """Distance field on a grid, x across, y up, z forward."""
    lo, hi = V(-0.75, -0.04, -1.35), V(0.75, 2.0, 1.45)

    def __init__(self):
        n = np.ceil((self.hi - self.lo) / STEP).astype(int)
        ax = [self.lo[i] + STEP * np.arange(n[i], dtype=np.float32) for i in range(3)]
        self.ax = ax
        self.d = np.full(tuple(n), 0.3, dtype=np.float32)
        self.hooves = []

    def _box(self, lo, hi, pad):
        s = tuple(slice(max(0, int((lo[i] - pad - self.lo[i]) / STEP)), max(1, int((hi[i] + pad - self.lo[i]) / STEP) + 1)) for i in range(3))
        x, y, z = (self.ax[i][s[i]] for i in range(3))
        return s, x[:, None, None], y[None, :, None], z[None, None, :]

    def _join(self, s, e, k, cut):
        d = self.d[s]
        if cut:
            e = -e
            h = np.clip(0.5 - 0.5 * (d - e) / k, 0, 1)
            self.d[s] = d + (e - d) * h + k * h * (1 - h)
        else:
            h = np.clip(0.5 + 0.5 * (d - e) / k, 0, 1)
            self.d[s] = d + (e - d) * h - k * h * (1 - h)

    def ell(self, c, r, m=None, k=0.05, cut=False):
        c, r = V(*c), V(*r)
        s, x, y, z = self._box(c - r.max(), c + r.max(), k + 0.16)
        x, y, z = x - c[0], y - c[1], z - c[2]
        if m is not None:
            x, y, z = (m[0, i] * x + m[1, i] * y + m[2, i] * z for i in range(3))
        k0 = np.sqrt((x / r[0]) ** 2 + (y / r[1]) ** 2 + (z / r[2]) ** 2)
        k1 = np.sqrt((x / r[0] ** 2) ** 2 + (y / r[1] ** 2) ** 2 + (z / r[2] ** 2) ** 2) + 1e-6
        self._join(s, k0 * (k0 - 1) / k1, k, cut)

    def cone(self, a, b, ra, rb, k=0.05, cut=False):
        """Round cone from a (radius ra) to b (radius rb)."""
        a, b = V(*a), V(*b)
        r = max(ra, rb)
        s, x, y, z = self._box(np.minimum(a, b) - r, np.maximum(a, b) + r, k + 0.16)
        u = b - a
        t = np.clip(((x - a[0]) * u[0] + (y - a[1]) * u[1] + (z - a[2]) * u[2]) / max(float(u @ u), 1e-8), 0, 1)
        e = np.sqrt((x - a[0] - t * u[0]) ** 2 + (y - a[1] - t * u[1]) ** 2 + (z - a[2] - t * u[2]) ** 2) - (ra + (rb - ra) * t)
        self._join(s, e, k, cut)

    def box(self, c, half, m, rnd, k=0.02, cut=False):
        """Box with rounded edges, for the flat planes of the skull."""
        c, half = V(*c), V(*half)
        s, x, y, z = self._box(c - np.linalg.norm(half), c + np.linalg.norm(half), k + 0.16)
        x, y, z = x - c[0], y - c[1], z - c[2]
        q = [np.abs(m[0, i] * x + m[1, i] * y + m[2, i] * z) - (half[i] - rnd) for i in range(3)]
        e = np.sqrt(sum(np.maximum(v, 0) ** 2 for v in q)) + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - rnd
        self._join(s, e, k, cut)

    def sample(self, p):
        """Trilinear lookup at points p."""
        g = np.clip((p - self.lo) / STEP, 0, np.array(self.d.shape) - 1.001)
        i = g.astype(int)
        t = g - i
        out = 0
        for a in (0, 1):
            for b in (0, 1):
                for c in (0, 1):
                    w = np.prod([t[:, k] if o else 1 - t[:, k] for k, o in enumerate((a, b, c))], axis=0)
                    out = out + w * self.d[i[:, 0] + a, i[:, 1] + b, i[:, 2] + c]
        return out

    def chain(self, pts, k=0.03):
        for (a, ra), (b, rb) in zip(pts, pts[1:]):
            self.cone(a, b, ra, rb, k)


def smooth_path(pts, n):
    """Catmull-Rom through rows of [x, y, z, radius]."""
    p = np.array([pts[0]] + list(pts) + [pts[-1]], dtype=np.float64)
    out = []
    for i in range(n + 1):
        t = i / n * (len(pts) - 1)
        j = min(int(t), len(pts) - 2)
        f = t - j
        a, b, c, d = p[j], p[j + 1], p[j + 2], p[j + 3]
        q = 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3)
        out.append((q[:3], max(float(q[3]), 0.007)))
    return out


def leg(f, pts, hoof_dir, hind=False):
    """pts: shoulder/hip, elbow/stifle, knee/hock, fetlock, hoof centre (x, y, z)."""
    a, b, c, d, h = [V(*p) for p in pts]
    if hind:
        f.cone(a, b, 0.19, 0.145, 0.07)
        f.cone(b, c, 0.135, 0.078, 0.05)
        f.cone(c + V(0, 0.045, -0.045), c + V(0, -0.06, -0.005), 0.05, 0.062, 0.025)    # point of the hock
        f.ell((a + b) / 2 + V(math.copysign(0.07, a[0]), 0.02, 0.03), (0.075, 0.17, 0.07), k=0.025)
        f.ell((a + b) / 2 + V(math.copysign(0.07, a[0]), 0.0, -0.11), (0.06, 0.18, 0.06), k=0.025)
    else:
        f.cone(a, b, 0.165, 0.13, 0.07)
        f.cone(b, c, 0.125, 0.086, 0.05)
        f.ell((b * 0.7 + c * 0.3) + V(math.copysign(0.045, a[0]), 0, 0.045), (0.05, 0.12, 0.05), k=0.03)  # forearm
        f.ell(c + V(0, 0.005, 0.02), (0.088, 0.088, 0.085), k=0.02)                    # knee
    f.cone(c, d, 0.074, 0.062, 0.03)
    f.cone(c * 0.85 + d * 0.15 + V(0, 0, -0.03), d + V(0, 0, -0.03), 0.034, 0.034, 0.02)   # tendon
    f.ell(d, (0.079, 0.062, 0.08), k=0.02)                                             # fetlock
    f.cone(d, h, 0.062, 0.078, 0.02)
    q = V(*hoof_dir)
    q = q / np.linalg.norm(q)
    side = np.cross(V(0, 1, 0), q) if abs(q[1]) < 0.9 else V(1, 0, 0)
    side = side / np.linalg.norm(side)
    # Cloven hoof: two claws flaring from the coronet, parted by a slit that opens towards the toe, and
    # two dew claws behind the fetlock.
    up = (d - h) / np.linalg.norm(d - h)
    f.hooves.append(h)
    for s in (-1, 1):
        f.cone(h + side * 0.034 * s + q * 0.012 + up * 0.050, h + side * 0.046 * s + q * 0.050 - up * 0.022, 0.050, 0.064, 0.006)
        f.cone(h + side * 0.040 * s - q * 0.015 + up * 0.035, h + side * 0.044 * s - q * 0.020 - up * 0.022, 0.048, 0.056, 0.012)
        f.ell(d + side * 0.034 * s - q * 0.070 - up * 0.015, (0.021, 0.030, 0.021), k=0.012)
    f.cone(h + q * 0.075 + up * 0.055, h + q * 0.125 - up * 0.045, 0.010, 0.026, 0.005, True)
    f.cone(h + q * 0.045 - up * 0.045, h + q * 0.125 - up * 0.045, 0.012, 0.024, 0.005, True)


def head(f, poll, yaw, pitch, horn_roll=0.0, size=1.18):
    """Skull frame: origin at the poll, z along the face to the muzzle, y out of the brow."""
    m = rot(yaw, pitch)
    p0 = V(*poll)
    at = lambda x, y, z: p0 + m @ (V(x, y, z) * size)
    ell = lambda c, r, k, cut=False: f.ell(at(*c), tuple(v * size for v in r), m, k, cut)
    cone = lambda a, b, ra, rb, k, cut=False: f.cone(at(*a), at(*b), ra * size, rb * size, k, cut)
    f.face = at(0, -0.06, 0.36)
    f.skull = (p0, m, size)
    f.nostrils = [at(s * 0.062, -0.046, 0.512) for s in (-1, 1)]
    f.eyes = [at(s * 0.098, -0.030, 0.180) for s in (-1, 1)]                           # balls set into the sockets after decimating
    slab = lambda c, h, t, rnd, k, cut=False: f.box(at(*c), tuple(v * size for v in h), m @ rot(*t), rnd * size, k, cut)
    ell((0, -0.04, 0.02), (0.132, 0.135, 0.15), 0.05)                                  # cranium
    slab((0, 0.026, 0.07), (0.092, 0.050, 0.10), (0, 0.10), 0.034, 0.035)              # flat brow, square at the temples
    cone((0, -0.045, 0.13), (0, -0.066, 0.42), 0.106, 0.080, 0.03)                     # sides of the face
    slab((0, -0.022, 0.28), (0.050, 0.055, 0.17), (0, 0.09), 0.016, 0.035)             # nasal bridge: a flat strip
    slab((0, -0.074, 0.452), (0.084, 0.060, 0.062), (0, 0.16), 0.034, 0.03)            # muzzle, broad and square
    cone((0, -0.155, 0.06), (0, -0.155, 0.40), 0.086, 0.062, 0.035)                    # lower jaw
    slab((0, -0.168, 0.432), (0.066, 0.034, 0.066), (0, 0.0), 0.028, 0.02)             # chin
    for s in (-1, 1):
        ell((s * 0.088, -0.11, 0.09), (0.054, 0.11, 0.125), 0.03)                      # cheek
        slab((s * 0.090, 0.020, 0.146), (0.034, 0.022, 0.062), (s * -0.22, 0.20), 0.018, 0.040)   # brow ridge, overhanging the eye
        cone((s * 0.100, -0.074, 0.19), (s * 0.078, -0.082, 0.33), 0.024, 0.012, 0.035)           # cheekbone, dying out towards the muzzle
        ell((s * 0.132, -0.028, 0.182), (0.034, 0.034, 0.056), 0.020, True)                       # socket
        ell((s * 0.058, -0.046, 0.494), (0.038, 0.036, 0.034), 0.018)                             # nostril wing, a raised ring
        cone((s * 0.072, -0.044, 0.545), (s * 0.044, -0.048, 0.480), 0.024, 0.021, 0.005, True)   # nostril, a deep round hole
        cone((s * 0.070, -0.040, 0.528), (s * 0.094, -0.022, 0.500), 0.012, 0.006, 0.006, True)   # its slit, running up and back
        cone((s * 0.100, -0.137, 0.36), (s * 0.086, -0.137, 0.51), 0.007, 0.009, 0.008, True)      # mouth
    cone((-0.08, -0.137, 0.512), (0.08, -0.137, 0.512), 0.009, 0.009, 0.008, True)
    # Crescent horns and drooping ears follow the turn of the head but stay upright.
    h = rot(yaw, pitch * 0.25, horn_roll)
    q0 = p0 + m @ V(0, 0.01, -0.01)
    for s in (-1, 1):
        crescent = [(0.05, -0.03, 0.0, 0.09), (0.19, -0.07, -0.04, 0.09), (0.33, -0.055, -0.09, 0.08),
                    (0.43, 0.025, -0.12, 0.066), (0.465, 0.13, -0.12, 0.052), (0.43, 0.235, -0.095, 0.037),
                    (0.395, 0.31, -0.07, 0.024), (0.39, 0.37, -0.05, 0.011)]
        pts = [(q0 + h @ V(s * x, y, z), r) for (x, y, z), r in smooth_path(crescent, 20)]
        f.chain(pts, 0.012)
        f.chain([(q0 + h @ V(s * 0.13, -0.14, -0.03), 0.034), (q0 + h @ V(s * 0.23, -0.175, -0.05), 0.042),
                 (q0 + h @ V(s * 0.32, -0.205, -0.055), 0.014)], 0.012)


def torso(f):
    f.ell((0, 0.885, -0.08), (0.37, 0.475, 0.68), k=0.05)                              # barrel, belly at knee height
    f.ell((0, 0.96, -0.56), (0.31, 0.35, 0.33), k=0.1)                                 # croup
    f.ell((0, 0.91, 0.42), (0.34, 0.46, 0.38), k=0.1)                                  # chest
    f.ell((0, 1.25, 0.22), (0.18, 0.21, 0.34), k=0.12)                                 # hump over the withers
    f.cone((0, 1.23, -0.68), (0, 1.27, 0.05), 0.08, 0.08, 0.1)                         # spine
    f.ell((0, 0.64, 0.58), (0.17, 0.21, 0.24), k=0.08)                                 # brisket
    for s in (-1, 1):
        f.ell((s * 0.19, 0.99, 0.33), (0.14, 0.27, 0.15), rot(0, -0.3), 0.11)         # shoulder blade, flat under the hide
        f.ell((s * 0.27, 0.96, 0.12), (0.1, 0.2, 0.085), rot(0, -0.35), 0.05)          # muscle behind it
        f.ell((s * 0.29, 0.80, 0.27), (0.1, 0.16, 0.13), k=0.025)                      # triceps
        f.ell((s * 0.26, 0.80, 0.56), (0.11, 0.16, 0.12), k=0.03)                      # point of the shoulder
        f.ell((s * 0.22, 0.92, -0.62), (0.14, 0.29, 0.2), rot(0, 0.2), 0.03)           # thigh
        f.ell((s * 0.27, 1.02, -0.52), (0.09, 0.14, 0.09), rot(0, 0.5), 0.025)
        f.ell((s * 0.25, 1.0, -0.74), (0.08, 0.17, 0.08), rot(0, 0.2), 0.025)
        f.ell((s * 0.18, 1.18, -0.54), (0.1, 0.075, 0.12), k=0.03)                     # hip bone
        f.ell((s * 0.25, 0.74, -0.45), (0.075, 0.18, 0.1), k=0.06)                    # stifle fold
        f.cone((s * 0.43, 1.12, 0.02), (s * 0.43, 0.68, 0.06), 0.045, 0.035, 0.06, True)     # behind the shoulder
        f.cone((s * 0.43, 1.10, -0.36), (s * 0.43, 0.72, -0.31), 0.05, 0.035, 0.06, True)    # flank hollow
    f.ell((0, 0.45, -0.40), (0.065, 0.08, 0.11), k=0.04)


def rear(f):
    """Left in the photographs: standing square, head raised and turned a little to the viewer."""
    torso(f)
    poll, yaw, pitch = (-0.13, 1.475, 0.74), -0.6, 0.3
    f.cone((0, 1.05, 0.42), (-0.10, 1.29, 0.74), 0.33, 0.185, 0.1)
    f.cone((0, 0.86, 0.55), (-0.11, 1.17, 0.80), 0.22, 0.11, 0.08)
    f.ell((-0.04, 0.80, 0.72), (0.07, 0.24, 0.13), rot(0, -0.3), 0.07)
    head(f, poll, yaw, pitch)
    leg(f, [(-0.22, 0.85, 0.36), (-0.23, 0.60, 0.27), (-0.23, 0.35, 0.30), (-0.23, 0.13, 0.32), (-0.23, 0.052, 0.35)], (0, 0, 1))
    leg(f, [(0.22, 0.85, 0.42), (0.22, 0.60, 0.40), (0.22, 0.35, 0.44), (0.22, 0.13, 0.42), (0.22, 0.052, 0.46)], (0, 0, 1))
    leg(f, [(-0.20, 0.86, -0.62), (-0.22, 0.62, -0.64), (-0.22, 0.38, -0.80), (-0.22, 0.13, -0.79), (-0.22, 0.052, -0.75)], (0, 0, 1), True)
    leg(f, [(0.20, 0.86, -0.56), (0.21, 0.62, -0.44), (0.21, 0.38, -0.46), (0.21, 0.13, -0.32), (0.21, 0.052, -0.27)], (0, 0, 1), True)
    tail = [(0, 1.17, -0.80, 0.05), (0, 1.04, -0.92, 0.036), (-0.02, 0.92, -0.98, 0.028), (-0.03, 0.93, -1.08, 0.026),
            (-0.04, 1.02, -1.16, 0.04), (-0.05, 1.02, -1.22, 0.012)]
    f.chain(smooth_path(tail, 16), 0.012)


def front(f):
    """Right in the photographs: striding, head turned back to the viewer, left foreleg lifted."""
    torso(f)
    poll, yaw, pitch = (-0.17, 1.485, 0.66), -2.2, 0.28
    f.cone((0, 1.02, 0.46), (-0.06, 1.27, 0.68), 0.34, 0.2, 0.1)
    f.cone((0, 0.80, 0.60), (-0.12, 1.14, 0.70), 0.23, 0.13, 0.08)
    f.ell((-0.02, 0.74, 0.76), (0.08, 0.24, 0.1), rot(0, -0.2), 0.07)
    head(f, poll, yaw, pitch)
    leg(f, [(-0.22, 0.85, 0.36), (-0.23, 0.60, 0.33), (-0.23, 0.36, 0.41), (-0.23, 0.14, 0.51), (-0.23, 0.052, 0.55)], (0, 0, 1))
    # Lifted: forearm forward to a high knee, cannon folded back, hoof hanging behind it.
    leg(f, [(0.18, 0.85, 0.50), (0.17, 0.76, 0.74), (0.14, 0.58, 0.96), (0.11, 0.35, 0.78), (0.10, 0.27, 0.67)], (0, -0.55, -0.8))
    leg(f, [(-0.20, 0.86, -0.62), (-0.22, 0.62, -0.70), (-0.22, 0.36, -0.90), (-0.22, 0.14, -0.96), (-0.22, 0.052, -0.94)], (0, 0, 1), True)
    leg(f, [(0.20, 0.86, -0.54), (0.21, 0.62, -0.40), (0.21, 0.38, -0.40), (0.21, 0.14, -0.22), (0.21, 0.052, -0.16)], (0, 0, 1), True)
    tail = [(0, 1.14, -0.80, 0.05), (0.01, 1.0, -0.94, 0.036), (0.03, 0.97, -1.06, 0.028), (0.05, 1.03, -1.17, 0.028),
            (0.06, 1.07, -1.25, 0.036), (0.06, 1.06, -1.30, 0.012)]
    f.chain(smooth_path(tail, 16), 0.012)


def lumps(f, seed):
    """The modelled clay shows as shallow uneven planes over the muscles."""
    r = np.random.default_rng(seed)
    x, y, z = f.ax[0][:, None, None], f.ax[1][None, :, None], f.ax[2][None, None, :]
    n = np.zeros_like(f.d)
    for _ in range(26):
        a = r.normal(size=3)
        a = a / np.linalg.norm(a) * r.uniform(12, 44)
        n += np.sin(a[0] * x + a[1] * y + a[2] * z + r.uniform(0, 6.3)).astype(np.float32)
    body = np.clip((y - 0.45) * 5, 0, 1) * np.clip((1.36 - y) * 6, 0, 1) * np.clip((0.7 - z) * 6, 0, 1)
    c = f.face
    body = body * np.clip((np.sqrt((x - c[0]) ** 2 + (y - c[1]) ** 2 + (z - c[2]) ** 2) - 0.34) * 8, 0, 1)
    # Chunkier over the shoulder and the haunch, where the hide bunches.
    bunch = np.exp(-((z - 0.30) / 0.24) ** 2 - ((y - 0.92) / 0.27) ** 2) + np.exp(-((z + 0.64) / 0.24) ** 2 - ((y - 0.92) / 0.30) ** 2)
    f.d += (0.0024 + 0.0030 * bunch) * n * body
    np.maximum(f.d, -y, out=f.d)                  # the hooves stand on the plinth


def build(pose, seed, x, z, yaw):
    f = Field()
    pose(f)
    lumps(f, seed)
    grid = openvdb.FloatGrid(0.3)
    grid.copyFromArray(f.d)
    pts, tris, quads = grid.convertToPolygons(0.0, 0.0)
    pts = pts * STEP + f.lo
    m = rot(yaw)
    keep_head = pts[:, 1] > 1.12
    keep_head &= pts[:, 2] > 0.25
    face = keep_head & (np.linalg.norm(pts - f.face, axis=1) < 0.27)
    feet = np.min([np.linalg.norm(pts - h - V(0, 0.02, 0.03), axis=1) for h in f.hooves], axis=0) < 0.15
    eyes = np.min([np.linalg.norm(pts - e, axis=1) for e in f.eyes], axis=0) < 0.062
    nose = np.min([np.linalg.norm(pts - e, axis=1) for e in f.nostrils], axis=0) < 0.062
    eyes |= nose
    pts = pts @ m.T + V(x, 0, z)
    me = bpy.data.meshes.new("buffalo")
    # Three.js (x, y up, z) -> Blender (x, -z, y); OpenVDB winds inwards for a mesh.
    me.from_pydata([(p[0], -p[2], p[1]) for p in pts.tolist()], [], [t[::-1] for t in quads.tolist()] + [t[::-1] for t in tris.tolist()])
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.verts.ensure_lookup_table()
    seen, best = set(), []
    for v in bm.verts:
        if v in seen:
            continue
        part, stack = [], [v]
        seen.add(v)
        while stack:
            w = stack.pop()
            part.append(w)
            for e in w.link_edges:
                o = e.other_vert(w)
                if o not in seen:
                    seen.add(o)
                    stack.append(o)
        if len(part) > len(best):
            best = part
    live = set(best)
    if bm.calc_volume(signed=True) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    ob = bpy.data.objects.new("buffalo", me)
    bpy.context.collection.objects.link(ob)
    drop = [v for v in bm.verts if v not in live]
    if len(drop) > 0.01 * len(bm.verts):
        raise ValueError(f"{len(drop)} loose vertices: a part does not touch the body")
    bmesh.ops.delete(bm, geom=drop, context='VERTS')      # tiny closed pockets inside the union
    mask = bm.verts.layers.int.new("head")
    for i, v in enumerate(list(bm.verts)):
        v[mask] = 3 if eyes[v.index] else 4 if feet[v.index] else int(keep_head[v.index]) + int(face[v.index])
    bm.verts.index_update()
    head_ids = [v.index for v in bm.verts if v[mask] == 1]
    face_ids = [v.index for v in bm.verts if v[mask] == 2]
    eye_ids = [v.index for v in bm.verts if v[mask] == 3]
    hoof_ids = [v.index for v in bm.verts if v[mask] == 4]
    bm.verts.layers.int.remove(mask)
    bm.to_mesh(me)
    bm.free()
    group = ob.vertex_groups.new(name="head")
    group.add(list(range(len(me.vertices))), 1.0, 'REPLACE')
    group.add(head_ids, 0.86, 'REPLACE')
    group.add(face_ids, 0.66, 'REPLACE')          # collapsed later than the body
    group.add(eye_ids, 0.20, 'REPLACE')
    group.add(hoof_ids, 0.60, 'REPLACE')
    dec = ob.modifiers.new("decimate", 'DECIMATE')
    dec.vertex_group = "head"
    dec.vertex_group_factor = 1.0
    dec.ratio = TARGET / len(me.polygons)
    dg = bpy.context.evaluated_depsgraph_get()
    out = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    # The full-resolution field gives the decimated mesh its normals, so folds and lids still shade.
    co = np.array([v.co for v in out.vertices])
    q = (np.stack([co[:, 0], co[:, 2], -co[:, 1]], 1) - V(x, 0, z)) @ m
    n = np.stack([f.sample(q + e) - f.sample(q - e) for e in np.eye(3) * STEP], 1) @ m.T
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-6)
    out.shade_smooth()
    out.normals_split_custom_set_from_vertices([(a, -c, b) for a, b, c in n.tolist()])
    bpy.data.objects.remove(ob)
    near = sum(1 for p in out.polygons if min(np.linalg.norm((np.array([p.center[0], p.center[2], -p.center[1]]) - V(x, 0, z)) @ m - e) for e in f.eyes) < 0.075)
    print("triangles round the eyes", near)
    print("buffalo", len(me.polygons), "->", len(out.polygons))
    out.materials.clear()
    return out, [V(x, 0, z) + m @ e for e in f.eyes], rims(f, V(x, 0, z), m)


def rolled(f, offset, turn, n, k, place, closed=True, side=1):
    """A rim given in the skull's frame: place(cos, sin around, cos, sin across or the row) -> x, y, z."""
    p0, m, size = f.skull
    bm = bmesh.new()
    rings = []
    for i in range(n):
        t = 2 * math.pi * i / n
        ring = []
        for j in range(k):
            a = 2 * math.pi * j / k
            q = offset + turn @ (p0 + m @ (V(*(place(math.cos(t), math.sin(t), math.cos(a), math.sin(a)) if closed else place(math.cos(t), math.sin(t), j))) * size))
            ring.append(bm.verts.new((float(q[0]), -float(q[2]), float(q[1]))))
        rings.append(ring)
    for i in range(n):
        for j in range(k if closed else k - 1):
            bm.faces.new((rings[i][j], rings[(i + 1) % n][j], rings[(i + 1) % n][(j + 1) % k], rings[i][(j + 1) % k]))
    if closed:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    elif side < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.normal_update()
    me = bpy.data.meshes.new("rim")
    bm.to_mesh(me)
    bm.free()
    me.shade_smooth()
    me.normals_split_custom_set_from_vertices([tuple(v.normal) for v in me.vertices])
    return me


def rims(f, offset, turn):
    """Eyelids and nostril rims, too fine for the field's grid."""
    out = []
    for side in (-1, 1):
        def lid(c, s, o, u):                       # almond round the ball, heavier above
            w = 0.0135 if s > 0.05 else 0.0095
            return (side * (0.1060 - 0.0045 * c + w * 0.8 * u), -0.030 + (0.0255 + w * o) * s * (1.0 if s > 0 else 0.9) - 0.006 * c, 0.181 + (0.043 + w * o) * c)

        def nostril(c, s, j):                      # skin rolling over an oval edge into a deep dark hole
            g, w = [(0.0315, -0.006), (0.0265, 0.0015), (0.0215, 0.0015), (0.0180, -0.004), (0.0150, -0.016), (0.0040, -0.030)][j]
            x, y = 0.86 * g * c, 1.02 * g * s
            return (side * (0.0630 + 0.80 * x + 0.60 * w), -0.044 + y + 0.25 * x, 0.5165 - 0.60 * x + 0.80 * w)
        out += [rolled(f, offset, turn, 18, 6, lid), rolled(f, offset, turn, 14, 6, nostril, False, side)]
    return out


def eyeball(c, r=0.037):
    """A smooth ball: the field's grid is too coarse for something this small."""
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r)
    bmesh.ops.translate(bm, vec=(float(c[0]), -float(c[2]), float(c[1])), verts=bm.verts[:])
    me = bpy.data.meshes.new("eye")
    bm.to_mesh(me)
    bm.free()
    me.shade_smooth()
    me.normals_split_custom_set_from_vertices([tuple(v.normal) for v in me.vertices])
    return me


pair = [build(front, 5, 0.12, 1.0, 0.0), build(rear, 9, -0.16, -0.92, 0.0)]
objs = []
for me in [body for body, _, _ in pair] + [eyeball(c) for _, eyes, _ in pair for c in eyes] + [ring for _, _, rings in pair for ring in rings]:
    ob = bpy.data.objects.new("buffalo", me)
    bpy.context.collection.objects.link(ob)
    objs.append(ob)
with bpy.context.temp_override(active_object=objs[0], selected_editable_objects=objs):
    bpy.ops.object.join()
merged = objs[0].data
merged.name = "TheCenterBronzeBulls"

write_mesh(
    merged,
    "theCenterBronzeBulls",
    sys.argv[sys.argv.index("--") + 1],
    "Original Blender reconstruction of Samues Leung's bronze water buffalo pair at The Center (0.1 mm units).",
    normals=True,
)
