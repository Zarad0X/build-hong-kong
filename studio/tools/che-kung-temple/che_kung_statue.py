"""Sha Tin Che Kung Temple colossal gilded General Che Kung statue (沙田車公大元帥金身立像).
Blender -b --factory-startup --python-exit-code 1 -P studio/tools/che-kung-temple/che_kung_statue.py -- src/landmarks/che-kung-temple/close/che-kung-statue.js
Local metres: origin at pedestal base bottom (Z=0, placed atop altar dais), total height ~7.85 m,
facing -Y in Blender (+Z in Three.js).
Matches 202511_Che_Kung_Temple,_Sha_Tin_03.jpg (30.jpg) & Che_Kung_Temple_Interior_201810.jpg:
- towering standing Song-dynasty general rising nearly to the coffered nave ceiling;
- dignified bearded face with calm furrowed sword-brows, narrow solemn almond eyes gazing downward,
  straight aquiline nose, stern lips, sweeping moustache & neatly sculpted chin beard;
- Song-dynasty winged battle helmet with ornate brow diadem, scrolled side ear-wings, flared nape guard & compact lotus topknot;
- continuous sloped armoured shoulders with ferocious beast-head pauldrons (吞肩獸), smooth flowing scale sleeves
  (no segmented spheres), circular chest mirror boss (護心鏡), fish-scale torso & thigh armour beneath
  dramatic sweeping pleated battle-robe drapes & billowing waist sash;
- authentic asymmetric pose: left hand resting naturally atop the pommel of a tall vertical grounded Song broadsword,
  right hand gripping diagonally across the ribbed sword hilt below the pommel.
Constructed deterministically via a 1.6 cm OpenVDB signed distance field with analytic full-res SDF normals
and SDF ambient occlusion + height packed into UVs (u = AO [0..1] for dark antique bronze crevices vs gleaming
raised gold leaf, v = height/detail [0..1]), ~8,600 triangles, <360 KB.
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

STEP = 0.0165
TARGET_TRIS = 9800
V = lambda *p: np.array(p, dtype=np.float32)


def rot(yaw=0.0, pitch=0.0, roll=0.0):
    """Columns are local x, y, z axes. Right-handed: X right, Y up, Z forward (+Z front)."""
    cy, sy = math.cos(yaw), math.sin(yaw)
    cp, sp = math.cos(pitch), math.sin(pitch)
    cr, sr = math.cos(roll), math.sin(roll)
    ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
    rx = np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]])
    rz = np.array([[cr, -sr, 0], [sr, cr, 0], [0, 0, 1]])
    return (ry @ rx @ rz).astype(np.float32)


class Field:
    """Signed distance field in Three.js-aligned coords: X right, Y up, Z forward (+Z front)."""
    lo = V(-1.82, -0.06, -1.16)
    hi = V(1.82, 8.02, 1.56)

    def __init__(self):
        n = np.ceil((self.hi - self.lo) / STEP).astype(int)
        self.ax = [self.lo[i] + STEP * np.arange(n[i], dtype=np.float32) for i in range(3)]
        self.d = np.full(tuple(n), 0.34, dtype=np.float32)

    def _box(self, lo, hi, pad):
        s = tuple(
            slice(
                max(0, int((lo[i] - pad - self.lo[i]) / STEP)),
                min(len(self.ax[i]), max(1, int((hi[i] + pad - self.lo[i]) / STEP) + 1)),
            )
            for i in range(3)
        )
        x, y, z = (self.ax[i][s[i]] for i in range(3))
        return s, x[:, None, None], y[None, :, None], z[None, None, :]

    def _join(self, s, e, k, cut):
        d = self.d[s]
        if k <= 1e-4:
            self.d[s] = np.maximum(d, -e) if cut else np.minimum(d, e)
            return
        if cut:
            e = -e
            h = np.clip(0.5 - 0.5 * (d - e) / k, 0.0, 1.0)
            self.d[s] = d + (e - d) * h + k * h * (1.0 - h)
        else:
            h = np.clip(0.5 + 0.5 * (d - e) / k, 0.0, 1.0)
            self.d[s] = d + (e - d) * h - k * h * (1.0 - h)

    def ell(self, c, r, m=None, k=0.04, cut=False):
        c, r = V(*c), V(*r)
        s, x, y, z = self._box(c - r.max(), c + r.max(), k + 0.14)
        x, y, z = x - c[0], y - c[1], z - c[2]
        if m is not None:
            x, y, z = (m[0, i] * x + m[1, i] * y + m[2, i] * z for i in range(3))
        k0 = np.sqrt((x / r[0]) ** 2 + (y / r[1]) ** 2 + (z / r[2]) ** 2)
        k1 = np.sqrt((x / r[0] ** 2) ** 2 + (y / r[1] ** 2) ** 2 + (z / r[2] ** 2) ** 2) + 1e-6
        self._join(s, k0 * (k0 - 1.0) / k1, k, cut)

    def cone(self, a, b, ra, rb, k=0.04, cut=False):
        a, b = V(*a), V(*b)
        r = max(ra, rb)
        s, x, y, z = self._box(np.minimum(a, b) - r, np.maximum(a, b) + r, k + 0.14)
        u = b - a
        t = np.clip(((x - a[0]) * u[0] + (y - a[1]) * u[1] + (z - a[2]) * u[2]) / max(float(u @ u), 1e-8), 0.0, 1.0)
        e = np.sqrt((x - a[0] - t * u[0]) ** 2 + (y - a[1] - t * u[1]) ** 2 + (z - a[2] - t * u[2]) ** 2) - (ra + (rb - ra) * t)
        self._join(s, e, k, cut)

    def box(self, c, half, m=None, rnd=0.025, k=0.03, cut=False):
        c, half = V(*c), V(*half)
        rad = float(np.linalg.norm(half))
        s, x, y, z = self._box(c - rad, c + rad, k + 0.14)
        x, y, z = x - c[0], y - c[1], z - c[2]
        if m is not None:
            x, y, z = (m[0, i] * x + m[1, i] * y + m[2, i] * z for i in range(3))
        q = [np.abs(v) - max(1e-4, half[i] - rnd) for i, v in enumerate((x, y, z))]
        e = np.sqrt(sum(np.maximum(v, 0.0) ** 2 for v in q)) + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0.0) - rnd
        self._join(s, e, k, cut)

    def cyl_y(self, c, rx, rz, hy, rnd=0.02, k=0.02, cut=False):
        c = V(*c)
        rmax = max(rx, rz)
        s, x, y, z = self._box(c - V(rmax, hy, rmax), c + V(rmax, hy, rmax), k + 0.14)
        x, y, z = x - c[0], y - c[1], z - c[2]
        k0 = np.sqrt((x / rx) ** 2 + (z / rz) ** 2)
        k1 = np.sqrt((x / rx ** 2) ** 2 + (z / rz ** 2) ** 2) + 1e-6
        dr = k0 * (k0 - 1.0) / k1
        dy = np.abs(y) - (hy - rnd)
        e = np.sqrt(np.maximum(dr + rnd, 0.0) ** 2 + np.maximum(dy, 0.0) ** 2) + np.minimum(np.maximum(dr + rnd, dy), 0.0) - rnd
        self._join(s, e, k, cut)

    def torus(self, c, R, r, m=None, k=0.02, cut=False):
        c = V(*c)
        s, x, y, z = self._box(c - (R + r), c + (R + r), k + 0.14)
        x, y, z = x - c[0], y - c[1], z - c[2]
        if m is not None:
            x, y, z = (m[0, i] * x + m[1, i] * y + m[2, i] * z for i in range(3))
        q = np.sqrt(x * x + z * z) - R
        e = np.sqrt(q * q + y * y) - r
        self._join(s, e, k, cut)

    def chain(self, pts, k=0.04, cut=False):
        for (a, ra), (b, rb) in zip(pts, pts[1:]):
            self.cone(a, b, ra, rb, k=k, cut=cut)

    def sample(self, p):
        g = np.clip((p - self.lo) / STEP, 0.0, np.array(self.d.shape, dtype=np.float32) - 1.001)
        i = g.astype(int)
        t = g - i
        out = 0.0
        for a in (0, 1):
            for b in (0, 1):
                for c in (0, 1):
                    w = (t[:, 0] if a else 1.0 - t[:, 0]) * (t[:, 1] if b else 1.0 - t[:, 1]) * (t[:, 2] if c else 1.0 - t[:, 2])
                    out = out + w * self.d[i[:, 0] + a, i[:, 1] + b, i[:, 2] + c]
        return out


def sculpt_che_kung(f):
    # Scale factor from 6.65m -> 7.85m (tall majestic heroic proportions matching 30.jpg!)
    H = 1.18

    def P(x, y, z):
        return (x * 1.14, y * H, z * 1.12)

    def R(rx, ry, rz):
        return (rx * 1.14, ry * H, rz * 1.12)

    # =========================================================================
    # 1. STEPPED LOTUS PLINTH & STURDY WARRIOR BOOTS / GREAVES (Y = 0.00 .. 2.35 m)
    # =========================================================================
    f.cyl_y((0.0, 0.10, 0.06), 1.18, 0.98, 0.10, rnd=0.02, k=0.015)
    f.cyl_y((0.0, 0.24, 0.06), 1.08, 0.90, 0.06, rnd=0.018, k=0.015)
    f.cyl_y((0.0, 0.34, 0.06), 1.00, 0.84, 0.045, rnd=0.016, k=0.015)

    for s in (-1.0, 1.0):
        mb = rot(yaw=s * 0.24)
        f.box(P(s * 0.44, 0.42, 0.18), R(0.19, 0.12, 0.35), m=mb, rnd=0.07, k=0.03)
        f.ell(P(s * 0.47, 0.45, 0.45), R(0.15, 0.10, 0.16), m=mb, k=0.03)
        f.chain([
            (P(s * 0.43, 0.46, 0.05), 0.25),
            (P(s * 0.45, 0.98, 0.07), 0.27),
            (P(s * 0.44, 1.52, 0.11), 0.31),
            (P(s * 0.42, 2.08, 0.06), 0.38),
        ], k=0.05)
        f.torus(P(s * 0.44, 1.00, 0.07), 0.27, 0.036, k=0.018)
        f.ell(P(s * 0.45, 1.54, 0.36), R(0.19, 0.20, 0.10), m=rot(yaw=s * 0.20), k=0.025)

    # =========================================================================
    # 2. FLOWING SONG WAR-ROBE, PARTED DIAGONAL DRAPES & SCALE THIGH ARMOUR (Y = 1.15 .. 4.05 m)
    # =========================================================================
    f.ell(P(0.0, 2.52, -0.02), R(0.84, 1.06, 0.56), k=0.08)
    # Central embroidered battle apron hanging gracefully behind sword
    f.box(P(0.0, 1.94, 0.38), R(0.42, 0.94, 0.22), m=rot(pitch=-0.04), rnd=0.08, k=0.05)

    for s in (-1.0, 1.0):
        # Sweeping sculpted scale-armour thigh tassets (腿裙) with proud hem borders
        mt = rot(yaw=s * 0.42, pitch=-0.04, roll=s * 0.06)
        f.box(P(s * 0.50, 2.04, 0.26), R(0.38, 0.72, 0.24), m=mt, rnd=0.12, k=0.055)
        f.chain([
            (P(s * 0.20, 1.38, 0.44), 0.048),
            (P(s * 0.54, 1.34, 0.38), 0.052),
            (P(s * 0.80, 1.52, 0.14), 0.050),
            (P(s * 0.82, 2.30, 0.00), 0.048),
        ], k=0.025)
        # Graceful sweeping diagonal parted battle-robe folds draping outward /\ over hips (30.jpg!)
        mflap = rot(yaw=s * 0.32, pitch=-0.05, roll=-s * 0.46)
        f.box(P(s * 0.52, 2.78, 0.38), R(0.48, 0.22, 0.14), m=mflap, rnd=0.08, k=0.055)
        f.box(P(s * 0.72, 2.32, 0.16), R(0.28, 0.50, 0.16), m=rot(yaw=s * 0.44, roll=s * 0.16), rnd=0.08, k=0.055)
        # Sweeping folded battle-sash loop billowing behind hips (natural flat fold, not a sphere!)
        f.box(P(s * 0.90, 2.86, -0.18), R(0.24, 0.44, 0.22), m=rot(yaw=s * 0.25, roll=-s * 0.18), rnd=0.10, k=0.06)

    # =========================================================================
    # 3. HEROIC TORSO, CONTINUOUS SLOPED SHOULDERS, BEAST PAULDRONS & BELT (Y = 3.70 .. 6.25 m)
    # =========================================================================
    # Smooth heroic V-taper torso -> natural sloped aristocratic shoulders (slimmer & tighter than R2!)
    f.ell(P(0.0, 3.60, 0.06), R(0.74, 0.68, 0.54), k=0.09)
    f.ell(P(0.0, 4.34, 0.08), R(0.87, 0.74, 0.59), k=0.09)
    f.ell(P(0.0, 4.82, 0.02), R(0.91, 0.44, 0.50), k=0.10)
    # Continuous sloped neck-yoke & overlapping battle-scarf collar (30.jpg!)
    f.cone(P(0.0, 4.92, 0.02), P(0.0, 5.34, 0.02), 0.72, 0.34, k=0.08)
    f.torus(P(0.0, 5.10, 0.04), 0.44, 0.11, m=rot(pitch=0.15), k=0.045)
    f.cyl_y(P(0.0, 5.36, 0.02), 0.28, 0.29, 0.24, rnd=0.05, k=0.035)

    # Ornate contoured war-belt (玉帶) with raised plaques & central beast buckle
    f.cyl_y(P(0.0, 3.22, 0.08), 0.92, 0.68, 0.15, rnd=0.035, k=0.025)
    for k_ang in range(-4, 5):
        ang = k_ang * 0.30
        px = 0.92 * math.sin(ang)
        pz = 0.08 * 1.12 + 0.68 * math.cos(ang)
        f.box((px, 3.22 * H, pz), (0.095, 0.105, 0.055), m=rot(yaw=ang), rnd=0.018, k=0.012)
    f.ell(P(0.0, 3.24, 0.70), R(0.18, 0.14, 0.07), k=0.018)

    # Subtle overlapping abdominal armour bands (smooth convex ridges)
    for il in range(3):
        ly = 3.72 + il * 0.18
        f.torus(P(0.0, ly, 0.08), 0.78 + il * 0.04, 0.065, m=rot(pitch=0.04), k=0.022)

    # Low-relief Song chest mirror medallion (護心鏡) & sweeping diagonal chest trim
    f.ell(P(0.0, 4.56, 0.64), R(0.28, 0.27, 0.08), m=rot(pitch=-0.12), k=0.025)
    f.torus(P(0.0, 4.56, 0.66), 0.26, 0.038, m=rot(pitch=math.pi / 2 - 0.12), k=0.016)
    for s in (-1.0, 1.0):
        f.chain([
            (P(s * 0.28, 5.04, 0.40), 0.050),
            (P(s * 0.52, 4.62, 0.56), 0.052),
            (P(s * 0.48, 4.12, 0.60), 0.050),
            (P(s * 0.18, 4.02, 0.64), 0.046),
        ], k=0.022)

    # Smooth continuous sloped beast-head shoulder pauldrons (吞肩獸) & sculpted lamellar shoulder caps (slimmer profile!)
    for s in (-1.0, 1.0):
        f.chain([
            (P(s * 0.52, 4.92, 0.04), 0.32),
            (P(s * 0.88, 4.72, 0.06), 0.35),
            (P(s * 1.00, 4.28, 0.10), 0.32),
        ], k=0.075)
        # Sculpted lion-head pauldron boss & layered lamellar lames integrated cleanly on outer shoulder
        f.ell(P(s * 1.02, 4.74, 0.16), R(0.13, 0.18, 0.19), m=rot(yaw=s * 0.25), k=0.028)
        f.ell(P(s * 1.10, 4.79, 0.21), R(0.065, 0.055, 0.10), m=rot(yaw=s * 0.25), k=0.016)
        for il in range(3):
            f.torus(P(s * (0.94 + il * 0.03), 4.54 - il * 0.18, 0.09 + il * 0.01), 0.32, 0.034, m=rot(roll=s * 0.20), k=0.016)
        # Crisp curved sleeve-hem trim cuff above elbow
        f.torus(P(s * 1.01, 4.02, 0.12), 0.31, 0.040, m=rot(roll=s * 0.18), k=0.018)

    # =========================================================================
    # 4. FLOWING HEROIC BACK CLOAK WITH DEEP VERTICAL DRAPERY FOLDS (Z < -0.40)
    # =========================================================================
    f.box(P(0.0, 2.75, -0.52), R(0.88, 2.20, 0.16), m=rot(pitch=0.04), rnd=0.10, k=0.07)
    for ix in (-0.60, -0.30, 0.0, 0.30, 0.60):
        f.chain([
            (P(ix * 0.85, 4.86, -0.44), 0.12),
            (P(ix * 0.96, 2.80, -0.60), 0.14),
            (P(ix * 1.04, 0.68, -0.64), 0.13),
        ], k=0.05)

    # =========================================================================
    # 5. SLEEK CONTINUOUS ARMOURED ARMS & AUTHENTIC ASYMMETRIC SWORD POSE (30.jpg!)
    #    Left hand (+X) rests atop the rounded pommel; right hand (-X) grips diagonally
    #    around the sword hilt below it; vertical grounded ceremonial broadsword at X=+0.12, Z=+1.02!
    # =========================================================================
    sw_x = 0.10
    sw_z = 1.00

    # Left arm (+X side of statue): slimmer armoured sleeve curving forward & resting hand atop pommel (Y ≈ 4.50 m)
    f.chain([
        (P(0.97, 4.40, 0.08), 0.26),
        (P(1.04, 3.84, 0.28), 0.24),
        (P(0.82, 3.68, 0.68), 0.21),
        ((0.36, 4.52, 0.96), 0.18),
    ], k=0.05)
    f.torus((0.44, 4.50, 0.94), 0.20, 0.038, m=rot(yaw=1.22, pitch=0.12, roll=math.pi / 2), k=0.016)

    # Right arm (-X side of statue): slimmer sleeve sweeping across abdomen & gripping sword hilt diagonally (Y ≈ 4.18 m)
    f.chain([
        (P(-0.97, 4.40, 0.08), 0.26),
        (P(-1.04, 3.74, 0.26), 0.24),
        (P(-0.74, 3.44, 0.68), 0.21),
        ((-0.18, 4.16, 0.98), 0.18),
    ], k=0.05)
    f.torus((-0.28, 4.14, 0.95), 0.20, 0.038, m=rot(yaw=-1.18, pitch=0.14, roll=math.pi / 2), k=0.016)

    # Left gauntleted hand resting authoritatively ATOP the sword pommel (Y ≈ 4.54 m, curved fingers over front!)
    f.ell((sw_x + 0.06, 4.54, sw_z + 0.03), (0.23, 0.14, 0.18), m=rot(yaw=-0.18, pitch=0.16, roll=-0.12), k=0.025)
    for fi in range(4):
        fx = sw_x - 0.06 + fi * 0.052
        f.cone((fx, 4.58, sw_z + 0.12), (fx, 4.44, sw_z + 0.17), 0.024, 0.020, k=0.008)

    # Right gauntleted hand gripping the sword hilt beneath left hand (Y ≈ 4.18 m, curled fingers around grip!)
    f.ell((sw_x - 0.04, 4.18, sw_z + 0.04), (0.21, 0.14, 0.16), m=rot(roll=0.14), k=0.025)
    for fi in range(4):
        fy = 4.26 - fi * 0.048
        f.cone((sw_x - 0.10, fy, sw_z + 0.15), (sw_x + 0.14, fy - 0.01, sw_z + 0.14), 0.023, 0.021, k=0.008)

    # Tall Upright Grounded Song Ceremonial Broadsword (寶劍, Y = 0.28 .. 4.62 m at Z = +1.00 m!)
    f.cyl_y((sw_x, 4.30, sw_z), 0.085, 0.08, 0.28, rnd=0.02, k=0.012)
    f.ell((sw_x, 4.56, sw_z), (0.145, 0.11, 0.135), k=0.016)  # rounded pommel under left hand
    # Ornate winged Song cross-guard (劍格) directly beneath right hand (Y ≈ 3.88 m)
    f.box((sw_x, 3.88, sw_z), (0.34, 0.09, 0.105), rnd=0.028, k=0.016)
    for s in (-1.0, 1.0):
        f.ell((sw_x + s * 0.34, 3.90, sw_z), (0.085, 0.115, 0.085), m=rot(roll=s * 0.42), k=0.016)
    # Straight ridged vertical scabbard / broadsword descending cleanly to lotus plinth (Y = 0.28 .. 3.84 m)
    f.box((sw_x, 2.06, sw_z - 0.01), (0.145, 1.78, 0.068), rnd=0.024, k=0.014)
    f.box((sw_x, 2.06, sw_z + 0.055), (0.038, 1.74, 0.024), rnd=0.012, k=0.010)
    for sy in (0.48, 1.48, 2.52, 3.55):
        f.box((sw_x, sy, sw_z - 0.01), (0.168, 0.056, 0.084), rnd=0.018, k=0.010)

    # =========================================================================
    # 6. DIGNIFIED SCULPTED SONG GENERAL FACE & WINGED BATTLE HELMET (Y = 6.20 .. 7.85 m)
    #    Matches 30.jpg: slender solemn oval warrior face, narrow calm downward eyes,
    #    furrowed arched sword-brows, neat moustache & chin beard, broad winged Song helmet!
    # =========================================================================
    hc = V(0.0, 6.82, 0.10)
    hm = rot(pitch=0.18)  # solemn downward gaze onto worshippers below!

    def hp(lx, ly, lz):
        return tuple((hc + hm @ V(lx * 1.12, ly * 1.14, lz * 1.12)).tolist())

    # Noble slender oval-square warrior head
    f.ell(hp(0.0, 0.08, -0.02), (0.37, 0.46, 0.42), m=hm, k=0.05)     # cranium
    f.ell(hp(0.0, -0.05, 0.12), (0.33, 0.40, 0.34), m=hm, k=0.055)    # smooth facial planes
    f.ell(hp(0.0, -0.20, 0.17), (0.26, 0.24, 0.26), m=hm, k=0.05)     # noble jawline
    f.ell(hp(0.0, -0.34, 0.25), (0.15, 0.11, 0.15), m=hm, k=0.04)     # sculpted chin

    # Gentle eye sockets + NARROW SOLEMN ALMOND EYES (NO big bulging round eyes!)
    for s in (-1.0, 1.0):
        f.ell(hp(s * 0.145, 0.040, 0.415), (0.095, 0.058, 0.068), m=hm, k=0.032, cut=True)
        # Subtle recessed eyeball + narrow almond upper/lower eyelids
        f.ell(hp(s * 0.142, 0.038, 0.368), (0.046, 0.026, 0.034), m=hm, k=0.010)
        f.chain([
            (hp(s * 0.082, 0.036, 0.408), 0.016),
            (hp(s * 0.144, 0.056, 0.415), 0.020),
            (hp(s * 0.210, 0.048, 0.386), 0.015),
        ], k=0.011)
        f.chain([
            (hp(s * 0.088, 0.022, 0.406), 0.011),
            (hp(s * 0.144, 0.016, 0.410), 0.013),
            (hp(s * 0.204, 0.026, 0.386), 0.011),
        ], k=0.009)
        # Fierce stern furrowed diagonal sword-brows (劍眉)
        f.chain([
            (hp(s * 0.036, 0.094, 0.440), 0.022),
            (hp(s * 0.136, 0.124, 0.432), 0.026),
            (hp(s * 0.254, 0.150, 0.376), 0.020),
        ], k=0.016)
    f.cone(hp(0.0, 0.082, 0.448), hp(0.0, 0.138, 0.440), 0.014, 0.013, k=0.012, cut=True)

    # Classic straight dignified nose bridge & sculpted nostrils
    f.chain([
        (hp(0.0, 0.096, 0.422), 0.030),
        (hp(0.0, 0.008, 0.464), 0.035),
        (hp(0.0, -0.072, 0.490), 0.042),
    ], k=0.018)
    for s in (-1.0, 1.0):
        f.ell(hp(s * 0.048, -0.084, 0.454), (0.032, 0.024, 0.030), m=hm, k=0.014)

    # Stern sculpted lips + refined sweeping Song moustache (八字鬍) + neat pointed chin beard (NOT a flap!)
    f.ell(hp(0.0, -0.168, 0.428), (0.078, 0.022, 0.030), m=hm, k=0.012)
    f.ell(hp(0.0, -0.208, 0.424), (0.072, 0.024, 0.032), m=hm, k=0.012)
    f.cone(hp(-0.072, -0.188, 0.446), hp(0.072, -0.188, 0.446), 0.010, 0.010, k=0.006, cut=True)
    for s in (-1.0, 1.0):
        f.chain([
            (hp(s * 0.022, -0.140, 0.452), 0.022),
            (hp(s * 0.104, -0.158, 0.440), 0.025),
            (hp(s * 0.182, -0.220, 0.398), 0.022),
            (hp(s * 0.205, -0.320, 0.354), 0.016),
        ], k=0.014)
    # Tapered 3-lock chin beard curving gracefully downward beneath chin
    for bx, b_len, br in ((-0.056, 0.47, 0.036), (0.0, 0.54, 0.046), (0.056, 0.47, 0.036)):
        f.chain([
            (hp(bx, -0.30, 0.37), br),
            (hp(bx * 0.78, -0.41, 0.37), br * 0.76),
            (hp(bx * 0.35, -b_len, 0.34), br * 0.34),
        ], k=0.015)

    # SONG-DYNASTY WINGED GENERAL'S BATTLE HELMET (鳳翅戰盔, 30.jpg!)
    # Compact rounded dome with low ornate lotus finial (NOT a tall spike!) + wide sculpted scrolled ear-wings!
    f.ell(hp(0.0, 0.25, -0.02), (0.43, 0.33, 0.44), m=hm, k=0.028)
    f.ell(hp(0.0, 0.42, -0.04), (0.32, 0.19, 0.34), m=hm, k=0.028)
    # Broad ornate brow-band / diadem (額箍) with crisp arched central cloud crest
    f.torus(hp(0.0, 0.19, 0.00), 0.43, 0.046, m=hm, k=0.016)
    f.ell(hp(0.0, 0.24, 0.42), (0.11, 0.095, 0.045), m=hm, k=0.014)
    # Compact low lotus bud finial on top of helmet dome (matching 30.jpg silhouette!)
    f.cyl_y(hp(0.0, 0.56, -0.03), 0.16, 0.16, 0.042, rnd=0.018, k=0.014)
    f.ell(hp(0.0, 0.66, -0.03), (0.11, 0.10, 0.11), m=hm, k=0.014)

    # Prominent broad Song curved phoenix-wing ear-guards (展翅護耳, matching 30.jpg!)
    for s in (-1.0, 1.0):
        # Sweeping sculpted ear-wing flange flaring gracefully around cheek & temple
        f.chain([
            (hp(s * 0.38, -0.18, 0.08), 0.058),
            (hp(s * 0.46, 0.00, 0.06), 0.072),
            (hp(s * 0.52, 0.18, 0.02), 0.074),
            (hp(s * 0.54, 0.34, -0.04), 0.056),
            (hp(s * 0.42, 0.38, -0.10), 0.044),
        ], k=0.022)
        f.ell(hp(s * 0.48, 0.08, 0.08), (0.046, 0.11, 0.11), m=hm, k=0.016)

    # Flared armoured nape-guard (頓項) sweeping behind neck & ears
    for k_ang in range(-4, 5):
        ang = math.pi + k_ang * 0.25
        sx, sz = math.sin(ang), math.cos(ang)
        f.chain([
            (hp(0.41 * sx, 0.14, 0.41 * sz), 0.058),
            (hp(0.49 * sx, -0.12, 0.47 * sz), 0.068),
            (hp(0.56 * sx, -0.36, 0.51 * sz), 0.064),
        ], k=0.026)

    # =========================================================================
    # 7. DEEP CRISP FISH-SCALE / MOUNTAIN-PATTERN SONG ARMOUR & ROBE PLEAT RELIEF (魚鱗甲 / 山文甲)
    # =========================================================================
    x = f.ax[0][:, None, None]
    y = f.ax[1][None, :, None]
    z = f.ax[2][None, None, :]
    surface_band = np.exp(-(f.d / 0.055) ** 2)

    m_thigh = (
        np.clip((y - 1.38 * H) / 0.10, 0.0, 1.0)
        * np.clip((2.58 * H - y) / 0.12, 0.0, 1.0)
        * np.clip((np.abs(x) - 0.22) / 0.06, 0.0, 1.0)
        * np.clip((0.94 - np.abs(x)) / 0.08, 0.0, 1.0)
        * np.clip((z + 0.08) / 0.12, 0.0, 1.0)
    )
    m_sleeve = (
        np.clip((y - 3.92 * H) / 0.08, 0.0, 1.0)
        * np.clip((4.86 * H - y) / 0.08, 0.0, 1.0)
        * np.clip((np.abs(x) - 0.72) / 0.08, 0.0, 1.0)
        * np.clip((z + 0.34) / 0.12, 0.0, 1.0)
    )
    m_chest = (
        np.clip((y - 3.82 * H) / 0.08, 0.0, 1.0)
        * np.clip((5.02 * H - y) / 0.08, 0.0, 1.0)
        * np.clip((np.abs(x) - 0.22) / 0.06, 0.0, 1.0)
        * np.clip((0.92 - np.abs(x)) / 0.08, 0.0, 1.0)
        * np.clip((z - 0.16) / 0.10, 0.0, 1.0)
    )
    armour_mask = np.clip(m_thigh + m_sleeve + m_chest, 0.0, 1.0) * surface_band

    theta = np.arctan2(x, np.maximum(z + 0.06, 0.05))
    u_sc = theta * 14.0
    v_sc = y * 8.2
    u_shift = u_sc + 0.5 * np.floor(v_sc)
    tile_h = np.cos((u_shift % 1.0 - 0.5) * math.pi) * np.sin((v_sc % 1.0) * math.pi)
    f.d -= 0.032 * tile_h * armour_mask

    # Crisp vertical flowing battle-robe pleat flutes across lower tunic & apron
    robe_mask = (
        np.clip((y - 0.85 * H) / 0.12, 0.0, 1.0)
        * np.clip((3.10 * H - y) / 0.14, 0.0, 1.0)
        * np.clip((z - 0.12) / 0.12, 0.0, 1.0)
        * np.clip((0.88 - np.abs(x)) / 0.10, 0.0, 1.0)
        * surface_band
    )
    f.d -= 0.022 * np.cos(x * 15.0) * robe_mask

    # Flat plinth base at Y = 0
    np.maximum(f.d, -y, out=f.d)


def build_statue():
    f = Field()
    sculpt_che_kung(f)

    grid = openvdb.FloatGrid(0.34)
    grid.copyFromArray(f.d)
    pts, tris, quads = grid.convertToPolygons(0.0, 0.0)
    pts = pts * STEP + f.lo

    me = bpy.data.meshes.new("CheKungRaw")
    me.from_pydata(
        [(p[0], -p[2], p[1]) for p in pts.tolist()],
        [],
        [q[::-1] for q in quads.tolist()] + [t[::-1] for t in tris.tolist()],
    )
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.verts.ensure_lookup_table()

    seen, best = set(), []
    for v in bm.verts:
        if v in seen:
            continue
        comp, stack = [], [v]
        seen.add(v)
        while stack:
            w = stack.pop()
            comp.append(w)
            for e in w.link_edges:
                o = e.other_vert(w)
                if o not in seen:
                    seen.add(o)
                    stack.append(o)
        if len(comp) > len(best):
            best = comp
    live = set(best)
    drop = [v for v in bm.verts if v not in live]
    if len(drop) > 0.02 * len(bm.verts):
        raise ValueError(f"{len(drop)} detached vertices in Che Kung statue SDF!")
    if drop:
        bmesh.ops.delete(bm, geom=drop, context="VERTS")
    if bm.calc_volume(signed=True) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces[:])

    # Preserve dense triangles on face, helmet, hands, sword & front scale armour!
    tier = bm.verts.layers.int.new("tier")
    for v in bm.verts:
        vx, vy, vz = v.co.x, v.co.z, -v.co.y
        if 6.38 < vy < 7.18 and vz > 0.32 and abs(vx) < 0.36:
            v[tier] = 4  # eyes, eyelids, brows, nose, lips, moustache
        elif 6.10 < vy < 7.50 and vz > 0.14 and abs(vx) < 0.56:
            v[tier] = 3  # beard, cheeks, helmet brow & ear-wings
        elif vy > 6.08 or (vz > 0.68 and abs(vx) < 0.56 and 3.65 < vy < 4.82):
            v[tier] = 2  # helmet dome/crest & hands/sword hilt
        elif (vz > 0.10 and 3.65 < vy < 6.08) or (vz > 0.10 and 1.55 < vy < 3.65 and abs(vx) < 1.05):
            v[tier] = 1  # chest mirror, pauldrons, scale sleeves, belt & thigh armour
        else:
            v[tier] = 0

    bm.verts.index_update()
    buckets = {k: [v.index for v in bm.verts if v[tier] == k] for k in range(5)}
    bm.verts.layers.int.remove(tier)
    bm.to_mesh(me)
    bm.free()

    ob = bpy.data.objects.new("CheKungDeityStatue", me)
    bpy.context.collection.objects.link(ob)

    vg = ob.vertex_groups.new(name="detail")
    vg.add(buckets[0], 1.00, "REPLACE")
    vg.add(buckets[1], 0.34, "REPLACE")
    vg.add(buckets[2], 0.30, "REPLACE")
    vg.add(buckets[3], 0.16, "REPLACE")
    vg.add(buckets[4], 0.06, "REPLACE")

    dec = ob.modifiers.new("decimate", "DECIMATE")
    dec.vertex_group = "detail"
    dec.vertex_group_factor = 1.0
    dec.ratio = min(1.0, TARGET_TRIS / max(1, len(me.polygons)))

    dg = bpy.context.evaluated_depsgraph_get()
    out = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    out.materials.clear()

    # Analytic full-res SDF gradient normals + multi-radius SDF Ambient Occlusion encoded into UV!
    co = np.array([v.co for v in out.vertices], dtype=np.float32)
    q = np.stack([co[:, 0], co[:, 2], -co[:, 1]], axis=1)
    eps = STEP * 0.85
    grad = np.stack([f.sample(q + e) - f.sample(q - e) for e in np.eye(3, dtype=np.float32) * eps], axis=1)
    grad /= np.maximum(np.linalg.norm(grad, axis=1, keepdims=True), 1e-6)

    # Multi-scale SDF AO: 0.0 = deep recessed antique bronze crevice, 1.0 = gleaming exposed gold leaf!
    ao = np.zeros(len(q), dtype=np.float32)
    for r_ao, w_ao in ((0.06, 0.38), (0.14, 0.34), (0.28, 0.28)):
        d_s = f.sample(q + grad * r_ao)
        ao += w_ao * np.clip(d_s / r_ao, 0.0, 1.0)
    # Sharpen crevice contrast cleanly into [0.02 .. 0.98]
    u_ao = np.clip((ao - 0.28) / 0.68, 0.02, 0.98)
    v_h = np.clip(q[:, 1] / 7.85, 0.02, 0.98)

    uv_layer = out.uv_layers.new(name="UVMap")
    for loop in out.loops:
        vi = loop.vertex_index
        uv_layer.data[loop.index].uv = (float(u_ao[vi]), float(v_h[vi]))

    out.shade_smooth()
    out.normals_split_custom_set_from_vertices([(a, -c, b) for a, b, c in grad.tolist()])

    bpy.data.objects.remove(ob)
    out.name = "CheKungDeityStatue"
    print(f"CheKungDeityStatue raw {len(me.polygons)} -> decimated {len(out.polygons)} tris")
    return out


mesh = build_statue()
out_path = sys.argv[sys.argv.index("--") + 1]
write_mesh(
    mesh,
    "cheKungDeityStatue",
    out_path,
    "Sha Tin Che Kung Temple colossal gilded General Che Kung statue (Blender 5.2.6 LTS), 0.1 mm units.",
    uv=True,
    normals=True,
)
