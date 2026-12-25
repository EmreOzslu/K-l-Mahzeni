"""Yapı kurucu: gemi, ev, sur, rıhtım, saray parçaları. Ağ + köşe rengi (pişmiş gölge x renk oynaması); dokuyu oyun verir.
Malzeme adları oyundaki karşılıklarıdır. UV gerçek ölçülüdür (1 birim = 1 metre), damar parçanın boyuna akar. Z yukarı."""
import bpy, bmesh, math, os, sys, random
import numpy as np
from mathutils import Vector, Matrix, Euler, noise as MN
bpy.ops.wm.read_factory_settings(use_empty=True)
C = bpy.context; S = C.scene
import addon_utils; addon_utils.enable('cycles'); S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('KM_IS', 4))
OUT = os.environ.get('KM_OUT', '/tmp/yapi'); os.makedirs(OUT, exist_ok=True)
def V(*a): return Vector(a)
R = random.Random(5)
class Yapi:
    """malzemeye göre köşe/yüz/uv/renk biriktirir"""
    def __init__(z, ad): z.ad = ad; z.v = []; z.f = []; z.uv = []; z.c = []; z.m = []; z.M = Matrix.Identity(4); z.ton = .10
    def it(z, M): z._e = z.M; z.M = z.M @ M; return z
    def yuz(z, m, P, uv, t=1.):
        b = len(z.v); z.v += [z.M @ Vector(p) for p in P]; z.f.append(tuple(range(b, b + len(P)))); z.uv.append([tuple(u) for u in uv]); z.c.append(t); z.m.append(m)
    def t_(z, t): return t if t is not None else 1 + R.uniform(-z.ton, z.ton)
    def kutu(z, m, p, s, r=(0, 0, 0), t=None, yok='', eks=None, daral=0., bol=1):
        """merkez p, boyut s; yok: çizilmeyecek yüzler ('-z+z..'); daral: üstte daralma; bol: uzun eksende bölme"""
        t = z.t_(t); hx, hy, hz = s[0] / 2, s[1] / 2, s[2] / 2; Q = Matrix.Translation(Vector(p)) @ Euler(r).to_matrix().to_4x4(); ea = eks if eks is not None else max(range(3), key=lambda i: s[i]); ou, ov = R.random() * 3, R.random() * 3
        def pt(x, y, zz): k = 1 - daral * (zz > 0); return Q @ V(x * hx * k, y * hy * k, zz * hz)
        for ad, ax, sg in (('-x', 0, -1), ('+x', 0, 1), ('-y', 1, -1), ('+y', 1, 1), ('-z', 2, -1), ('+z', 2, 1)):
            if ad in yok: continue
            a, b = [i for i in range(3) if i != ax]
            if a != ea and b == ea: a, b = b, a   # a: boy
            nb = bol if a == ea else 1
            for i in range(nb):
                q = []; uv = []
                for u, w in ((i / nb, 0), ((i + 1) / nb, 0), ((i + 1) / nb, 1), (i / nb, 1)):
                    c = [0, 0, 0]; c[ax] = sg; c[a] = u * 2 - 1; c[b] = w * 2 - 1; q.append(pt(*c)); uv.append((u * s[a] + ou, w * s[b] + ov))
                e1 = q[1] - q[0]; e2 = q[3] - q[0]; n = e1.cross(e2); d = Q.to_3x3() @ V(*[sg if k == ax else 0 for k in range(3)])
                if n.dot(d) < 0: q = q[::-1]; uv = uv[::-1]
                z.yuz(m, q, uv, t)
    def kiris(z, m, a, b, w, h=None, t=None, yuk=(0, 0, 1), bol=1, yok=''):
        """a'dan b'ye kiriş"""
        a, b = Vector(a), Vector(b); d = b - a; L = d.length; x = d.normalized(); y = Vector(yuk).cross(x)
        if y.length < 1e-4: y = V(0, 1, 0).cross(x)
        y.normalize(); zz = x.cross(y); M = Matrix((x, y, zz)).transposed(); z.kutu(m, (a + b) / 2, (L, w, h or w), M.to_euler(), t, yok=yok, eks=0, bol=bol)
    def boru(z, m, pts, r, n=8, t=None, rs=None, kap=True, uk=1.):
        t = z.t_(t); pts = [Vector(p) for p in pts]; u = None; hal = []; L = 0; Ls = []
        for i, p in enumerate(pts):
            d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized(); u = (u - d * u.dot(d)).normalized() if u else (V(0, 0, 1).cross(d).normalized() if abs(d.z) < .95 else V(0, 1, 0).cross(d).normalized()); w = d.cross(u); q = rs[i] if rs else r; L += (p - pts[i - 1]).length if i else 0; Ls.append(L); hal.append([p + u * math.cos(2 * math.pi * j / n) * q + w * math.sin(2 * math.pi * j / n) * q for j in range(n)])
        for i in range(len(pts) - 1):
            for j in range(n): k = (j + 1) % n; cv = 2 * math.pi * r; z.yuz(m, (hal[i][j], hal[i][k], hal[i + 1][k], hal[i + 1][j]), ((Ls[i] * uk, j / n * cv), (Ls[i] * uk, (j + 1) / n * cv), (Ls[i + 1] * uk, (j + 1) / n * cv), (Ls[i + 1] * uk, j / n * cv)), t)
        if kap:
            for h, s in ((hal[0], -1), (hal[-1], 1)): q = h if s > 0 else h[::-1]; z.yuz(m, q, [(math.cos(2 * math.pi * j / n) * r, math.sin(2 * math.pi * j / n) * r) for j in range(n)], t)
    def sil(z, m, p, r, h, n=12, r2=None, t=None, eks='z', kap=True):
        p = Vector(p); d = {'z': V(0, 0, 1), 'x': V(1, 0, 0), 'y': V(0, 1, 0)}[eks]; z.boru(m, [p - d * h / 2, p + d * h / 2], r, n, t, rs=[r, r2 if r2 is not None else r], kap=kap)
    def fici(z, m, dm, p, r=.30, h=.86, n=12, eks='z', t=None):
        p = Vector(p); d = {'z': V(0, 0, 1), 'x': V(1, 0, 0), 'y': V(0, 1, 0)}[eks]; k = (-.5, -.3, 0, .3, .5); z.boru(m, [p + d * h * q for q in k], r, n, t, rs=[r * .84, r * .96, r, r * .96, r * .84])
        for q in (-.42, -.2, .2, .42): z.boru(dm, [p + d * (h * q - .02), p + d * (h * q + .02)], r, n, .9, rs=[r * (1.015 - .55 * q * q * 1.0)] * 2, kap=False)
    def halka(z, m, c, R_, r, n=16, k=6, nor=(0, 0, 1), t=None):
        nor = Vector(nor).normalized(); u = nor.orthogonal().normalized(); w = nor.cross(u); c = Vector(c); z.boru(m, [c + u * math.cos(2 * math.pi * i / n) * R_ + w * math.sin(2 * math.pi * i / n) * R_ for i in range(n + 1)], r, k, t, kap=False)
    def yuzey(z, m, G, uvk=1., t=None, ters=False, tf=None):
        """ızgara yüzeyi G[i][j]"""
        G = [[Vector(p) for p in r] for r in G]; U = [[0.] * len(G[0]) for _ in G]; W = [[0.] * len(G[0]) for _ in G]
        for i in range(len(G)):
            for j in range(len(G[0])):
                if j: W[i][j] = W[i][j - 1] + (G[i][j] - G[i][j - 1]).length
                if i: U[i][j] = U[i - 1][j] + (G[i][j] - G[i - 1][j]).length
        for i in range(len(G) - 1):
            for j in range(len(G[0]) - 1):
                q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
                if ters: q = q[::-1]
                z.yuz(m, [G[a][b] for a, b in q], [(U[a][b] * uvk, W[a][b] * uvk) for a, b in q], tf(i, j) if tf else z.t_(t))
    def nesne(z, kok=None, kay=(0, 0, 0), kaynak=True, puruz=None):
        me = bpy.data.meshes.new(z.ad); K = Vector(kay); me.from_pydata([v - K for v in z.v], [], z.f); o = bpy.data.objects.new(z.ad, me); C.collection.objects.link(o); o.location = K; ad = sorted(set(z.m))
        for a in ad: me.materials.append(bpy.data.materials.get(a) or bpy.data.materials.new(a))
        me.polygons.foreach_set('material_index', [ad.index(a) for a in z.m]); uv = me.uv_layers.new(name='UVMap'); uv.data.foreach_set('uv', [x for f in z.uv for u in f for x in u]); ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER'); i = 0
        dat = []
        for f, t in zip(z.f, z.c): dat += [t, t, t, 1.] * len(f)
        ca.data.foreach_set('color', dat)
        if kaynak:
            bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0008); bm.to_mesh(me); bm.free()
        return o
def golge(L, mesafe=1.6, ornek=48, guc=.88, taban=.12, renkle=None, engel=()):
    """ortam gölgesini köşe rengine pişir (renk oynamasıyla çarpılır)"""
    w = bpy.data.worlds.new('w'); S.world = w; w.light_settings.distance = mesafe; S.cycles.samples = ornek
    for o in L:
        me = o.data; a = me.color_attributes.new('ao', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = a
        for m in me.materials: m.use_nodes = True
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); C.view_layer.objects.active = o; S.render.bake.target = 'VERTEX_COLORS'; bpy.ops.object.bake(type='AO')
        n = len(me.loops) * 4; x = np.zeros(n, 'f'); y = np.zeros(n, 'f'); me.color_attributes['ao'].data.foreach_get('color', x); me.color_attributes['Col'].data.foreach_get('color', y); x = x.reshape(-1, 4); y = y.reshape(-1, 4); ao = np.clip(x[:, 0], 0, 1) ** 1.1
        y[:, :3] = np.clip(y[:, :3] * (.74 + .26 * ao[:, None]) * .92, 0, 1); y[:, 3] = taban * .4 + (1 - taban * .4) * ao  # rgb: ton, a: yalnız ortam ışığını kısan gölge
        if renkle is not None: renkle(o, y)
        me.color_attributes['Col'].data.foreach_set('color', y.ravel()); me.color_attributes.remove(me.color_attributes['ao']); me.color_attributes.active_color = me.color_attributes['Col']; me.color_attributes.render_color_index = 0
def yumusat(o, aci=40):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); C.view_layer.objects.active = o; bpy.ops.object.shade_smooth_by_angle(angle=math.radians(aci))
def bos(ad, p, kok=None):
    e = bpy.data.objects.new(ad, None); C.collection.objects.link(e); e.location = p; return e
def ver(ad):
    f = os.path.join(OUT, ad + '.glb'); bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=f, export_format='GLB', export_yup=True, export_animations=False, export_materials='EXPORT', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_image_format='NONE')
    print('glb', ad, os.path.getsize(f) // 1024, 'KB', 'üçgen', sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.data.objects if o.type == 'MESH'))
RENK = {}
def bak(ad, kareler, renk, res=(760, 480), gok=(.42, .50, .56), ornek=20):
    """hızlı bakış: düz renk x köşe rengi"""
    for m in bpy.data.materials:
        m.use_nodes = True; nt = m.node_tree; b = nt.nodes.get('Principled BSDF')
        if not b: continue
        h = renk.get(m.name, 0x888888); c = [((h >> s & 255) / 255) ** 2.2 for s in (16, 8, 0)] + [1]; vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'; mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; mx.inputs[6].default_value = c; nt.links.new(vc.outputs[0], mx.inputs[7]); nt.links.new(mx.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .75
        if m.name in ('cam', 'alev'): b.inputs['Emission Color'].default_value = (1, .55, .2, 1); b.inputs['Emission Strength'].default_value = 3
    w = bpy.data.worlds.new('g'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (*gok, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .9; S.world = w; l = bpy.data.objects.new('gun', bpy.data.lights.new('gun', 'SUN')); C.collection.objects.link(l); l.data.energy = 2.6; l.data.color = (1, .86, .7); l.rotation_euler = (.8, .25, .6); cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); C.collection.objects.link(cam); S.camera = cam; S.cycles.samples = ornek; S.cycles.use_denoising = False; S.render.resolution_x, S.render.resolution_y = res
    for i, (p, q, mm) in enumerate(kareler): cam.location = p; cam.data.lens = mm; cam.rotation_euler = (Vector(q) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); S.render.filepath = os.path.join(OUT, '%s_%d.png' % (ad, i)); bpy.ops.render.render(write_still=True)
