"""The body surface of a Hong Kong Alexander Dennis Enviro500 MMC, 12.8 m, shared by the
Blender recipes for the bus (studio/tools/hk-bus.py). Metres, Blender axes: +X to the front,
+Y to the nearside (the kerb, doors), +Z up, origin on the ground under the middle.

The numbers come from the operators' published dimensions (12.8 x 2.55 m, about 4.4 m
tall) and from photographs on Wikimedia Commons listed in docs/props.md; heights of window
bands, the rake of the windscreens and the radii are measured on those photographs.
src/shared/props/bus.js repeats the constants marked SHARED, which place its painted
livery, windows and glass on this surface.
"""
from math import sqrt, pi, atan2

L = 12.8                 # SHARED length
H = 4.40                 # SHARED height to the roof
XF, XR = 6.40, -6.40     # SHARED front and rear faces at bumper height
AXLES = (3.75, -2.50, -3.90)   # SHARED front, drive, tag axle
WHEEL_R = 0.52           # SHARED 295/80 R22.5
ARCH_R = 0.60            # SHARED wheel-arch opening
BOTTOM = 0.28            # underside of the body skirt
RCF, RCR = 0.42, 0.40    # SHARED plan radius of the front and rear corners
ROOF_SIDE_R, ROOF_FRONT_R, ROOF_REAR_R = 0.26, 0.38, 0.42   # SHARED
FRONT_TUCK = (0.20, 0.62)   # SHARED the front lower edge curves back 0.20 m below z 0.62
REAR_TUCK = (0.14, 0.55)    # SHARED and the rear 0.14 m below z 0.55
SKIRT_TUCK = (0.06, 0.48)   # SHARED the sides turn under 6 cm below z 0.48


def _quarter(depth, top, z):
    """How far a quarter-ellipse edge has curved in at height z (0 at `top` and above)."""
    if z >= top:
        return 0.0
    k = min((top - z) / (top - BOTTOM), 1.0)
    return depth * (1 - sqrt(max(1 - k * k, 0)))


def half_width(z):
    """SHARED half width: 2.55 m, a slight tuck at the skirt, tumblehome above 2.55 m,
    the roof edge rounded."""
    w = 1.275 - _quarter(*SKIRT_TUCK, z)
    if z > 2.55:
        w -= (min(z, 4.0) - 2.55) / 1.45 * 0.028
    top = H - ROOF_SIDE_R
    if z > top:
        d = min(z - top, ROOF_SIDE_R)
        w -= ROOF_SIDE_R - sqrt(max(ROOF_SIDE_R ** 2 - d * d, 0))
    return w


def front_x(z):
    """SHARED front face: upright bumper and lower panel, the lower windscreen raked back
    slightly, the destination band, the upper windscreen raked more, then the front dome."""
    if z < 0.95:
        return XF - _quarter(*FRONT_TUCK, z)
    if z < 1.00:
        return XF - (z - 0.95) * 0.4
    if z < 2.22:
        return 6.38 - (z - 1.00) * 0.072
    if z < 2.95:
        return 6.292 - (z - 2.22) * 0.03
    if z < 4.02:
        return 6.270 - (z - 2.95) * 0.10
    d = min(z - 4.02, ROOF_FRONT_R)
    return 6.163 - ROOF_FRONT_R + sqrt(max(ROOF_FRONT_R ** 2 - d * d, 0))


def rear_x(z):
    """SHARED rear face: upright, rounded into the roof."""
    if z < REAR_TUCK[1]:
        return XR + _quarter(*REAR_TUCK, z)
    top = H - ROOF_REAR_R
    if z <= top:
        return XR
    d = min(z - top, ROOF_REAR_R)
    return XR + ROOF_REAR_R - sqrt(max(ROOF_REAR_R ** 2 - d * d, 0))


def radii(z):
    w = half_width(z)
    return min(RCF, w - 0.05), min(RCR, w - 0.05)


# SHARED unrolled texture coordinate (metres) around one half of the body, rear centre to
# front centre: rear face 0 .. 1.275 - RCR, the rear corner, the side at x + K, the front
# corner, the front face FC - |y| up to FC at the centre line. K and FC make the corners
# their true arc length at full width.
K = 1.275 - XR + RCR * (pi / 2 - 2)
FC = K + XF + 1.275 + RCF * (pi / 2 - 2)


def unrolled(x, y, z):
    """Texture metres for a point on the outside of one half (y measured as |y|)."""
    y = abs(y)
    w = half_width(z)
    rcf, rcr = radii(z)
    s0, s1 = rear_x(z) + rcr, front_x(z) - rcf
    if s0 <= x <= s1:
        return x + K
    if x > s1:
        straight = w - rcf
        if y <= straight:
            return FC - y
        a = atan2(x - s1, y - straight)            # 0 on the side, pi/2 on the front
        a = min(max(a, 0), pi / 2)
        start, end = s1 + K, FC - straight
        return start + (end - start) * a / (pi / 2)
    straight = w - rcr
    if y <= straight:
        return y
    a = atan2(s0 - x, y - straight)
    a = min(max(a, 0), pi / 2)
    start, end = s0 + K, straight
    return start + (end - start) * a / (pi / 2)


def surface_front(y, z, out=0.0):
    """A point on the front face or its corners for a given |y| <= half width, pushed out
    along the plan normal by `out`. Returns (x, y, z) with the sign of y kept."""
    s = -1 if y < 0 else 1
    y = abs(y)
    w = half_width(z)
    rcf, _ = radii(z)
    straight = w - rcf
    xf = front_x(z)
    if y <= straight:
        return (xf + out, s * y, z)
    dy = min(y - straight, rcf)
    dx = sqrt(max(rcf * rcf - dy * dy, 0))
    cx = xf - rcf
    nx, ny = dx / rcf, dy / rcf
    return (cx + dx + nx * out, s * (straight + dy + ny * out), z)


def surface_rear(y, z, out=0.0):
    s = -1 if y < 0 else 1
    y = abs(y)
    w = half_width(z)
    _, rcr = radii(z)
    straight = w - rcr
    xr = rear_x(z)
    if y <= straight:
        return (xr - out, s * y, z)
    dy = min(y - straight, rcr)
    dx = sqrt(max(rcr * rcr - dy * dy, 0))
    cx = xr + rcr
    nx, ny = dx / rcr, dy / rcr
    return (cx - dx - nx * out, s * (straight + dy + ny * out), z)
