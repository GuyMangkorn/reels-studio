# Run inside Blender (MCP). Brief coordinates (Y-up) in, converted to Blender Z-up by P().
"""Builds source.blend (KIT-BLENDER stall). Blender -b --factory-startup --python assets/blender/market-stall/build.py
Ink width follows the distance to EYE, the one camera this set is drawn for."""
import bpy, bmesh, math, os
from mathutils import Vector as V
HERE = os.path.dirname(os.path.abspath(__file__))
EYE = V((-3.2, 1.9, 2.9))
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.lights, bpy.data.cameras):
    for d in list(coll): coll.remove(d)
P = lambda p: V((p[0], -p[2], p[1]))
PAL = dict(concrete='a9b4b0', joint='93a09b', wood='8a6242', wood2='7b5638', blue='5f8fa8', blue2='557f96', ochre='c9a24e', green='5d8a4c', 
           purple='6a5680', straw='b9924a', straw2='9c7a3c', paper='f3ead8', bowl='efe9dc', noodle='e2c987', wet='2f4046')
NAMES = list(PAL)
lin = lambda c: c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4
rgb = lambda h: tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4)) + (1,)
MATS = []
for n in NAMES:
    m = bpy.data.materials.new(n); m.use_backface_culling = True; m.diffuse_color = rgb(PAL[n])
    b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = rgb(PAL[n]); b.inputs['Roughness'].default_value = 1
    if n == 'wet': b.inputs['Alpha'].default_value = .34; m.surface_render_method = 'BLENDED'
    MATS.append(m)
INK = bpy.data.materials.new('ink'); INK.use_backface_culling = True; INK.diffuse_color = rgb('18161e')
nt = INK.node_tree; nt.nodes.clear(); bg = nt.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value = rgb('18161e')
nt.links.new(bg.outputs[0], nt.nodes.new('ShaderNodeOutputMaterial').inputs[0])
ids, inks = {}, {}
W = lambda p: max(.004, .0022*(V(p)-EYE).length)
get = lambda d, i: d.setdefault(i, bmesh.new())
def merge(dst, src):
    vs = [dst.verts.new(v.co) for v in src.verts]; src.verts.index_update()
    for f in src.faces:
        g = dst.faces.new([vs[v.index] for v in f.verts]); g.material_index = f.material_index
def piece(i, verts, faces, mat, hull=0, closed=True, ink=False):
    b = bmesh.new(); vs = [b.verts.new(P(v)) for v in verts]
    for k, f in enumerate(faces):
        g = b.faces.new([vs[j] for j in f])
        g.material_index = 0 if ink else NAMES.index(mat[k] if isinstance(mat, list) else mat)
    if closed: bmesh.ops.recalc_face_normals(b, faces=b.faces)
    merge(get(inks if ink else ids, i), b)
    if hull:
        b.normal_update(); co = {v: v.co + v.normal*hull*min(1.6, v.calc_shell_factor()) for v in b.verts}
        for v, c in co.items(): v.co = c
        bmesh.ops.reverse_faces(b, faces=b.faces)
        for f in b.faces: f.material_index = 0
        merge(get(inks, i), b)
    b.free()
def tubeg(a, b, r, n):
    a, b = V(a), V(b); d = (b-a).normalized(); u = d.orthogonal().normalized(); w = d.cross(u)
    c = [(u*math.cos(t)+w*math.sin(t))*r for t in (2*math.pi*k/n for k in range(n))]
    return [a+q for q in c]+[b+q for q in c], [(k, (k+1) % n, n+(k+1) % n, n+k) for k in range(n)]+[tuple(range(n)), tuple(range(n, 2*n))]
def ink(i, a, b, k=1.0, w=None):
    a, b = V(a), V(b); r = (w or W((a+b)/2)*k)/2; d = (b-a).normalized()*r*.8
    piece(i, *tubeg(a-d, b+d, r, 6), None, ink=True)
def line(i, pts, k=1.0, loop=False, w=None):
    for p, q in zip(pts, pts[1:]+(pts[:1] if loop else [])):
        if (V(p)-V(q)).length > 1e-5: ink(i, p, q, k, w)
def rod(i, pts, r, mat, n=6, h=.7):
    for p, q in zip(pts, pts[1:]): piece(i, *tubeg(p, q, r, n), mat, hull=W(p)*h)
def hexa(i, v, mat, k=1.0, edges=True):  # v: bottom 4 loop + top 4 loop
    piece(i, v, [(0, 1, 2, 3), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], mat)
    if edges:
        for s in (0, 4): line(i, v[s:s+4], k, True)
        for j in range(4): ink(i, v[j], v[j+4], k)
def box(i, x0, x1, y0, y1, z0, z1, mat, k=1.0, edges=True):
    q = [(x0, z0), (x1, z0), (x1, z1), (x0, z1)]
    hexa(i, [(x, y0, z) for x, z in q]+[(x, y1, z) for x, z in q], mat, k, edges)
def leg(i, a, b, h, mat):
    q = [(-h, -h), (h, -h), (h, h), (-h, h)]
    hexa(i, [(a[0]+x, a[1], a[2]+z) for x, z in q]+[(b[0]+x, b[1], b[2]+z) for x, z in q], mat)
def ringpts(c, r, y, sx, sz, n): return [(c[0]+r*sx*math.cos(2*math.pi*k/n), c[1]+y, c[2]+r*sz*math.sin(2*math.pi*k/n)) for k in range(n)]
def lathe(i, c, prof, mat, sx=1, sz=1, n=16, hull=True, rings=()):
    vs, rows = [], []
    for r, y in prof:
        if r < 1e-6: rows.append([len(vs)]*n); vs.append((c[0], c[1]+y, c[2]))
        else: rows.append(list(range(len(vs), len(vs)+n))); vs += ringpts(c, r, y, sx, sz, n)
    fs, ms = [], []
    for a in range(len(rows)-1):
        for k in range(n):
            q = [rows[a][k], rows[a][(k+1) % n], rows[a+1][(k+1) % n], rows[a+1][k]]
            fs.append(tuple(dict.fromkeys(q))); ms.append(mat(a, k) if callable(mat) else mat)
    piece(i, vs, fs, ms, hull=W(c)*hull if hull else 0)
    for r, y, k in rings: line(i, ringpts(c, r, y, sx, sz, n), k, True)
def ball(i, c, r, mat, sub=2, hull=True):
    b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=sub, radius=r); b.verts.index_update()
    piece(i, [V(c)+V((v.co.x, v.co.z, -v.co.y)) for v in b.verts], [tuple(v.index for v in f.verts) for f in b.faces], mat, hull=W(c) if hull else 0); b.free()

# M1 floor: one tessellated surface, joints are faces of it
def cuts(a, b):
    o = [a]
    for k in range(a+1, b): o += [k-.0075, k+.0075]
    return o+[b]
xs, zs = cuts(-40, 20), cuts(-40, 6); nz = len(zs)
fv = [(x, 0, z) for x in xs for z in zs]
ff, fm = [], []
for a in range(len(xs)-1):
    for b in range(nz-1):
        ff.append((a*nz+b, a*nz+b+1, (a+1)*nz+b+1, (a+1)*nz+b)); fm.append('joint' if a % 2 or b % 2 else 'concrete')
piece('M1_floor', fv, ff, fm, closed=False)
for cx, cz, rx, rz, s in ((-4.1, -.62, .3, .2, 1), (-4.12, -1.42, .2, .16, 2.3), (-8.1, -7.6, .8, 1.3, 4)):
    n = 28; q = []
    for k in range(n):
        t = -2*math.pi*k/n; m = 1+.2*math.sin(3*t+s)+.1*math.sin(5*t+2*s); q.append((cx+rx*m*math.cos(t), .003, cz+rz*m*math.sin(t)))
    piece('M1_wet', q, [tuple(range(n))], 'wet', closed=False)

# M2 stall
for x in (-5.76, -4.44):
    for z in (-1.84, -3.56): box('M2_stall', x-.04, x+.04, 0, 2.5, z-.04, z+.04, 'wood')
rod('M2_stall', [(-5.8, 2.31, -3.5), (-4.4, 2.31, -3.5)], .022, 'wood2')
box('M2_stall', -5.7, -4.5, .2, 2.3, -3.51, -3.49, 'blue2')
for x, y0 in ((-5.45, .35), (-5.15, .8), (-4.85, .3), (-4.62, 1.0)): line('M2_stall', [(x, 2.2, -3.488), (x+.02, (2.2+y0)/2, -3.488), (x-.01, y0, -3.488)], .5)

# M3 awning
e = [-6.1, -5.8, -5.65, -5.2, -5.05, -4.55, -4.4, -4.1]
for k in range(7): box('M3_awning', e[k], e[k+1], 2.5, 2.55, -3.8, -1.5, 'ochre' if k in (1, 3, 5) else 'blue', edges=False)
for x in e: line('M3_awning', [(x, 2.5, -3.8), (x, 2.5, -1.5)], 1 if x in (e[0], e[-1]) else .5)
for y in (2.5, 2.55):
    for z in (-3.8, -1.5): ink('M3_awning', (e[0], y, z), (e[-1], y, z), 1 if z == -1.5 and y > 2.52 else .8)
for x in (e[0], e[-1]): line('M3_awning', [(x, 2.55, -3.8), (x, 2.55, -1.5)])
N, K = 8, 8; sw = 2/N
for s in range(N):
    bx = [-6.1+sw*(s+k/K) for k in range(K+1)]; yb = [2.31-.06*math.sin(math.pi*k/K) for k in range(K+1)]
    for lo, hi, mt in (([y+.055 for y in yb], [2.5]*(K+1), 'blue'), (yb, [y+.055 for y in yb], 'ochre')):
        vs = []
        for k in range(K+1): vs += [(bx[k], lo[k], -1.5), (bx[k], hi[k], -1.5), (bx[k], hi[k], -1.52), (bx[k], lo[k], -1.52)]
        fs = [(0, 1, 2, 3), tuple(4*K+j for j in range(4))]
        for k in range(K): fs += [(4*k+j, 4*k+(j+1) % 4, 4*k+4+(j+1) % 4, 4*k+4+j) for j in range(4)]
        piece('M3_awning', vs, fs, mt)
    line('M3_awning', [(x, y, -1.51) for x, y in zip(bx, yb)], 1.15)
    line('M3_awning', [(x, y+.055, -1.5) for x, y in zip(bx, yb)], .55)
    ink('M3_awning', (bx[0], 2.5, -1.5), (bx[0], 2.31, -1.5), 1 if s == 0 else .55)
ink('M3_awning', (-4.1, 2.5, -1.5), (-4.1, 2.31, -1.5))

# M4 counter
box('M4_counter', -5.75, -4.45, 0, .75, -2.65, -2.07, 'wood2')
for k in range(7):
    x = -5.75+1.3*k/7; box('M4_counter', x, x+1.3/7, 0, .75, -2.07, -2.05, 'wood' if k % 2 else 'wood2', .6)
box('M4_counter', -5.8, -4.4, .75, .8, -2.7, -2.0, 'wood')
for z, a, b in ((-2.2, -5.7, -4.95), (-2.45, -5.3, -4.5)): ink('M4_counter', (a, .8, z), (b, .8, z), .4)

# P1 bowl
c = (-5.2, .8, -2.35)
lathe('P1_bowl', c, [(0, 0), (.08, 0), (.08, .02), (.125, .05), (.152, .09), (.161, .115), (.17, .15), (.155, .15), (.145, .12), (0, .12)],
      lambda a, k: 'blue' if a == 4 else 'bowl', n=20, hull=.75, rings=((.17, .15, .6), (.155, .15, .35), (.152, .09, .35), (.161, .115, .35), (.08, .02, .5), (.08, 0, .8)))
lathe('P1_bowl', c, [(0, .115), (.147, .118), (.146, .14), (.13, .165), (.085, .19), (.035, .205), (0, .207)], 'noodle', n=14, hull=False, rings=())
def dome(r, t): return (c[0]+r*math.cos(t), c[1]+.212-2.9*r*r, c[2]+r*math.sin(t))
for j in range(7):
    t0 = j*.9; pts = [dome(.03+.095*abs(math.sin(math.pi*(q/8)+.35*j)), t0+q*.22) for q in range(9)]
    rod('P1_bowl', pts, .0095, 'noodle', h=.35)
for t in (.6, 1.6, 2.5): 
    x, y, z = dome(.06, t); box('P1_bowl', x-.016, x+.016, y, y+.022, z-.012, z+.012, 'green', .5)
for dz, ex, ey in ((0, 0, 0), (.03, .0, .06)):
    rod('P1_bowl', [(-5.24, .93+ey*.3, -2.33+dz*.4), (-4.86+ex, 1.005+ey, -2.28+dz*1.4)], .008, 'wood', h=.5)

# P2 sign
box('P2_sign', -4.75, -4.05, 1.9, 2.3, -1.465, -1.435, 'paper', 1.1)
for x in (-4.64, -4.16):
    rod('P2_sign', [(x, 2.53, -1.492), (x, 2.3, -1.43), (x, 2.262, -1.428)], .006, 'paper', h=.6)
    ball('P2_sign', (x, 2.53, -1.492), .014, 'paper', 1)
    ball('P2_sign', (x, 2.262, -1.43), .015, 'paper', 1)
zf = -1.433
for pts, w in (([(-4.64, 2.15), (-4.56, 2.19), (-4.48, 2.15), (-4.4, 2.19), (-4.32, 2.15), (-4.24, 2.18)], .026), ([(-4.6, 2.08), (-4.52, 2.06), (-4.44, 2.08)], .022),
               ([(-4.36, 2.08), (-4.2, 2.06)], .022), ([(-4.62, 2.0), (-4.5, 1.97), (-4.36, 2.0), (-4.22, 1.97)], .026)):
    line('P2_sign', [(x, y, zf-w*.3) for x, y in pts], w=w)

# P3 / P4 woven baskets
def basket(i, c, h, sx, sz, taper, bands, recess=.05, n=16):
    r = lambda t: taper+(.96-taper)*t
    top = h-.045
    prof = [(0, 0)]+[(r(t/bands), top*t/bands) for t in range(bands+1)]+[(1, top), (1, h), (.86, h), (.86, h-recess), (0, h-recess)]
    L = len(prof)-1
    def mat(a, k):
        if 1 <= a <= bands: return 'straw' if (a+k) % 2 else 'straw2'
        return 'straw2' if a in (0, L-1) else 'straw'
    rings = [(r(t/bands), top*t/bands, .5) for t in range(1, bands)]+[(taper, 0, .9), (1, top, .8), (1, h, .9), (.86, h, .6)]
    lathe(i, c, prof, mat, sx, sz, n, rings=rings)
    for k in range(n):
        t = 2*math.pi*k/n; q = lambda s: (c[0]+r(s)*sx*math.cos(t), c[1]+top*s, c[2]+r(s)*sz*math.sin(t))
        line(i, [q(0), q(1)], .35)
for k in range(3): basket('P3_baskets', (-4.05, 1.3/3*k, -2.1), 1.3/3, .3, .25, .78, 5)
pc = (-5.55, 0, -1.4)
basket('P4_veg', pc, .4, .25, .25, .74, 4, .06)
cs = ['green', 'purple', 'ochre']
def fruit(x, y, z, r, m):
    ball('P4_veg', (pc[0]+x, y, pc[2]+z), r, m); ink('P4_veg', (pc[0]+x, y+r*.95, pc[2]+z), (pc[0]+x+.012, y+r+.03, pc[2]+z), .8)
fruit(0, .39, 0, .06, 'green')
for k, m in enumerate(('purple', 'green', 'ochre', 'purple', 'ochre')):
    t = k*math.pi*.4+.35; fruit(.131*math.cos(t), .41, .131*math.sin(t), .0705, m)
for k, m in enumerate(('ochre', 'green', 'purple')):
    t = k*math.pi*2/3+.75; fruit(.08*math.cos(t), .515, .08*math.sin(t), .0655, m)
fruit(0, .612, 0, .066, 'green')

# P5 stool
s = (-4.85, 0, -.9)
lathe('P5_stool', s, [(0, .40), (.165, .40), (.175, .41), (.175, .45), (0, .45)], 'ochre', n=18, rings=((.175, .45, .9), (.175, .41, .6)))
for sx in (-1, 1):
    for sz in (-1, 1): leg('P5_stool', (s[0]+.135*sx, 0, s[2]+.135*sz), (s[0]+.1*sx, .4, s[2]+.1*sz), .02, 'wood')
for d in (-1, 1):
    box('P5_stool', s[0]-.12, s[0]+.12, .15, .18, s[2]+d*.121-.012, s[2]+d*.121+.012, 'wood2', .8)
    box('P5_stool', s[0]+d*.116-.012, s[0]+d*.116+.012, .2, .23, s[2]-.116, s[2]+.116, 'wood2', .8)

for d, suf, mats in ((ids, '', MATS), (inks, '_ink', [INK])):
    for i, b in d.items():
        me = bpy.data.meshes.new(i+suf); b.to_mesh(me); b.free()
        for m in mats: me.materials.append(m)
        bpy.context.scene.collection.objects.link(bpy.data.objects.new(i+suf, me))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, 'source.blend'))
result = {'objects': len(bpy.data.objects), 'faces': sum(len(m.polygons) for m in bpy.data.meshes)}
