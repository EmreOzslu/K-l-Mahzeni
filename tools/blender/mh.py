"""MakeHuman/MPFB CC0 verisinden (kod çalıştırmadan) gerçekçi rigli insan: base.obj + makro hedefler + game_engine rig + ağırlıklar.
mh_build(spec) -> (body_obj, armature_obj, J)  J: kemik adı -> (head, tail) Blender koordinatı (Z yukarı, -Y ön, metre, ayak z=0)"""
import bpy, gzip, json, os, numpy as np
from mathutils import Vector
# MakeHuman/MPFB2 veri dosyaları (CC0): git clone --depth 1 https://github.com/makehumancommunity/mpfb2 ~/mpfb2  · yalnız veri okunur, MPFB kodu çalıştırılmaz
D = os.environ.get('KM_MPFB', os.path.expanduser('~/mpfb2/src/mpfb/data'))
_cache = {}
def _obj():
    if 'obj' in _cache: return _cache['obj']
    V = []; VT = []; groups = {}; faces = []; g = None
    for ln in open(os.path.join(D, '3dobjs/base.obj')):
        if ln.startswith('v '): V.append([float(x) for x in ln.split()[1:4]])
        elif ln.startswith('vt '): VT.append([float(x) for x in ln.split()[1:3]])
        elif ln.startswith('g '): g = ln.split()[1]; groups.setdefault(g, set())
        elif ln.startswith('f '):
            idx = [tuple(int(t) - 1 if t else -1 for t in (p.split('/') + [''])[:2]) for p in ln.split()[1:]]
            for vi, _ in idx: groups[g].add(vi)
            if g == 'body': faces.append(idx)
    _cache['obj'] = (np.array(V, 'f'), np.array(VT, 'f'), groups, faces); return _cache['obj']
def _target(rel, w, V):
    p = os.path.join(D, 'targets', rel)
    if not os.path.exists(p): print('hedef yok', rel); return
    for ln in gzip.open(p, 'rt'):
        s = ln.split()
        if len(s) == 4 and not ln.startswith('#'):
            i = int(s[0]); V[i, 0] += w * float(s[1]); V[i, 1] += w * float(s[2]); V[i, 2] += w * float(s[3])
def mh_build(muscle=.8, weight=.5, height=.75, extra=(), name='Hero', boy=1.82, g='male'):
    V0, VT, G, F = _obj(); V = V0.copy()
    _target('macrodetails/caucasian-%s-young.target.gz' % g, 1.0, V)
    # kas ve kilo: 0=min, .5=ortalama, 1=maks; 3x3 ızgarada çift doğrusal karışım (knight: kas 1, kilo .5 → eskisiyle aynı)
    def tri(x):
        x = max(0, min(1, x)) * 2; i = min(1, int(x)); f = x - i; return {i: 1 - f, i + 1: f}
    MU = ['minmuscle', 'averagemuscle', 'maxmuscle']; WE = ['minweight', 'averageweight', 'maxweight']
    h = max(0, (height - .5) / .5)
    for i, a in tri(muscle).items():
        for j, b in tri(weight).items():
            w = a * b
            if w < 1e-6: continue
            _target('macrodetails/universal-%s-young-%s-%s.target.gz' % (g, MU[i], WE[j]), w, V)
            _target('macrodetails/height/%s-young-%s-%s-maxheight.target.gz' % (g, MU[i], WE[j]), h * w, V)
            _target('macrodetails/proportions/%s-young-%s-%s-idealproportions.target.gz' % (g, MU[i], WE[j]), w, V)
    for rel, w in extra: _target(rel, w, V)
    # MH (dm, Y yukarı, +Z ön) -> Blender (m, Z yukarı, -Y ön)
    B = np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1) * .1
    body = sorted(G['body']); zmin = B[body, 2].min(); zmax = B[body, 2].max(); k = boy / (zmax - zmin)
    B[:, 2] -= zmin; B *= k
    remap = {o: n for n, o in enumerate(body)}
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(B[i]) for i in body], [], [[remap[v] for v, _ in f] for f in F]); me.update()
    uv = me.uv_layers.new(name='UVMap'); li = 0
    for f in F:
        for _, t in f: uv.data[li].uv = tuple(VT[t]) if t >= 0 else (0, 0); li += 1
    for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    # eklemler
    R = json.load(open(os.path.join(D, 'rigs/standard/rig.game_engine.json')))
    def pos(spec):
        if spec['strategy'] == 'CUBE':
            ids = list(G.get(spec['cube_name'], []))
            if ids: return Vector(tuple(B[ids].mean(0)))
        if spec['strategy'] == 'MEAN': return Vector(tuple(B[spec['vertex_indices']].mean(0)))
        return Vector(spec['default_position'])
    J = {b: (pos(R[b]['head']), pos(R[b]['tail'])) for b in R}
    ad = bpy.data.armatures.new(name + '_rig'); arm = bpy.data.objects.new(name + '_rig', ad); bpy.context.collection.objects.link(arm)
    bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True); bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT')
    for b in R:
        e = ad.edit_bones.new(b); e.head, e.tail = J[b]
        if (e.tail - e.head).length < 1e-4: e.tail = e.head + Vector((0, 0, .05))
        e.roll = R[b].get('roll', 0)
    for b in R:
        if R[b].get('parent'): ad.edit_bones[b].parent = ad.edit_bones[R[b]['parent']]; ad.edit_bones[b].use_connect = False
    bpy.ops.object.mode_set(mode='OBJECT')
    W = json.load(open(os.path.join(D, 'rigs/standard/weights.game_engine.json')))['weights']
    for b, lst in W.items():
        vg = ob.vertex_groups.new(name=b)
        for vi, w in lst:
            if vi in remap: vg.add([remap[vi]], w, 'REPLACE')
    ob.parent = arm; md = ob.modifiers.new('arm', 'ARMATURE'); md.object = arm
    eyes = {s: Vector(tuple(B[list(G['joint-%s-eye' % s])].mean(0))) for s in 'lr'}
    return ob, arm, J, eyes, B, remap
