"""Small modelling kit for The Last Wind, run inside Blender.

Everything is written in GAME space: 1 unit = 1 m, +Y up, +Z forward, y = 0 is the ground.
`Model.save` turns it into Blender space, stores a .blend to edit by hand and exports the .glb.
Shading (contact shadows, worn edges, dust) is baked into vertex colours: no textures to load.
"""
import bpy, bmesh, math, os, random
from mathutils import Matrix, Vector, Euler, noise
from mathutils.bvhtree import BVHTree

TAU = math.tau
HERE = os.path.dirname(os.path.abspath(__file__))
MODELS = os.path.normpath(os.path.join(HERE, '..', '..', 'src', 'models'))
V = Vector


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def smooth(a, b, x):
    if a == b:
        return 0.0
    t = clamp((x - a) / (b - a))
    return t * t * (3 - 2 * t)


def rgb(hex_value, gain=1.0):
    """sRGB hex to linear."""
    out = []
    for shift in (16, 8, 0):
        c = ((hex_value >> shift) & 255) / 255
        out.append((c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) * gain)
    return V(out)


def fbm(p, scale=1.0, octaves=3, seed=0.0):
    q = p * scale + V((seed * 17.3, seed * 5.1, seed * 9.7))
    total, amp = 0.0, 0.5
    for _ in range(octaves):
        total += noise.noise(q) * amp
        q = q * 2.03
        amp *= 0.5
    return total


def place(x=0, y=0, z=0, rx=0, ry=0, rz=0, s=1):
    """Same order as the game's `placement`: roll, then pitch, then yaw."""
    scale = Matrix.Diagonal((*(s if isinstance(s, (tuple, list)) else (s, s, s)), 1))
    return Matrix.Translation((x, y, z)) @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(rz, 4, 'Z') @ scale


# ------------------------------------------------------------------ shapes

def _bevel(bm, width, segments=2, angle=0.45):
    """Rounds every hard edge; the new faces are flagged so they can be painted as worn."""
    flag = bm.faces.layers.int.get('worn') or bm.faces.layers.int.new('worn')
    if width <= 0:
        return bm
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    edges = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > angle]
    if edges:
        made = bmesh.ops.bevel(bm, geom=edges, offset=width, segments=segments, profile=0.6, affect='EDGES', clamp_overlap=True)
        for f in made['faces']:
            f[flag] = 1
    return bm


def solid(verts, faces, bevel=0.0, segments=2, angle=0.45):
    bm = bmesh.new()
    vs = [bm.verts.new(v) for v in verts]
    for f in faces:
        try:
            bm.faces.new([vs[i] for i in f])
        except ValueError:
            pass
    return _bevel(bm, bevel, segments, angle)


def block(w, h, d, top=1.0, bevel=0.03, segments=2, y0=0.0, top_d=None):
    """A box standing on y0; `top` narrows it upward."""
    td = top if top_d is None else top_d
    a, b = w / 2, d / 2
    verts = [(-a, y0, -b), (a, y0, -b), (a, y0, b), (-a, y0, b)]
    verts += [(-a * top, y0 + h, -b * td), (a * top, y0 + h, -b * td), (a * top, y0 + h, b * td), (-a * top, y0 + h, b * td)]
    return solid(verts, [(0, 1, 2, 3), (7, 6, 5, 4), (4, 5, 1, 0), (5, 6, 2, 1), (6, 7, 3, 2), (7, 4, 0, 3)], bevel, segments)


def loft(rings, caps=(True, True), closed=True, bevel=0.0, segments=2, angle=0.45):
    n = len(rings[0])
    verts = [tuple(p) for r in rings for p in r]
    faces = []
    for i in range(len(rings) - 1):
        for j in range(n if closed else n - 1):
            k = (j + 1) % n
            faces.append((i * n + j, i * n + k, (i + 1) * n + k, (i + 1) * n + j))
    if caps[0]:
        faces.append(tuple(reversed(range(n))))
    if caps[1]:
        faces.append(tuple((len(rings) - 1) * n + j for j in range(n)))
    return solid(verts, faces, bevel, segments, angle)


def lathe(profile, sides=16, bevel=0.0, shape=None, angle=0.45, segments=2, caps=(True, True)):
    """`profile`: (radius, y) from bottom to top. `shape(a, r, y)` may bend the radius (flutes, chips)."""
    rings = []
    for r, y in profile:
        rings.append([V((math.cos(a) * (shape(a, r, y) if shape else r), y, math.sin(a) * (shape(a, r, y) if shape else r)))
                      for a in (j / sides * TAU for j in range(sides))])
    return loft(rings, caps, bevel=bevel, angle=angle, segments=segments)


def tube(path, radii, sides=8, caps=(True, True), shape=None):
    path = [V(p) for p in path]
    if not isinstance(radii, (list, tuple)):
        radii = [radii] * len(path)
    rings, side = [], None
    for i, p in enumerate(path):
        t = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized()
        if side is None:
            side = t.cross(V((0, 0, 1)) if abs(t.z) < 0.9 else V((1, 0, 0))).normalized()
        side = (side - t * side.dot(t)).normalized()
        up = t.cross(side)
        ring = []
        for j in range(sides):
            a = j / sides * TAU
            r = radii[i] * (shape(a, i) if shape else 1)
            ring.append(p + side * (math.cos(a) * r) + up * (math.sin(a) * r))
        rings.append(ring)
    return loft(rings, caps)


def curve(points, steps):
    """Catmull-Rom through the points."""
    pts = [V(p) for p in points]
    pts = [pts[0] * 2 - pts[1]] + pts + [pts[-1] * 2 - pts[-2]]
    out = []
    for i in range(1, len(pts) - 2):
        a, b, c, d = pts[i - 1:i + 3]
        for k in range(steps):
            t = k / steps
            out.append(0.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return out + [pts[-2]]


def bar(a, b, w, h=None, bevel=0.012, up=(0, 1, 0)):
    """A beam from a to b."""
    a, b = V(a), V(b)
    t = (b - a).normalized()
    up = V(up)
    if abs(t.dot(up)) > 0.98:
        up = V((0, 0, 1))
    side = t.cross(up).normalized() * (w / 2)
    lift = side.normalized().cross(t).normalized() * ((h or w) / 2)
    ring = lambda p: [p - side - lift, p + side - lift, p + side + lift, p - side + lift]
    return loft([ring(a), ring(b)], bevel=bevel, segments=1)


def chisel(radius, height, cuts=26, seed=1, bevel=0.06, shear=(0, 0), crown=0.55, rough=0.0, stretch=1.0):
    """A rock: a rough block with random flat faces struck off it, edges worn round."""
    rng = random.Random(seed)
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1)
    for v in bm.verts:
        v.co = V((v.co.x * radius * 1.25, v.co.y * height * 0.62 + height * 0.42, v.co.z * radius * 1.25 * stretch))
    for i in range(cuts):
        a = rng.uniform(0, TAU)
        lean = rng.uniform(-0.05, 0.5) if i % 4 else rng.uniform(0.5, 1.2)
        n = V((math.cos(a) * math.cos(lean), math.sin(lean), math.sin(a) * math.cos(lean)))
        reach = rng.uniform(0.76, 1.0)
        y = rng.uniform(0.1, 0.75) * height
        taper = 1 - (1 - crown) * (y / height)
        p = V((math.cos(a) * radius * reach * taper, y if i % 4 else height * rng.uniform(0.8, 1.0), math.sin(a) * radius * reach * taper * stretch))
        cut = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=p, plane_no=n, clear_outer=True)
        rim = [e for e in cut['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
        if rim:
            bmesh.ops.contextual_create(bm, geom=rim)
    bmesh.ops.dissolve_limit(bm, angle_limit=0.12, verts=bm.verts, edges=bm.edges)
    for v in bm.verts:
        v.co.x += shear[0] * max(0, v.co.y)
        v.co.z += shear[1] * max(0, v.co.y)
    return _bevel(bm, bevel, 2, 0.25)


# ------------------------------------------------------------------- model

class Paint:
    """`color(p, n, k)` gives a linear colour; k is a random 0..1 fixed for the part."""

    def __init__(self, name, color, roughness=0.9, metallic=0.0, worn=None, alpha=1.0, wear=0.6):
        self.name, self.color, self.roughness, self.metallic = name, color, roughness, metallic
        self.worn, self.alpha, self.wear = worn, alpha, wear


class Model:
    def __init__(self, name, seed=1, ao=1.0, ao_strength=0.72, ground=True, dust=None, dust_height=0.5, top_dust=0.25):
        self.name, self.seed, self.ao, self.ao_strength, self.ground = name, seed, ao, ao_strength, ground
        self.dust, self.dust_height, self.top_dust = dust, dust_height, top_dust
        self.rng = random.Random(seed)
        self.verts, self.faces, self.info, self.anchors = [], [], [], {}

    def add(self, bm, paint, at=None, cut=0.6, warp=None):
        """`cut`: grid size in metres the part is sliced into, so baked shading has somewhere to live."""
        if at is not None:
            bm.transform(at)
        if cut:
            for axis in range(3):
                lo = min(v.co[axis] for v in bm.verts)
                hi = max(v.co[axis] for v in bm.verts)
                steps = int((hi - lo) / cut)
                for i in range(1, steps + 1):
                    co, no = V((0, 0, 0)), V((0, 0, 0))
                    co[axis] = lo + (hi - lo) * i / (steps + 1)
                    no[axis] = 1
                    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=co, plane_no=no)
        if warp:
            for v in bm.verts:
                v.co = warp(v.co)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        flag = bm.faces.layers.int.get('worn')
        bm.verts.index_update()
        base, k = len(self.verts), self.rng.random()
        self.verts += [v.co.copy() for v in bm.verts]
        for f in bm.faces:
            self.faces.append([base + v.index for v in f.verts])
            self.info.append((paint, k, bool(flag and f[flag])))
        bm.free()

    def anchor(self, name, p):
        self.anchors[name] = V(p)

    def save(self, folder, smooth_angle=0.6, preview=True):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        scene = bpy.context.scene
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata([(v.x, -v.z, v.y) for v in self.verts], [], self.faces)
        paints = list({id(i[0]): i[0] for i in self.info}.values())
        for p in paints:
            mesh.materials.append(self._material(p))
        slots = {id(p): i for i, p in enumerate(paints)}
        mesh.polygons.foreach_set('material_index', [slots[id(i[0])] for i in self.info])
        tag = mesh.attributes.new('part', 'INT', 'FACE')
        tag.data.foreach_set('value', list(range(len(self.info))))
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.triangulate(bm, faces=bm.faces)
        for f in bm.faces:
            f.smooth = True
        for e in bm.edges:
            e.smooth = len(e.link_faces) == 2 and e.calc_face_angle(0) < smooth_angle
        bm.to_mesh(mesh)
        bm.free()
        self._bake(mesh)
        mesh.attributes.remove(mesh.attributes['part'])
        obj = bpy.data.objects.new(self.name, mesh)
        scene.collection.objects.link(obj)
        weighted = obj.modifiers.new('Weighted normals', 'WEIGHTED_NORMAL')
        weighted.keep_sharp = True
        for name, p in self.anchors.items():
            empty = bpy.data.objects.new(name, None)
            empty.location = (p.x, -p.z, p.y)
            empty.empty_display_size = 0.2
            scene.collection.objects.link(empty)
        target = os.path.join(MODELS, folder, self.name + '.glb')
        os.makedirs(os.path.dirname(target), exist_ok=True)
        bpy.ops.export_scene.gltf(filepath=target, export_format='GLB', export_yup=True, export_apply=True,
                                  export_vertex_color='ACTIVE', export_texcoords=False, export_animations=False)
        source = os.path.join(HERE, 'scenes')
        os.makedirs(source, exist_ok=True)
        bpy.context.preferences.filepaths.save_version = 0
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(source, f'{folder}-{self.name}.blend'), compress=True)
        print(f'[kit] {folder}/{self.name}: {len(mesh.polygons)} triangles, {os.path.getsize(target) // 1024} KB')
        if preview and os.environ.get('LW_PREVIEW'):
            self._preview(scene, obj, os.path.join(os.environ['LW_PREVIEW'], f'{folder}-{self.name}.png'))

    def _material(self, p):
        m = bpy.data.materials.new(p.name)
        m.use_nodes = True
        shader = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        color = m.node_tree.nodes.new('ShaderNodeVertexColor')
        color.layer_name = 'Color'
        m.node_tree.links.new(color.outputs['Color'], shader.inputs['Base Color'])
        shader.inputs['Roughness'].default_value = p.roughness
        shader.inputs['Metallic'].default_value = p.metallic
        shader.inputs['Alpha'].default_value = p.alpha
        if p.alpha < 1:
            m.surface_render_method = 'BLENDED'
        m.use_backface_culling = p.alpha == 1
        return m

    def _bake(self, mesh):
        game = [V((v.co.x, v.co.z, -v.co.y)) for v in mesh.vertices]
        tris = [tuple(p.vertices) for p in mesh.polygons]
        tree = BVHTree.FromPolygons(game, tris)
        rng = random.Random(7)
        rays = []
        for i in range(28):
            u, a = (i + 0.5) / 28, i * 2.399963
            r = math.sqrt(u)
            rays.append(V((r * math.cos(a), r * math.sin(a), math.sqrt(1 - u))))
        cache = {}

        def open_sky(vi, n):
            key = (vi, round(n.x, 1), round(n.y, 1), round(n.z, 1))
            if key in cache:
                return cache[key]
            t = n.cross(V((0, 1, 0)) if abs(n.y) < 0.9 else V((1, 0, 0))).normalized()
            b = n.cross(t)
            origin = game[vi] + n * 0.006
            blocked = 0.0
            for r in rays:
                d = t * r.x + b * r.y + n * r.z
                hit = tree.ray_cast(origin, d, self.ao)
                reach = hit[3] if hit[0] is not None else None
                if self.ground and d.y < -0.05:
                    floor = max(0.0, origin.y) / -d.y
                    if floor < self.ao and (reach is None or floor < reach):
                        reach = floor + self.ao * 0.45  # sand throws light back
                if reach is not None:
                    blocked += clamp(1 - reach / self.ao) ** 0.7
            cache[key] = 1 - blocked / len(rays)
            return cache[key]

        parts = [d.value for d in mesh.attributes['part'].data]
        normals = [V((n.vector.x, n.vector.z, -n.vector.y)) for n in mesh.corner_normals]
        layer = mesh.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER')
        mesh.color_attributes.active_color = layer
        for poly in mesh.polygons:
            paint, k, worn = self.info[parts[poly.index]]
            for li in poly.loop_indices:
                vi = mesh.loops[li].vertex_index
                p, n = game[vi], normals[li]
                c = paint.color(p, n, k)
                if worn and paint.worn is not None:
                    c = c.lerp(paint.worn, paint.wear * (0.35 + 0.65 * smooth(-0.25, 0.3, fbm(p, 1.7, 2, 3))))
                light = open_sky(vi, n)
                c = c * (1 - self.ao_strength * (1 - light))
                if self.dust is not None:
                    low = smooth(self.dust_height, 0.0, p.y + 0.35 * fbm(p, 1.4, 2, 5))
                    flat = smooth(0.55, 0.95, n.y) * self.top_dust * (0.5 + 0.9 * clamp(0.5 + fbm(p, 0.9, 3, 8)))
                    c = c.lerp(self.dust * (0.6 + 0.4 * light), clamp(max(low * 0.7, flat)))
                layer.data[li].color = (clamp(c.x), clamp(c.y), clamp(c.z), 1)

    def _preview(self, scene, obj, path):
        pts = [obj.matrix_world @ V(c) for c in obj.bound_box]
        lo = V([min(p[i] for p in pts) for i in range(3)])
        hi = V([max(p[i] for p in pts) for i in range(3)])
        mid, size = (lo + hi) / 2, (hi - lo).length
        cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
        cam.data.lens = 50
        cam.location = mid + V((0.62, -0.68, 0.42)).normalized() * size * 1.55
        cam.rotation_euler = (mid - cam.location).to_track_quat('-Z', 'Y').to_euler()
        cam.data.clip_end = 1000
        sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
        sun.data.energy, sun.data.angle = 3.6, 0.03
        sun.data.color = (1, 0.86, 0.7)
        sun.rotation_euler = (0.95, 0.1, -0.9)
        floor = bpy.data.meshes.new('floor')
        s = size * 6
        floor.from_pydata([(-s, -s, 0), (s, -s, 0), (s, s, 0), (-s, s, 0)], [], [(0, 1, 2, 3)])
        sand = bpy.data.materials.new('sand')
        sand.use_nodes = True
        next(n for n in sand.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'].default_value = (*(self.dust or rgb(0xb0a8b0)), 1)
        floor.materials.append(sand)
        for o in (cam, sun, bpy.data.objects.new('floor', floor)):
            scene.collection.objects.link(o)
        scene.camera = cam
        scene.world = bpy.data.worlds.new('w')
        scene.world.use_nodes = True
        bg = next(n for n in scene.world.node_tree.nodes if n.type == 'BACKGROUND')
        bg.inputs[0].default_value, bg.inputs[1].default_value = (0.62, 0.62, 0.7, 1), 0.55
        scene.render.engine = 'CYCLES'
        scene.cycles.samples = 24
        scene.cycles.use_denoising = True
        scene.view_settings.view_transform = 'Standard'
        scene.render.resolution_x = scene.render.resolution_y = 640
        scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
