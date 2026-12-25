"""The survey craft, broken across the sand, and the dead tree that catches the cloth."""
from kit import *

SAND = rgb(0xd9ad86)
HULL, LIGHT, DARK, RUST, SCORCH = rgb(0x7f8a93), rgb(0xc9cdd0), rgb(0x39424a), rgb(0xa3492e), rgb(0x2a2623)


def plate_paint(name, base, burn, seed):
    def color(p, n, k):
        c = base.lerp(HULL, 0.5 * k) if k > 0.12 else DARK.lerp(HULL, 0.45)
        c = c * (1 + 0.2 * fbm(p, 2.2, 3, seed))
        streak = clamp(2.0 * fbm(V((p.x * 1.4, p.y * 0.5, p.z * 1.4)), 1.3, 3, seed + 1) - 0.12)
        c = c.lerp(RUST * 0.75, 0.35 * streak * (1 - abs(n.y)))
        return c.lerp(SCORCH, clamp(burn(p) * (0.75 + 1.2 * fbm(p, 1.8, 3, seed + 2))))
    return Paint(name, color, 0.58, 0.12, worn=rgb(0xe6e8e8), wear=0.7)


def plain(name, hex_value, roughness=0.8, metallic=0.1, worn=None, var=0.3, seed=0):
    base = rgb(hex_value)
    return Paint(name, lambda p, n, k: base * (0.88 + 0.24 * k) * (1 + var * 2 * fbm(p, 3.5, 3, seed)), roughness, metallic, worn=rgb(worn) if worn else None)


FRAME = plain('frame', 0x5b666e, 0.6, 0.2, 0xb9c0c4, seed=2)
INNER = plain('inner hull', 0x2e353b, 0.9, 0.0, seed=3)
GEAR = plain('equipment', 0x434c54, 0.7, 0.1, 0x8d979e, seed=4)
RUBBER = plain('cable', 0x1f1e20, 0.85, 0.0)
CANVAS = plain('seat', 0x6b5a48, 0.95, 0.0, 0x8f7c66, seed=5)
SCREEN = plain('dead screen', 0x16252a, 0.25, 0.0)
GLASS = Paint('glass', lambda p, n, k: rgb(0xa9c9cc), 0.12, 0.0, alpha=0.36)

RING = 24


def section(z, w, h, yc=0.0, xc=0.0, scale=1.0):
    """A rounded box, narrower at the roof. 24 points; 0 is +X, 6 the roof, 12 is -X, 18 the belly."""
    out = []
    for j in range(RING):
        a = j / RING * TAU
        c, s = math.cos(a), math.sin(a)
        x = math.copysign(abs(c) ** 0.62, c) * w * scale
        y = math.copysign(abs(s) ** 0.62, s) * h * scale
        x *= 1 - 0.2 * max(0.0, y / h) ** 2
        out.append(V((x + xc, y + yc, z)))
    return out


class Hull:
    """A length of fuselage: a dark under-skin, separate plates over it, ribs and stringers inside."""

    def __init__(self, m, at, stations, seed, burn, warp=None):
        self.m, self.at, self.stations, self.warp = m, at, stations, warp
        self.rng = random.Random(seed)
        inv = at.inverted()
        local = lambda p: burn(inv @ p)
        self.skin = plate_paint(f'plating {seed}', LIGHT, local, seed)
        self.stripe = plate_paint(f'livery {seed}', RUST, local, seed + 1)

    def ring(self, z, scale=1.0, offset=0.0):
        st = self.stations
        i = max(0, min(len(st) - 2, next((k for k in range(len(st) - 1) if (st[k + 1][0] - z) * (st[1][0] - st[0][0]) >= 0), len(st) - 2)))
        a, b = st[i], st[i + 1]
        t = (z - a[0]) / (b[0] - a[0])
        w, h, yc, xc = (a[k] + (b[k] - a[k]) * t for k in range(1, 5))
        return section(z, w + offset, h + offset, yc, xc, scale)

    def add(self, bm, paint, cut=0):
        self.m.add(bm, paint, self.at, cut=cut) if not self.warp else self._warped(bm, paint, cut)

    def _warped(self, bm, paint, cut):
        for v in bm.verts:
            v.co = self.warp(v.co)
        self.m.add(bm, paint, self.at, cut=cut)

    def plates(self, zs, groups, skip=lambda i, g, z: False, ragged=(False, False), stripe=(11, 0), under=True, stripe_to=99):
        """`groups`: ring index ranges, one plate each. Ragged ends get plates of uneven length."""
        for i in range(len(zs) - 1):
            for g, (j0, j1) in enumerate(groups):
                z0, z1 = zs[i], zs[i + 1]
                mid = (z0 + z1) / 2
                if skip(i, g, mid):
                    continue
                if ragged[0] and i == 0:
                    z0 = z0 + (z1 - z0) * self.rng.uniform(-0.25, 0.55)
                if ragged[1] and i == len(zs) - 2:
                    z1 = z1 - (z1 - z0) * self.rng.uniform(-0.25, 0.55)
                gap = 0.012 * (1 if z1 > z0 else -1)
                lift = self.rng.uniform(0.028, 0.04)
                rows = 3
                rings = []
                for k in range(rows):
                    z = z0 + gap + (z1 - z0 - 2 * gap) * k / (rows - 1)
                    outer, inner = self.ring(z, offset=lift), self.ring(z, offset=-0.012)
                    idx = list(range(j0, j1 + 1))
                    top = [outer[j % RING].copy() for j in idx]
                    low = [inner[j % RING].copy() for j in idx]
                    for line in (top, low):  # the seam between plates
                        line[0] = line[0].lerp(line[1], 0.03)
                        line[-1] = line[-1].lerp(line[-2], 0.03)
                    rings.append(top + low[::-1])
                painted = g in stripe and mid < stripe_to
                self.add(loft(rings, bevel=0.011, segments=1, angle=0.7), self.stripe if painted else self.skin)
        if not under:
            return
        # under-skin, seen in the seams and from inside
        for i in range(len(zs) - 1):
            for g, (j0, j1) in enumerate(groups):
                mid = (zs[i] + zs[i + 1]) / 2
                if skip(i, g, mid):
                    continue
                trim0 = 0.12 if ragged[0] and i == 0 else 0
                trim1 = 0.12 if ragged[1] and i == len(zs) - 2 else 0
                za, zb = zs[i] + (zs[i + 1] - zs[i]) * trim0, zs[i + 1] - (zs[i + 1] - zs[i]) * trim1
                rings = []
                for z in (za, zb):
                    o, n = self.ring(z, offset=-0.014), self.ring(z, offset=-0.05)
                    idx = [j % RING for j in range(j0, j1 + 1)]
                    rings.append([o[j].copy() for j in idx] + [n[j].copy() for j in reversed(idx)])
                self.add(loft(rings), INNER)

    def rib(self, z, start=0, end=RING, depth=0.13, width=0.07):
        """An I-shaped frame round the inside; start/end leave part of it missing."""
        idx = list(range(start, end + 1))
        for d0, d1, w in ((0.055, 0.055 + depth, width * 0.45), (0.05, 0.075, width), (0.035 + depth, 0.06 + depth, width)):
            rings = []
            for j in idx:
                ring = [self.ring(z - w / 2, offset=-d0), self.ring(z + w / 2, offset=-d0), self.ring(z + w / 2, offset=-d1), self.ring(z - w / 2, offset=-d1)]
                rings.append([r[j % RING] for r in ring])
            self.add(loft(rings, caps=(end - start < RING,) * 2), FRAME)

    def stringer(self, j, z0, z1, sag=(0, 0, 0)):
        a, b = self.ring(z0, offset=-0.09)[j], self.ring(z1, offset=-0.09)[j]
        self.add(bar(a, b + V(sag), 0.055, 0.075, 0.008), FRAME)


TWELVE = [(j, j + 2) for j in range(1, 25, 2)]  # plate 11 straddles +X, plate 5 straddles -X
LIVERY = (0, 4)


def cable(m, a, b, sag=0.3, r=0.022, paint=RUBBER, end=None):
    a, b = V(a), V(b)
    pts = [a.lerp(b, t) - V((0, sag * 4 * t * (1 - t), 0)) for t in (i / 9 for i in range(10))]
    for p in pts:
        p.y = max(p.y, 0.02)
    m.add(tube(pts, r, 6), paint, cut=0)


def airfoil(x, le, chord, thick, yc):
    up = ((0, 0), (0.03, 0.26), (0.14, 0.5), (0.45, 0.48), (0.8, 0.22), (1, 0.03))
    top = [V((x, yc + t * thick, le - c * chord)) for c, t in up]
    low = [V((x, yc - t * thick * 0.85, le - c * chord)) for c, t in reversed(up[1:])]
    return top + low


def wreck():
    m = Model('wreck', 5, ao=1.3, dust=SAND, dust_height=0.5, top_dust=0.34)
    mid_at = place(0, 0.75, -0.2, -0.02, 0.05, 0.14)
    nose_at = place(0.9, 0.62, 5.5, 0.1, 0.24, -0.17)
    tail_at = place(-0.5, 0.55, -4.3, 0.3, -0.35, 0.42)

    # ---- mid fuselage, torn open on +X
    gash = V((1.5, 0.35, -0.45))

    def peel(p):  # plating blown outward round the hole, dents elsewhere
        d = (p - gash).length
        out = V((p.x, p.y * 0.7, 0)).normalized()
        push = 0.24 * smooth(1.55, 0.7, d) * (0.6 + 1.4 * fbm(p, 1.5, 2, 1)) if p.x > 0.2 else 0
        return p + out * (push + 0.05 * fbm(p, 0.9, 2, 2) - 0.12 * smooth(0.6, 0.1, (p - V((-0.5, 1.15, -1.4))).length))
    mid = Hull(m, mid_at, [(-2.15, 1.4, 1.15, 0, 0), (1.35, 1.4, 1.15, 0, 0), (2.1, 1.4, 1.15, 0, 0)], 101,
               lambda p: max(0.95 * smooth(1.7, 0.7, (p - gash).length), 0.55 * smooth(0.5, 1.4, p.z)), peel)
    zs = [-2.15, -1.45, -0.8, -0.15, 0.5, 1.2]
    hole = {(1, 0), (2, 11), (2, 0), (2, 1), (2, 2), (3, 11), (3, 0), (3, 1), (1, 1)}
    mid.plates(zs, TWELVE, lambda i, g, z: (i, g) in hole or (i == 4 and g in (2, 3)), (True, True), LIVERY)
    for z in (-1.7, -1.1, -0.5, 0.1, 0.75):
        mid.rib(z)
    mid.rib(1.4, 5, 24)
    mid.rib(1.85, 9, 20)
    for j, to, sag in ((22, 2.0, (0, 0, 0)), (20, 1.7, (0, -0.1, 0)), (17, 2.05, (0, 0, 0)), (14, 1.95, (-0.05, 0.02, 0)), (10, 1.75, (0, -0.12, 0)), (7, 1.65, (0.1, -0.3, 0))):
        mid.stringer(j, -2.1, 1.3)
        mid.stringer(j, 1.3, to, sag)
    for j in (1, 3, 5):
        mid.stringer(j, -2.1, 1.25)
    inside = lambda bm, paint, x=0, y=0, z=0, ry=0.0, cut=0: m.add(bm, paint, mid_at @ place(x, y, z, 0, ry), cut=cut)
    for i in range(7):  # deck plates, one lifted
        inside(block(2.0, 0.05, 0.5, 1, 0.01), GEAR, 0, -0.47 + (0.05 if i == 5 else 0), -1.8 + i * 0.52, 0.06 if i == 5 else 0)
    for x, z, w, h, d in ((-0.86, -1.5, 0.5, 1.0, 0.7), (-0.88, -0.6, 0.46, 0.8, 0.6), (-0.86, 0.25, 0.5, 0.95, 0.62)):  # racks along the far wall
        inside(block(w, h, d, 1, 0.02), GEAR, x, -0.42, z)
        for k in range(3):
            inside(block(0.03, h * 0.2, d * 0.8, 1, 0.008), FRAME if k != 1 else SCREEN, x + w / 2, -0.36 + k * h * 0.3, z)
        inside(block(0.02, 0.03, 0.03, 1, 0), mid.stripe, x + w / 2 + 0.02, -0.36 + h * 0.72, z + d * 0.25)
    inside(block(0.62, 0.36, 0.44, 1, 0.03), CANVAS, 0.42, -0.42, 0.62, 0.4)
    inside(lathe([(0.15, 0), (0.17, 0.03), (0.17, 0.5), (0.15, 0.55)], 14), mid.stripe, 0.1, -0.42, -1.3)
    # the hatch frame, still standing in the hole
    for z in (-1.02, 0.1):
        m.add(bar((1.2, -0.62, z), (1.15, 0.7, z), 0.09, 0.11), FRAME, mid_at, cut=0)
    m.add(bar((1.2, -0.6, -1.05), (1.2, -0.6, 0.13), 0.12, 0.1), FRAME, mid_at, cut=0)

    # port wing root: a drooping stub, skin in strips, spars bare
    stub = [(-1.28, 0.8, 2.4, 0.4, -0.22), (-2.0, 0.68, 2.08, 0.32, -0.42), (-2.7, 0.58, 1.85, 0.27, -0.76)]
    for i in range(2):
        a, b = airfoil(*stub[i]), airfoil(*stub[i + 1])
        m.add(loft([a, [q + V((0.015, 0, 0)) for q in b]], bevel=0.012, segments=1, angle=0.5), mid.skin if i else mid.stripe, mid_at, cut=0.5)
    for z, r0, r1 in ((0.15, (-2.6, -0.7), (-3.35, -1.02)), (-0.65, (-2.6, -0.72), (-3.05, -0.95))):
        m.add(bar((r0[0], r0[1], z), (r1[0], r1[1], z - 0.05), 0.09, 0.16), FRAME, mid_at, cut=0)
    m.add(loft([airfoil(-2.92, 0.5, 1.7, 0.24, -0.88), airfoil(-2.96, 0.5, 1.7, 0.24, -0.9)]), FRAME, mid_at, cut=0)

    # ---- nose
    stations = [(-2.05, 1.38, 1.12, 0, 0), (-1.1, 1.36, 1.1, 0, 0), (-0.3, 1.29, 1.02, -0.03, 0), (0.5, 1.13, 0.9, -0.08, 0), (1.3, 0.88, 0.7, -0.16, 0), (1.95, 0.56, 0.45, -0.26, 0), (2.35, 0.26, 0.21, -0.33, 0)]
    nose = Hull(m, nose_at, stations, 131, lambda p: max(0.8 * smooth(-1.0, -2.0, p.z), 0.55 * smooth(1.4, 2.4, p.z)),
                lambda p: p + V((0.03, 0.03, 0)) * (2.2 * fbm(p, 1.0, 2, 4)) + V((0, 0.12, 0)) * smooth(1.1, 0.3, (p - V((0.4, -0.9, 1.5))).length))
    zs = [s[0] for s in stations]
    open_roof = lambda i, g, z: i in (2, 3) and g in (1, 2, 3)
    nose.plates(zs, TWELVE, lambda i, g, z: open_roof(i, g, z) or (i == 0 and g == 0), (True, False), LIVERY, stripe_to=1.6)
    cap = [nose.ring(2.35, offset=0.03), nose.ring(2.47, 0.8), nose.ring(2.55, 0.45)]
    nose.add(loft(cap), GEAR)
    nose.rib(-1.6)
    nose.rib(-0.85)
    nose.rib(-1.98, 8, 23)
    for j in (22, 19, 16, 13, 10, 5, 2):
        nose.stringer(j, -2.1 if j % 2 else -1.8, -0.3)
    sill = {z: nose.ring(z, offset=0.02) for z in (-0.3, 0.5, 1.3)}
    hoops = []
    for z, lift, w in ((-0.28, 0.42, 0.5), (0.5, 0.48, 0.46), (1.24, 0.2, 0.34)):
        base = sill[min(sill, key=lambda q: abs(q - z))]
        a, b = base[2], base[10]
        top = max(p.y for p in base)
        hoops.append(curve([a, V((w, top + lift, z)), V((0, top + lift + 0.06, z)), V((-w, top + lift, z)), b], 3))
    for k, path in enumerate(hoops):
        nose.add(tube(path if k != 1 else path[3:], 0.042, 6), FRAME)
    for q in (3, 6, 9):
        nose.add(tube([hoops[0][q], hoops[1][q], hoops[2][q]] if q != 3 else [hoops[0][q], hoops[1][q].lerp(hoops[0][q], 0.45)], 0.034, 6), FRAME)
    for k, q0, q1 in ((0, 9, 12), (0, 6, 9), (1, 9, 12)):  # panes that held
        rim = [hoops[k][q] for q in range(q0, q1 + 1)] + [hoops[k + 1][q] for q in range(q1, q0 - 1, -1)]
        nose.add(solid(rim, [tuple(range(len(rim)))]), GLASS)
    shard = [hoops[0][3], hoops[0][6], hoops[0][6].lerp(hoops[1][6], 0.55), hoops[0][4].lerp(hoops[1][5], 0.25)]
    nose.add(solid(shard, [(0, 1, 2, 3)]), GLASS)
    cab = lambda bm, paint, x=0, y=0, z=0, rx=0.0, ry=0.0: m.add(bm, paint, nose_at @ place(x, y, z, rx, ry), cut=0)
    for x in (-0.42, 0.42):  # seats
        cab(block(0.5, 0.14, 0.5, 0.94, 0.045), CANVAS, x, -0.34, 0.12, -0.08)
        cab(block(0.5, 0.78, 0.14, 0.82, 0.045), CANVAS, x, -0.28, -0.14, -0.22)
        cab(block(0.28, 0.2, 0.11, 0.85, 0.035), CANVAS, x, 0.5, -0.32, -0.22)
        cab(block(0.3, 0.3, 0.36, 0.8, 0.02), GEAR, x, -0.66, 0.08)
        for s in (-1, 1):
            cab(bar((s * 0.13, 0.42, -0.24), (s * 0.1, -0.2, 0.06), 0.045, 0.012, 0), nose.stripe, x)
    cab(block(1.5, 0.05, 2.0, 1, 0.01), GEAR, 0, -0.72, 0.2)
    cab(block(1.3, 0.8, 0.42, 0.92, 0.04, top_d=0.6), GEAR, 0, -0.42, 1.08)  # console: its lamp sits at (0.3, 0.47, 1.0)
    cab(block(0.34, 0.24, 0.03, 1, 0.012), SCREEN, -0.3, 0.12, 0.885, -0.2)
    cab(block(0.3, 0.2, 0.03, 1, 0.012), SCREEN, 0.12, 0.14, 0.885, -0.2)
    cab(block(0.14, 0.07, 0.14, 0.9, 0.015), GEAR, 0.3, 0.37, 1.0)
    for i in range(5):
        cab(block(0.04, 0.03, 0.03, 1, 0), nose.stripe if i % 2 else FRAME, -0.46 + i * 0.09, 0.04, 0.875)
    cab(tube(curve([(-0.42, -0.3, 0.8), (-0.42, 0.1, 0.68), (-0.42, 0.22, 0.56)], 3), 0.025, 6), RUBBER)
    cab(tube([(-0.56, 0.22, 0.56), (-0.28, 0.22, 0.56)], 0.022, 6), RUBBER)
    cab(tube(curve([(0.05, -0.3, 2.45), (0.08, -0.26, 2.9), (0.2, -0.12, 3.2)], 4), 0.026, 6), FRAME)

    # ---- tail
    stations = [(1.65, 1.36, 1.1, 0, 0), (0.8, 1.3, 1.05, 0, 0.02), (0.0, 1.14, 0.95, 0.1, 0.13), (-0.9, 0.95, 0.78, 0.12, 0.05), (-1.6, 0.78, 0.62, 0.15, 0), (-2.0, 0.66, 0.52, 0.15, 0)]
    tail = Hull(m, tail_at, stations, 161, lambda p: max(0.75 * smooth(0.7, 1.6, p.z), 0.9 * smooth(-1.2, -2.0, p.z)),
                lambda p: p + V((0.03, 0.03, 0)) * (2.4 * fbm(p, 1.0, 2, 7)) - V((0, 0.26, 0)) * smooth(0.95, 0.15, (p - V((0.35, 1.05, 0.05))).length))
    tail.plates([s[0] for s in stations], TWELVE, lambda i, g, z: (i, g) in {(0, 1), (0, 7), (1, 8)}, (True, False), LIVERY)
    for z in (1.35, 0.7, 0.0):
        tail.rib(z)
    for j in (1, 4, 8, 11, 15, 19, 22):
        tail.stringer(j, 1.75 if j % 2 else 1.5, 0.0)
    # exhaust: stepped collar, dark throat, petals
    collar = lambda z, k: [(p[0], p[1], p[2]) for p in tail.ring(-2.0, k)] and [V((p.x, p.y, z)) for p in tail.ring(-2.0, k)]
    m.add(loft([collar(-1.96, 1.1), collar(-2.1, 1.12), collar(-2.14, 1.0), collar(-2.14, 0.8), collar(-1.85, 0.7), collar(-1.5, 0.35)], (False, True)), GEAR, tail_at, cut=0)
    for j in range(12):
        a = (j + 0.5) / 12 * TAU
        m.add(block(0.24, 0.34, 0.035, 0.8, 0.01), tail.skin if j % 4 else GEAR,
              tail_at @ place(math.cos(a) * 0.62, 0.15 + math.sin(a) * 0.5, -2.08) @ Matrix.Rotation(a - math.pi / 2, 4, 'Z') @ Matrix.Rotation(-math.pi / 2 - 0.12 - 0.12 * (j % 3), 4, 'X'), cut=0)
    # fin in three strips with a livery band, its tip torn; rudder hanging
    fin = lambda y, le, te, x, t: [V((x, y, le)), V((x + t, y, le + (te - le) * 0.3)), V((x + t * 0.8, y, le + (te - le) * 0.65)), V((x, y, te)), V((x - t * 0.8, y, le + (te - le) * 0.65)), V((x - t, y, le + (te - le) * 0.3))]
    spans = [(0.86, 0.4, -1.25, 0, 0.09), (1.35, 0.08, -1.3, -0.03, 0.075), (1.85, -0.3, -1.34, -0.1, 0.06), (2.3, -0.68, -1.36, -0.21, 0.045), (2.6, -0.95, -1.3, -0.31, 0.03)]
    for i in range(4):
        a, b = list(spans[i]), list(spans[i + 1])
        a[0] += 0.008
        b[0] -= 0.008
        m.add(loft([fin(*a), fin(*b)], bevel=0.01, segments=1, angle=0.5), tail.stripe if i == 2 else tail.skin, tail_at, cut=0.5)
    m.add(loft([fin(0.9, -1.3, -1.72, 0.03, 0.035), fin(2.15, -1.4, -1.72, -0.02, 0.025)], bevel=0.01, segments=1, angle=0.5), tail.skin, tail_at @ place(0.05, 0, 0, 0, 0.0, -0.05), cut=0.5)
    for i, (a, b) in enumerate((((-0.7, -0.7, 1.05, 0.14, 0.3), (-1.5, -0.9, 0.88, 0.1, 0.36)), ((-1.52, -0.9, 0.88, 0.1, 0.36), (-2.3, -1.12, 0.66, 0.07, 0.46)))):
        m.add(loft([airfoil(*a), airfoil(*b)], bevel=0.01, segments=1, angle=0.5), tail.stripe if i else tail.skin, tail_at, cut=0.5)
    m.add(bar((0.7, 0.3, -1.2), (1.3, 0.22, -1.3), 0.4, 0.09), FRAME, tail_at, cut=0)

    # ---- cables, plates and a strut on the sand
    at = lambda M, x, y, z: M @ V((x, y, z))
    for a, b, sag in ((at(mid_at, 0.7, 0.95, 1.2), (1.5, 0.03, 2.4), 0.2), (at(mid_at, -0.8, 0.9, 1.2), at(nose_at, -0.9, 0.5, -1.9), 0.55), (at(mid_at, 1.25, 0.6, -0.95), (2.2, 0.03, -1.3), 0.15),
                      (at(nose_at, 0.3, 0.9, -1.9), (0.2, 0.03, 2.7), 0.1), (at(tail_at, 0.5, 0.8, 1.5), (1.1, 0.03, -2.4), 0.2), (at(mid_at, 0.9, -0.3, 0.3), (2.4, 0.02, 0.6), 0.1)):
        cable(m, a, b, sag)
    cable(m, (1.5, 0.03, 2.4), (2.3, 0.02, 2.9), 0.02)
    hatch = place(2.75, 0.05, -0.95, 0.1, 0.5, -0.07)
    m.add(block(1.15, 0.07, 0.86, 0.97, 0.025), mid.skin, hatch, cut=0.3)
    m.add(block(0.36, 0.03, 0.26, 1, 0.01, y0=0.07), GLASS, hatch @ place(-0.25, 0, 0), cut=0)
    m.add(block(0.44, 0.025, 0.34, 1, 0.01, y0=0.062), FRAME, hatch @ place(-0.25, 0, 0), cut=0)
    m.add(tube(curve([(0.2, 0.06, -0.12), (0.22, 0.13, -0.1), (0.22, 0.13, 0.1), (0.2, 0.06, 0.12)], 3), 0.014, 6), FRAME, hatch, cut=0)
    curl = lambda k: (lambda p: p + V((0, k * p.x * p.x + 0.05 * fbm(p, 3, 2, 1), 0)))
    for x, z, ry, w, d, k, paint in ((-1.7, 2.95, 1.9, 1.1, 0.7, 0.35, mid.stripe), (2.3, 3.3, 0.4, 0.95, 0.7, 0.4, mid.skin), (3.3, 1.7, 1.1, 0.6, 0.5, 0.5, mid.skin), (-2.6, -2.9, 0.6, 0.8, 0.5, 0.5, tail.skin)):
        bm = block(w, 0.045, d, 0.9, 0.012)
        m.add(bm, paint, place(x, 0.02, z, 0.08, ry, 0.1), cut=0.2, warp=lambda p, x=x, z=z, k=k: p + V((0, k * ((p.x - x) ** 2 + 0.3 * (p.z - z) ** 2), 0)))
    m.add(bar((1.6, -0.2, 2.6), (1.95, 0.8, 2.85), 0.08, 0.12), FRAME, cut=0)
    m.add(lathe([(0.2, 0), (0.23, 0.04), (0.23, 0.62), (0.2, 0.68), (0.06, 0.7)], 14), mid.stripe, place(2.0, 0.17, 1.1, math.pi / 2 - 0.05, 0.7), cut=0)
    m.save('ch1')


def engine():
    m = Model('engine', 7, ao=1.0, dust=SAND, dust_height=0.55, top_dust=0.35)
    at = place(0, -0.35, -0.6, 0.95, 0, 0)
    heat = Paint('heat-tinted steel', lambda p, n, k: _heat(at.inverted() @ p, k, at.inverted().to_3x3() @ n), 0.5, 0.25, worn=rgb(0xc4c8ca))

    def dent(p):
        q = at.inverted() @ p
        r = V((q.x, 0, q.z))
        push = -0.24 * smooth(0.75, 0.1, (q - V((-0.3, 1.55, 0.95))).length) - 0.12 * smooth(0.5, 0.1, (q - V((0.9, 1.2, 0.2))).length)
        q = q + (r.normalized() * push if r.length > 0.05 else V((0, 0, 0)))
        return at @ q
    bell = [(0.34, 0), (0.42, 0.25), (0.58, 0.6), (0.78, 1.0), (0.93, 1.35), (1.0, 1.56)]
    dense = []
    for i in range(len(bell) - 1):
        dense += [(bell[i][0] + (bell[i + 1][0] - bell[i][0]) * t, bell[i][1] + (bell[i + 1][1] - bell[i][1]) * t) for t in (0, 0.33, 0.66)]
    dense.append(bell[-1])
    # up the outside, over the lip, down the inside to the throat
    m.add(lathe(dense + [(0.985, 1.6)] + [(r - 0.045, y + 0.01) for r, y in reversed(dense)] + [(0.16, -0.1), (0.001, -0.12)], 48), heat, at, cut=0, warp=dent)
    for i in range(24):  # cooling pipes running down the bell
        a = i / 24 * TAU
        m.add(tube([V((math.cos(a) * (r + 0.012), y, math.sin(a) * (r + 0.012))) for r, y in dense[1:-2]], 0.022, 5), heat, at, cut=0, warp=dent)
    for r, y in ((0.6, 0.6), (0.8, 1.0), (0.96, 1.4)):
        m.add(lathe([(r, y - 0.04), (r + 0.06, y - 0.03), (r + 0.06, y + 0.03), (r, y + 0.04)], 48, caps=(False, False)), GEAR, at, cut=0, warp=dent)
    # what is left of the engine behind the throat
    m.add(lathe([(0.3, -1.0), (0.46, -0.95), (0.5, -0.8), (0.5, -0.35), (0.42, -0.25), (0.42, -0.1), (0.36, 0.05)], 20, 0.012), GEAR, at, cut=0)
    for i in range(10):
        a = i / 10 * TAU
        m.add(block(0.05, 0.6, 0.05, 1, 0.01, y0=-0.88), FRAME, at @ place(math.cos(a) * 0.51, 0, math.sin(a) * 0.51, 0, -a), cut=0)
    m.add(lathe([(0.18, -0.34), (0.21, -0.3), (0.21, 0.3), (0.18, 0.34)], 14), FRAME, at @ place(0.72, -0.48, 0.05, 0, 0, math.pi / 2), cut=0)
    for path, r in (([(0.6, -0.3, 0.3), (0.78, 0.1, 0.42), (0.72, 0.4, 0.4), (0.55, 0.62, 0.3)], 0.055), ([(-0.45, -0.4, -0.3), (-0.68, 0.0, -0.42), (-0.66, 0.35, -0.4), (-0.5, 0.6, -0.32)], 0.05), ([(-0.3, -0.7, 0.4), (-0.5, -0.3, 0.62), (-0.5, 0.2, 0.5), (-0.38, 0.55, 0.45)], 0.035)):
        m.add(tube(curve(path, 4), r, 8), GEAR, at, cut=0)
    m.save('ch1')


def n_inside(q, n):
    return q.x * n.x + q.z * n.z < -0.02


def _heat(q, k, n):
    t = q.y / 1.56
    if n_inside(q, n):
        return rgb(0x26211f) * (0.8 + 0.5 * fbm(q, 4, 2, 3))
    c = HULL.lerp(LIGHT, 0.3 * k)
    c = c.lerp(rgb(0x8a6a4a), smooth(0.25, 0.5, t) * 0.7).lerp(rgb(0x5a4a6a), smooth(0.5, 0.66, t) * 0.6)
    return c.lerp(SCORCH, smooth(0.68, 1.0, t + 0.2 * fbm(q, 2.5, 2, 2)) * 0.92)


def crate():
    m = Model('crate', 9, ao=0.5, dust=SAND, dust_height=0.16, top_dust=0.3)
    lean = place(0, -0.13, 0, -0.1, 0, 0.16)
    none = lambda p: 0.0
    shell = plate_paint('case', LIGHT, none, 21)
    band = plate_paint('case band', RUST, none, 22)
    for s in (-1, 1):
        m.add(block(0.14, 0.09, 0.66, 1, 0.02, y0=-0.04), GEAR, lean @ place(s * 0.36), cut=0)
    w, d, t = 1.1, 0.68, 0.05
    for y0, h, paint, grow in ((0.04, 0.14, shell, 0), (0.18, 0.09, band, 0.006), (0.27, 0.17, shell, 0)):
        for s in (-1, 1):
            m.add(block(w + grow, h - 0.004, t, 1, 0.012, y0=y0), paint, lean @ place(0, 0, s * (d - t) / 2), cut=0.25)
            m.add(block(t, h - 0.004, d - 2 * t + 0.01, 1, 0.01, y0=y0), paint, lean @ place(s * (w - t) / 2), cut=0.25)
    m.add(block(w - 0.06, 0.05, d - 0.06, 1, 0, y0=0.06), INNER, lean, cut=0.25)
    for sx in (-1, 1):
        for sz in (-1, 1):  # corner guards
            m.add(block(0.09, 0.42, 0.09, 1, 0.02, y0=0.035), GEAR, lean @ place(sx * (w / 2 - 0.035), 0, sz * (d / 2 - 0.035)), cut=0)
        m.add(tube(curve([(sx * 0.56, 0.3, -0.12), (sx * 0.63, 0.29, -0.1), (sx * 0.63, 0.29, 0.1), (sx * 0.56, 0.3, 0.12)], 3), 0.014, 6), FRAME, lean, cut=0)
        m.add(block(0.1, 0.12, 0.03, 1, 0.008, y0=0.32), FRAME, lean @ place(sx * 0.3, 0, d / 2 + 0.01), cut=0)
    lid = lean @ place(0, 0.45, -d / 2) @ Matrix.Rotation(-1.95, 4, 'X') @ place(0, 0, d / 2)
    m.add(block(w, 0.1, d, 0.95, 0.03), shell, lid, cut=0.25)
    m.add(block(w - 0.12, 0.012, d - 0.12, 1, 0, y0=-0.008), INNER, lid, cut=0)
    for x in (-0.28, 0.28):
        m.add(block(0.12, 0.018, d * 0.8, 1, 0.006, y0=0.1), GEAR, lid @ place(x), cut=0)
    # contents: foam cradle, canisters, a rolled blanket; one canister rolled out
    can = lambda M, paint: [m.add(lathe([(0.055, 0), (0.07, 0.015), (0.07, 0.25), (0.055, 0.27), (0.03, 0.275), (0.03, 0.3)], 14), paint, M, cut=0),
                            m.add(lathe([(0.0725, 0.1), (0.0725, 0.14)], 14), band, M, cut=0)]
    m.add(block(0.96, 0.12, 0.54, 1, 0.02, y0=0.1), RUBBER, lean, cut=0)
    can(lean @ place(-0.36, 0.16, -0.12), shell)
    can(lean @ place(-0.19, 0.16, -0.12), shell)
    can(lean @ place(-0.36, 0.16, 0.08), shell)
    m.add(lathe([(0.03, -0.24), (0.1, -0.235), (0.1, 0.235), (0.03, 0.24)], 14), CANVAS, lean @ place(0.24, 0.32, -0.02, math.pi / 2, 0.1), cut=0)
    m.add(block(0.2, 0.13, 0.26, 1, 0.02, y0=0.22), GEAR, lean @ place(-0.02, 0, 0.1, 0, 0.2), cut=0)
    can(place(1.02, 0.055, 0.35) @ Matrix.Rotation(0.7, 4, 'Y') @ Matrix.Rotation(math.pi / 2, 4, 'X'), shell)
    m.add(block(0.24, 0.1, 0.16, 0.9, 0.025), CANVAS, place(0.75, -0.02, 0.62, 0.1, 0.8), cut=0)
    m.save('ch1')


def thorn():
    """The dead tree. The game reads the empties: `snag` is where the cloth catches, `top` the highest twig."""
    m = Model('thorn', 13, ao=0.7, dust=SAND, dust_height=0.45, top_dust=0.15)
    bark, dark, pale = rgb(0x6d625a), rgb(0x2f2926), rgb(0xc2a184)

    def color(p, n, k):
        grain = fbm(V((p.x * 7, p.y * 1.3, p.z * 7)), 1.0, 3, 1)
        c = bark.lerp(dark, clamp(0.35 + 1.5 * grain))
        return c.lerp(pale, 0.6 * smooth(1.6, 3.9, p.y + 0.6 * fbm(p, 1.0, 2, 3)))
    wood = Paint('dead wood', color, 0.95)
    spike = plain('thorns', 0x8c4a34, 0.8, 0)
    rng = m.rng

    def grow(points, r0, r1, sides=9, twist=2.0, seed=0, thorns=0.5, spread=0.1):
        path = curve(points, 7)
        n = len(path) - 1
        path = [p + V((noise.noise(p * 2.2 + V((seed, 0, 0))), noise.noise(p * 2.2 + V((0, seed, 5))), noise.noise(p * 2.2 + V((9, 0, seed))))) * spread * min(1, i / 4) for i, p in enumerate(path)]
        radii = [r1 + (r0 - r1) * (1 - i / n) ** 1.15 for i in range(n + 1)]
        ridges = lambda a, i: 1 + 0.17 * math.sin(a * 3 + i * 0.16 * twist + seed) + 0.09 * math.sin(a * 5 - i * 0.2 + seed)
        m.add(tube(path, radii, sides, shape=ridges), wood, cut=0)
        for i in range(int(n * 0.35), n - 1):
            if rng.random() < thorns:
                d = V((rng.uniform(-1, 1), rng.uniform(-0.1, 1), rng.uniform(-1, 1))).normalized()
                length = rng.uniform(0.07, 0.17)
                p = path[i]
                m.add(tube([p, p + d * length * 0.5, p + d * length + V((0, 0.02, 0))], [0.016, 0.01, 0.001], 4), spike, cut=0)
        return path

    trunk = grow([(0, -0.5, 0), (0.06, 0.3, 0.05), (0.22, 1.0, 0.0), (0.3, 1.7, -0.14), (0.28, 2.2, -0.38), (0.42, 2.7, -0.55)], 0.34, 0.1, 14, 3.0, 1, 0.1, 0.07)
    for i in range(6):  # roots gripping the sand
        a = i / 6 * TAU + rng.uniform(-0.3, 0.3)
        c, s, r = math.cos(a), math.sin(a), rng.uniform(0.85, 1.35)
        grow([(c * 0.08, 0.5, s * 0.08), (c * 0.28, 0.17, s * 0.28), (c * r * 0.65, 0.05, s * r * 0.65), (c * r, -0.2, s * r)], 0.13, 0.03, 8, 1, i + 3, 0, 0.05)
    snag = grow([trunk[22], (0.85, 2.15, -0.72), (1.35, 2.62, -1.15), (1.85, 2.72, -1.5), (2.16, 2.42, -1.72), (2.1, 2.1, -1.74)], 0.12, 0.022, 9, 2, 11, 0.6)
    grow([snag[16], (1.75, 3.05, -1.05), (2.05, 3.2, -0.95), (2.25, 3.0, -0.9)], 0.045, 0.01, 6, 1, 12, 0.6)
    grow([snag[10], (0.95, 2.75, -1.35), (0.9, 3.15, -1.65), (0.7, 3.2, -1.85)], 0.045, 0.01, 6, 1, 13, 0.6)
    left = grow([trunk[18], (-0.25, 2.05, 0.15), (-0.8, 2.5, 0.35), (-1.2, 2.95, 0.42), (-1.55, 2.85, 0.5), (-1.62, 2.55, 0.52)], 0.11, 0.018, 8, 2, 14, 0.5)
    grow([left[14], (-0.85, 2.95, -0.05), (-0.8, 3.35, -0.25), (-0.95, 3.6, -0.4)], 0.045, 0.01, 6, 1, 15, 0.5)
    crown = grow([trunk[-1], (0.3, 3.1, -0.75), (0.0, 3.55, -0.95), (-0.1, 3.95, -1.3), (0.1, 4.25, -1.55), (0.32, 4.2, -1.7)], 0.1, 0.014, 8, 2, 16, 0.5)
    grow([trunk[-1], (0.75, 3.05, -0.4), (0.95, 3.5, -0.1), (0.85, 3.85, 0.15), (1.0, 4.0, 0.35)], 0.075, 0.012, 7, 2, 17, 0.5)
    grow([crown[14], (-0.45, 3.85, -0.9), (-0.75, 4.1, -0.75), (-1.0, 4.0, -0.6)], 0.04, 0.008, 6, 1, 18, 0.5)
    grow([crown[20], (0.35, 4.0, -1.05), (0.6, 4.25, -0.95)], 0.03, 0.008, 5, 1, 19, 0.5)
    grow([trunk[14], (0.62, 1.32, 0.18), (0.82, 1.38, 0.3)], 0.08, 0.05, 8, 1, 20, 0)  # a broken stub
    m.anchor('snag', snag[27])
    m.anchor('top', max(crown, key=lambda p: p.y))
    m.save('ch1')
