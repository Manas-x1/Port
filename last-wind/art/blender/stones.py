"""Rocks, temple masonry, lamp, the fallen."""
from kit import *

SAND = rgb(0xd9ad86)


def stone_paint(name, base, dark, worn, grain=0.16, streaks=0.25, seed=0.0, roughness=0.93):
    a, b = rgb(base), rgb(dark)

    def color(p, n, k):
        c = a.lerp(b, clamp(0.28 + 1.1 * fbm(p, 0.55, 3, seed) + 0.25 * (k - 0.5)))
        c = c * (1 + grain * 2 * fbm(p, 6.0, 2, seed + 2))
        run = clamp(fbm(V((p.x * 2.6, p.y * 0.22, p.z * 2.6)), 1.0, 2, seed + 4) * 2.4) * (1 - abs(n.y))
        return c.lerp(b, streaks * run)  # rain marks that no longer have rain
    return Paint(name, color, roughness, worn=rgb(worn))


BRONZE = Paint('bronze', lambda p, n, k: rgb(0x8a6c3c).lerp(rgb(0x4d6b5c), clamp(0.25 + 1.6 * fbm(p, 3.0, 3, 9))), 0.5, 0.35, worn=rgb(0xc79a56))


# -------------------------------------------------------------- chapter 1

def barrier(index, radius, height):
    seed = 40 + index * 7
    rock, dark, band = rgb(0x8c8780), rgb(0x5d5b58), rgb(0xa3492e)

    def color(p, n, k):
        layer = p.y + 0.4 * fbm(p, 0.35, 2, seed) + 0.12 * p.x
        c = dark.lerp(rock, clamp(0.5 + 0.55 * math.sin(layer * 2.1 + seed) + 0.5 * fbm(p, 1.2, 3, seed)))
        c = c.lerp(band, 0.62 * smooth(0.72, 0.95, math.sin(layer * 1.15 + seed * 1.7)) * clamp(0.6 + fbm(p, 1.5, 2, 1)))
        return c * (1 + 0.3 * fbm(p, 7.0, 2, 3))

    m = Model(f'barrier{index}', seed, ao=2.2, dust=SAND, dust_height=1.1, top_dust=0.55)
    paint = Paint('rock', color, 0.95, worn=rgb(0xa39b90), wear=0.3)
    lean = m.rng.uniform(-0.12, 0.12)

    def warp(p):  # wind-cut hollows along the soft layers
        layer = math.sin((p.y + 0.12 * p.x) * 4.2 + seed) * 0.5 + 0.5
        push = -0.07 * layer * smooth(0.1, 0.8, p.y) + 0.10 * fbm(p, 1.6, 3, seed)
        out = V((p.x, 0, p.z))
        return p + (out.normalized() * push if out.length > 0.05 else V((0, 0, 0)))

    m.add(chisel(radius * 1.16, height, 22, seed, 0.13, (lean, m.rng.uniform(-0.1, 0.1)), crown=0.62), paint, cut=0.48, warp=warp)
    for i in range(m.rng.randint(3, 4)):  # slabs that split off, and blocks at the foot
        a = m.rng.uniform(0, TAU)
        r = m.rng.uniform(0.32, 0.6) * radius
        d = radius * 0.95
        m.add(chisel(r, height * m.rng.uniform(0.16, 0.5), 16, seed + i + 1, 0.06, crown=0.6), paint,
              place(math.cos(a) * d, -0.1, math.sin(a) * d, m.rng.uniform(-0.2, 0.2), a, m.rng.uniform(-0.2, 0.2)), cut=0.4)
    m.save('ch1', smooth_angle=0.7)


# -------------------------------------------------------------- chapter 3

TEMPLE = stone_paint('temple stone', 0x968a9e, 0x6b6079, 0xc4b6bf)
TEMPLE_DARK = stone_paint('temple stone, dark', 0x766b85, 0x544a64, 0xa79aa8, seed=3)
TEMPLE_DUST = rgb(0xa89cab)


def flutes(count, depth):
    def shape(a, r, y):
        return r * (1 - depth * abs(math.sin(a * count / 2)) ** 0.6)
    return shape


def temple_base(m):
    m.add(block(4.0, 0.42, 4.0, 1.0, 0.06), TEMPLE_DARK, cut=0.5)
    m.add(block(3.6, 0.4, 3.6, 0.97, 0.06, y0=0.42), TEMPLE, cut=0.5)
    m.add(lathe([(1.62, 0.8), (1.72, 0.92), (1.72, 1.1), (1.56, 1.24), (1.4, 1.3), (1.4, 1.42), (1.5, 1.5), (1.5, 1.66), (1.32, 1.8)], 32, 0.02), TEMPLE, cut=0.6)


def shaft(m, y0, y1, r0, r1, bites, top_cut=None, sides=64):
    """Fluted drums stacked with visible joints; `bites` are (angle, y, size) chunks missing."""
    drums = max(1, round((y1 - y0) / 2.5))
    fl = flutes(16, 0.075)
    for d in range(drums):
        a0, a1 = y0 + (y1 - y0) * d / drums, y0 + (y1 - y0) * (d + 1) / drums
        rows = 7
        turn = m.rng.uniform(-0.02, 0.02)
        profile = []
        for i in range(rows + 1):
            t = i / rows
            y = a0 + 0.012 + (a1 - a0 - 0.024) * t
            r = r0 + (r1 - r0) * (y - y0) / (y1 - y0)
            profile.append((r - (0.045 if i in (0, rows) else 0.0), y))
        profile.insert(1, (profile[1][0], profile[0][1] + 0.045))
        profile.insert(-1, (profile[-2][0], profile[-1][1] - 0.045))

        def warp(p):
            a = math.atan2(p.z, p.x)
            pull = 0.018 * fbm(p, 2.2, 2, 6)
            for ba, by, size in bites:
                da = (a - ba + math.pi) % TAU - math.pi
                dist = math.hypot(da * r0, (p.y - by) * 0.8) + 0.3 * fbm(p, 3.0, 2, 4) * size
                pull -= 0.34 * size * smooth(size, size * 0.45, dist)
            out = V((p.x, 0, p.z))
            q = p + (out.normalized() * pull if out.length > 0.2 else V((0, 0, 0)))
            if top_cut and q.y > top_cut(q):
                q.y = top_cut(q)
            return q
        m.add(lathe(profile, sides, 0, lambda a, r, y: fl(a, r, y)), TEMPLE, place(ry=turn), cut=0, warp=warp)


def wall_hook(m, y, z, scale=1.0):
    at = place(0, y, z, s=scale)
    m.add(block(0.34, 0.5, 0.1, 0.9, 0.03, y0=-0.25), BRONZE, at, cut=0)
    m.add(tube(curve([(0, 0, 0), (0, 0.02, 0.5), (0, -0.02, 0.92), (0, -0.22, 1.16), (0, -0.46, 1.04), (0, -0.48, 0.8), (0, -0.36, 0.7)], 4),
               [0.085 - 0.0022 * i for i in range(25)], 8), BRONZE, at, cut=0)


def column():
    m = Model('column', 11, ao=1.6, dust=TEMPLE_DUST, dust_height=0.3, top_dust=0.3)
    temple_base(m)
    shaft(m, 1.8, 16.8, 1.2, 0.95, [(0.9, 4.1, 0.55), (2.9, 9.2, 0.7), (-1.9, 14.0, 0.5), (-0.6, 6.7, 0.35)])
    # capital: collar, petals, block
    m.add(lathe([(0.98, 16.78), (1.12, 16.9), (1.12, 17.05), (0.98, 17.16)], 32), TEMPLE, cut=0)
    m.add(lathe([(0.95, 17.1), (1.02, 17.5), (1.3, 18.05), (1.72, 18.5), (1.72, 18.62)], 32), TEMPLE_DARK, cut=0)
    for i in range(12):
        a = i / 12 * TAU
        petal = [[V((s * w, y, r + (0.05 if s == 0 else 0))) for s in (-1, 0, 1)] + [V((s * w * 0.8, y, r - 0.12)) for s in (1, 0, -1)]
                 for w, y, r in ((0.2, 17.14, 1.02), (0.25, 17.6, 1.14), (0.24, 18.05, 1.42), (0.14, 18.4, 1.78), (0.03, 18.56, 1.92))]
        m.add(loft(petal, bevel=0), TEMPLE, place(ry=a), cut=0)
    m.add(block(3.5, 0.36, 3.5, 1.0, 0.05, y0=18.6), TEMPLE, cut=0.6)
    m.add(block(4.2, 0.55, 4.2, 1.0, 0.07, y0=18.96), TEMPLE, cut=0.6)
    wall_hook(m, 9.1, 1.0)
    m.save('ch3')


def column_broken():
    m = Model('column-broken', 23, ao=1.6, dust=TEMPLE_DUST, dust_height=0.35, top_dust=0.4)
    temple_base(m)
    jag = lambda p: 3.75 + 0.5 * p.x + 0.35 * p.z + 0.75 * fbm(V((p.x, 0, p.z)), 1.1, 3, 2)
    shaft(m, 1.8, 5.3, 1.2, 1.16, [(0.4, 2.7, 0.6), (3.6, 3.4, 0.7)], top_cut=jag)
    for i in range(7):  # what fell, lying round the foot
        a = i * 0.93 + 0.4
        r = m.rng.uniform(1.5, 2.1)
        size = m.rng.uniform(0.14, 0.4)
        m.add(chisel(size, size * 1.4, 12, 60 + i, 0.025), TEMPLE if i % 2 else TEMPLE_DARK,
              place(math.cos(a) * r, 0.0 if r > 1.95 else 0.8, math.sin(a) * r, m.rng.uniform(-0.5, 0.5), a, m.rng.uniform(-0.5, 0.5)), cut=0)
    m.save('ch3')


def drum():
    """A fallen length of shaft, lying along Z, 8 m."""
    m = Model('drum', 31, ao=1.4, dust=TEMPLE_DUST, dust_height=0.35, top_dust=0.45)
    lay = Matrix.Translation((0, 0.82, -4)) @ Matrix.Rotation(math.pi / 2, 4, 'X')
    fl = flutes(16, 0.075)
    for i, (y0, y1, dx, dz, tilt) in enumerate(((0, 2.55, 0, 0, 0.0), (2.68, 5.2, 0.07, 0.03, 0.02), (5.42, 8.0, -0.1, 0.05, -0.035))):
        profile = [(1.0, y0), (1.05, y0 + 0.05)] + [(1.05, y0 + (y1 - y0) * k / 6) for k in range(1, 6)] + [(1.05, y1 - 0.05), (1.0, y1)]

        def warp(p, y0=y0, y1=y1):
            end = min(p.z + 4 - y0, y1 - p.z - 4)
            return p + V((0, p.y - 0.82, 0)) * (0.12 * fbm(p, 1.8, 3, 3)) - V((p.x, p.y - 0.82, 0)) * (0.22 * smooth(0.5, 0, end) * clamp(2.2 * fbm(p, 2.0, 2, 8)))
        m.add(lathe(profile, 48, 0, lambda a, r, y: fl(a, r, y)), TEMPLE, place(dx, dz, 0) @ lay @ place(rz=tilt), cut=0, warp=warp)
    for i in range(6):
        size = m.rng.uniform(0.12, 0.34)
        side = -1 if i % 2 else 1
        m.add(chisel(size, size * 1.3, 11, 80 + i, 0.02), TEMPLE_DARK, place(side * m.rng.uniform(1.0, 1.4), 0, m.rng.uniform(-3.4, 3.4), 0.3, i, 0.2), cut=0)
    m.save('ch3')


# ---------------------------------------------------------------- shared

def fountain():
    """Only the stone: the game draws the rings of light (radius 1.32 and 0.62, y 0.14) and the air."""
    m = Model('fountain', 41, ao=0.6, dust=TEMPLE_DUST, dust_height=0.02, top_dust=0.15)
    pale = stone_paint('fountain stone', 0x9d95ad, 0x6f6885, 0xd6cdd8, seed=6)
    count = 12
    for i in range(count):  # a ring of separate stones, one cracked and sunken
        a0, a1 = i / count * TAU + 0.02, (i + 1) / count * TAU - 0.02
        steps = 4
        ring = lambda r, y: [V((math.cos(a0 + (a1 - a0) * s / steps) * r, y, math.sin(a0 + (a1 - a0) * s / steps) * r)) for s in range(steps + 1)]
        top = 0.17 if i != 4 else 0.12
        lower = ring(2.05, -0.12) + list(reversed(ring(1.46, -0.12)))
        upper = ring(1.98, top) + list(reversed(ring(1.46, top)))
        m.add(loft([lower, upper], bevel=0.022, angle=0.6), pale, cut=0.3)
    m.add(lathe([(1.46, -0.1), (1.46, 0.1), (1.24, 0.1), (1.2, 0.05)], 48), TEMPLE_DARK, cut=0)
    m.add(lathe([(1.2, -0.1), (1.2, 0.07), (0.72, 0.05), (0.7, -0.05)], 48), pale, cut=0.3)
    for i in range(8):  # vanes that turn the air
        m.add(block(0.4, 0.05, 0.09, 1.0, 0.015, y0=0.06), BRONZE, place(ry=i / 8 * TAU + 0.2) @ place(0.95, 0, 0, 0, 0.5), cut=0)
    m.add(lathe([(0.7, -0.1), (0.7, 0.1), (0.54, 0.1), (0.5, 0.02), (0.0001, 0.01)], 32), TEMPLE_DARK, cut=0)
    m.save('shared')


BONE = Paint('bone', lambda p, n, k: rgb(0xd9cfb8).lerp(rgb(0x9b8a6c), clamp(0.22 + 1.5 * fbm(p, 7, 3, 2))), 0.85, worn=rgb(0xf0e8d4))
SUIT = Paint('old suit', lambda p, n, k: rgb(0x4b4753).lerp(rgb(0x2c2a35), clamp(0.4 + 1.8 * fbm(p, 6, 3, 5))), 0.95, worn=rgb(0x6d6775))
SOCKET = Paint('socket', lambda p, n, k: rgb(0x17141a), 1.0)


def bone(m, a, b, r=0.03, knob=1.6, paint=BONE):
    a, b = V(a), V(b)
    pts = [a.lerp(b, t) for t in (0, 0.06, 0.16, 0.5, 0.84, 0.94, 1)]
    m.add(tube(pts, [r * 0.75 * knob, r * knob, r * 1.05, r * 0.8, r, r * knob, r * 0.75 * knob], 8), paint, cut=0)


def skull(m, at):
    def head(p):
        y, z = p.y, p.z
        front = smooth(0.0, 0.12, z)
        p.x *= 1 - 0.3 * smooth(0.0, -0.13, y) - 0.08 * front
        p.z *= 1.18 if z < 0 else 1.0
        for s in (-1, 1):  # eye sockets
            d = math.hypot(p.x - s * 0.056, y - 0.0)
            p.z -= 0.05 * smooth(0.05, 0.02, d) * front
        p.z -= 0.035 * smooth(0.026, 0.008, math.hypot(p.x, y + 0.062)) * front  # nose
        return p
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=4, radius=0.145)
    for v in bm.verts:
        v.co = head(v.co)
    m.add(bm, BONE, at, cut=0)
    for s in (-1, 1):
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.036)
        m.add(bm, SOCKET, at @ place(s * 0.055, 0.0, 0.095), cut=0)
    jaw = curve([(-0.085, -0.06, -0.01), (-0.078, -0.14, 0.03), (-0.045, -0.175, 0.105), (0, -0.18, 0.125), (0.045, -0.175, 0.105), (0.078, -0.14, 0.03), (0.085, -0.06, -0.01)], 3)
    m.add(tube(jaw, 0.019, 6), BONE, at, cut=0)
    for i in range(8):
        x = (i - 3.5) * 0.016
        m.add(block(0.013, 0.024, 0.012, 0.8, 0), BONE, at @ place(x, -0.118, 0.122 - abs(x) * 0.45), cut=0)


def torso(m, at, head_tilt):
    spine = curve([(0, 0.04, -0.02), (0, 0.2, -0.05), (0, 0.4, -0.055), (0, 0.6, -0.01), (0, 0.7, 0.02)], 4)
    for i, p in enumerate(spine):
        m.add(lathe([(0.026, -0.017), (0.036, -0.006), (0.036, 0.006), (0.026, 0.017)], 7), BONE, at @ place(p.x, p.y, p.z), cut=0)
    for i in range(7):  # ribs
        y = 0.24 + i * 0.053
        w = (0.125, 0.145, 0.155, 0.158, 0.15, 0.13, 0.1)[i]
        for s in (-1, 1):
            if i == 1 and s == 1:
                continue  # one broken away
            reach = 1.0 if i > 1 else 0.62
            pts = [(0.02 * s, y + 0.02, -0.055), (w * 0.75 * s, y + 0.03, -0.075), (w * s, y - 0.005, 0.01), (w * 0.82 * s, y - 0.04, 0.09), (0.03 * s, y - 0.05, 0.125)]
            path = curve(pts, 3)
            m.add(tube(path[:max(4, int(len(path) * reach))], 0.0115, 5), BONE, at, cut=0)
    m.add(block(0.04, 0.24, 0.02, 1.1, 0.006, y0=0.3), BONE, at @ place(0, 0, 0.12), cut=0)
    pelvis = [[V((math.cos(a) * rx, y, math.sin(a) * rz - 0.01)) for a in (j / 14 * TAU for j in range(14))] for rx, rz, y in ((0.06, 0.05, -0.04), (0.1, 0.065, 0.0), (0.15, 0.085, 0.06), (0.158, 0.08, 0.1), (0.13, 0.06, 0.09), (0.07, 0.04, 0.03))]
    m.add(loft(pelvis), BONE, at, cut=0)
    for s in (-1, 1):
        bone(m, at @ V((0.02 * s, 0.6, 0.09)), at @ V((0.205 * s, 0.61, 0.0)), 0.013)
        m.add(block(0.09, 0.16, 0.02, 0.7, 0.008, y0=0.44), BONE, at @ place(0.11 * s, 0, -0.095, 0.1, 0.25 * s), cut=0)
    skull(m, at @ place(0, 0.81, 0.05, head_tilt[0], head_tilt[1], head_tilt[2], s=0.84))
    # what is left of the suit: a pack with a rolled mat, and the collar ring of the helmet
    m.add(block(0.34, 0.42, 0.17, 0.92, 0.035, y0=0.16), SUIT, at @ place(0, 0, -0.2), cut=0.12)
    m.add(block(0.27, 0.13, 0.05, 0.9, 0.018, y0=0.2), SUIT, at @ place(0, 0, -0.305), cut=0)
    m.add(lathe([(0.065, -0.2), (0.075, -0.185), (0.075, 0.185), (0.065, 0.2)], 12, 0.01), SUIT, at @ place(0, 0.64, -0.2, 0, 0, math.pi / 2), cut=0)
    m.add(tube(curve([(0.13, 0.55, -0.12), (0.15, 0.63, 0.02), (0.13, 0.5, 0.12), (0.12, 0.32, 0.14), (0.15, 0.2, -0.02), (0.13, 0.2, -0.12)], 3), 0.014, 5), SUIT, at, cut=0)


def hand(m, at, side):
    for f in range(5):
        spread = (f - 2) * 0.24
        base = V((math.sin(spread) * 0.03, 0, 0.03))
        d = V((math.sin(spread), -0.12, math.cos(spread)))
        length = (0.07, 0.1, 0.11, 0.1, 0.08)[f]
        bone(m, at @ base, at @ (base + d * 0.055), 0.008, 1.3)
        bone(m, at @ (base + d * 0.06), at @ (base + d * (0.06 + length * 0.5) + V((0, -0.006, 0))), 0.0065, 1.3)
        bone(m, at @ (base + d * (0.065 + length * 0.5) + V((0, -0.006, 0))), at @ (base + d * (0.06 + length) + V((0, -0.018, 0))), 0.0055, 1.2)


def boot(m, at):
    m.add(block(0.11, 0.05, 0.28, 0.96, 0.014), SUIT, at @ place(0, 0, 0.06), cut=0)
    m.add(block(0.105, 0.08, 0.25, 0.8, 0.025, y0=0.05, top_d=0.72), SUIT, at @ place(0, 0, 0.055), cut=0)
    m.add(lathe([(0.062, 0.1), (0.066, 0.2), (0.07, 0.29), (0.058, 0.3), (0.052, 0.2)], 10), SUIT, at @ place(0, 0, -0.01), cut=0)


def skeleton_sitting():
    m = Model('skeleton-sitting', 51, ao=0.35, dust=TEMPLE_DUST, dust_height=0.05, top_dust=0.22)
    S = place(s=1.15)
    torso(m, S @ place(0, 0.05, 0, 0.14, 0, 0.03), (0.3, 0.12, 0.1))
    for s in (-1, 1):
        knee = (s * 0.17, 0.44, 0.38 - 0.04 * s)
        ankle = (s * 0.15, 0.16, 0.6 - 0.1 * s)
        bone(m, S @ V((s * 0.11, 0.09, 0.02)), S @ V(knee), 0.024)
        bone(m, S @ V(knee), S @ V(ankle), 0.02)
        boot(m, S @ place(s * 0.15, 0, 0.6 - 0.1 * s, 0, s * 0.15))
        elbow = (s * 0.27, 0.36, 0.1)
        wrist = (s * 0.1, 0.3, 0.33)
        bone(m, S @ V((s * 0.2, 0.62, 0.08)), S @ V(elbow), 0.018)
        bone(m, S @ V(elbow), S @ V(wrist), 0.0145)
        hand(m, S @ place(s * 0.1, 0.3, 0.34, 0.5, -s * 0.7), s)
    m.save('shared')


def skeleton_reaching():
    m = Model('skeleton-reaching', 61, ao=0.35, dust=TEMPLE_DUST, dust_height=0.07, top_dust=0.22)
    S = place(s=1.15)
    torso(m, S @ place(0, 0.17, -0.02, math.pi / 2 - 0.05, 0, 0), (-0.85, 0.25, 0.1))
    joint = lambda *p: S @ V(p)
    bone(m, joint(0.2, 0.15, 0.58), joint(0.25, 0.09, 0.92), 0.018)
    bone(m, joint(0.25, 0.09, 0.92), joint(0.14, 0.05, 1.24), 0.0145)
    hand(m, S @ place(0.14, 0.05, 1.215, 0.05, -0.3), 1)
    bone(m, joint(-0.2, 0.15, 0.58), joint(-0.38, 0.06, 0.34), 0.018)
    bone(m, joint(-0.38, 0.06, 0.34), joint(-0.24, 0.035, 0.08), 0.0145)
    hand(m, S @ place(-0.23, 0.035, 0.06, 0.02, 2.6), -1)
    for s in (-1, 1):
        knee = (s * 0.17 + (0.1 if s > 0 else 0), 0.07, -0.44)
        ankle = (s * 0.13 + (0.05 if s > 0 else 0), 0.07, -0.86)
        bone(m, joint(s * 0.1, 0.13, -0.03), joint(*knee), 0.024)
        bone(m, joint(*knee), joint(*ankle), 0.02)
        boot(m, S @ place(ankle[0], 0.075, ankle[2] - 0.15, math.pi / 2) @ place(ry=s * 1.3))
    m.save('shared')


# -------------------------------------------------------------- chapter 4

def lamp():
    """Street lamp. The game's flame (radius 0.4) floats at y 4.85, inside the claws."""
    m = Model('lamp', 71, ao=0.7, dust=rgb(0x77737f), dust_height=0.18, top_dust=0.2)
    iron = Paint('iron', lambda p, n, k: rgb(0x4a4854).lerp(rgb(0x2e2c35), clamp(0.4 + 1.2 * fbm(p, 2.5, 3, 4))), 0.6, 0.3, worn=rgb(0x8b8794))
    foot = stone_paint('lamp foot', 0x68646f, 0x45424c, 0x99949f, seed=8)
    m.add(block(0.95, 0.24, 0.95, 0.96, 0.04), foot, cut=0.3)
    m.add(block(0.68, 0.34, 0.68, 0.8, 0.035, y0=0.24), foot, cut=0.3)
    six = lambda r, y, turn=0.0: [V((math.cos(j / 6 * TAU + turn) * r, y, math.sin(j / 6 * TAU + turn) * r)) for j in range(6)]
    m.add(loft([six(0.24, 0.56), six(0.2, 0.8), six(0.13, 1.1), six(0.095, 2.4), six(0.085, 3.9)], bevel=0.012, angle=0.7), iron, cut=0.4)
    for y, r in ((1.12, 0.17), (2.5, 0.135), (3.88, 0.14)):
        m.add(lathe([(r * 0.8, y - 0.05), (r, y - 0.025), (r, y + 0.025), (r * 0.8, y + 0.05)], 14), BRONZE, cut=0)
    m.add(lathe([(0.09, 3.9), (0.12, 4.05), (0.24, 4.2), (0.36, 4.27), (0.38, 4.33), (0.32, 4.35), (0.1, 4.32)], 20), BRONZE, cut=0)
    for i in range(5):  # claws closing over the flame
        path = curve([(0.33, 4.28, 0), (0.52, 4.55, 0), (0.58, 4.88, 0), (0.45, 5.24, 0), (0.16, 5.46, 0)], 4)
        m.add(tube(path, [0.036 - 0.0014 * k for k in range(len(path))], 6), iron, place(ry=i / 5 * TAU), cut=0)
    m.add(lathe([(0.14, 5.4), (0.19, 5.44), (0.15, 5.52), (0.05, 5.62), (0.03, 5.9), (0.001, 6.0)], 12), BRONZE, cut=0)
    m.save('ch4')
