"""Açılış sahnesinin insanları (gemi mürettebatı, yolcular, iskele muhafızları, kâtip, Thyra).
MakeHuman/MPFB CC0 beden verisi + giysi kabukları + kumaş kırışığı; yüksekten düşüğe pişirilip tek malzemeli, 53 kemikli GLB çıkar.
İskelet oyunun kahraman GLB'leriyle aynı kemik adlarını taşır (mocap klipleri doğrudan oynar). Yüz biçimleri: agiz, goz, kas, gulus.
KM_MPFB=.../mpfb2/src/mpfb/data KM_OUT=dizin python insan.py AD [--bak] [--tri 7000] [--res 1024]   · kişiler: kisiler.py"""
import bpy, bmesh, math, os, sys, random, gzip
import numpy as np
from mathutils import Vector, Matrix, noise as MN
from mathutils.bvhtree import BVHTree
H_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(H_)); sys.path.insert(0, H_)
import mh
from mh import mh_build
from kisiler import KISI
ARG = sys.argv; AD = ARG[1]; K = KISI[AD]
def arg(n, d): return type(d)(ARG[ARG.index(n) + 1]) if n in ARG else d
TRI = arg('--tri', K.get('tri', 9000) * 1.3); RES = arg('--res', K.get('res', 1024))
OUT = os.environ.get('KM_OUT', '/tmp/insan'); os.makedirs(OUT, exist_ok=True)
random.seed(K.get('seed', 7)); np.random.seed(K.get('seed', 7)); SEED = K.get('seed', 7) * 3.7
bpy.ops.wm.read_factory_settings(use_empty=True)
C = bpy.context; S = C.scene
import addon_utils; addon_utils.enable('cycles'); S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.render.threads_mode = 'FIXED'; S.render.threads = arg('--is', 2)
def V(*a): return Vector(a)
def lin(h, k=1): return tuple(min(1, ((h >> s & 255) / 255) ** 2.2 * k) for s in (16, 8, 0)) + (1,)
def link(o): C.collection.objects.link(o); return o
def sel(*o, act=None):
    bpy.ops.object.select_all(action='DESELECT')
    for x in o: x.select_set(True)
    C.view_layer.objects.active = act or o[0]
def ss(a, b, x):
    t = max(0, min(1, (x - a) / (b - a))) if b != a else float(x >= a); return t * t * (3 - 2 * t)
def nss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def ns(p, sc, seed=0): return MN.noise(V(p[0] * sc[0] + seed, p[1] * sc[1] - seed, p[2] * sc[2] + seed * .5))

# ---------- malzeme ----------
def mat(name, hx, rough=.88, metal=0., kind='kumas', mud=0., hx2=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; b = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord').outputs['Object']
    def noise(sc, det=5, vec=tc, r=.6):
        n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = det; n.inputs['Roughness'].default_value = r; L.new(vec, n.inputs['Vector']); return n.outputs['Fac']
    def ramp(f, c0, c1, p0=.35, p1=.65):
        r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].color = c0; e[1].color = c1; e[0].position = p0; e[1].position = p1; L.new(f, r.inputs[0]); return r.outputs[0]
    def mix(a, c, f, mode='MIX'):
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = mode
        if isinstance(f, float): x.inputs[0].default_value = f
        else: L.new(f, x.inputs[0])
        for v, i in ((a, 6), (c, 7)):
            if isinstance(v, tuple): x.inputs[i].default_value = v
            else: L.new(v, x.inputs[i])
        return x.outputs[2]
    W, B = (1, 1, 1, 1), (0, 0, 0, 1); c0 = lin(hx, .80)
    def k(c, f): return tuple(min(1, x * f) for x in c[:3]) + (1,)
    geo = N.new('ShaderNodeNewGeometry').outputs['Pointiness']
    h = None; bs = .3; bd = .002
    if kind == 'ten':
        at = N.new('ShaderNodeVertexColor'); at.layer_name = 'boya'; col = at.outputs[0]
        col = mix(col, k(lin(0x8a4a3a), 1), ramp(noise(70, 4), B, (.16, .16, .16, 1), .45, .75)); h = noise(420, 4); bs = .14; bd = .0008
    elif kind == 'sac':
        mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (260, 260, 14); L.new(tc, mp.inputs['Vector']); f = noise(1, 6, mp.outputs[0]); va = N.new('ShaderNodeVertexColor'); va.layer_name = 'tutam'; sr = N.new('ShaderNodeSeparateColor'); L.new(va.outputs[0], sr.inputs[0]); mm = N.new('ShaderNodeMath'); mm.operation = 'MULTIPLY_ADD'; L.new(f, mm.inputs[0]); mm.inputs[1].default_value = .30; L.new(sr.outputs[0], mm.inputs[2])
        col = ramp(mm.outputs[0], k(c0, .30), k(lin(hx2) if hx2 else c0, 1.2), .15, 1.); h = f; bs = .35; bd = .0012
    elif kind == 'metal':
        col = ramp(noise(9), k(c0, .55), k(c0, 1.25)); col = mix(col, k(lin(0x3a2214), 1), ramp(noise(17, 8), B, (.85, .85, .85, 1), .56, .70)); col = mix(col, k(c0, 2.1), ramp(geo, B, W, .53, .60)); h = noise(38); bs = .22
    elif kind == 'orgu':  # zincir örgü
        v = N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 190; L.new(tc, v.inputs['Vector']); col = ramp(v.outputs[0], k(c0, 1.7), k(c0, .22), .15, .7); h = v.outputs[0]; bs = 1.; bd = .004
    elif kind == 'deri':
        col = ramp(noise(16), k(c0, .55), k(c0, 1.35)); col = mix(col, k(c0, 2.4), ramp(geo, B, (.7, .7, .7, 1), .52, .60)); h = noise(170, 8); bs = .35
    elif kind == 'post':  # koyun postu
        f = noise(95, 6, r=.7); col = ramp(f, k(c0, .38), k(c0, 1.35), .3, .7); h = f; bs = 1.; bd = .012
    elif kind == 'yun':  # kalın örgü kazak
        mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .35); L.new(tc, mp.inputs['Vector']); w = N.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 62; w.inputs['Distortion'].default_value = 1.3; w.bands_direction = 'X'; L.new(mp.outputs[0], w.inputs['Vector'])
        col = mix(ramp(noise(12), k(c0, .7), k(c0, 1.3)), k(c0, .4), ramp(w.outputs[0], (.6, .6, .6, 1), B, .05, .5)); h = w.outputs[0]; bs = .8; bd = .005
    elif kind == 'cizgili':
        s = N.new('ShaderNodeSeparateXYZ'); L.new(tc, s.inputs[0]); w = N.new('ShaderNodeTexWave'); w.bands_direction = 'Z'; w.inputs['Scale'].default_value = 9.5; w.inputs['Distortion'].default_value = .25; L.new(tc, w.inputs['Vector'])
        col = mix(ramp(noise(11), k(c0, .72), k(c0, 1.2)), lin(hx2), ramp(w.outputs[0], B, W, .60, .68)); h = noise(60, 6); bs = .2
    elif kind == 'duz':
        col = c0
    else:
        col = ramp(noise(7, 6), k(c0, .62), k(c0, 1.28), .3, .7)
        if hx2: col = mix(col, lin(hx2), ramp(noise(5, 3), B, W, .58, .64))
        h = noise(230, 3); bs = .16
    if kind not in ('duz',):
        ao = N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = .05 if kind != 'ten' else .025; ao.samples = 8
        col = mix(col, ao.outputs['AO'], .85 if kind != 'ten' else .55, 'MULTIPLY')
        if kind in ('kumas', 'yun', 'cizgili', 'post'): col = mix(col, k(c0, 2.0), ramp(geo, B, (.35, .35, .35, 1), .53, .62))
    if mud:
        s = N.new('ShaderNodeSeparateXYZ'); L.new(tc, s.inputs[0]); a = N.new('ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; L.new(noise(9, 5), a.inputs[0]); a.inputs[1].default_value = -.35; L.new(s.outputs[2], a.inputs[2])
        col = mix(col, k(lin(0x241c14), 1), ramp(a.outputs[0], (.8, .8, .8, 1), B, max(0., mud - .32), mud))
    if isinstance(col, tuple): b.inputs['Base Color'].default_value = col
    else: L.new(col, b.inputs['Base Color'])
    if h is not None:
        bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bs; bp.inputs['Distance'].default_value = bd; L.new(h, bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; m['metal'] = metal; m['rough'] = rough; m['kind'] = kind; return m

# ---------- beden ----------
T = '.target.gz'; G_ = K.get('g', 'male'); YAS = K.get('yas', 0.); KAS = K.get('kas', .55); KILO = K.get('kilo', .5)
EX = []
def tri3(x): x = max(0, min(1, x)) * 2; i = min(1, int(x)); f = x - i; return {i: 1 - f, i + 1: f}
if YAS:  # yaş: genç makrodan yaşlı (ya da çocuk) makroya ölçülü geçiş
    A2, y = ('child', -YAS) if YAS < 0 else ('old', YAS)
    EX += [('macrodetails/caucasian-%s-young' % G_ + T, -y), ('macrodetails/caucasian-%s-%s' % (G_, A2) + T, y)]
    for i, a in tri3(KAS).items():
        for j, b in tri3(KILO).items():
            if a * b > 1e-6:
                n = ['minmuscle', 'averagemuscle', 'maxmuscle'][i] + '-' + ['minweight', 'averageweight', 'maxweight'][j]
                EX += [('macrodetails/universal-%s-young-%s' % (G_, n) + T, -y * a * b), ('macrodetails/universal-%s-%s-%s' % (G_, A2, n) + T, y * a * b)]
for n, w in K.get('yuz', {}).items():
    if '/l-' in n: EX += [(n + T, w), (n.replace('/l-', '/r-') + T, w * .9)]
    else: EX.append((n + T, w))
MHP = dict(muscle=KAS, weight=KILO, height=K.get('uzun', .6), extra=EX, boy=K['boy'], g=G_)
body, ARM, J, EYES, B, remap = mh_build(**MHP); body.name = 'Beden'
NV = len(body.data.vertices)
# yüz biçimleri: aynı bedende yeniden kurulan fark
U = 'expression/units/caucasian/'
MORF = {'agiz': [(U + 'mouth-open' + T, .62), (U + 'mouth-depression' + T, .18)],
        'goz': [(U + 'eye-left-closure' + T, 1.), (U + 'eye-right-closure' + T, 1.)],
        'kas': [(U + 'eyebrows-left-down' + T, .8), (U + 'eyebrows-right-down' + T, .8), (U + 'nose-compression' + T, .3)],
        'gulus': [(U + 'mouth-corner-puller' + T, .8), (U + 'mouth-elevation' + T, .15)]}
V0 = mh._obj()[0]; ks = K['boy'] / 1.0
bodyI = sorted(remap, key=lambda o: remap[o])
def morf(lst):
    Z = np.zeros_like(V0)
    for r, w in lst: mh._target(r, w, Z)
    d = np.stack([Z[:, 0], -Z[:, 2], Z[:, 1]], 1) * .1; return d[bodyI]
Bz = np.array([v.co[:] for v in body.data.vertices])
# ölçek: mh_build boya göre çarpar; aynı katsayı farklara da uygulanır
_a = None
def olcek():
    Vq = V0.copy(); return None
_raw = K['boy']; _P = None
# iki uzak köşenin ham/çıktı uzaklığından katsayı
def _katsayi():
    Vq = V0.copy(); g = {}
    import types
    spec = MHP; h = max(0, (spec['height'] - .5) / .5)
    mh._target('macrodetails/caucasian-%s-young' % G_ + T, 1., Vq)
    MU = ['minmuscle', 'averagemuscle', 'maxmuscle']; WE = ['minweight', 'averageweight', 'maxweight']
    for i, a in tri3(KAS).items():
        for j, b in tri3(KILO).items():
            w = a * b
            if w < 1e-6: continue
            mh._target('macrodetails/universal-%s-young-%s-%s' % (G_, MU[i], WE[j]) + T, w, Vq); mh._target('macrodetails/height/%s-young-%s-%s-maxheight' % (G_, MU[i], WE[j]) + T, h * w, Vq); mh._target('macrodetails/proportions/%s-young-%s-%s-idealproportions' % (G_, MU[i], WE[j]) + T, w, Vq)
    for r, w in EX: mh._target(r, w, Vq)
    y = Vq[bodyI][:, 1] * .1; return K['boy'] / (y.max() - y.min())
KS = _katsayi(); MF = {k: morf(v) * KS for k, v in MORF.items()}
# el: gevşek kıvrım (dinlenme pozu)
import re
def curl(arm, ob, a=K.get('el', 20)):
    sel(arm); bpy.ops.object.mode_set(mode='POSE')
    for pb in arm.pose.bones:
        n = pb.name; pb.rotation_mode = 'XYZ'
        if re.match(r'(index|middle|ring|pinky)_0[123]_', n): pb.rotation_euler = (math.radians(a * (.8 if '_01_' in n else 1.25) * (1 + .12 * 'imrp'.index(n[0]))), 0, 0)
        elif re.match(r'thumb_0[23]_', n): pb.rotation_euler = (math.radians(a * .6), 0, 0)
    bpy.ops.object.mode_set(mode='OBJECT'); sel(ob); bpy.ops.object.modifier_apply(modifier='arm'); ob.modifiers.new('arm', 'ARMATURE').object = arm
    sel(arm); bpy.ops.object.mode_set(mode='POSE'); bpy.ops.pose.armature_apply(selected=False); bpy.ops.object.mode_set(mode='OBJECT')
curl(ARM, body)
VG = {g.index: g.name for g in body.vertex_groups}
def dom_(o): return [VG[max(v.groups, key=lambda g: g.weight).group] if v.groups else '' for v in o.data.vertices]
DOM = dom_(body); CO = np.array([v.co[:] for v in body.data.vertices])
def side(n): return n[:-2] if n.endswith(('_l', '_r')) else n
el, er = EYES['l'], EYES['r']; ez = el.z; hh, ht = J['head']; hy = (hh.y + ht.y) / 2 + .005; nz = J['neck_01'][0].z; pz = J['pelvis'][0].z
HB = K['boy'] / 1.78  # oran
UV0 = np.zeros((NV, 2)); uvl = body.data.uv_layers[0].data
for p in body.data.polygons:
    for li in p.loop_indices: UV0[body.data.loops[li].vertex_index] = uvl[li].uv
def maske(n, UV0):
    im = bpy.data.images.load(os.path.join(mh.D, 'textures', 'mpfb_%s.jpg' % n), check_existing=True); w, h = im.size; a = np.array(im.pixels[:], 'f').reshape(h, w, 4)[:, :, 0]
    return a[np.clip((UV0[:, 1] * h).astype(int), 0, h - 1), np.clip((UV0[:, 0] * w).astype(int), 0, w - 1)]
LIP = maske('lips', UV0); EAR = maske('ears', UV0)
lipc = CO[LIP > .5].mean(0); lipz = lipc[2]; lipy = lipc[1]; chinz = min(CO[(np.abs(CO[:, 0]) < .012) & (CO[:, 1] < lipy + .03) & (CO[:, 2] > nz) & (CO[:, 2] < lipz)][:, 2], default=lipz - .05)
BV = BVHTree.FromObject(body, C.evaluated_depsgraph_get())
print(AD, 'boy', K['boy'], 'göz', round(ez, 3), 'dudak', round(lipz, 3), 'çene', round(float(chinz), 3), 'kol', [round(x, 2) for x in J['hand_l'][0]])

# ---------- giysi kabuğu ----------
PARTS = []; _DIS = [None, -1]
def DIS():
    """beden + giyilmiş her şeyin dış yüzeyi"""
    if _DIS[1] != len(PARTS):
        vs = [v.co.copy() for v in body.data.vertices]; fs = [tuple(p.vertices) for p in body.data.polygons]
        for o in PARTS:
            if o.get('goz') or o.type != 'MESH': continue
            n = len(vs); vs += [v.co.copy() for v in o.data.vertices]; fs += [tuple(n + i for i in p.vertices) for p in o.data.polygons]
        _DIS[0] = BVHTree.FromPolygons(vs, fs); _DIS[1] = len(PARTS)
    return _DIS[0]
def on_y(x, z): h = DIS().ray_cast(V(x, -.8, z), V(0, 1, 0))[0]; return h.y if h else -.1
def ustune(bm, eps, reach=.07):
    T_ = DIS(); bm.normal_update(); mv = {}
    for v in bm.verts:
        n = v.normal; h = T_.ray_cast(v.co + n * reach, -n, reach + eps * .5)
        if h[0] is not None and h[1].dot(n) > .2: mv[v] = (h[0] + n * eps - v.co)
    for v, d in mv.items(): v.co += d
    if mv:
        for _ in range(2): bmesh.ops.smooth_vert(bm, verts=[v for v in bm.verts if not v.is_boundary], factor=.35, use_axis_x=True, use_axis_y=True, use_axis_z=True)
def P(o, **kw):
    for x in (o if isinstance(o, list) else [o]):
        if x is None or not len(x.data.polygons): continue
        for k_, v in kw.items(): x[k_] = v
        PARTS.append(x)
    return o
def ax(bn, t): h, q = J[bn]; d = (q - h).normalized(); return h + (q - h) * t, d
TORSO = ['spine_01', 'spine_02', 'spine_03', 'clavicle', 'pelvis']
FINGERS = ['%s_0%d' % (f, i) for f in ('thumb', 'index', 'middle', 'ring', 'pinky') for i in (1, 2, 3)]
def fold(p, amp, fs=((13, 13, 5.5), (27, 27, 12))):
    """yönlü kumaş kırışığı: sırt çizgisi keskin, çukuru yumuşak"""
    a = ns(p, fs[0], SEED); b = ns(p, fs[1], SEED + 9); r = 1 - abs(a) * 2.6; r = max(0, r) ** 2 * .75 + (1 - abs(b) * 2.2) * .22
    return (r - .35) * amp
def kabuk(bones, off, m, keep=None, cuts=(), sm=6, sub=1, wr=.006, kol=.008, name='Kabuk', bol=None, ust_=.006, fs=((13, 13, 5.5), (27, 27, 12))):
    """bedenin bölgesi → normal boyunca aç → yumuşat → düzlemle temiz kes → kırışık → içe kıvrık kenar. Ağırlıklar bedenden gelir."""
    bs = set()
    for b in bones: bs |= {b, b + '_l', b + '_r'}
    me = body.data.copy(); o = link(bpy.data.objects.new(name, me))
    for g in body.vertex_groups: o.vertex_groups.new(name=g.name) if g.name not in o.vertex_groups else 0
    bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.normal_update()
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if DOM[v.index] not in bs or (keep and not keep(v.co))], context='VERTS'); bm.normal_update()
    for v in bm.verts: v.co += v.normal * (off if bol is None else off + bol(v.co))
    for _ in range(sm): bmesh.ops.smooth_vert(bm, verts=[v for v in bm.verts if not v.is_boundary], factor=.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    for c in cuts:
        g = bm.verts[:] + bm.edges[:] + bm.faces[:]
        if len(c) == 2: bmesh.ops.bisect_plane(bm, geom=g, plane_co=c[0], plane_no=c[1], clear_inner=True)
        else:
            bmesh.ops.bisect_plane(bm, geom=g, plane_co=c[0], plane_no=c[1], clear_inner=False); nn = c[1].normalized()
            bmesh.ops.delete(bm, geom=[v for v in bm.verts if (v.co - c[0]).dot(nn) < -1e-5 and abs(v.co.x) >= c[2] and v.co.x * c[0].x > 0], context='VERTS')
    for _ in range(8):
        nw = {}
        for v in bm.verts:
            if v.is_boundary:
                nb = [e.other_vert(v).co for e in v.link_edges if e.is_boundary]
                if len(nb) == 2: nw[v] = v.co * .5 + (nb[0] + nb[1]) * .25
        for v, c in nw.items(): v.co = c
    seen = set(); small = []
    for f in bm.faces:
        if f in seen: continue
        comp = []; st = [f]; seen.add(f)
        while st:
            x = st.pop(); comp.append(x)
            for e in x.edges:
                for y in e.link_faces:
                    if y not in seen: seen.add(y); st.append(y)
        if len(comp) < 30: small += comp
    bmesh.ops.delete(bm, geom=small, context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    if sub: bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=1, use_grid_fill=True, smooth=.6)
    bm.normal_update()
    if wr:
        D_ = [(v, v.normal.copy() * fold(v.co, wr, fs)) for v in bm.verts]
        for v, d in D_: v.co += d
    if ust_: ustune(bm, ust_)
    if kol:
        be = [e for e in bm.edges if e.is_boundary]; r = bmesh.ops.extrude_edge_only(bm, edges=be); vs = [x for x in r['geom'] if isinstance(x, bmesh.types.BMVert)]; bm.normal_update()
        for v in vs:
            q = BV.find_nearest(v.co)
            if q[0] is not None: d = q[0] - v.co; v.co += d.normalized() * min(d.length * .85, kol)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(me); bm.free(); me.materials.clear(); me.materials.append(m)
    for p in me.polygons: p.use_smooth = True; p.material_index = 0
    return o
def agirlik(o, f):
    for v in o.data.vertices:
        for n, w in f(v.co).items():
            if w > 1e-3:
                g = o.vertex_groups.get(n) or o.vertex_groups.new(name=n); g.add([v.index], w, 'REPLACE')
def tek(o, bn): return agirlik(o, lambda c: {bn: 1.}) or o
def etek(top, bot, m, flare=.35, aci=None, off=.03, kat=11, sal=.035, sub=(44, 16), name='Etek', yirt=0., on=0.):
    """belden inen kumaş: aci=(a0,a1) verilirse önü açık (kaban). Ağırlık: bel leğende, aşağısı uyluk/baldır ortak."""
    m_ = np.array([side(d) in ('pelvis', 'thigh', 'spine_01', 'spine_02') for d in DOM]); Q = CO[m_]; yc = J['pelvis'][0].y; an = np.arctan2(Q[:, 1] - yc, Q[:, 0]); rr = np.hypot(Q[:, 1] - yc, Q[:, 0]); NB = 36
    def halka(z):
        k_ = np.abs(Q[:, 2] - z) < .035; o = np.zeros(NB); 
        for a, q in zip(an[k_], rr[k_]):
            i = int((a + math.pi) / (2 * math.pi) * NB) % NB; o[i] = max(o[i], q)
        o[o == 0] = o[o > 0].mean() if (o > 0).any() else .15
        for _ in range(4): o = (np.roll(o, 1) + o * 2 + np.roll(o, -1)) / 4
        return o
    def al(o, a): u = ((a + math.pi) / (2 * math.pi) * NB - .5) % NB; i = int(u); f = u - i; return o[i] * (1 - f) + o[(i + 1) % NB] * f
    H0 = halka(top); zs = np.linspace(top, bot, 14); HS = np.maximum.accumulate(np.array([halka(max(z, pz - .22)) for z in zs]), 0)
    NR, NS = sub; a0, a1 = aci or (0, 2 * math.pi); Vs = []; Fs = []; nr = NR + (1 if aci else 0); rx = H0.max() + off
    for i in range(NS + 1):
        t = i / NS; z = top + (bot - top) * t; H = HS[int(t * 13)]; f = flare * .17 * t ** .85
        for j in range(nr):
            a = a0 + (a1 - a0) * j / NR; q = V(math.cos(a), math.sin(a), 0); w = (math.sin(a * kat + SEED) * .6 + math.sin(a * (kat * .55) + 1.7 + SEED) * .4 + ns((q.x, q.y, t), (3, 3, 2), SEED) * .7) * sal * (.05 + t)
            R = al(H0, a) * max(0, 1 - t * 4) + al(H, a) * min(1, t * 4) + off * (.75 + .25 * min(1, t * 5)) + f + w; yy = yc + q.y * R + (-on * t if q.y < 0 else 0); zz = z - (yirt * max(0, ns((q.x, q.y, 0), (9, 9, 1), SEED)) if i == NS else 0)
            Vs.append((q.x * R, yy, zz))
    for i in range(NS):
        for j in range(NR): a, b = i * nr + j, i * nr + (j + 1) % nr; Fs.append((a, b, b + nr, a + nr))
    me = bpy.data.meshes.new(name); me.from_pydata(Vs, [], Fs); o = link(bpy.data.objects.new(name, me)); me.materials.append(m)
    kz = J['calf_l'][0].z
    def wf(c):
        t = max(0, min(1, (top - c.z) / max(.05, top - kz))); s = ss(-.6, .6, c.x / rx); r = ss(.12, .95, t) * .82; alt = ss(kz + .05, kz - .32, c.z) * .45
        d = {'pelvis': 1 - r, 'thigh_l': r * s * (1 - alt), 'thigh_r': r * (1 - s) * (1 - alt), 'calf_l': r * s * alt, 'calf_r': r * (1 - s) * alt}; return d
    agirlik(o, wf)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    if sum((f.calc_center_median() - V(0, yc, f.calc_center_median().z)).dot(f.normal) for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    ustune(bm, .008, .09); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    return o
def prim(kind, loc, scale, m, rot=(0, 0, 0), bn='spine_03', **kw):
    getattr(bpy.ops.mesh, 'primitive_' + kind + '_add')(location=loc, rotation=rot, **kw); o = C.object; o.scale = scale; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); o.data.materials.append(m); bpy.ops.object.shade_smooth(); return tek(o, bn)
def boru(pts, r, m, bn=None, rs=None, n=6, name='Boru', nor=None, en=1., ton=None):
    """yol boyunca boru; bn: kemik ya da ağırlık işlevi"""
    Vs = []; Fs = []; pts = [Vector(p) for p in pts]; u = None
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized(); u = (u - d * u.dot(d)).normalized() if u else d.orthogonal().normalized(); w = d.cross(u); q = rs[i] if rs else r
        if nor: w = d.cross(nor[i]).normalized(); u = w.cross(d)
        for j in range(n): a = 2 * math.pi * j / n; Vs.append(p + u * math.cos(a) * q + w * math.sin(a) * q * en)
    for i in range(len(pts) - 1):
        for j in range(n): a, b = i * n + j, i * n + (j + 1) % n; Fs.append((a, b, b + n, a + n))
    Fs += [tuple(range(n))[::-1], tuple((len(pts) - 1) * n + j for j in range(n))]
    me = bpy.data.meshes.new(name); me.from_pydata(Vs, [], Fs); o = link(bpy.data.objects.new(name, me)); me.materials.append(m)
    if ton is not None:
        a = me.color_attributes.new('tutam', 'FLOAT_COLOR', 'POINT')
        for i in range(len(pts)):
            for j in range(n): t = ton + .16 * math.sin(2 * math.pi * j / n) + .10 * math.sin(i * 1.3) - .12 * (i == 0); a.data[i * n + j].color = (max(0, t),) * 3 + (1,)
    for p in me.polygons: p.use_smooth = True
    if callable(bn): agirlik(o, bn)
    elif bn: tek(o, bn)
    return o
def bodyw(c):
    """en yakın beden köşesinin ağırlığı"""
    q = BV.find_nearest(c); f = body.data.polygons[q[2]]; v = min(f.vertices, key=lambda i: (body.data.vertices[i].co - c).length); return {VG[g.group]: g.weight for g in body.data.vertices[v].groups}
def cizme(s, m, boy=.30, off=.012, taban=True):
    bs = {'foot_' + s, 'ball_' + s, 'calf_' + s}; pts = [Vector(CO[i]) for i in range(NV) if DOM[i] in bs and CO[i][2] < .16 * HB]; ys = [p.y for p in pts]; y0, y1 = max(ys) + .010, min(ys) - .016; n, ring = 12, 20; R = []; sl = pts
    for i in range(n + 1):
        t = i / n; y = y0 + (y1 - y0) * t; sl = [p for p in pts if abs(p.y - y) < .022] or sl; xs = [p.x for p in sl]; zt = max(p.z for p in sl) + off; cx = (min(xs) + max(xs)) / 2; hw = (max(xs) - min(xs)) / 2 + off
        if t > .84: k_ = 1 - (t - .84) / .16 * .5; hw *= k_; zt *= k_ * .6 + .4
        if t < .1: hw *= .72
        R.append([(cx + hw * math.copysign(abs(math.cos(a)) ** .8, math.cos(a)), y, max(0., zt / 2 + .003 + (zt / 2 + .003) * math.sin(a))) for a in (2 * math.pi * j / ring for j in range(ring))])
    Vs = [p for r in R for p in r]; Fs = [(i * ring + j, i * ring + (j + 1) % ring, (i + 1) * ring + (j + 1) % ring, (i + 1) * ring + j) for i in range(n) for j in range(ring)] + [tuple(range(ring))[::-1], tuple(n * ring + j for j in range(ring))]
    me = bpy.data.meshes.new('cizme'); me.from_pydata(Vs, [], Fs); o = link(bpy.data.objects.new('Cizme', me)); me.materials.append(m)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(me); bm.free()
    yb = J['ball_' + s][0].y; agirlik(o, lambda c: {'ball_' + s: ss(yb + .02, yb - .02, c.y), 'foot_' + s: 1 - ss(yb + .02, yb - .02, c.y)})
    for p in me.polygons: p.use_smooth = True
    out = [o]
    c0, d = ax('calf_' + s, 0); q = J['foot_' + s][0]
    sh = kabuk(['calf_' + s, 'foot_' + s], off + .004, m, keep=lambda c: c.z > .045 * HB and c.y > q.y - .10, cuts=[(V(0, 0, q.z + boy * HB), V(0, 0, -1)), (V(0, 0, .06 * HB), V(0, 0, 1))], sm=4, wr=.007, name='Konc'); out.append(sh)
    lp = boru([q + V(0, 0, boy * HB - .012) + V(math.cos(a) * .066, math.sin(a) * .066 + .012, 0) for a in np.linspace(0, 2 * math.pi, 15)], .008, m, 'calf_' + s, n=5) if K.get('manset') else None
    if lp: out.append(lp)
    return out
def kemer(m, z, h=.045, off=.03, toka=None):
    o = kabuk(['pelvis', 'spine_01', 'spine_02'], off, m, cuts=[(V(0, 0, z - h / 2), V(0, 0, 1)), (V(0, 0, z + h / 2), V(0, 0, -1))], sm=10, wr=0, kol=.01, name='Kemer'); r = [o]
    if toka:
        y = min(v.co.y for v in o.data.vertices); r.append(prim('torus', (0, y - .002, z), (.022, .028, .010), toka, rot=(math.pi / 2, 0, 0), bn='spine_01', major_segments=12, minor_segments=6, major_radius=1, minor_radius=.22)); r.append(prim('cube', (.004, y - .006, z), (.018, .002, .002), toka, bn='spine_01'))
    return r
def boyunalti(k_=0.):
    n0 = J['neck_01'][0]; return lambda c: not (c.z > n0.z - .012 + k_ and (c.x ** 2 + (c.y - n0.y) ** 2) < (.066 * HB) ** 2)
def kesk(t, x=.25):  # kol kesiği (alt kol boyunca t)
    out = []
    for s in 'lr': c, d = ax('lowerarm_' + s, t); out.append((c, -d, abs(J['lowerarm_l'][0].x) * .8))
    return out
def ust(m, off=.014, kol=.92, alt=None, wr=.007, sm=5, yaka=0., name='Ust', sub=1, bolluk=.008):
    """gövde + kol: gömlek, kazak, kaban üstü"""
    bn = TORSO + ['upperarm'] + (['lowerarm', 'hand'] if kol > 0 else [])
    cuts = [(V(0, 0, (alt if alt is not None else pz + .02)), V(0, 0, 1))]
    if kol > 0: cuts += kesk(kol)
    else:
        for s in 'lr': c, d = ax('upperarm_' + s, .16 if kol == 0 else -kol); cuts.append((c, -d, J['upperarm_l'][0].x * .9))
    el_ = J['lowerarm_l'][0]
    def bol(c): return bolluk * max(0, 1 - abs(abs(c.x) - el_.x) / .16) + (bolluk * 1.2 * max(0, 1 - abs(c.z - (pz + .10)) / .10) if abs(c.x) < .2 else 0)
    return kabuk(bn, off, m, keep=boyunalti(yaka), cuts=cuts, sm=sm, wr=wr, name=name, sub=sub, bol=bol)
def pantolon(m, off=.014, alt=.10, wr=.010, bolluk=.012):
    kz = J['calf_l'][0].z
    return kabuk(['pelvis', 'thigh', 'calf', 'spine_01'], off, m, cuts=[(V(0, 0, pz + .08), V(0, 0, -1)), (V(0, 0, alt * HB), V(0, 0, 1))], sm=5, wr=wr, ust_=0, name='Pantolon', bol=lambda c: bolluk * ss(kz + .22, kz - .02, c.z) * ss(.12, .30, c.z))
def yaka(m, off=.016, y0=-.03, y1=.05, kat=.012, name='Yaka'):
    return kabuk(['neck_01', 'spine_03', 'clavicle', 'head'], off, m, cuts=[(V(0, .0, nz + y0), V(0, .12, 1)), (V(0, 0, nz + y1), V(0, -.25, -1))], keep=lambda c: (c.x ** 2 + (c.y - J['neck_01'][0].y) ** 2) < (.098 * HB) ** 2 and (c.z < chinz - .004 or c.y > hy), sm=8, wr=kat, name=name)
def atki(m, tur=2, r=.024, uc=.34, yan=1):
    """boyna dolanmış kumaş: yatay katlı kabuk + göğse inen uç"""
    n0 = J['neck_01'][0]; R_ = (.092 + .010 * tur) * HB; h = .034 + .022 * tur
    o = [kabuk(['neck_01', 'spine_03', 'clavicle', 'head'], .012 + r * .55, m, cuts=[(V(0, 0, n0.z - .020), V(0, -.25, 1)), (V(0, 0, n0.z - .012 + h), V(0, .22, -1))], keep=lambda c: (c.x ** 2 + (c.y - n0.y) ** 2) < R_ ** 2 and (c.z < chinz + .004 or c.y > hy - .02), sm=9, wr=.015, fs=((3, 3, 46), (9, 9, 80)), kol=.018, name='Atki', ust_=.008)]
    if uc:
        x = .032 * yan; zt = n0.z - .005; Vs = []; Fs = []; NX, NY = 8, 14; T_ = DIS()
        for i in range(NY + 1):
            t = i / NY; z = zt - uc * t; w = .034 + .014 * t
            for j in range(NX + 1): u = j / NX - .5; X = x * (1 + .5 * t) + u * 2 * w; Vs.append((X, on_y(X, z) - .012 - .007 * math.sin(u * 13 + t * 2) - .010 * (1 - t), z - .010 * math.sin(u * 5)))
        for i in range(NY):
            for j in range(NX): a = i * (NX + 1) + j; Fs.append((a, a + 1, a + NX + 2, a + NX + 1))
        me = bpy.data.meshes.new('uc'); me.from_pydata(Vs, [], Fs); c = link(bpy.data.objects.new('AtkiUc', me)); me.materials.append(m); agirlik(c, lambda c: {'spine_03': ss(n0.z - .30, n0.z - .1, c.z), 'spine_02': 1 - ss(n0.z - .30, n0.z - .1, c.z)})
        for p in me.polygons: p.use_smooth = True
        o.append(c)
    return o
def pelerin(m, L=1.0, gen=1.25, kalin=.05, on=.35, kapus=False, name='Pelerin'):
    """omuz pelerini: omuz kabuğu + sırttan inen kıvrımlı kumaş"""
    n0 = J['neck_01'][0]; sh = J['upperarm_l'][0]; r = []
    NR, NS = 40, 20; Vs = []; Fs = []; a0, a1 = -math.pi * on, math.pi * (1 + on); z0 = n0.z + .012; rx = sh.x + kalin + .012; yb = max(c[1] for c, d in zip(CO, DOM) if d == 'spine_03') + kalin; yf = min(c[1] for c, d in zip(CO, DOM) if d == 'spine_03') - kalin
    for i in range(NS + 1):
        t = i / NS
        for j in range(NR + 1):
            a = a0 + (a1 - a0) * j / NR; c, s = math.cos(a), math.sin(a)
            if t < .28:
                u = t / .28; R = .075 * HB + (1 - math.cos(u * math.pi / 2)) * 0; e = math.sin(u * math.pi / 2); x = c * (.078 + (rx - .078) * e); y = n0.y + s * (.075 + ((yb if s > 0 else -yf) - .075 - (n0.y if s > 0 else -n0.y)) * e); z = z0 - (1 - math.cos(u * math.pi / 2)) * (z0 - sh.z + .07) - .03 * u
            else:
                u = (t - .28) / .72; f = 1 + (gen - 1) * u ** .8; x = c * rx * f; y = n0.y + s * ((yb if s > 0 else -yf) - (n0.y if s > 0 else -n0.y)) * f; z = z0 - (z0 - sh.z + .07) - .03 - u * (L - .16)
            w = (math.sin(a * 9 + SEED) * .6 + math.sin(a * 5.3 + 2) * .5) * .026 * max(0, t - .12) * 1.3; Vs.append((x * (1 + w / .2), n0.y + (y - n0.y) * (1 + w / .16), z + .03 * ns((c, s, 0), (6, 6, 1), SEED) * (i == NS)))
    for i in range(NS):
        for j in range(NR): a = i * (NR + 1) + j; Fs.append((a, a + 1, a + NR + 2, a + NR + 1))
    me = bpy.data.meshes.new(name); me.from_pydata(Vs, [], Fs); o = link(bpy.data.objects.new(name, me)); me.materials.append(m)
    def wf(c):
        k_ = max(0, n0.z - c.z); s = ss(.09, sh.x, abs(c.x)); up = ss(.42, .04, k_); w = {'spine_03': up * (1 - s * .55), 'clavicle_l' if c.x > 0 else 'clavicle_r': up * s * .35, 'upperarm_l' if c.x > 0 else 'upperarm_r': up * s * .20}; d = 1 - sum(w.values()); p = ss(.35, .8, k_); w['spine_02'] = d * (1 - p); w['pelvis'] = d * p; return w
    agirlik(o, wf); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    if sum((f.calc_center_median() - V(0, n0.y, f.calc_center_median().z)).dot(f.normal) for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    r.append(o)
    if kapus:  # sırta inik kapüşon
        pts = [V(math.sin(a) * .105, n0.y + .028 + math.cos(a) * .085, n0.z + .015 + .035 * math.cos(a)) for a in np.linspace(-2.2, 2.2, 17)]; r.append(boru(pts, .04, m, 'spine_03', rs=[.018 + .034 * max(0, math.cos(a * .62)) for a in np.linspace(-2.2, 2.2, 17)], n=10))
    return r
def bas(m, off, keep, sm=6, wr=.003, name='Bas', yuk=0., arka=0.):
    o = kabuk(['head', 'neck_01'], off, m, keep=keep, sm=sm, wr=wr, name=name); zt = max(v.co.z for v in o.data.vertices)
    for v in o.data.vertices:
        k_ = ss(zt - .09, zt, v.co.z); v.co.z += yuk * k_; v.co.y += arka * k_
    return o
class sacci:
    """saç çizgisi: alın kavisi, şakak girintisi, kulak arkası; h(c) çizgiden yükseklik"""
    def __init__(z, z0=.052, sak=.0, enseye=0.): z.a = (z0, sak, enseye)
    def h(z, c):
        z0, sak, enseye = z.a; q = (hy - c.y) / .1; a = abs(c.x) / .075; ln = ez + z0 - .016 * a * a + sak * math.exp(-((a - .62) / .22) ** 2) + ns(c, (60, 60, 60), SEED) * .003
        if q < .35: ln -= (.35 - q) * (.085 + enseye)
        d = c.z - max(ln, ez - .095 - enseye)
        if abs(c.x) > .060 * HB: d = min(d, max(c.z - (ez + .014), (c.y - (hy + .019)), (hy - .036 - c.y)))
        return d
    def __call__(z, c): return z.h(c) > 0
def tel(m, n, L, keep, yon, r=.0055, kal=.010, kivir=.35, seg=7, bn=None, en=2.2, dus=.12, lo=False, yuzey=None):
    """saç/sakal telleri: yüzeyden çıkıp yöne akan ince tutamlar. lo=False: yalnız dokuya pişer; lo=True: oyun ağında da durur"""
    pol = [p for p in body.data.polygons if DOM[p.vertices[0]] in ('head', 'neck_01') and keep(p.center)]; ar = np.array([p.area for p in pol]); ix = np.random.choice(len(pol), n, p=ar / ar.sum()); T_ = yuzey or BV; Vs = []; Fs = []; Cs = []; K5 = 5
    for i in ix:
        p = pol[i]; e_ = [body.data.vertices[j].co for j in p.vertices]; w_ = np.random.dirichlet([1.] * len(e_)); c0 = sum((c * float(x) for c, x in zip(e_, w_)), Vector())
        if yuzey: h = T_.find_nearest(c0 + p.normal * .03); c0 = h[0]; n_ = h[1].copy()
        else: n_ = p.normal.copy()
        kl = kal * random.uniform(.5, 1.3); q = c0 + n_ * kl; d = V(*yon(c0)); d = (d - n_ * d.dot(n_) + n_ * .10).normalized(); l = L * random.uniform(.7, 1.15); pts = [q - n_ * (kl + .002)]; nr = [n_.copy()]; f = random.uniform(-1, 1); ton = random.uniform(.16, .66)
        for k_ in range(1, seg):
            t = k_ / (seg - 1); q = q + d * l / (seg - 1); d = (d + V(*yon(q)) * .35 + V(math.sin(t * 6 + f * 3) * kivir * .3, 0, -dus)).normalized(); near = T_.find_nearest(q)
            if near[0] is not None:
                g = (q - near[0]).dot(near[1])
                if g < kl: q = near[0] + near[1] * kl
                if g < kl + .015: n_ = near[1].copy(); d = (d - n_ * min(0, d.dot(n_))).normalized()
            pts.append(q.copy()); nr.append((n_ - d * n_.dot(d)).normalized())
        b0 = len(Vs)
        for k_, c in enumerate(pts):
            dd = (pts[min(k_ + 1, seg - 1)] - pts[max(k_ - 1, 0)]).normalized(); w = dd.cross(nr[k_]).normalized(); u = w.cross(dd); q_ = r * (.6 + .4 * min(1, k_ / 2)) * (1 - .8 * (k_ / (seg - 1)) ** 2)
            for j in range(K5): a_ = 2 * math.pi * j / K5; Vs.append(c + u * math.cos(a_) * q_ + w * math.sin(a_) * q_ * en); Cs.append(max(0, ton + .10 * math.cos(a_) - .16 * (k_ == 0)))
        for k_ in range(seg - 1):
            for j in range(K5): a_, b_ = b0 + k_ * K5 + j, b0 + k_ * K5 + (j + 1) % K5; Fs.append((a_, b_, b_ + K5, a_ + K5))
    me = bpy.data.meshes.new('Tel'); me.from_pydata(Vs, [], Fs); o = link(bpy.data.objects.new('Tel', me)); me.materials.append(m); a = me.color_attributes.new('tutam', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.repeat(np.array(Cs, 'f')[:, None], 4, 1).ravel())
    for p in me.polygons: p.use_smooth = True
    agirlik(o, bn) if callable(bn) else tek(o, bn or 'head'); o['yuz'] = 1
    if not lo: o['hi'] = 1
    return o
def bvh(o): return BVHTree.FromPolygons([v.co.copy() for v in o.data.vertices], [tuple(p.vertices) for p in o.data.polygons])
def sac_(m, cz, yon, off=.016, L=.09, n=1500, serbest=0, sL=.05, sr=.0032, kivir=.15, sm=4, dus=0., kaba=0., enyon=None):
    """saç kütlesi: saç çizgisinde incelen kabuk + üstüne yatan ince teller (doku) + birkaç serbest tutam (ağ)"""
    def bol(c): return -off * .72 * (1 - ss(0., .030, cz.h(c))) + kaba * max(0, ns(c, (22, 22, 22), SEED))
    o = kabuk(['head', 'neck_01'], off, m, keep=cz, sm=sm, wr=0, kol=.010, name='Sac', bol=bol, ust_=0); at = o.data.color_attributes.new('tutam', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', [.30] * (4 * len(o.data.vertices))); T_ = bvh(o); r = [o, tel(m, n, L, cz, yon, r=.00115, kal=.0012, kivir=kivir, seg=6, dus=dus, yuzey=T_)]
    if serbest: r.append(tel(m, serbest, sL, cz, enyon or yon, r=sr, kal=.0035, kivir=kivir * 2, seg=5, dus=dus + .1, lo=True, yuzey=T_, en=2.6))
    for x in r: x['yuz'] = 1
    return P(r)
def geri(tie):
    def f(c):
        if c.y > hy + .035: d = (tie - c).normalized() * 1.5; return tuple(d)
        yan = ss(.045, .066, abs(c.x)); ust_ = ss(ez + .100, ez + .045, c.z)
        return (-c.x * 1.5 * (1 - yan), 1.15, (1 - yan) * 1.25 * ust_ - yan * .12)
    return f
def sakal(m, L=.02, off=.010, biyik=True, gen=1., seyrek=0.):
    """sakal kabuğu; L uzunluk: çeneden aşağı sarkar, çeneyle birlikte oynar"""
    def kp(c):
        x = abs(c.x); 
        if c.y > hy + .004 or c.z < chinz - .035 or c.z > ez - .018: return False
        dudak = x < .026 and abs(c.z - lipz) < .0085 and c.y < lipy + .02
        ust_ = ez - .036 - .55 * max(0, .055 - x) - .1 * x if x > .03 else lipz + (.013 if biyik else -.012)
        return c.z < max(ust_, lipz - .01) * 1 and not dudak and x < .085 * gen
    def sar(c): return ss(lipz + .004, chinz - .004, c.z) * ss(.078, .012, abs(c.x)) * ss(hy - .004, lipy + .03, c.y)
    def bol(c): return off * .55 * (ss(lipz + .012, chinz, c.z) - .45) + L * .10 * sar(c)
    o = kabuk(['head', 'neck_01'], off * .8 + .003, m, keep=kp, sm=2, wr=0, kol=.008, name='Sakal', bol=bol, ust_=0); o['yuz'] = 1; r = [o]
    if L:
        for v in o.data.vertices: k_ = sar(v.co); v.co += V(-v.co.x * .45 * k_ * min(1, L * 7), -.10 * L * k_, -L * k_ * (1 + .35 * ns((v.co.x, 0, 0), (70, 1, 1), SEED)))
    T_ = bvh(o); yn = lambda c: (-c.x * 3 * ss(.07, .01, abs(c.x)), -.15, -1.1)
    r.append(tel(m, int(1100 * gen), .024 + L * .35, kp, yn, r=.0011, kal=.0012, kivir=.35, seg=6, dus=.15, yuzey=T_))
    if L: r.append(tel(m, int(46 * gen), .020 + L * .30, lambda c: kp(c) and c.y < lipy + .05 and c.z < lipz - .010, yn, r=.0036, kal=.002, kivir=.6, seg=5, dus=.3, lo=True, yuzey=T_, en=2.8))
    if biyik and L: r.append(tel(m, 70, .030, lambda c: abs(c.x) < .032 and lipz + .006 < c.z < lipz + .019 and c.y < lipy + .015, lambda c: (3.0 * c.x / .03, .05, -.5), r=.0022, kal=.004, seg=5, lo=True))
    return r

# ---------- ten boyası ----------
def boya(body, CO, DOM, LIP, EAR):
    n = len(CO); X, Y, Z = CO[:, 0], CO[:, 1], CO[:, 2]; ax_ = np.abs(X); tn = np.array(lin(K.get('ten', 0xb08468))[:3]); col = np.tile(tn, (n, 1))
    def kat(m_, c, w): nonlocal col; m_ = np.clip(m_, 0, 1)[:, None] * w; col = col * (1 - m_) + np.array(lin(c)[:3]) * m_
    nn = np.array([MN.noise(Vector(c) * 26 + V(SEED, 0, 0)) for c in CO]); n2 = np.array([MN.noise(Vector(c) * 90 + V(0, SEED, 0)) for c in CO]); n3 = np.array([MN.noise(Vector(c) * 210 + V(SEED, SEED, 0)) for c in CO])
    kz = K.get('kizil', .5); hd = nss(nz + .03, nz + .08, Z)
    yn = np.exp(-(((ax_ - .036) / .022) ** 2 + ((Z - (ez - .033)) / .020) ** 2)) * (Y < hy - .03); kat(yn, 0xa04a3c, .55 * kz)
    bur = np.exp(-((X / .014) ** 2 + ((Z - (ez - .038)) / .014) ** 2)) * (Y < lipy + .004); kat(bur, 0xa8483a, .6 * kz)
    kat(EAR, 0xa85444, .4); kat(np.exp(-(((ax_ - .031) / .020) ** 2 + ((Z - ez + .004) / .013) ** 2)) * (Y < hy - .04), 0x5a3430, .42 + .3 * YAS * (YAS > 0))
    kat(LIP, K.get('dudak', 0x8a4238), .7); kat(nss(.1, .35, nn) * hd, 0x7a4430, .16)
    el_ = np.array([side(d).split('_')[0] in ('hand', 'index', 'middle', 'ring', 'pinky', 'thumb') for d in DOM]); kat(el_ * (.5 + nn), 0x7e4634, .5)
    kc = lin(K.get('kas_renk', K.get('sac', 0x3a2a1c)))[:3]  # kaş
    for s, e in ((1, el), (-1, er)):
        t = (s * X - (.010 * HB)) / .046; tt = np.clip(t, 0, 1); zc = e.z + .0215 + .0065 * np.sin(np.clip(t * 1.12, 0, 1) * math.pi * .82) - .004 * tt; w = .0062 * (1 - .55 * tt) * K.get('kas_kal', 1.)
        m_ = np.exp(-((Z - zc) / w) ** 2) * (t > -.04) * (t < 1.05) * (Y < hy - .03) * (.75 + .5 * n2); col = col * (1 - np.clip(m_ * 1.15, 0, 1)[:, None]) + np.array(kc) * np.clip(m_ * 1.15, 0, 1)[:, None]
        d = np.sqrt((X - e.x) ** 2 + (Z - e.z) ** 2 * 2.2 + (Y - e.y) ** 2 * .4); kat(np.exp(-((d - .0138) / .0028) ** 2) * (Z > e.z - .006), 0x1c100c, .75)
    kr = K.get('kirli', 0)
    if kr:
        ustc = lipz + .016 + .75 * np.clip(ax_ - .034, 0, .05); m_ = nss(ustc + .008, ustc - .008, Z) * nss(chinz - .045, chinz - .015, Z) * nss(hy + .012, hy - .012, Y) * hd * (1 - np.clip(LIP * 1.6, 0, 1))
        kat(m_ * (.75 + .5 * n2), K.get('sac', 0x2a1c14), kr)
    if K.get('kazik'): kat(nss(ez + .035, ez + .055, Z + .35 * (Y - hy) * (Y > hy - .02)) * (Z > ez), K.get('sac', 0x3a2a1c), .22)
    if K.get('cil'): kat(nss(.22, .42, n3) * (yn * 2 + bur), 0x7a3a20, .42)
    if K.get('yara'):  # eski yara izi
        a_, b_ = K['yara']; p0 = np.array([a_[0], a_[1]]); p1 = np.array([b_[0], b_[1]]); q = np.stack([X, Z - ez], 1); t = np.clip(((q - p0) @ (p1 - p0)) / ((p1 - p0) @ (p1 - p0)), 0, 1); d = np.linalg.norm(q - (p0 + t[:, None] * (p1 - p0)), axis=1); kat(np.exp(-(d / .0022) ** 2) * (Y < hy - .02), 0xd09a88, .8)
    if YAS > .4: kat(nss(.22, .4, n2) * hd * .6 + (nn > .3) * el_ * .5, 0x6e4228, .35 * YAS)
    a = body.data.color_attributes.new('boya', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([np.clip(col, 0, 1), np.ones((n, 1))], 1).astype('f').ravel())
def goz(e, irc):
    m1 = MG['ak']; m2 = mat('iris', irc, .15, kind='duz'); m3 = MG['bebek']; r = .0119 * (1 + .0 * HB)
    a = [prim('uv_sphere', tuple(e), (r,) * 3, m1, bn='head', segments=14, ring_count=9)]; q = V(0, -1, 0)
    a.append(prim('uv_sphere', (e.x, e.y - r * .87, e.z), (.0060, .0022, .0060), m2, bn='head', segments=12, ring_count=6)); a.append(prim('uv_sphere', (e.x, e.y - r * 1.02, e.z), (.0027, .0011, .0027), m3, bn='head', segments=8, ring_count=5)); return a
MG = {'ak': mat('ak', 0xb8aca0, .2, kind='duz'), 'bebek': mat('bebek', 0x080605, .1, kind='duz')}

# ---------- kişi ----------
SKIN = mat('Ten', 0xb08468, .58, kind='ten'); body.data.materials.clear(); body.data.materials.append(SKIN)
for p in body.data.polygons: p.material_index = 0; p.use_smooth = True
for e in (el, er): P(goz(e, K.get('goz', 0x4a5a5e)), goz=1)
import giysi; giysi.kur(globals())

# ---------- şapkanın/kapüşonun altında kalan saçı kes ----------
sacli = [o for o in PARTS if o.data.materials[0].get('kind') == 'sac']; diger = [o for o in PARTS if o not in sacli and not o.get('goz')]
for o in sacli:
    if 'tutam' not in o.data.color_attributes: at = o.data.color_attributes.new('tutam', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', [.30] * (4 * len(o.data.vertices)))
if sacli and diger:
    vs = []; fs = []
    for o in diger: n = len(vs); vs += [v.co.copy() for v in o.data.vertices]; fs += [tuple(n + i for i in p.vertices) for p in o.data.polygons]
    TD = BVHTree.FromPolygons(vs, fs)
    for o in sacli:
        bm = bmesh.new(); bm.from_mesh(o.data); kil = []
        for f in bm.faces:
            c = f.calc_center_median(); q = BV.find_nearest(c); n = q[1]; h = TD.ray_cast(q[0] + n * .001, n, .09)
            if h[0] is not None and (c - q[0]).length > (h[0] - q[0]).length - .012 and c.z > nz + .03: kil.append(f)
            elif h[0] is not None and c.z > ez + .03: kil.append(f)
        bmesh.ops.delete(bm, geom=kil, context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS'); bm.to_mesh(o.data); bm.free()
    for o in [o for o in sacli if not len(o.data.polygons)]: PARTS.remove(o); bpy.data.objects.remove(o)
# ---------- örtülen teni sil ----------
gar = [o for o in PARTS if not o.get('goz')]
def birlesik_bvh(L):
    vs = []; fs = []
    for o in L:
        n = len(vs); vs += [v.co.copy() for v in o.data.vertices]; fs += [tuple(n + i for i in p.vertices) for p in o.data.polygons]
    return BVHTree.FromPolygons(vs, fs)
GB = birlesik_bvh(gar); yuzey = {'head'}
bm = bmesh.new(); bm.from_mesh(body.data); bm.faces.ensure_lookup_table(); bm.normal_update(); kill = []
def ortulu(f):
    n = f.normal; c = f.calc_center_median()
    if c.z > nz - .10 and abs(c.x) < .125 * HB: return False
    for v in list(f.verts):
        h_ = GB.ray_cast(v.co - v.normal * .002, v.normal, .075)
        if h_[0] is None: return False
    return True
for f in bm.faces:
    d = side(DOM[f.verts[0].index])
    if d in ('head', 'neck_01') and f.calc_center_median().z > chinz - .02 and not K.get('kask'): continue
    if d in ('foot', 'ball') and not K.get('yalin') or ortulu(f): kill.append(f)
bmesh.ops.delete(bm, geom=kill, context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
hd_ = [e for e in bm.edges if all(v.co.z > nz + .03 for v in e.verts)]
bm.to_mesh(body.data); bm.free(); print('silinen ten yüzü', len(kill))
# yüz çözünürlüğü: pişirme kaynağı pürüzsüz olsun
for o in PARTS + [body]:
    o.data.attributes.active_color if False else None
BASIT = body.copy(); BASIT.data = body.data.copy(); link(BASIT); BASIT.hide_render = True
sel(body); sm = body.modifiers.new('ss', 'SUBSURF'); sm.levels = 1; bpy.ops.object.modifier_move_to_index(modifier='ss', index=0); bpy.ops.object.modifier_apply(modifier='ss')
bm = bmesh.new(); bm.from_mesh(body.data); bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if all(v.co.z > chinz - .02 and v.co.y < hy + .03 for v in e.verts)], cuts=1, use_grid_fill=True, smooth=0.); bm.to_mesh(body.data); bm.free()
VG = {g.index: g.name for g in body.vertex_groups}; CO2 = np.array([v.co[:] for v in body.data.vertices]); UV2 = np.zeros((len(CO2), 2)); uvl = body.data.uv_layers[0].data
for l in body.data.loops: UV2[l.vertex_index] = uvl[l.index].uv
boya(body, CO2, dom_(body), maske('lips', UV2), maske('ears', UV2))
for p in body.data.polygons: p.use_smooth = True
for o in PARTS:
    for m_ in list(o.modifiers): o.modifiers.remove(m_)
    while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
    g = o.vertex_groups
    if not any(v.groups for v in o.data.vertices): tek(o, 'spine_03')
def grup(o, n, w):
    g = o.vertex_groups.get(n) or o.vertex_groups.new(name=n); g.add(list(range(len(o.data.vertices))), w, 'REPLACE')
for o in PARTS: grup(o, 'koru', 1. if o.get('goz') else .32 if o.get('yuz') else .26 if o.data.materials[0].get('kind') != 'x' and min(v.co.z for v in o.data.vertices) > nz - .10 else 0.)
def koru_(o):
    g = o.vertex_groups.new(name='koru')
    for v in o.data.vertices:
        c = v.co; k_ = 0.
        if c.z > nz + .05 and c.y < hy + .01: k_ = 1. if c.z > chinz - .03 and c.y < hy + .03 else .6
        elif abs(c.x) > abs(J['hand_l'][0].x) - .01: k_ = .30
        g.add([v.index], max(k_, .02), 'REPLACE')
koru_(body); koru_(BASIT)
for o in PARTS + [body, BASIT]:
    a = o.data.attributes.new('bolum', 'INT', 'FACE'); a.data.foreach_set('value', [0 if o in (body, BASIT) else 2 if o.get('goz') else 3 if o.data.materials[0].get('kind') == 'sac' else 1] * len(o.data.polygons))
def ucg(o): return sum(len(p.vertices) - 2 for p in o.data.polygons)
LOP = []
if '--bak' not in ARG:
    ag = {}  # parça bütçesi: alan x önem
    for o in [x for x in PARTS if not x.get('hi')] + [body]:
        al = sum(p.area for p in o.data.polygons); on = 6.0 if o is body else 5.0 if o.data.materials[0].get('kind') == 'sac' else 12. if o.get('goz') else 3.2 if min(v.co.z for v in o.data.vertices) > nz - .10 else 1.; ag[o] = (al + .0012) * on
    top_ = sum(ag.values())
    for o, w in ag.items():
        kay = BASIT if o is body else o; c = kay.copy(); c.data = kay.data.copy(); link(c); c.hide_render = False; u = ucg(c); hd = max(64, TRI * w / top_); hd = max(hd, u * .28) if o.data.materials and o.data.materials[0].get('kind') == 'sac' else max(hd, min(u, 4000) * .13)
        if o is body: kg_ = c.vertex_groups['koru'].index; kv_ = [max((g.weight for g in v.groups if g.group == kg_), default=0) for v in c.data.vertices]; hd += sum(len(p.vertices) - 2 for p in c.data.polygons if all(kv_[i] > .99 for i in p.vertices))  # yüz hiç azaltılmaz
        for m_ in list(c.modifiers): c.modifiers.remove(m_)
        if u > hd * 1.02:
            sel(c); d = c.modifiers.new('dc', 'DECIMATE'); d.ratio = hd / u; d.use_collapse_triangulate = True
            if o is body: d.vertex_group = 'koru'; d.vertex_group_factor = 1.; d.invert_vertex_group = True
            bpy.ops.object.modifier_apply(modifier='dc')
        print('  parça', kay.name[:14], u, '→', round(hd), '=', ucg(c))
        LOP.append(c)
bpy.data.objects.remove(BASIT); sel(*PARTS, body, act=body); bpy.ops.object.join(); HI = body; HI.name = 'Hi'
hi = ucg(HI); print('yüksek üçgen', hi)
def kare(tag, o):
    S.cycles.samples = 12; S.cycles.use_denoising = False; w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.20, .23, .27, 1)
    L_ = []
    for loc, en, col, sz in (((2.4, -2.6, 3.0), 420, (1, .86, .70), 1.2), ((-2.4, 2.0, 2.6), 260, (.55, .8, .95), 1)):
        l = link(bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA'))); l.data.energy = en; l.data.color = col; l.data.size = sz; l.location = loc; l.rotation_euler = (V(0, 0, 1.1) - V(*loc)).to_track_quat('-Z', 'Y').to_euler(); L_.append(l)
    cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))); S.camera = cam; im = []
    for i, (loc, tg, ln, rx, ry) in enumerate((((1.1, -3.6, 1.35), (0, 0, .92 * HB), 58, 300, 460), ((-1.7, 3.3, 1.5), (0, 0, .92 * HB), 58, 300, 460), ((.42, -.95, ez + .03), (0, hy - .03, ez - .035), 85, 460, 460))):
        cam.location = loc; cam.data.lens = ln; cam.rotation_euler = (V(*tg) - V(*loc)).to_track_quat('-Z', 'Y').to_euler(); S.render.resolution_x = rx; S.render.resolution_y = ry; S.render.resolution_percentage = 100; f = os.path.join(OUT, '%s_%s%d.png' % (AD, tag, i)); S.render.filepath = f; bpy.ops.render.render(write_still=True); im.append(f)
    for x in L_ + [cam]: bpy.data.objects.remove(x)
if '--bak' in ARG: kare('hi', HI); sys.exit(0)

# ---------- düşük ağ ----------
sel(*LOP, act=LOP[-1]); bpy.ops.object.join(); LO = C.object; LO.name = AD; LO.modifiers.new('arm', 'ARMATURE').object = ARM
if any(len(p.vertices) > 3 for p in LO.data.polygons):
    bm = bmesh.new(); bm.from_mesh(LO.data); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(LO.data); bm.free()
lo = len(LO.data.polygons); print('düşük üçgen', lo)
while LO.data.uv_layers: LO.data.uv_layers.remove(LO.data.uv_layers[0])
LO.data.uv_layers.new(name='UV'); sel(LO); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.002); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
uv = LO.data.uv_layers[0].data; me = LO.data; kg = LO.vertex_groups['koru'].index
kv = np.zeros(len(me.vertices))
for v in me.vertices:
    for g in v.groups:
        if g.group == kg: kv[v.index] = g.weight
# yüz adaları atlasta büyük yer kaplar
par = list(range(len(me.polygons))); 
def find(a):
    while par[a] != a: par[a] = par[par[a]]; a = par[a]
    return a
ek = {}
for p in me.polygons:
    for li in p.loop_indices:
        l = me.loops[li]; u = uv[li].uv; key = (l.vertex_index, round(u[0], 5), round(u[1], 5))
        if key in ek: par[find(p.index)] = find(ek[key])
        else: ek[key] = p.index
isl = {}
for p in me.polygons: isl.setdefault(find(p.index), []).append(p.index)
for L_ in isl.values():
    k_ = np.mean([kv[i] for p in L_ for i in me.polygons[p].vertices])
    if k_ > .22:
        for p in L_:
            for li in me.polygons[p].loop_indices: uv[li].uv = uv[li].uv * (1.9 if k_ > .5 else 1.75 if k_ > .29 else 1.25)
sel(LO); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, margin=.003); bpy.ops.object.mode_set(mode='OBJECT')
for o in (HI, LO):
    for m_ in o.modifiers:
        if m_.type == 'ARMATURE': m_.show_render = m_.show_viewport = False
img = {k_: bpy.data.images.new(AD + '_' + k_, RES, RES, alpha=False) for k_ in ('col', 'nrm', 'rgh', 'met')}
for k_ in ('nrm', 'rgh', 'met'): img[k_].colorspace_settings.name = 'Non-Color'
LM = bpy.data.materials.new('Insan'); LM.use_nodes = True; tn = LM.node_tree.nodes.new('ShaderNodeTexImage'); LM.node_tree.nodes.active = tn; me.materials.clear(); me.materials.append(LM)
for p in me.polygons: p.material_index = 0
bk = S.render.bake; bk.use_selected_to_active = True; bk.margin = 4
def bol_(o, i):
    c = o.copy(); c.data = o.data.copy(); link(c); bm = bmesh.new(); bm.from_mesh(c.data); la = bm.faces.layers.int['bolum']; bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[la] != i], context='FACES'); bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS'); bm.to_mesh(c.data); bm.free(); return c
CIFT = [(bol_(HI, i), bol_(LO, i), ex, ry) for i, ex, ry in ((1, .012, .030), (0, .005, .013), (2, .002, .005), (3, .006, .016)) if any(v.value == i for v in LO.data.attributes['bolum'].data)]; HI.hide_render = LO.hide_render = True
def bake(t, im, sp, gen=0, **kw):
    tn.image = im; S.cycles.samples = sp
    for i, (h_, l_, ex, ry) in enumerate(CIFT):
        for h2, l2, _, _ in CIFT: h2.hide_render = h2 is not h_; l2.hide_render = l2 is not l_
        bk.cage_extrusion = ex * (3.2 if gen else 1); bk.max_ray_distance = ry * (3.6 if gen else 1); sel(h_, l_, act=l_); bpy.ops.object.bake(type=t, use_clear=i == 0, **kw)
def px(i): return np.array(i.pixels[:], 'f').reshape(RES, RES, 4)
ML = [m_ for m_ in HI.data.materials if m_]
def emit(f):
    for m_ in ML: b = m_.node_tree.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value = (f(m_),) * 3 + (1,); b.inputs['Emission Strength'].default_value = 1
for m_ in ML: m_.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 0
bk.margin = 0; mk = bpy.data.images.new('mk', RES, RES); mk.colorspace_settings.name = 'Non-Color'; emit(lambda m_: 1.); bake('EMIT', mk, 1); M1 = px(mk)[..., 0] > .5; bake('EMIT', mk, 1, 1); M2 = px(mk)[..., 0] > .5
print('ıska', round(float((M2 & ~M1).sum() / max(1, M2.sum())), 3)); D1 = M1.copy()  # ilk geçişte ıskalanan pikseller geniş ışınla, kalanı komşudan dolar
def doldur(P_, W):
    P_ = P_ * W[..., None]; W = W.astype('f'); piram = [(P_, W)]
    while piram[-1][1].shape[0] > 4: p, w = piram[-1]; q = lambda a: a[::2, ::2] + a[1::2, ::2] + a[::2, 1::2] + a[1::2, 1::2]; piram.append((q(p), q(w)))
    alt = piram[-1][0] / np.maximum(piram[-1][1], 1e-6)[..., None]
    for p, w in piram[-2::-1]: alt = np.repeat(np.repeat(alt, 2, 0), 2, 1); alt = np.where(w[..., None] > 1e-6, p / np.maximum(w, 1e-6)[..., None], alt)
    return alt
def cift(t, im, sp, **kw):
    bake(t, im, sp, 0, **kw); A_ = px(im); bake(t, im, sp, 1, **kw); B_ = px(im); X = doldur(np.where(M1[..., None], A_, B_), M1 | M2); X[..., 3] = 1; im.pixels.foreach_set(X.ravel().astype('f')); im.update()
emit(lambda m_: 0.); cift('DIFFUSE', img['col'], 6, pass_filter={'COLOR'}); cift('NORMAL', img['nrm'], 1, normal_space='TANGENT'); cift('ROUGHNESS', img['rgh'], 1)
emit(lambda m_: m_.get('metal', 0)); cift('EMIT', img['met'], 1)
for h_, l_, _, _ in CIFT: bpy.data.objects.remove(h_); bpy.data.objects.remove(l_)
LO.hide_render = False
def arr(i): return np.array(i.pixels[:], 'f').reshape(-1, 4)
o_ = arr(img['met']); m0 = o_[:, 0].copy(); o_[:, 0] = 1; o_[:, 1] = arr(img['rgh'])[:, 0]; o_[:, 2] = m0 * .55; img['met'].pixels.foreach_set(o_.ravel())
img['nrm'].scale(RES // 2, RES // 2); img['met'].scale(RES // 4, RES // 4)
N = LM.node_tree.nodes; L = LM.node_tree.links; b = N['Principled BSDF']; N.remove(tn)
def tex(i): t = N.new('ShaderNodeTexImage'); t.image = i; return t.outputs[0]
for k_ in ('col', 'nrm', 'met'): img[k_].pack()
L.new(tex(img['col']), b.inputs['Base Color']); nm = N.new('ShaderNodeNormalMap'); L.new(tex(img['nrm']), nm.inputs['Color']); L.new(nm.outputs[0], b.inputs['Normal']); sp = N.new('ShaderNodeSeparateColor'); L.new(tex(img['met']), sp.inputs[0]); L.new(sp.outputs[1], b.inputs['Roughness']); L.new(sp.outputs[2], b.inputs['Metallic'])
LM.use_backface_culling = False
if '--foto' in ARG: kare('lo', LO)
# ---------- yüz biçimleri ----------
F0 = body0 = None
fc = mh._obj()[3]; tris = []; 
for f in fc:
    i = [remap[v] for v, _ in f]; tris += [(i[0], i[1], i[2])] + ([(i[0], i[2], i[3])] if len(i) == 4 else [])
co0 = [Vector(c) for c in CO]; TB = BVHTree.FromPolygons(co0, tris); LO.shape_key_add(name='Basis', from_mix=False)
from mathutils.interpolate import poly_3d_calc
gozi = set()
for k_, D_ in MF.items():
    sk = LO.shape_key_add(name=k_, from_mix=False); mx = 0
    for v in me.vertices:
        if v.co.z < nz + .01: continue
        if min((v.co - el).length, (v.co - er).length) < .0131 and (v.co.y < el.y + .013): continue  # göz küresi
        q, n_, ti, ds = TB.find_nearest(v.co)
        if q is None or ds > .09: continue
        t = tris[ti]; w = poly_3d_calc([co0[i] for i in t], q); dl = sum((Vector(D_[i]) * float(w_) for i, w_ in zip(t, w)), Vector()); sk.data[v.index].co = v.co + dl; mx = max(mx, dl.length)
    print('biçim', k_, round(mx, 4))
LO.vertex_groups.remove(LO.vertex_groups['koru'])
for n_ in [a.name for a in me.attributes if a.name in ('boya', 'tutam', 'bolum', 'yalnizhi')]: me.attributes.remove(me.attributes[n_])
bpy.data.objects.remove(HI); LO.parent = ARM
for m_ in list(LO.modifiers): LO.modifiers.remove(m_)
LO.modifiers.new('arm', 'ARMATURE').object = ARM
bpy.ops.object.select_all(action='SELECT')
f = os.path.join(OUT, AD + '.glb')
bpy.ops.export_scene.gltf(filepath=f, export_format='GLB', export_animations=False, export_yup=True, export_image_format='WEBP', export_image_quality=82, export_morph=True, export_morph_normal=False, export_influence_nb=4)
print('glb', AD, os.path.getsize(f) // 1024, 'KB')
