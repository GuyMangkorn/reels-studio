"""Renders one cards shot in Blender EEVEE from the JSON of scripts/cards-blender/spec.ts. Called by scripts/cards-blender.mjs:

  blender -b --factory-startup --python scripts/cards-blender/render.py -- <spec.json> <out_dir> --scale=100 --samples=32

Writes <out_dir>/f_%05d.png (graded sRGB, 8 bit), one per entry of spec.frames; an existing file is kept, so a stopped run resumes.
The scene is rebuilt from data for each frame: no keyframes, no state carried between frames.
"""
import json
import math
import os
import struct
import sys
import time
import zlib

import bpy
import numpy as np
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:]
spec = json.load(open(args[0]))
out_dir = os.path.abspath(args[1])
opt = dict(a[2:].split('=', 1) for a in args[2:])
os.makedirs(out_dir, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
CARD_GAIN = 1.1  # src/kit/cards/stage/scene.tsx

# ---- render settings
scene.render.engine = 'BLENDER_EEVEE'
scene.eevee.taa_render_samples = int(opt.get('samples', 32))
scene.render.resolution_x, scene.render.resolution_y = spec['width'], spec['height']
scene.render.resolution_percentage = int(opt.get('scale', 100))
scene.view_settings.view_transform, scene.view_settings.look = 'Standard', 'None'
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGB'
scene.render.image_settings.compression = 0
scene.render.use_persistent_data = True


def link(o):
    scene.collection.objects.link(o)
    return o


# ---- materials. Every surface ends in the set's fog (three.js: smoothstep of the view depth).
fog_groups, env_now = [], None


def set_fog(ramp, emit):
    fog = spec['envs'][env_now]['fog']
    ramp.inputs['From Min'].default_value, ramp.inputs['From Max'].default_value = fog['near'], fog['far']
    emit.inputs['Color'].default_value = (*fog['color'], 1)


def fogged(nt, shader):
    depth, ramp, emit, mix = (nt.nodes.new(t) for t in ('ShaderNodeCameraData', 'ShaderNodeMapRange', 'ShaderNodeEmission', 'ShaderNodeMixShader'))
    ramp.interpolation_type = 'SMOOTHSTEP'
    nt.links.new(depth.outputs['View Z Depth'], ramp.inputs['Value'])
    nt.links.new(ramp.outputs['Result'], mix.inputs[0])
    nt.links.new(shader, mix.inputs[1])
    nt.links.new(emit.outputs[0], mix.inputs[2])
    fog_groups.append((ramp, emit))
    if env_now is not None:
        set_fog(ramp, emit)
    return mix.outputs[0]


images = {}


def image(tex):
    if tex not in images:
        images[tex] = bpy.data.images.load(spec['textures'][tex]['file'])
    return images[tex]


def node_tree(name):
    m = bpy.data.materials.new(name)
    if hasattr(m, 'use_nodes'):
        m.use_nodes = True
    m.node_tree.nodes.clear()
    return m, m.node_tree


def material(name, kind, color, tex=None, opacity=1.0, double=False, fog=True, cut=None, up=False):
    """kind lit | unlit | add. `cut`: alpha test threshold (cards); without it texture alpha blends."""
    m, nt = node_tree(name)
    n, k = nt.nodes, nt.links
    out = n.new('ShaderNodeOutputMaterial')
    rgb = n.new('ShaderNodeRGB')
    rgb.outputs[0].default_value = (*color, 1)
    col, alpha = rgb.outputs[0], None
    if tex:
        t = n.new('ShaderNodeTexImage')
        t.image, t.extension = image(tex), 'CLIP'
        mul = n.new('ShaderNodeVectorMath')
        mul.operation = 'MULTIPLY'
        k.new(t.outputs['Color'], mul.inputs[0])
        k.new(col, mul.inputs[1])
        col, alpha = mul.outputs[0], t.outputs['Alpha']
    if kind == 'lit':
        s = n.new('ShaderNodeBsdfDiffuse')
        if up:
            v = n.new('ShaderNodeCombineXYZ')
            v.inputs[2].default_value = 1
            k.new(v.outputs[0], s.inputs['Normal'])
    else:
        s = n.new('ShaderNodeEmission')
    k.new(col, s.inputs['Color'])
    surf = s.outputs[0]
    if fog:
        surf = fogged(nt, surf)
    if alpha is not None or opacity < 1 or kind == 'add':
        fac = n.new('ShaderNodeMath')
        fac.operation = 'GREATER_THAN' if cut is not None else 'MULTIPLY'
        if alpha is not None:
            k.new(alpha, fac.inputs[0])
        else:
            fac.inputs[0].default_value = 1
        fac.inputs[1].default_value = cut if cut is not None else opacity
        clear = n.new('ShaderNodeBsdfTransparent')
        if kind == 'add':
            k.new(fac.outputs[0], s.inputs['Strength'])
            a = n.new('ShaderNodeAddShader')
            k.new(clear.outputs[0], a.inputs[0])
            k.new(surf, a.inputs[1])
            surf = a.outputs[0]
        else:
            mix = n.new('ShaderNodeMixShader')
            k.new(fac.outputs[0], mix.inputs[0])
            k.new(clear.outputs[0], mix.inputs[1])
            k.new(surf, mix.inputs[2])
            surf = mix.outputs[0]
        # BLENDED sorts by object origin and writes no depth, so only faint and additive surfaces use it
        m.surface_render_method = 'BLENDED' if kind == 'add' or opacity < 0.5 else 'DITHERED'
        m.use_transparent_shadow = True
    m.use_backface_culling = not double
    k.new(surf, out.inputs['Surface'])
    return m


set_mats = {}


def set_material(key):
    if key not in set_mats:
        d = spec['mats'][key]
        set_mats[key] = material('set-' + key, d['kind'], d['color'], d.get('tex'), d['opacity'], d['double'], d['fog'])
    return set_mats[key]


# ---- set meshes: those in every frame are joined per material, the rest are shown only on their frames
used = [set(f['meshes']) for f in spec['frames']]
static = set.intersection(*used) if used else set()


def mesh_object(name, parts):
    pos, nor, uv, idx, base = [], [], [], [], 0
    for p in parts:
        pos += p['pos']
        nor += p['nor']
        uv += p['uv']
        idx += [i + base for i in p['idx']]
        base += len(p['pos']) // 3
    me = bpy.data.meshes.new(name)
    P = np.array(pos, 'f').reshape(-1, 3)
    at = P.mean(0)
    me.from_pydata((P - at).tolist(), [], np.array(idx).reshape(-1, 3).tolist())
    N, U = np.array(nor, 'f').reshape(-1, 3), np.array(uv, 'f').reshape(-1, 2)
    layer = me.uv_layers.new()
    layer.data.foreach_set('uv', U[idx].ravel())
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    me.normals_split_custom_set(N[idx].tolist())
    me.materials.append(set_material(parts[0]['mat']))
    o = link(bpy.data.objects.new(name, me))
    o.location = at.tolist()
    o.visible_shadow = parts[0]['cast']
    return o


groups = {}
for i in sorted(static):
    p = spec['meshes'][i]
    m = spec['mats'][p['mat']]
    blended = m['kind'] == 'add' or m['opacity'] < 0.5
    groups.setdefault((p['mat'], p['cast'], i if blended else -1), []).append(p)
for j, parts in enumerate(groups.values()):
    mesh_object('static%03d' % j, parts)
moving = {i: mesh_object('dyn%04d' % i, [spec['meshes'][i]]) for i in sorted(set.union(*used) - static)} if used else {}

# ---- a set modelled in Blender: mesh objects of the .blend, less hidden ones and other states' collections
if spec.get('blend'):
    with bpy.data.libraries.load(os.path.abspath(spec['blend'])) as (src, dst):
        dst.objects, dst.collections = list(src.objects), [c for c in src.collections if c.startswith('state-')]
    other = {o.name for c in dst.collections if c.name != 'state-' + spec['state'] for o in c.all_objects}
    mine = {o.name for c in dst.collections if c.name == 'state-' + spec['state'] for o in c.all_objects}
    hidden = lambda name: any(name == h or name.startswith((h + '-', h + '_')) for h in spec['hide'])
    kept = [o for o in dst.objects if o.type in ('MESH', 'CURVE', 'FONT', 'SURFACE') and not hidden(o.name) and (o.name in mine or o.name not in other)]
    if not kept:
        raise SystemExit('cards-blender: %s has no mesh object for state %s' % (spec['blend'], spec['state']))
    for o in kept:
        link(o)
        if o.name.endswith('_ink') or '_ink.' in o.name:
            o.visible_shadow = False
    for m in {s.material for o in kept for s in o.material_slots if s.material}:
        nt = m.node_tree
        for n in [n for n in nt.nodes if n.type == 'BACKGROUND']:  # the glTF unlit trick does not draw in EEVEE
            e = nt.nodes.new('ShaderNodeEmission')
            e.inputs['Color'].default_value = n.inputs['Color'].default_value
            for l in list(n.outputs[0].links):
                nt.links.new(e.outputs[0], l.to_socket)
        for n in nt.nodes:
            if n.type == 'OUTPUT_MATERIAL' and n.inputs['Surface'].links:
                nt.links.new(fogged(nt, n.inputs['Surface'].links[0].from_socket), n.inputs['Surface'])

# ---- world: a two-colour sky lights the set like three's HemisphereLight; the camera sees the plain sky colour
world = bpy.data.worlds.new('sky')
if hasattr(world, 'use_nodes'):
    world.use_nodes = True
scene.world = world
wt = world.node_tree
wt.nodes.clear()
w = {k: wt.nodes.new(t) for k, t in dict(path='ShaderNodeLightPath', coord='ShaderNodeTexCoord', sep='ShaderNodeSeparateXYZ', up='ShaderNodeMath', mixc='ShaderNodeMix', hemi='ShaderNodeBackground', sky='ShaderNodeBackground', mix='ShaderNodeMixShader', out='ShaderNodeOutputWorld').items()}
w['up'].operation, w['mixc'].data_type = 'GREATER_THAN', 'RGBA'
w['up'].inputs[1].default_value = 0
for a, b in ((w['coord'].outputs['Generated'], w['sep'].inputs[0]), (w['sep'].outputs['Z'], w['up'].inputs[0]), (w['up'].outputs[0], w['mixc'].inputs[0]),
             (w['mixc'].outputs[2], w['hemi'].inputs['Color']), (w['path'].outputs['Is Camera Ray'], w['mix'].inputs[0]), (w['hemi'].outputs[0], w['mix'].inputs[1]),
             (w['sky'].outputs[0], w['mix'].inputs[2]), (w['mix'].outputs[0], w['out'].inputs[0])):
    wt.links.new(a, b)

lights = []


def set_env(i):
    global env_now
    if i == env_now:
        return
    env_now = i
    e = spec['envs'][i]
    w['mixc'].inputs[6].default_value, w['mixc'].inputs[7].default_value = (*e['ambient']['ground'], 1), (*e['ambient']['sky'], 1)
    w['hemi'].inputs['Strength'].default_value = e['ambient']['intensity'] / math.pi
    w['sky'].inputs['Color'].default_value = (*e['sky'], 1)
    for ramp, emit in fog_groups:
        set_fog(ramp, emit)
    for o in lights:
        bpy.data.objects.remove(o)
    lights.clear()
    if e.get('sun'):
        d = bpy.data.lights.new('sun', 'SUN')
        d.energy, d.color, d.angle, d.use_shadow = e['sun']['intensity'], e['sun']['color'], math.radians(1.2), e['sun']['cast']
        o = link(bpy.data.objects.new('sun', d))
        o.rotation_euler = Vector(e['sun']['dir']).to_track_quat('Z', 'Y').to_euler()
        lights.append(o)
    for l in e['lights']:
        d = bpy.data.lights.new('light', 'SPOT' if l['kind'] == 'spot' else 'POINT')
        d.energy, d.color, d.use_shadow, d.shadow_soft_size = l['intensity'] * 4 * math.pi, l['color'], l['cast'], 0.05  # candela -> W
        o = link(bpy.data.objects.new('light', d))
        o.location = l['pos']
        if l['kind'] == 'spot':
            d.spot_size, d.spot_blend = l['angle'] * 2, l['penumbra']
            o.rotation_euler = (Vector(l['target']) - Vector(l['pos'])).to_track_quat('-Z', 'Y').to_euler()
        lights.append(o)


# ---- cards: a quad lit as paper facing up, and an invisible twin pushed away from the key that casts the shadow
quads, card_mats, pool = {}, {}, []


def quad(size, tex):
    key = (*size, tex)
    if key not in quads:
        cw, ch = spec['textures'][tex]['cover']
        me = bpy.data.meshes.new('card')
        hw, h = size[0] / 2, size[1]
        me.from_pydata([(-hw, 0, 0), (hw, 0, 0), (hw, 0, h), (-hw, 0, h)], [], [(0, 1, 2, 3)])
        for d, uv in zip(me.uv_layers.new().data, [(0, 1 - ch), (cw, 1 - ch), (cw, 1), (0, 1)]):
            d.uv = uv
        quads[key] = me
    return quads[key]


def card_material(tex, lit, tint):
    key = (tex, lit, tuple(tint))
    if key not in card_mats:
        g = CARD_GAIN if lit else 1
        card_mats[key] = material('card', 'lit' if lit else 'unlit', [g * t for t in tint], tex, double=True, cut=0.5, up=True)
    return card_mats[key]


def show_cards(cards):
    while len(pool) < 2 * len(cards):
        o = link(bpy.data.objects.new('card', quad((1, 1), next(iter(spec['textures'])))))
        o.data.materials.append(None) if not o.data.materials else None
        pool.append(o)
    for o in pool:
        o.hide_render = True
    for i, c in enumerate(cards):
        m = card_material(c['tex'], c['lit'], c['tint'])
        for j, twin in ((2 * i, False), (2 * i + 1, True)):
            if twin and not c['shadow']:
                continue
            o = pool[j]
            o.data = quad(tuple(c['quad']), c['tex'])
            if not o.data.materials:
                o.data.materials.append(None)
            o.material_slots[0].link = 'OBJECT'
            o.material_slots[0].material = m
            o.location = Vector(c['pos']) + (Vector(c['away']) if twin else Vector())
            o.rotation_euler = (0, 0, c['yaw'])
            o.scale = (c['sx'], 1, c['sy'])
            o.visible_camera, o.visible_shadow = not twin, twin
            o.visible_diffuse = o.visible_glossy = not twin
            o.hide_render = False


# ---- camera
cam_data = bpy.data.cameras.new('cam')
cam_data.sensor_fit, cam_data.sensor_height = 'VERTICAL', 36
cam_data.clip_start, cam_data.clip_end = 0.1, 120
cam_data.dof.use_dof = True
cam = link(bpy.data.objects.new('cam', cam_data))
scene.camera = cam


def set_camera(f):
    eye = Vector(f['eye'])
    cam_data.lens = 18 / math.tan(math.radians(f['fov']) / 2)
    cam_data.dof.focus_distance, cam_data.dof.aperture_fstop = f['focus'], f['fstop']
    cam.location = eye
    cam.rotation_euler = (Vector(f['look']) - eye).to_track_quat('-Z', 'Y').to_euler()


# ---- grade (GRADE_FRAGMENT in src/kit/cards/stage/scene.tsx) and an 8 bit PNG writer
def grade(px, g):
    h, wd, _ = px.shape
    luma = px @ np.array([0.299, 0.587, 0.114], 'f')
    sat, lift, gain = g.get('sat', 1), np.array(g.get('lift', [0, 0, 0]), 'f'), np.array(g.get('gain', [1, 1, 1]), 'f')
    px = luma[..., None] * (1 - sat) + px * sat
    px = lift + px * (gain - lift)
    if g.get('scan'):
        px[np.arange(h) % 3 >= 2] *= 1 - g['scan']
    if g.get('vignette'):
        ax, ay = (1, 0.75) if h >= wd else (0.75, 1)
        x, y = ((np.arange(wd) + 0.5) / wd - 0.5) * ax, ((np.arange(h) + 0.5) / h - 0.5) * ay
        t = np.clip((np.hypot(x[None], y[:, None]) * 1.4 - 0.2) / 0.55, 0, 1)
        px = px * (1 - g['vignette'] * (t * t * (3 - 2 * t)))[..., None]
    return px


def write_png(path, px):
    h, wd, _ = px.shape
    rows = np.zeros((h, 1 + wd * 3), 'uint8')
    rows[:, 1:] = (np.clip(px, 0, 1) * 255 + 0.5).astype('uint8').reshape(h, -1)
    chunk = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
    with open(path + '.part', 'wb') as fh:
        fh.write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', wd, h, 8, 2, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(rows.tobytes(), 1)) + chunk(b'IEND', b''))
    os.replace(path + '.part', path)


raw = os.path.join(out_dir, 'raw.png')
t0, done = time.time(), 0
for n, f in enumerate(spec['frames']):
    path = os.path.join(out_dir, 'f_%05d.png' % n)
    if os.path.exists(path):
        continue
    set_env(f['env'])
    show = set(f['meshes'])
    for i, o in moving.items():
        o.hide_render = i not in show
    show_cards(f['cards'])
    set_camera(f)
    scene.render.filepath = raw
    bpy.ops.render.render(write_still=True)
    img = bpy.data.images.load(raw)
    img.colorspace_settings.name = 'Non-Color'
    wd, h = img.size
    buf = np.empty(wd * h * 4, 'f')
    img.pixels.foreach_get(buf)
    bpy.data.images.remove(img)
    px = buf.reshape(h, wd, 4)[::-1, :, :3].copy()
    write_png(path, grade(px, f['grade']) if f.get('grade') else px)
    done += 1
if os.path.exists(raw):
    os.remove(raw)
print('CARDS-BLENDER ok frames=%d sec=%.1f' % (done, time.time() - t0))
