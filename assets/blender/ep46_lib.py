"""Shared modelling helpers for the EDU-EP46 Blender sets (assets/blender/ep46-*/build.py), cards route (docs/blender-mcp-workflow.md#cards-route).

Brief coordinates are three.js (x right, y up, z toward the lens, metres); `Kit.P` converts to Blender (x, -z, y).
Flat colours (roughness 1, specular 0, no culling); ink is a separate object `<part>_ink` on one black Emission material:
an inverted shell for round solids and tubes on the edges of boxes. Ink width follows the distance to `eye` (the set's
main camera). A part built inside `with kit.state('x'):` joins the collection `state-x` (CardsShot.state picks it); a
colour starting with '*' is an emissive practical. No lights, camera or world are written."""
import bpy, bmesh, math, os, sys
from mathutils import Vector as V

lin = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
rgb = lambda h: tuple(lin(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)


class Kit:
    def __init__(self, here, eye, k=.0022, wmin=.004):
        self.here, self.eye, self.k, self.wmin = here, V(eye), k, wmin
        for o in list(bpy.data.objects): bpy.data.objects.remove(o)
        for c in (bpy.data.meshes, bpy.data.materials, bpy.data.collections, bpy.data.lights, bpy.data.cameras):
            for d in list(c): c.remove(d)
        self.mats, self.ids, self.inks, self.slots, self.where = {}, {}, {}, {}, {}
        self.cur, self.xf = None, [((0, 0, 0), 0.0)]
        ink = bpy.data.materials.new('ink'); ink.diffuse_color = rgb('18161e'); ink.use_backface_culling = True
        nt = ink.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = rgb('18161e')
        nt.links.new(e.outputs[0], nt.nodes.new('ShaderNodeOutputMaterial').inputs[0]); self.INK = ink

    # ---- coordinates
    def P(self, p):
        x, y, z = p
        for (ox, oy, oz), yaw in reversed(self.xf):
            c, s = math.cos(yaw), math.sin(yaw); x, z = x * c + z * s, -x * s + z * c
            x, y, z = x + ox, y + oy, z + oz
        return V((x, -z, y))

    def at(self, off=(0, 0, 0), yaw=0.0):
        k = self
        class C:
            def __enter__(s): k.xf.append((off, yaw))
            def __exit__(s, *a): k.xf.pop()
        return C()

    def state(self, name):
        k = self
        class C:
            def __enter__(s): k.cur = name
            def __exit__(s, *a): k.cur = None
        return C()

    def W(self, p): return max(self.wmin, self.k * (self.P(p) - self.eye_b()).length)
    def eye_b(self): return V((self.eye.x, -self.eye.z, self.eye.y))

    # ---- materials
    def mat(self, hexc):
        if hexc not in self.mats:
            emit = hexc[0] == '*'; h = hexc.lstrip('*')
            m = bpy.data.materials.new(('e_' if emit else 'c_') + h); m.diffuse_color = rgb(h); m.use_backface_culling = False
            nt = m.node_tree
            if emit:
                nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = rgb(h)
                nt.links.new(e.outputs[0], nt.nodes.new('ShaderNodeOutputMaterial').inputs[0])
            else:
                b = nt.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = rgb(h); b.inputs['Roughness'].default_value = 1
                for n in ('Specular IOR Level', 'Specular'):
                    if n in b.inputs: b.inputs[n].default_value = 0
            self.mats[hexc] = m
        return self.mats[hexc]

    # ---- raw geometry
    def _get(self, d, i):
        if i not in d: d[i] = bmesh.new(); self.where[i] = self.cur
        return d[i]

    def piece(self, i, verts, faces, color, hull=0, closed=True, ink=False):
        b = bmesh.new(); vs = [b.verts.new(self.P(v)) for v in verts]
        if not ink:
            sl = self.slots.setdefault(i, [])
        for n, f in enumerate(faces):
            if len(set(f)) < 3: continue
            try: g = b.faces.new([vs[j] for j in dict.fromkeys(f)])
            except ValueError: continue
            if ink: g.material_index = 0
            else:
                c = color[n] if isinstance(color, list) else color
                if c not in sl: sl.append(c)
                g.material_index = sl.index(c)
        if closed: bmesh.ops.recalc_face_normals(b, faces=b.faces)
        self._merge(self._get(self.inks if ink else self.ids, i), b)
        if hull:
            b.normal_update()
            co = {v: v.co + v.normal * hull * min(1.6, v.calc_shell_factor()) for v in b.verts}
            for v, c in co.items(): v.co = c
            bmesh.ops.reverse_faces(b, faces=b.faces)
            for f in b.faces: f.material_index = 0
            self._merge(self._get(self.inks, i), b)
        b.free()

    @staticmethod
    def _merge(dst, src):
        vs = [dst.verts.new(v.co) for v in src.verts]; src.verts.index_update()
        for f in src.faces:
            g = dst.faces.new([vs[v.index] for v in f.verts]); g.material_index = f.material_index

    # ---- ink
    def _tube(self, a, b, r, n=6):
        a, b = V(a), V(b); d = b - a
        if d.length < 1e-6: return [], []
        d = d.normalized(); u = d.orthogonal().normalized(); w = d.cross(u)
        c = [(u * math.cos(t) + w * math.sin(t)) * r for t in (2 * math.pi * q / n for q in range(n))]
        return [a + q for q in c] + [b + q for q in c], [(q, (q + 1) % n, n + (q + 1) % n, n + q) for q in range(n)] + [tuple(range(n)), tuple(range(n, 2 * n))]

    def ink(self, i, a, b, w=None):
        """One ink tube between two points given in the current frame; w = width in metres."""
        w = w or self.W(a)
        pa, pb = self.P(a), self.P(b)
        vs, fs = self._tube(pa, pb, w / 2)
        if not vs: return
        bm = self._get(self.inks, i); vv = [bm.verts.new(v) for v in vs]
        for f in fs:
            try: bm.faces.new([vv[j] for j in f]).material_index = 0
            except ValueError: pass

    def line(self, i, pts, w=None, loop=False):
        for p, q in zip(pts, pts[1:] + (pts[:1] if loop else [])): self.ink(i, p, q, w)

    # ---- solids (three coordinates, centre based)
    def box(self, i, c, s, color, edges=True, w=None, yaw=0.0):
        x, y, z = c; hx, hy, hz = s[0] / 2, s[1] / 2, s[2] / 2
        loc = [(-hx, -hy, -hz), (hx, -hy, -hz), (hx, -hy, hz), (-hx, -hy, hz), (-hx, hy, -hz), (hx, hy, -hz), (hx, hy, hz), (-hx, hy, hz)]
        with self.at((x, y, z), yaw):
            self.piece(i, loc, [(0, 1, 2, 3), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], color)
            if edges:
                for a, b in ((0, 1), (1, 2), (2, 3), (3, 0), (4, 5), (5, 6), (6, 7), (7, 4), (0, 4), (1, 5), (2, 6), (3, 7)): self.ink(i, loc[a], loc[b], w)

    def prism(self, i, poly, y0, y1, color, edges=True, w=None, hull=0):
        """poly: [(x, z)] counter-clockwise seen from above; extruded from y0 to y1."""
        n = len(poly); vs = [(x, y0, z) for x, z in poly] + [(x, y1, z) for x, z in poly]
        fs = [tuple(range(n)), tuple(range(n, 2 * n))] + [(q, (q + 1) % n, n + (q + 1) % n, n + q) for q in range(n)]
        self.piece(i, vs, fs, color, hull=hull)
        if edges:
            self.line(i, vs[:n], w, True); self.line(i, vs[n:], w, True)
            for q in range(n): self.ink(i, vs[q], vs[n + q], w)

    def cyl(self, i, a, b, r, color, n=12, hull=True, caps=True, w=None):
        a, b = V(a), V(b); d = b - a
        if d.length < 1e-6: return
        d = d.normalized(); u = d.orthogonal().normalized(); v = d.cross(u)
        ring = [(u * math.cos(t) + v * math.sin(t)) * r for t in (2 * math.pi * q / n for q in range(n))]
        vs = [a + q for q in ring] + [b + q for q in ring]
        fs = [(q, (q + 1) % n, n + (q + 1) % n, n + q) for q in range(n)] + ([tuple(range(n)), tuple(range(n, 2 * n))] if caps else [])
        self.piece(i, [tuple(x) for x in vs], fs, color, hull=(w or self.W(tuple(a))) * .7 if hull else 0)

    def ball(self, i, c, r, color, sub=2, sc=(1, 1, 1), hull=True):
        b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=sub, radius=1); b.verts.index_update()
        pts = [(c[0] + v.co.x * r * sc[0], c[1] + v.co.z * r * sc[1], c[2] - v.co.y * r * sc[2]) for v in b.verts]
        fs = [tuple(v.index for v in f.verts) for f in b.faces]; b.free()
        self.piece(i, pts, fs, color, hull=self.W(c) * .8 if hull else 0)

    def torus(self, i, c, R, r, color, n=24, m=8, plane='xy', hull=True):
        """Torus ring; plane 'xy' faces the lens (axis z), 'xz' lies flat (axis y)."""
        vs, fs = [], []
        for a in range(n):
            ta = 2 * math.pi * a / n
            for q in range(m):
                tq = 2 * math.pi * q / m; rr = R + r * math.cos(tq)
                if plane == 'xy': vs.append((c[0] + rr * math.cos(ta), c[1] + rr * math.sin(ta), c[2] + r * math.sin(tq)))
                else: vs.append((c[0] + rr * math.cos(ta), c[1] + r * math.sin(tq), c[2] + rr * math.sin(ta)))
        for a in range(n):
            for q in range(m): fs.append((a * m + q, a * m + (q + 1) % m, ((a + 1) % n) * m + (q + 1) % m, ((a + 1) % n) * m + q))
        self.piece(i, vs, fs, color, hull=self.W(c) * .7 if hull else 0)

    def sheet(self, i, pts, color, ink=False, w=None):
        """Flat polygon (single sided data, drawn double sided); ink=True outlines it."""
        self.piece(i, pts, [tuple(range(len(pts)))], color, closed=False)
        if ink: self.line(i, pts, w, True)

    def grid(self, i, x0, x1, z0, z1, nx, nz, height, colorfn, jitter=0.0, seed=1):
        """Faceted height field (a flat-shaded triangle mesh, no ink). height(x, z) in metres; colorfn(normal_y, nx, nz, cx, cz) -> hex."""
        import random
        rnd = random.Random(seed)
        xs = [x0 + (x1 - x0) * a / nx for a in range(nx + 1)]; zs = [z0 + (z1 - z0) * b / nz for b in range(nz + 1)]
        ox = [[(rnd.uniform(-1, 1) * jitter * (x1 - x0) / nx if 0 < a < nx else 0) for a in range(nx + 1)] for _ in range(nz + 1)]
        oz = [[(rnd.uniform(-1, 1) * jitter * (z1 - z0) / nz if 0 < b < nz else 0) for _ in range(nx + 1)] for b in range(nz + 1)]
        pt = lambda a, b: (xs[a] + ox[b][a], height(xs[a] + ox[b][a], zs[b] + oz[b][a]), zs[b] + oz[b][a])
        verts, faces, cols = [], [], []
        for a in range(nx):
            for b in range(nz):
                q = [pt(a, b), pt(a + 1, b), pt(a + 1, b + 1), pt(a, b + 1)]
                tris = [(0, 3, 2), (0, 2, 1)] if (a + b) % 2 else [(0, 3, 1), (1, 3, 2)]
                for t in tris:
                    p0, p1, p2 = (V(q[j]) for j in t); n = (p1 - p0).cross(p2 - p0)
                    if n.length < 1e-9: continue
                    n.normalize()
                    if n.y < 0: t = (t[0], t[2], t[1]); n = -n
                    base = len(verts); verts += [q[j] for j in t]; faces.append((base, base + 1, base + 2))
                    cols.append(colorfn(n.y, n.x, n.z, (p0.x + p1.x + p2.x) / 3, (p0.z + p1.z + p2.z) / 3))
        self.piece(i, verts, faces, cols, closed=False)

    # ---- output
    def finish(self, collection_states=()):
        scn = bpy.context.scene; colls = {}
        for d, suf in ((self.ids, ''), (self.inks, '_ink')):
            for i, b in d.items():
                me = bpy.data.meshes.new(i + suf); b.to_mesh(me); b.free()
                for c in (self.slots.get(i, []) if not suf else []): me.materials.append(self.mat(c))
                if suf: me.materials.append(self.INK)
                o = bpy.data.objects.new(i + suf, me); st = self.where.get(i)
                if st:
                    if st not in colls:
                        colls[st] = bpy.data.collections.new('state-' + st); scn.collection.children.link(colls[st])
                    colls[st].objects.link(o)
                else: scn.collection.objects.link(o)
        for o in bpy.data.objects:
            if o.name.endswith('_ink'): o.visible_shadow = False
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(self.here, 'source.blend'))
        return {'objects': len(bpy.data.objects), 'tris': sum(len(m.polygons) for m in bpy.data.meshes), 'states': sorted(colls)}
