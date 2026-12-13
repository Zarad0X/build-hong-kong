"""Render the shipped Three.js model under two material and two lighting conditions."""
from pathlib import Path
import json
import math
import sys

import bpy
import numpy as np
from mathutils import Vector

HERE = Path(__file__).resolve().parent
SOURCE = json.loads((HERE / 'geometry.json').read_text())
ARGS = set(sys.argv[sys.argv.index('--') + 1:]) if '--' in sys.argv else set()
PROOF = 'proof' in ARGS or 'quick' in ARGS
QUICK = 'quick' in ARGS

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
preferences = bpy.context.preferences.addons['cycles'].preferences
try:
    preferences.compute_device_type = 'METAL'
    preferences.refresh_devices()
    for device in preferences.devices:
        device.use = device.type == 'METAL'
    if 'cpu' not in ARGS and any(device.use for device in preferences.devices):
        scene.cycles.device = 'GPU'
except (ValueError, RuntimeError):
    pass
scene.cycles.samples = 12 if QUICK else (23 if PROOF else 72)
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_min_samples = 8 if PROOF else 18
scene.cycles.adaptive_threshold = .06 if PROOF else .022
scene.cycles.use_denoising = True
scene.cycles.denoiser = 'OPENIMAGEDENOISE'
scene.cycles.max_bounces = 7
scene.cycles.diffuse_bounces = 3
scene.cycles.glossy_bounces = 4
scene.cycles.transmission_bounces = 5
scene.cycles.transparent_max_bounces = 8
scene.cycles.sample_clamp_indirect = 5
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
scene.view_settings.exposure = .34
scene.render.resolution_x = 630 if QUICK else (900 if PROOF else 1410)
scene.render.resolution_y = 420 if QUICK else (600 if PROOF else 940)
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGB'


def linear(c):
    return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4


def rgb(h):
    return tuple(linear(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)


class Surface:
    def __init__(self, name):
        self.mat = bpy.data.materials.new(name)
        self.mat.use_nodes = True
        self.tree = self.mat.node_tree
        self.tree.nodes.clear()
        self.bsdf = self.node('ShaderNodeBsdfPrincipled', 'Surface')
        self.out = self.node('ShaderNodeOutputMaterial', 'Material output')
        self.out.location = (600, 360)
        self.bsdf.location = (250, 360)
        self.connect(self.out.inputs['Surface'], self.bsdf.outputs[0])
        self.position = None

    def node(self, type_name, label):
        n = self.tree.nodes.new(type_name)
        n.label = label
        i = len(self.tree.nodes) - 2
        n.location = (-1040 + (i % 4) * 260, 300 - (i // 4) * 235)
        return n

    def connect(self, target, value):
        if isinstance(value, bpy.types.NodeSocket):
            self.tree.links.new(value, target)
        else:
            target.default_value = value

    def set(self, key, value):
        self.connect(self.bsdf.inputs[key], value)

    def position_socket(self):
        if self.position is None:
            self.position = self.node('ShaderNodeNewGeometry', 'World position in metres').outputs['Position']
        return self.position

    def vector_scale(self, v, label):
        n = self.node('ShaderNodeVectorMath', label)
        n.operation = 'MULTIPLY'
        self.connect(n.inputs[0], self.position_socket())
        self.connect(n.inputs[1], v)
        return n.outputs['Vector']

    def noise(self, scale, detail, label, vector=None):
        n = self.node('ShaderNodeTexNoise', label)
        self.connect(n.inputs['Vector'], vector if vector is not None else self.position_socket())
        self.connect(n.inputs['Scale'], scale)
        self.connect(n.inputs['Detail'], detail)
        return n.outputs['Fac']

    def mix(self, fac, a, b, label='Colour blend'):
        n = self.node('ShaderNodeMixRGB', label)
        self.connect(n.inputs[0], fac)
        self.connect(n.inputs[1], a)
        self.connect(n.inputs[2], b)
        return n.outputs[0]

    def math(self, op, a, b, label):
        n = self.node('ShaderNodeMath', label)
        n.operation = op
        self.connect(n.inputs[0], a)
        self.connect(n.inputs[1], b)
        return n.outputs[0]

    def remap(self, value, a, b, c, d, label):
        n = self.node('ShaderNodeMapRange', label)
        n.clamp = True
        for i, x in enumerate((value, a, b, c, d)):
            self.connect(n.inputs[i], x)
        return n.outputs['Result']

    def bump(self, height, strength, distance, label, under=None):
        n = self.node('ShaderNodeBump', label)
        for k, value in [('Strength', strength), ('Distance', distance), ('Height', height)]:
            self.connect(n.inputs[k], value)
        if under is not None:
            self.connect(n.inputs['Normal'], under)
        return n.outputs['Normal']

    def image(self, mid, repeat, label):
        n = self.node('ShaderNodeTexImage', label)
        n.image = bpy.data.images.load(str(HERE / f'texture-{mid}.png'), check_existing=True)
        uv = self.node('ShaderNodeTexCoord', 'Original UV').outputs['UV']
        mapping = self.node('ShaderNodeVectorMath', 'Original texture repeat')
        mapping.operation = 'MULTIPLY'
        self.connect(mapping.inputs[0], uv)
        self.connect(mapping.inputs[1], (*repeat, 1))
        self.connect(n.inputs['Vector'], mapping.outputs['Vector'])
        return n


def base_material(spec):
    m = Surface('Original · #' + spec['sRGB'])
    color = (*spec['color'], 1)
    if spec.get('map') is not None:
        tile = m.image(spec['map'], spec['repeat'], 'Website color texture')
        color_node = m.node('ShaderNodeMixRGB', 'Website tint')
        color_node.blend_type = 'MULTIPLY'
        color_node.inputs[0].default_value = 1
        m.connect(color_node.inputs[1], tile.outputs['Color'])
        m.connect(color_node.inputs[2], color)
        color = color_node.outputs[0]
        if spec['unlit']:
            m.set('Alpha', tile.outputs['Alpha'])
    m.set('Base Color', color)
    m.set('Roughness', spec['roughness'])
    m.set('Metallic', spec['metalness'])
    if spec['unlit']:
        m.set('Emission Color', color)
        m.set('Emission Strength', .82)
    elif spec['emissive'] is not None and spec['intensity'] > 0:
        m.set('Emission Color', (*spec['emissive'], 1))
        m.set('Emission Strength', spec['intensity'])
    if spec['transparent'] and not spec['unlit']:
        m.set('Alpha', spec['opacity'])
    return m.mat


PODIUM_RIBS = {'304137', '364537', '384938', '27372f', '3c463a', '344639'}
TOWER_LOUVRES = {'394941', '34433d', '3c4941', '303d37'}
CERAMIC_COLORS = {
    '304137': ('23332c', '3c5549'), '364537': ('28362d', '4a6051'),
    '384938': ('22332a', '516957'), '27372f': ('1c2b24', '3a5145'),
    '3c463a': ('28352a', '4c5b4a'), '344639': ('213025', '455c4c'),
    '394941': ('253630', '465c50'), '34433d': ('21312c', '42584e'),
    '3c4941': ('263730', '4b5d52'), '303d37': ('24332e', '405449'),
}


def ceramic(spec):
    shell = Surface('Glazed ceramic · #' + spec['sRGB'])
    fog = shell.noise(2.7, 3, 'Variation through firing', shell.vector_scale((.96, .96, .69), 'Kiln variation'))
    grain = shell.noise(530, 2, 'Fine glaze texture')
    a, b = CERAMIC_COLORS[spec['sRGB']]
    color = shell.mix(fog, rgb(a), rgb(b), 'Dark green fired clay')
    relief = shell.bump(grain, .26, .00068, 'Glaze microtexture')
    if spec['sRGB'] in PODIUM_RIBS:
        axes = shell.node('ShaderNodeSeparateXYZ', 'Course heights')
        shell.connect(axes.inputs[0], shell.position_socket())
        course = shell.math('DIVIDE', axes.outputs['Z'], .51, 'Half-metre glaze units')
        frac = shell.math('FRACT', course, 0, 'Unit coordinate')
        gap = shell.math('MINIMUM', frac, shell.math('SUBTRACT', 1, frac, 'Opposite tile edge'), 'Nearest joint')
        rim = shell.remap(gap, .003, .020, 0, 1, 'Recessed joint and glazed shoulders')
        color = shell.mix(rim, rgb('19231f'), color, 'Join reveals')
        relief = shell.bump(rim, .54, .0042, 'Tile joints', relief)
    shell.set('Base Color', color)
    shell.set('Roughness', shell.remap(grain, .24, .77, .26, .49, 'Fine roughness variation'))
    shell.set('Normal', relief)
    shell.set('Coat Weight', .56)
    shell.set('Coat Roughness', shell.remap(fog, .25, .73, .17, .31, 'Glazed highlight spread'))
    shell.set('Coat IOR', 1.48)
    shell.set('Coat Normal', relief)
    return shell.mat


def concrete(spec):
    wall = Surface('Formed concrete · #' + spec['sRGB'])
    warmer = spec['sRGB'] in {'a59f90', '9b9281'}
    form = wall.vector_scale((4.0, 4.0, .24), 'Vertical formwork variation')
    flow = wall.noise(1.9, 2, 'Formwork and runoff', form)
    mix = wall.noise(20, 3, 'Cured aggregate')
    pores = wall.noise(210, 2, 'Surface pores')
    dark, light = ('928777', 'bcb19f') if warmer else ('89877d', 'b0afa3')
    if spec['sRGB'] == '5d5a50':
        dark, light = '635c51', '8c8473'
    tint = wall.mix(mix, rgb(dark), rgb(light), 'Warm cement tones')
    runoff = wall.remap(flow, .28, .72, .08, .81, 'Subtle variation by board')
    tint = wall.mix(runoff, tint, rgb(dark), 'Formwork shade')
    relief = wall.bump(mix, .21, .005, 'Aggregate relief')
    relief = wall.bump(pores, .30, .0022, 'Porosity', relief)
    level = wall.node('ShaderNodeSeparateXYZ', 'Panel height')
    wall.connect(level.inputs[0], wall.position_socket())
    band = wall.math('FRACT', wall.math('DIVIDE', level.outputs['Z'], 1.4, 'Formwork lift'), 0, 'Within formwork lift')
    seam = wall.remap(band, .011, .017, .20, 0, 'Shallow pour seam')
    wall.set('Base Color', wall.mix(seam, tint, rgb(dark), 'Joint trace'))
    wall.set('Normal', wall.bump(seam, .31, .0017, 'Pour seam relief', relief))
    wall.set('Roughness', wall.remap(mix, .19, .75, .52, .79, 'Mottled dry roughness'))
    return wall.mat


def pavers(spec):
    floor = Surface('Stone paving · #' + spec['sRGB'])
    bricks = floor.node('ShaderNodeTexBrick', 'Individual rectangular pavers in metres')
    floor.connect(bricks.inputs['Vector'], floor.position_socket())
    for key, value in [('Color1', rgb('a7a39b')), ('Color2', rgb('85847b')), ('Mortar', rgb('53534e')),
                       ('Scale', 1), ('Brick Width', .26), ('Row Height', .132),
                       ('Mortar Size', .0045), ('Mortar Smooth', .006)]:
        floor.connect(bricks.inputs[key], value)
    grit = floor.noise(94, 3, 'Fine aggregate')
    mottle = floor.noise(.34, 4, 'Broad local variation')
    tint = floor.mix(floor.remap(mottle, .2, .75, .06, .39, 'Local tone amount'), bricks.outputs['Color'], rgb('777568'), 'Weather and usage')
    joints = floor.math('SUBTRACT', 1, bricks.outputs['Fac'], 'Recessed gaps')
    relief = floor.bump(joints, .55, .006, 'Mortar joints')
    floor.set('Base Color', tint)
    floor.set('Normal', floor.bump(grit, .30, .0025, 'Stone aggregate', relief))
    floor.set('Roughness', floor.remap(grit, .25, .72, .49, .79, 'Uneven sheen'))
    return floor.mat


def glass(spec):
    pane = Surface('Architectural glazing · #' + spec['sRGB'])
    transparent = spec['sRGB'] == '5b7777'
    pane.set('Base Color', rgb('c6d1cc' if transparent else '405151'))
    pane.set('Roughness', .092 if transparent else .19)
    pane.set('Metallic', 0)
    pane.set('IOR', 1.46)
    pane.set('Coat Weight', .10 if transparent else .28)
    pane.set('Coat Roughness', .11)
    pane.set('Transmission Weight', .86 if transparent else .14)
    if transparent:
        reflection = pane.node('ShaderNodeFresnel', 'Grazing-angle reflection')
        reflection.inputs['IOR'].default_value = 1.49
        transparent_bsdf = pane.node('ShaderNodeBsdfTransparent', 'Thin tinted glass')
        transparent_bsdf.inputs['Color'].default_value = rgb('d2d9d5')
        pane.set('Transmission Weight', 0)
        mix = pane.node('ShaderNodeMixShader', 'Pass-through and reflection')
        pane.connect(mix.inputs[0], reflection.outputs[0])
        pane.connect(mix.inputs[1], transparent_bsdf.outputs[0])
        pane.connect(mix.inputs[2], pane.bsdf.outputs[0])
        pane.connect(pane.out.inputs['Surface'], mix.outputs[0])
    return pane.mat


def metal(spec):
    finish = Surface('Anodised or brushed metal · #' + spec['sRGB'])
    grain = finish.noise(38, 2, 'Direction of brushed finish', finish.vector_scale((1.6, 1.6, .055), 'Anisotropy direction'))
    warm = spec['sRGB'] == '8c7856'
    finish.set('Base Color', rgb('b49a64' if warm else spec['sRGB']))
    finish.set('Metallic', .86 if warm else .65)
    finish.set('Anisotropic', .30 if warm else .16)
    finish.set('Roughness', finish.remap(grain, .19, .80, .24, .46, 'Brushing scatter'))
    finish.set('Normal', finish.bump(grain, .14, .00072, 'Brushed relief'))
    return finish.mat


def upgrade(spec, original):
    swatch = spec['sRGB']
    if swatch in CERAMIC_COLORS:
        return ceramic(spec)
    if swatch in {'9b998e', 'a59f90', '9b9281', '5d5a50'}:
        return concrete(spec)
    if swatch in {'a9aca1', 'b4ac98', 'c0bbae'}:
        return pavers(spec)
    if swatch in {'5b7777', '2b4447', '657c77'}:
        return glass(spec)
    if swatch in {'757d75', '8c7856', '4a5450'}:
        return metal(spec)
    return original


material_sets = {}
for key, spec in SOURCE['materials'].items():
    original = base_material(spec)
    material_sets[key] = (original, upgrade(spec, original))

axes = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], dtype='f')
collections = {}
assignment = []
for i, item in enumerate(SOURCE['batches']):
    source = SOURCE['geometries'][str(item['geometry'])]
    v = np.asarray(source['vertices'], dtype='f').reshape(-1, 3)
    normals = np.asarray(source['normals'], dtype='f').reshape(-1, 3)
    faces = np.asarray(source['indices'] if source['indices'] is not None else np.arange(len(v)), dtype='i').reshape(-1, 3)
    transforms = np.asarray(item['matrices'], dtype='f').reshape(-1, 4, 4).swapaxes(1, 2)
    positions = ((v @ transforms[:, :3, :3].swapaxes(1, 2) + transforms[:, None, :3, 3]) @ axes.T).reshape(-1, 3)
    normal_mat = np.linalg.inv(transforms[:, :3, :3])
    rotated = ((normals @ normal_mat) @ axes.T).reshape(-1, 3)
    rotated /= np.maximum(1e-7, np.linalg.norm(rotated, axis=1, keepdims=True))
    triangles = (faces[None, :, :] + (np.arange(len(transforms)) * len(v))[:, None, None]).reshape(-1, 3)
    label = item['name'].split(' / ')[-1]
    mesh = bpy.data.meshes.new(f'{i:03d} {label}')
    mesh.from_pydata(positions.tolist(), [], triangles.tolist())
    mesh.update()
    mesh.polygons.foreach_set('use_smooth', np.ones(len(triangles), dtype='?'))
    mesh.normals_split_custom_set_from_vertices(rotated.tolist())
    if source['uvs']:
        uv = np.asarray(source['uvs'], dtype='f').reshape(-1, 2)
        layer = mesh.uv_layers.new(name='Three.js UV')
        layer.data.foreach_set('uv', uv[triangles.reshape(-1) % len(v)].reshape(-1))
    part = bpy.data.objects.new(mesh.name, mesh)
    major = item['name'].split(' / ')[0]
    if major not in collections:
        c = bpy.data.collections.new(major)
        scene.collection.children.link(c)
        collections[major] = c
    collections[major].objects.link(part)
    pair = material_sets[str(item['material'])]
    mesh.materials.append(pair[0])
    assignment.append((part, pair))

# The same neutral apron and sky backdrop are present in every pass.
bpy.ops.mesh.primitive_plane_add(size=1200, location=(0, 0, -.055))
ground = bpy.context.object
ground.name = 'Shared backdrop ground outside the model'
apron = Surface('Shared matte backdrop')
apron.set('Base Color', rgb('9c9a91'))
apron.set('Roughness', .76)
ground.data.materials.append(apron.mat)


def convert(v):
    return Vector((v[0], -v[2], v[1]))


def aim(obj, target):
    obj.rotation_euler = (target - obj.location).to_track_quat('-Z', 'Y').to_euler()


bpy.ops.object.camera_add(location=convert((-69.6, 8.50, -11.7)))
cam = bpy.context.object
cam.name = 'Controlled entrance camera'
cam.data.sensor_fit = 'VERTICAL'
cam.data.lens = 34.5
cam.data.sensor_height = 24
cam.data.clip_end = 1500
cam.data.shift_y = .025
aim(cam, convert((-44.5, 15.4, 41.1)))
scene.camera = cam


def world(name, physically_lit):
    w = bpy.data.worlds.new(name)
    w.use_nodes = True
    t = w.node_tree
    t.nodes.clear()
    direct = t.nodes.new('ShaderNodeBackground')
    plate = t.nodes.new('ShaderNodeBackground')
    sky = t.nodes.new('ShaderNodeTexEnvironment')
    sky.image = bpy.data.images.load(str(HERE / 'sky-midday.hdr'), check_existing=True)
    direction = t.nodes.new('ShaderNodeTexCoord')
    spin = t.nodes.new('ShaderNodeVectorRotate')
    spin.rotation_type = 'Z_AXIS'
    spin.inputs['Angle'].default_value = math.radians(48)
    t.links.new(direction.outputs['Normal'], spin.inputs['Vector'])
    t.links.new(spin.outputs['Vector'], sky.inputs['Vector'])
    t.links.new(sky.outputs['Color'], plate.inputs['Color'])
    plate.inputs['Strength'].default_value = 1.15
    if physically_lit:
        light_sky = t.nodes.new('ShaderNodeTexEnvironment')
        light_sky.image = bpy.data.images.load(str(HERE / 'sky-soft.hdr'), check_existing=True)
        t.links.new(spin.outputs['Vector'], light_sky.inputs['Vector'])
        t.links.new(light_sky.outputs['Color'], direct.inputs['Color'])
        direct.inputs['Strength'].default_value = 1.0
    else:
        direct.inputs['Color'].default_value = (.72, .79, .90, 1)
        direct.inputs['Strength'].default_value = .91
    rays = t.nodes.new('ShaderNodeLightPath')
    mix = t.nodes.new('ShaderNodeMixShader')
    t.links.new(rays.outputs['Is Camera Ray'], mix.inputs[0])
    t.links.new(direct.outputs[0], mix.inputs[1])
    t.links.new(plate.outputs[0], mix.inputs[2])
    out = t.nodes.new('ShaderNodeOutputWorld')
    t.links.new(mix.outputs[0], out.inputs['Surface'])
    return w


def light(name, kind, place, target, color, power):
    data = bpy.data.lights.new(name, kind)
    data.energy = power
    data.color = color
    ob = bpy.data.objects.new(name, data)
    scene.collection.objects.link(ob)
    ob.location = convert(place)
    aim(ob, convert(target))
    return ob


worlds = (world('Uniform fill · comparison', False), world('Exterior · photographed sky', True))
studio_lights = (
    light('Neutral comparison · key', 'SUN', (-100, 230, 170), (0, 0, 0), (1, .878, .736), 1.36),
    light('Neutral comparison · rim', 'SUN', (135, 190, -100), (0, 0, 0), (.72, .84, 1), .82),
)
for l in studio_lights:
    l.data.angle = math.radians(10)
    l.data.use_shadow = False

sun = light('Exterior · afternoon sun', 'SUN', (-126, 66, 75), (0, 0, 0), (1, .862, .685), 1.92)
sun.data.angle = math.radians(2.1)

pendants = []
for item in SOURCE['batches']:
    spec = SOURCE['materials'][str(item['material'])]
    if not item['name'].endswith('market_inspired_pendant_lamps') or spec['sRGB'] != 'ede0bd':
        continue
    for matrix in item['matrices']:
        x, y, z = matrix[12:15]
        l = light('Entrance pendant pool', 'AREA', (x, y - .04, z), (x, y - 1, z), (1, .76, .52), 150)
        l.data.shape = 'DISK'
        l.data.size = .72
        pendants.append(l)
assert len(pendants) == 40


def select_variant(mat_index, light_index):
    for ob, pair in assignment:
        ob.data.materials[0] = pair[mat_index]
    scene.world = worlds[light_index]
    for l in studio_lights:
        l.hide_render = bool(light_index)
    sun.hide_render = not light_index
    for l in pendants:
        l.hide_render = not light_index
    bpy.context.view_layer.update()


def render_variant(name, mat_index, light_index):
    select_variant(mat_index, light_index)
    scene.render.filepath = str(HERE / (('quick-' if QUICK else 'proof-' if PROOF else '') + name + '.png'))
    print('RENDER', name, 'materials', mat_index, 'lighting', light_index, flush=True)
    bpy.ops.render.render(write_still=True)


assert len(assignment) == len(SOURCE['batches'])
assert len([ob for ob, pair in assignment if ob.data.materials[0] == pair[0]]) == len(assignment)
print('SOURCE', len(assignment), 'mesh batches; vertices', sum(len(o.data.vertices) for o, _ in assignment), flush=True)
variants = [('baseline', 0, 0), ('material', 1, 0), ('light', 0, 1), ('both', 1, 1)]
if 'two' in ARGS:
    variants = [variants[0], variants[-1]]
if 'save' in ARGS:
    select_variant(1, 1)
    scene.render.filepath = '//mplus-render.png'
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(HERE / 'mplus-material-study.blend'), compress=True)
for spec in variants:
    render_variant(*spec)
