"""Chapter 4: towers, the hanging slab, the ruined houses.

The game stretches these to fit, so each is made at a round size: towers 16 x 100 x 16, slab 64 x 108 x 10, house 10 x 4 x 8.
"""
from kit import *
from stones import stone_paint, BRONZE

DUST = rgb(0x8d8890)
WALL = stone_paint('city wall', 0x5c5a66, 0x3f3e49, 0x8f8b97, 0.1, 0.55, 11)
TRIM = stone_paint('city trim', 0x6e6b78, 0x4b4955, 0x9d99a5, 0.1, 0.45, 13)
DEEP = Paint('deep', lambda p, n, k: rgb(0x24232b), 1.0)


def big(name, seed, ao=5.0):
    return Model(name, seed, ao=ao, ao_strength=0.8, ground=False, dust=DUST, dust_height=0.0, top_dust=0.5)


def sides(fn):
    for i in range(4):
        fn(i, Matrix.Rotation(i * math.pi / 2, 4, 'Y'))


def slot(m, at, x, y, w, h, z, frame=0.35):
    """A tall pointed recess in the +Z face at depth z."""
    outline = lambda g, zz: [V((x - w / 2 - g, y - g, zz)), V((x + w / 2 + g, y - g, zz)), V((x + w / 2 + g, y + h * 0.88, zz)), V((x, y + h + g * 1.6, zz)), V((x - w / 2 - g, y + h * 0.88, zz))]
    a, b, c = outline(frame, z), outline(frame, z + 0.4), outline(0, z + 0.4)
    faces = [(i, (i + 1) % 5, 5 + (i + 1) % 5, 5 + i) for i in range(5)] + [(5 + i, 5 + (i + 1) % 5, 10 + (i + 1) % 5, 10 + i) for i in range(5)]
    d = outline(0, z + 0.05)
    faces += [(10 + i, 10 + (i + 1) % 5, 15 + (i + 1) % 5, 15 + i) for i in range(5)]
    m.add(solid(a + b + c + d, faces), TRIM, at, cut=0)
    m.add(solid(d + [p - V((0, 0, 0.3)) for p in d], [(0, 1, 2, 3, 4), (9, 8, 7, 6, 5)]), DEEP, at, cut=0)


def tower_a():
    """Ribbed shaft, corner piers of different heights, an open frame for a crown."""
    m = big('tower-a', 201)
    m.add(block(14.6, 68, 14.6, 0.97, 0.3, 1), WALL, cut=7)
    m.add(block(11.6, 24, 11.6, 0.95, 0.3, 1, y0=68), WALL, cut=6)

    def face(i, at):
        m.add(block(2.6, (76, 71, 82, 73)[i], 2.6, 0.9, 0.2, 1), TRIM, at @ place(6.6, 0, 6.6), cut=9)
        for x in (-3.1, 0, 3.1):
            m.add(block(0.8, 64 - abs(x), 0.9, 0.8, 0.12, 1), TRIM, at @ place(x, 0, 7.3), cut=12)
        for k, (x, y) in enumerate(((-1.55, 47), (1.55, 47), (4.4, 36), (-4.4, 52))):
            if (k + i) % 4 != 3:
                slot(m, at, x, y, 1.3, 11, 7.05)
        slot(m, at, 0, 73, 2.0, 13, 5.5)
        for x in (-4.4, 4.4):
            m.add(block(0.9, 23, 0.8, 0.8, 0.12, 1, y0=68), TRIM, at @ place(x, 0, 5.6), cut=0)
    sides(face)
    for y, w in ((14, 15.4), (32, 15.3), (63.5, 15.2), (67.4, 15.9)):
        m.add(block(w, 0.9, w, 1, 0.15, 1, y0=y), TRIM, cut=5)
    m.add(block(12.8, 1.2, 12.8, 1, 0.2, 1, y0=91), TRIM, cut=4)
    for sx in (-1, 1):
        for sz in (-1, 1):
            if (sx, sz) != (1, -1):
                m.add(block(1.1, 7, 1.1, 0.7, 0.1, 1, y0=92), TRIM, place(sx * 5, 0, sz * 5), cut=0)
    m.add(bar((-5, 98.4, -5), (-5, 98.4, 5), 0.8, 0.9, 0.08), TRIM, cut=0)
    m.add(bar((-5, 98.4, 5), (1.6, 98.4, 5), 0.8, 0.9, 0.08), TRIM, cut=0)
    m.save('ch4', 0.5)


def tower_b():
    """Three setbacks with buttresses and hanging terraces, one corner bitten off."""
    m = big('tower-b', 202)
    bite = lambda p: 0.9 * fbm(p, 0.35, 3, 4)
    tiers = ((0, 46, 14.8), (46, 26, 12.2), (72, 17, 9.4), (89, 9, 5.6))
    for t, (y, h, w) in enumerate(tiers):
        bm = block(w, h, w, 0.95, 0.35, 1, y0=y)
        if t == 2:
            for v, n in ((V((3.4, 82, 3.4)), V((1, 0.9, 0.8))), (V((-4.4, 86, 1)), V((-1, 1.4, 0.2)))):
                cut = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=v, plane_no=n, clear_outer=True)
                rim = [e for e in cut['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
                if rim:
                    bmesh.ops.contextual_create(bm, geom=rim)
        m.add(bm, WALL, cut=5, warp=(lambda p: p + V((0, bite(p) if p.y > 80 else 0, 0))) if t == 2 else None)
        m.add(block(w + 1.1, 1.0, w + 1.1, 1, 0.18, 1, y0=y + h - 1.4), TRIM, cut=5)

    def face(i, at):
        for x in (-5, 5):  # stepped buttresses
            for y, h, d in ((0, 30, 1.5), (30, 11, 0.9)):
                m.add(block(1.7, h, d, 0.92, 0.15, 1, y0=y), TRIM, at @ place(x, 0, 7.2 + d / 2 - 0.2), cut=8)
        for x in (-2.2, 2.2):
            slot(m, at, x, 26, 1.7, 12, 7.05)
            m.add(block(0.8, 22, 0.8, 0.8, 0.1, 1, y0=47), TRIM, at @ place(x * 2, 0, 6.0), cut=0)
        slot(m, at, 0, 50, 2.2, 14, 5.8)
        if i % 2 == 0:  # a terrace on brackets
            m.add(block(8.4, 0.7, 2.6, 1, 0.12, 1, y0=24), TRIM, at @ place(0, 0, 8.4), cut=4)
            m.add(block(8.4, 1.1, 0.3, 1, 0.06, 1, y0=24.7), TRIM, at @ place(0, 0, 9.5), cut=4)
            for x in (-3, 0, 3):
                m.add(bar((x, 21.4, 7.2), (x, 24.1, 9.2), 0.6, 0.7, 0.06), TRIM, at, cut=0)
        slot(m, at, 0, 75, 1.4, 8, 4.4) if i in (2, 3) else None
    sides(face)
    m.add(lathe([(0.5, 98), (0.34, 104), (0.08, 113)], 6), TRIM, cut=0)
    m.save('ch4', 0.5)


def tower_c():
    """Round, finned, with ring galleries and a ribbed dome that has lost panels."""
    m = big('tower-c', 203)
    m.add(lathe([(7.0, 0), (6.8, 40), (6.5, 78)], 24), WALL, cut=8)
    for y, r in ((20, 7.9), (43, 7.8), (62, 7.6), (77, 7.9)):
        m.add(lathe([(r - 1.2, y - 1.2), (r, y), (r, y + 0.7), (r - 1.2, y + 0.9)], 24), TRIM, cut=0)
    for i in range(12):
        at = Matrix.Rotation(i / 12 * TAU, 4, 'Y')
        m.add(block(0.8, 77, 1.5, 0.8, 0.12, 1), TRIM, at @ place(0, 0, 7.0), cut=12)
        half = at @ Matrix.Rotation(TAU / 24, 4, 'Y')
        if i % 3 != 1:
            slot(m, half, 0, 46 if i % 2 else 24, 1.4, 12, 6.45)
        # drum and dome
        m.add(block(0.9, 10, 0.9, 0.85, 0.1, 1, y0=78), TRIM, half @ place(0, 0, 5.7), cut=0)
        rib = [V((0, 88 + 11 * math.sin(t), 6.1 * math.cos(t))) for t in (k / 6 * math.pi / 2 for k in range(7))]
        m.add(tube(rib, 0.3, 5), TRIM, half, cut=0)
        if i not in (2, 3, 7, 10):
            a0, a1 = i / 12 * TAU, (i + 1) / 12 * TAU
            rows = []
            for k in range(5 if i % 2 else 4):
                t = k / 5 * math.pi / 2
                r, y = 6.0 * math.cos(t), 88 + 10.8 * math.sin(t)
                rows.append([V((math.sin(a) * rr, yy, math.cos(a) * rr)) for a, rr, yy in ((a0, r, y), (a1, r, y), (a1, r - 0.25, y - 0.2), (a0, r - 0.25, y - 0.2))])
            m.add(loft(rows), WALL, place(ry=TAU / 24), cut=0)
    m.add(lathe([(5.2, 78), (5.2, 88)], 24), DEEP, cut=0)
    m.add(lathe([(6.6, 87.4), (6.6, 88.3)], 24), TRIM, cut=0)
    m.save('ch4', 0.5)


def tower_d():
    """Snapped off: a hollow shell with floors showing."""
    m = big('tower-d', 204)
    top = lambda x, z: 88 + 1.1 * x - 0.7 * z + 9 * fbm(V((x * 0.16, 0, z * 0.16)), 1.0, 3, 5)
    for i in range(4):
        at = Matrix.Rotation(i * math.pi / 2, 4, 'Y')
        cells = 7
        for c in range(cells):  # each wall in strips, each strip broken at its own height
            x0, x1 = -7.4 + 14.8 * c / cells, -7.4 + 14.8 * (c + 1) / cells
            p = at @ V(((x0 + x1) / 2, 0, 7))
            h = max(56, min(100, top(p.x, p.z)))
            rib = c % 2 == 0
            m.add(block(x1 - x0 + 0.02, h, 1.3 if rib else 0.8, 1, 0, 1), TRIM if rib else WALL, at @ place((x0 + x1) / 2, 0, 6.9), cut=22)
        for x in (-4.2, 0, 4.2):
            slot(m, at, x, 40, 1.3, 10, 7.0, 0.3) if (i + int(x)) % 3 else None
        for y in (18, 36, 55):
            m.add(block(15.3, 0.9, 0.8, 1, 0.1, 1, y0=y), TRIM, at @ place(0, 0, 7.5), cut=5)
    for y, cutx in ((58, 0), (68, 1.6), (78, 3.4)):  # floors
        m.add(block(13.4 - cutx * 2, 0.8, 13.4, 1, 0.1, 1, y0=y), WALL, place(-cutx, 0, 0), cut=4)
    for j in range(3):
        m.add(chisel(m.rng.uniform(0.9, 1.6), m.rng.uniform(1, 2.4), 9, 300 + j, 0), TRIM, place(m.rng.uniform(-5, 5), 58.6, m.rng.uniform(-5, 5), 0.3, j), cut=0)
    m.save('ch4', 0.5)


def base():
    """What the roofs he crosses stand on: 16 x 100 x 16, flat on top (the game lays the paving)."""
    m = big('base', 207)
    m.add(block(15.2, 100, 15.2, 1, 0.2, 1), WALL, cut=7)

    def face(i, at):
        for x in (-7.3, -3.65, 0, 3.65, 7.3):
            m.add(block(1.0, 98.5, 0.9, 1, 0.12, 1), TRIM, at @ place(x, 0, 7.5), cut=8)
        for k, x in enumerate((-5.5, -1.8, 1.8, 5.5)):
            for y in (30, 52, 76):
                if (k * 2 + i + y) % 5 != 1:
                    slot(m, at, x, y + (4 if k % 2 else 0), 1.4, 12, 7.3, 0.25)
    sides(face)
    for y in (24, 48, 71, 95):
        m.add(block(16.1, 0.8, 16.1, 1, 0.14, 1, y0=y), TRIM, cut=5)
    m.save('ch4', 0.5)


def slab():
    """The thing that hangs over the city. Its face (+Z) carries the builders' wind spiral."""
    m = big('slab', 205, 8.0)
    pale = stone_paint('slab', 0x9a94a0, 0x7d7785, 0xc4bfc9, 0.06, 0.6, 17)
    line = stone_paint('slab carving', 0x6f6a78, 0x5d5866, 0x8a8593, 0.06, 0.2, 18)
    m.add(block(62, 107, 8.6, 1, 0.8, 1), pale, cut=9)
    for y0, h in ((0, 9), (9.5, 26), (36, 22), (58.5, 38), (97, 11)):  # courses of facing stone with open joints
        w = 64
        n = {9: 5, 26: 3, 22: 4, 38: 3, 11: 5}[h]
        for i in range(n):
            if (y0, i) == (36, 3):
                continue  # one has fallen
            m.add(block(w / n - 0.5, h, 10, 1, 0.45, 1, y0=y0), pale, place(-w / 2 + w / n * (i + 0.5), 0, 0), cut=10)
    spiral = []
    for i in range(70):
        t = i / 69
        a = t * 3.1 * TAU + 0.6
        r = 2.0 + 18.5 * t
        spiral.append(V((math.cos(a) * r, 64 + math.sin(a) * r, 5.05)))
    spiral += [V((spiral[-1].x + 0.8 * k, spiral[-1].y - 5.2 * k, 5.05)) for k in range(1, 8)]
    m.add(tube(spiral, [0.75] * len(spiral), 5), line, cut=0)
    for x in (-27, 27):
        for y in (4, 44, 103):
            m.add(lathe([(1.4, -0.8), (1.4, 0.6), (0.8, 1.1)], 12), BRONZE, place(x, y, 5.0, math.pi / 2), cut=0)
    m.save('ch4', 0.5)


def house():
    """A ruined house, 10 x 4 x 8, filled with what fell in."""
    m = Model('house', 206, ao=1.8, dust=DUST, dust_height=0.45, top_dust=0.45)
    high = lambda x, z: clamp(3.3 + 0.12 * x - 0.16 * z + 1.7 * fbm(V((x, 0, z)), 0.42, 3, 9), 1.5, 4.0)
    for i, (length, off) in enumerate(((10, 3.7), (6.8, 4.7), (10, 3.7), (6.8, 4.7))):
        at = Matrix.Rotation(i * math.pi / 2, 4, 'Y')
        rows = 6
        for r in range(rows):
            x, r_h = -length / 2, 4.0 / rows
            shift = 0.45 * (r % 2)
            while x < length / 2 - 0.05:
                w = min(m.rng.uniform(1.1, 1.9) + (shift if x == -length / 2 else 0), length / 2 - x)
                c = at @ V((x + w / 2, 0, off))
                y = r * r_h
                door = i == 0 and abs(x + w / 2 + 1.6) < 0.95 and y < 2.4
                window = i in (0, 1, 3) and abs(x + w / 2 - 2.2) < 0.75 and 1.4 < y < 2.6
                if y + r_h * 0.5 < high(c.x, c.z) and not door and not window:
                    d = 0.6 + m.rng.uniform(-0.03, 0.05)
                    m.add(block(w - 0.03, r_h - 0.025, d, 0.985, 0, 1, y0=y), WALL if m.rng.random() < 0.8 else TRIM,
                          at @ place(x + w / 2, 0, off, 0, m.rng.uniform(-0.02, 0.02)), cut=0)
                x += w
    m.add(block(2.6, 0.4, 0.8, 1, 0.05, 1, y0=2.5), TRIM, place(-1.6, 0, 3.75, 0, 0, 0.03), cut=0)
    m.add(block(1.9, 0.18, 0.85, 1, 0.04, 1, y0=1.3), TRIM, place(2.2, 0, 3.8), cut=0)
    m.add(block(9, 1.1, 7, 0.9, 0.1, 1), DEEP, cut=0)
    for j in range(8):  # the roof, on the floor
        s = m.rng.uniform(0.4, 1.0)
        m.add(chisel(s, s * 1.1, 10, 400 + j, 0), TRIM if j % 2 else WALL, place(m.rng.uniform(-3.8, 3.8), 0.7, m.rng.uniform(-2.8, 2.8), m.rng.uniform(-0.5, 0.5), j), cut=0)
    for a, b in (((-4, 3.0, -2), (2.6, 0.9, 1.2)), ((-1, 3.3, -3.4), (0.6, 1.0, 2.4)), ((3.6, 2.6, -3), (2.4, 1.2, 2.9))):
        m.add(bar(a, b, 0.26, 0.3, 0.03), TRIM, cut=0)
    for j in range(5):
        s = m.rng.uniform(0.14, 0.32)
        m.add(chisel(s, s, 8, 440 + j, 0), WALL, place(m.rng.uniform(-4, 4), 0, 4.5 + m.rng.uniform(0, 0.5), 0.2, j), cut=0)
    m.save('ch4')
