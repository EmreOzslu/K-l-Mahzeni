"""Arbaletçi (arbalet) · rahip.py türevi: iri erkek gövde; yuvalar: geniş kenarlı miğfer (helm), deri göğüslük + omuzluk (armor), eldiven, çizme + dizlik, kemer.
Çıktı arbalet.glb → assets/hero/arbalet.glb. Üretici: kafa + parça bloğu tools/blender dışında mkcls ile birleştirildi; bu dosya tek başına çalışır.
python arbalet.py [--hi [--naked]] [--tri 32000] [--res 2048] · gövde verisi: mh.py (KM_MPFB) · oyunda: src/js/x/170_sovalye.js"""
import bpy, bmesh, math, os, sys, random
import numpy as np
from mathutils import Vector, Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mh import mh_build
ARG = sys.argv
TRI = int(ARG[ARG.index('--tri') + 1]) if '--tri' in ARG else 20000
RES = int(ARG[ARG.index('--res') + 1]) if '--res' in ARG else 2048
OUT = os.environ.get('KM_OUT', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'qa_out', 'arbalet')); os.makedirs(OUT, exist_ok=True)
random.seed(3)
bpy.ops.wm.read_factory_settings(use_empty=True)
C = bpy.context; S = C.scene
import addon_utils; addon_utils.enable('cycles'); S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'

def lin(h): return tuple(((h >> s & 255) / 255) ** 2.2 for s in (16, 8, 0)) + (1,)
def sel(*objs, act=None):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    C.view_layer.objects.active = act or objs[0]
def apply_mods(o):
    sel(o)
    for m in list(o.modifiers):
        if m.type != 'ARMATURE': bpy.ops.object.modifier_apply(modifier=m.name)
def link(o): C.collection.objects.link(o); return o

# ---------------- malzemeler (prosedürel, pişirmede kaynak) ----------------
MAT = {}
def mat(name, base, metal, rough, kind, emit=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links; b = N['Principled BSDF']
    b.inputs['Metallic'].default_value = metal
    tc = N.new('ShaderNodeTexCoord').outputs['Object']
    def noise(sc, det=8, vec=tc, rough_=.55):
        n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = det; n.inputs['Roughness'].default_value = rough_; L.new(vec, n.inputs['Vector']); return n.outputs['Fac']
    def ramp(fac, c0, c1, p0=.35, p1=.65):
        r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = c0; r.color_ramp.elements[1].color = c1
        r.color_ramp.elements[0].position = p0; r.color_ramp.elements[1].position = p1; L.new(fac, r.inputs['Fac']); return r.outputs['Color']
    def mix(a, bb, f, mode='MIX'):
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = mode
        if isinstance(f, float): x.inputs['Factor'].default_value = f
        else: L.new(f, x.inputs['Factor'])
        L.new(a, x.inputs[6]) if not isinstance(a, tuple) else setattr(x.inputs[6], 'default_value', a)
        L.new(bb, x.inputs[7]) if not isinstance(bb, tuple) else setattr(x.inputs[7], 'default_value', bb)
        return x.outputs[2]
    c0 = lin(base); dk = tuple(c * .45 for c in c0[:3]) + (1,); lt = tuple(min(1, c * 1.5) for c in c0[:3]) + (1,)
    col = ramp(noise(14), dk, lt)
    ao = N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = .04; ao.samples = 16
    col = mix(col, ao.outputs['AO'], .9, 'MULTIPLY')
    bump = N.new('ShaderNodeBump'); bump.inputs['Distance'].default_value = .003; h = None
    rgh = N.new('ShaderNodeMapRange'); rgh.inputs['To Min'].default_value = rough - .15; rgh.inputs['To Max'].default_value = rough + .15
    if kind == 'plate':
        # kurum/is lekeleri + dışbükey kenarda aşınmış parlak metal + çizikler
        soot = ramp(noise(5, 4), (0, 0, 0, 1), (1, 1, 1, 1), .45, .7); col = mix(col, (.012, .011, .01, 1), soot, 'MIX')
        geo = N.new('ShaderNodeNewGeometry'); ed = ramp(geo.outputs['Pointiness'], (0, 0, 0, 1), (1, 1, 1, 1), .54, .62)
        col = mix(col, (.35, .33, .31, 1), ed, 'MIX')
        mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, 22); L.new(tc, mp.inputs['Vector'])
        sc = noise(90, 12, mp.outputs['Vector']); h = sc
        dent = noise(6, 3); d2 = N.new('ShaderNodeMath'); d2.operation = 'ADD'; L.new(sc, d2.inputs[0]); L.new(dent, d2.inputs[1]); h = d2.outputs[0]
        bump.inputs['Strength'].default_value = .35
        L.new(soot, rgh.inputs['Value'])
    elif kind == 'chain':
        vo = N.new('ShaderNodeTexVoronoi'); vo.feature = 'DISTANCE_TO_EDGE'; vo.inputs['Scale'].default_value = 300; L.new(tc, vo.inputs['Vector'])
        h = vo.outputs['Distance']; bump.inputs['Strength'].default_value = .9; bump.inputs['Distance'].default_value = .006
        col = mix(col, (.0, .0, .0, 1), ramp(vo.outputs['Distance'], (1, 1, 1, 1), (0, 0, 0, 1), 0, .08), 'MIX')
        L.new(noise(30), rgh.inputs['Value'])
    elif kind == 'cloth':
        wv = N.new('ShaderNodeTexWave'); wv.inputs['Scale'].default_value = 400; wv.inputs['Distortion'].default_value = .5; L.new(tc, wv.inputs['Vector'])
        h = noise(25, 6); bump.inputs['Strength'].default_value = .25
        dirt = ramp(noise(4, 3), (0, 0, 0, 1), (1, 1, 1, 1), .5, .75); col = mix(col, (.02, .012, .008, 1), dirt, 'MIX')
        L.new(noise(20), rgh.inputs['Value'])
    elif kind == 'leather':
        h = noise(160, 10); bump.inputs['Strength'].default_value = .3
        geo = N.new('ShaderNodeNewGeometry'); ed = ramp(geo.outputs['Pointiness'], (0, 0, 0, 1), (1, 1, 1, 1), .55, .64); col = mix(col, lt, ed, 'MIX')
        L.new(noise(40), rgh.inputs['Value'])
    elif kind == 'brass':
        geo = N.new('ShaderNodeNewGeometry'); ed = ramp(geo.outputs['Pointiness'], (0, 0, 0, 1), (1, 1, 1, 1), .52, .6)
        col = mix(col, (.02, .03, .015, 1), ramp(noise(9, 5), (0, 0, 0, 1), (1, 1, 1, 1), .5, .7), 'MIX')  # patina
        col = mix(col, (.8, .6, .3, 1), ed, 'MIX'); h = noise(60); bump.inputs['Strength'].default_value = .2; L.new(noise(20), rgh.inputs['Value'])
    elif kind == 'skin':
        h = noise(220, 12); bump.inputs['Strength'].default_value = .12
        col = mix(col, (.35, .08, .06, 1), ramp(noise(8, 4), (0, 0, 0, 1), (1, 1, 1, 1), .5, .8), 'MIX')
        L.new(noise(60), rgh.inputs['Value'])
    elif kind == 'hair':
        mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (60, 60, 2); L.new(tc, mp.inputs['Vector'])
        h = noise(40, 4, mp.outputs['Vector']); bump.inputs['Strength'].default_value = .6; L.new(noise(30), rgh.inputs['Value'])
    else:
        L.new(noise(20), rgh.inputs['Value'])
    if h is not None: L.new(h, bump.inputs['Height']); L.new(bump.outputs['Normal'], b.inputs['Normal'])
    L.new(col, b.inputs['Base Color']); L.new(rgh.outputs['Result'], b.inputs['Roughness'])
    if emit == 'ember':  # göğüs çatlaklarından sızan kor
        dn = N.new('ShaderNodeTexNoise'); dn.inputs['Scale'].default_value = 7; dn.inputs['Detail'].default_value = 6; L.new(tc, dn.inputs['Vector'])
        wv = N.new('ShaderNodeMix'); wv.data_type = 'VECTOR'; wv.inputs['Factor'].default_value = .18; L.new(tc, wv.inputs[4]); L.new(dn.outputs['Color'], wv.inputs[5])
        vo = N.new('ShaderNodeTexVoronoi'); vo.feature = 'DISTANCE_TO_EDGE'; vo.inputs['Scale'].default_value = 7; L.new(wv.outputs[1], vo.inputs['Vector'])
        cr = ramp(vo.outputs['Distance'], (1, 1, 1, 1), (0, 0, 0, 1), .0, .012)
        msk = ramp(noise(2.2, 2), (0, 0, 0, 1), (1, 1, 1, 1), .44, .5)
        mm = mix(cr, (0, 0, 0, 1), msk, 'MULTIPLY')
        ec = mix((0, 0, 0, 1), (1.0, .32, .05, 1), mm, 'MIX')
        L.new(ec, b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 6
        col2 = mix(col, (.0, .0, .0, 1), mm, 'MIX'); L.new(col2, b.inputs['Base Color'])
    m['kind'] = kind; m['metal'] = metal; MAT[name] = m; return m

STEEL = mat('Steel', 0x5c5c64, .8, .36, 'plate'); DSTEEL = mat('DarkSteel', 0x3c3c42, .75, .45, 'plate')
CUIR = mat('Cuirass', 0x44444a, .8, .42, 'plate', emit='ember')
CHAIN = mat('Chain', 0x58585e, .9, .55, 'chain'); BRASS = mat('Brass', 0x9a7a40, .9, .38, 'brass')
LEATHER = mat('Leather', 0x2a1c14, 0, .62, 'leather'); TABARD = mat('Tabard', 0x6a160f, 0, .9, 'cloth')
CAPEM = mat('Cape', 0x5a120e, 0, .92, 'cloth'); TABF = mat('TabardF', 0x6a160f, 0, .9, 'cloth')
EYE = mat('EyeGlow', 0x000000, 0, .5, 'flat'); _eb = EYE.node_tree.nodes['Principled BSDF']; _eb.inputs['Emission Color'].default_value = (.9, .7, .4, 1); _eb.inputs['Emission Strength'].default_value = 8
SKIN = mat('Skin', 0x9a6c4c, 0, .5, 'skin'); PLUME = mat('Plume', 0x6a1008, 0, .75, 'hair'); CLOTH = mat('Gambeson', 0x3a2e24, 0, .9, 'cloth')

# ---------------- gövde: zayıf, uzun, çökük ----------------
MHP = dict(muscle=.8, weight=.62, height=.7)
body, ARM, J, EYES, B, remap = mh_build(**MHP)
body.data.materials.append(SKIN)
import re
def curl(arm, ob):
    """parmakları kabza tutar gibi büküp dinlenme pozu yap (eldivenler kıvrık çıkar, oyunda silah avuçta)"""
    sel(arm); bpy.ops.object.mode_set(mode='POSE')
    for pb in arm.pose.bones:
        n = pb.name; pb.rotation_mode = 'XYZ'
        if re.match(r'(index|middle|ring|pinky)_0[123]_', n): pb.rotation_euler = (math.radians(42 if '_01_' in n else 58), 0, 0)
        elif re.match(r'thumb_0[23]_', n): pb.rotation_euler = (math.radians(28), 0, 0)
    bpy.ops.object.mode_set(mode='OBJECT')
    sel(ob); bpy.ops.object.modifier_apply(modifier='arm'); md = ob.modifiers.new('arm', 'ARMATURE'); md.object = arm
    sel(arm); bpy.ops.object.mode_set(mode='POSE'); bpy.ops.pose.armature_apply(selected=False); bpy.ops.object.mode_set(mode='OBJECT')
curl(ARM, body)
VG = {g.index: g.name for g in body.vertex_groups}
def dom():
    """her köşe için baskın kemik"""
    out = []
    for v in body.data.vertices:
        best = max(v.groups, key=lambda g: g.weight, default=None); out.append(VG[best.group] if best else '')
    return out
DOM = dom()
def bone_t(p, bn):
    h, t = J[bn]; ab = t - h; return max(0, min(1, (p - h).dot(ab) / ab.length_squared))
def side(n): return n[:-2] if n.endswith(('_l', '_r')) else n

# ---------------- kabuk (gövdeden giysi/zırh) ----------------
PARTS = []; SLOT = 'armor'
SLOTS = ['base', 'shoes', 'helm', 'armor', 'gloves', 'boots', 'belt']
def P(o):
    if o is None: return
    for x in (o if isinstance(o, list) else [o]):
        if x is not None: x['slot'] = SLOT; PARTS.append(x)
    return o
def V(*a): return Vector(a)
def ax(bn, t0, t1):
    h, t = J[bn]; d = (t - h).normalized(); L = (t - h).length
    return [(h + d * L * t0, d), (h + d * L * t1, -d)]
def up_of(bn):
    h, t = J[bn]; d = (t - h).normalized(); u = V(0, 0, 1) - d * d.z; return u.normalized()
def plate(bones, off, m, cuts=(), th=.007, sm=6, name='Pl', sole=False, keep=None, isl=40):
    """bölgeyi baskın kemikle kaba seç → normal boyunca şişir → düzle → düzlemlerle TEMİZ kes → kalınlık + pah"""
    bs = set()
    for b in bones: bs |= {b, b + '_l', b + '_r'}
    me = body.data.copy(); o = link(bpy.data.objects.new(name, me))
    for g in list(o.vertex_groups): o.vertex_groups.remove(g)
    bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.normal_update()
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if DOM[v.index] not in bs or (keep and not keep(v.co))], context='VERTS')
    bm.normal_update()
    for v in bm.verts: v.co += v.normal * off
    for _ in range(sm): bmesh.ops.smooth_vert(bm, verts=[v for v in bm.verts if not v.is_boundary], factor=.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    for cut in cuts:
        co, no = cut[0], cut[1]; g = bm.verts[:] + bm.edges[:] + bm.faces[:]
        if len(cut) == 2: bmesh.ops.bisect_plane(bm, geom=g, plane_co=co, plane_no=no, clear_inner=True); continue
        # bölgeli kesik: yalnız |x| >= xmin ve aynı yandaki köşeleri at (kol kesiği gövdeyi biçmesin)
        bmesh.ops.bisect_plane(bm, geom=g, plane_co=co, plane_no=no, clear_inner=False); nn = no.normalized()
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if (v.co - co).dot(nn) < -1e-5 and abs(v.co.x) >= cut[2] and v.co.x * co.x > 0], context='VERTS')
    if keep:  # dişli sınırı yumuşat (köşe çözünürlüğünde kesilen kenar)
        for _ in range(6):
            nw = {}
            for v in bm.verts:
                if not v.is_boundary: continue
                nb = [e.other_vert(v).co for e in v.link_edges if e.is_boundary]
                if len(nb) == 2: nw[v] = v.co * .4 + (nb[0] + nb[1]) * .3
            for v, c in nw.items(): v.co = c
    if sole:
        for v in bm.verts:
            if v.co.z < .012: v.co.z = .0
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    # küçük kopuk adacıkları at (dikenlerin kaynağı)
    seen = set(); small = []
    for f in bm.faces:
        if f in seen: continue
        comp = []; st = [f]; seen.add(f)
        while st:
            x = st.pop(); comp.append(x)
            for e in x.edges:
                for y in e.link_faces:
                    if y not in seen: seen.add(y); st.append(y)
        if len(comp) < isl: small += comp
    bmesh.ops.delete(bm, geom=small, context='FACES')
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.normal_update(); LOOPS[o.name] = loops_of(bm, th)
    bm.to_mesh(me); bm.free(); me.materials.clear(); me.materials.append(m)
    so = o.modifiers.new('so', 'SOLIDIFY'); so.thickness = th; so.offset = 1; so.use_rim = True
    bv = o.modifiers.new('bv', 'BEVEL'); bv.width = th * .4; bv.segments = 3; bv.limit_method = 'ANGLE'; bv.angle_limit = math.radians(50)
    apply_mods(o)
    for p in o.data.polygons: p.use_smooth = True
    return o
LOOPS = {}
def loops_of(bm, th):
    rest = set(e for e in bm.edges if e.is_boundary); out = []
    while rest:
        e = rest.pop(); ch = [e.verts[0], e.verts[1]]; grow = True
        while grow:
            grow = False
            for end in (0, -1):
                v = ch[end]
                for e2 in v.link_edges:
                    if e2 in rest:
                        rest.discard(e2); w = e2.other_vert(v); (ch.insert(0, w) if end == 0 else ch.append(w)); grow = True; break
        if len(ch) >= 8: out.append([(v.co + v.normal * th * .5, v.normal.copy()) for v in ch])
    return out
def rim(o, r, m):
    """kenar rulosu: levhanın dış sınırı boyunca boru"""
    out = []
    for L in LOOPS.get(o.name, []):
        pts = [p for p, n in L]; cu = bpy.data.curves.new('r', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 2
        sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
        for i, p in enumerate(pts): sp.points[i].co = (p.x, p.y, p.z, 1)
        sp.use_cyclic_u = (pts[0] - pts[-1]).length < .03
        ob = link(bpy.data.objects.new('rim', cu)); sel(ob); bpy.ops.object.convert(target='MESH'); C.object.data.materials.append(m); out.append(C.object)
    return out
def rivets(o, m, r=.0065, step=.05, inset=.014):
    out = []
    for L in LOOPS.get(o.name, []):
        cen = sum((p for p, n in L), Vector()) / len(L); last = None; acc = 0
        for i, (p, n) in enumerate(L):
            if last is not None: acc += (p - last).length
            last = p
            if i and acc < step: continue
            acc = 0; d = cen - p; d -= n * d.dot(n)
            if d.length < 1e-5: continue
            q = p + d.normalized() * inset + n * r * .25
            bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=6, radius=r, location=q); x = C.object
            x.rotation_euler = n.to_track_quat('Z', 'Y').to_euler(); x.scale = (1, 1, .55); x.data.materials.append(m); bpy.ops.object.shade_smooth(); out.append(x)
    return out[:60]
def cloth(top, w, L, m, folds=4, depth=.015, flare=1.3, ragged=.05, seg=18, th=.005, bend=0.):
    nx = 28; Pp = []; F = []
    for j in range(seg + 1):
        t = j / seg
        for i in range(nx + 1):
            u = i / nx - .5; ww = w * (1 + (flare - 1) * t)
            x = u * ww; y = depth * math.sin(u * folds * math.pi * 2) * (.3 + t) + bend * t * t; z = -t * L
            if j == seg: z -= ragged * random.random()
            Pp.append((top[0] + x, top[1] + y, top[2] + z))
    for j in range(seg):
        for i in range(nx): a = j * (nx + 1) + i; F.append((a, a + 1, a + nx + 2, a + nx + 1))
    me = bpy.data.meshes.new('cl'); me.from_pydata(Pp, [], F); o = link(bpy.data.objects.new('Cloth', me)); me.materials.append(m)
    so = o.modifiers.new('so', 'SOLIDIFY'); so.thickness = th; ss = o.modifiers.new('ss', 'SUBSURF'); ss.levels = 1; apply_mods(o)
    for p in o.data.polygons: p.use_smooth = True
    return o
def prim(kind, loc, scale, rot=(0, 0, 0), m=None, **kw):
    getattr(bpy.ops.mesh, 'primitive_' + kind + '_add')(location=loc, rotation=rot, **kw); o = C.object; o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if m: o.data.materials.append(m)
    bpy.ops.object.shade_smooth(); return o
def boot(s, n=14, ring=24, m=.016, mt=None, name='Sabaton'):
    bs = {'foot_' + s, 'ball_' + s, 'calf_' + s}
    pts = [body.data.vertices[i].co for i in range(len(DOM)) if DOM[i] in bs and body.data.vertices[i].co.z < .17]
    ys = [p.y for p in pts]; y0, y1 = max(ys) + .005, min(ys) - .012
    rings = []
    for i in range(n + 1):
        t = i / n; y = y0 + (y1 - y0) * t
        sl = [p for p in pts if abs(p.y - y) < .02] or sl
        xs = [p.x for p in sl]; zt = max(p.z for p in sl) + m
        cx = (min(xs) + max(xs)) / 2; hw = (max(xs) - min(xs)) / 2 + m
        if t > .8: k = 1 - (t - .8) / .2 * .55; hw *= k; zt = zt * k + .02 * (1 - k)
        zc = zt / 2 + .004; hz = zt / 2 + .004
        rings.append([(cx + hw * math.cos(a), y, max(0., zc + hz * math.sin(a))) for a in (2 * math.pi * j / ring for j in range(ring))])
    V_ = [p for r in rings for p in r]; F = []
    for i in range(n):
        for j in range(ring): a = i * ring + j; b = i * ring + (j + 1) % ring; F.append((a, b, b + ring, a + ring))
    F.append(tuple(range(ring))[::-1]); F.append(tuple(n * ring + j for j in range(ring)))
    me = bpy.data.meshes.new('boot'); me.from_pydata(V_, [], F); o = link(bpy.data.objects.new(name, me)); me.materials.append(mt or DSTEEL)
    ss = o.modifiers.new('ss', 'SUBSURF'); ss.levels = 2; apply_mods(o)
    for p in o.data.polygons: p.use_smooth = True
    # üst lameler: halka çizgileri
    return o
TORSO = ['spine_01', 'spine_02', 'spine_03', 'clavicle', 'neck_01', 'upperarm', 'pelvis']
pz = J['pelvis'][0].z
HAIRM = mat('Hair', 0x1a1614, 0, .72, 'hair'); EYEW = mat('EyeWhite', 0xc4bcb0, 0, .25, 'flat'); IRIS = mat('Iris', 0x46523a, 0, .2, 'flat')
ROBE = mat('Robe', 0x1d1922, 0, .93, 'cloth'); ROBET = mat('RobeTrim', 0x3a2a40, 0, .86, 'cloth'); HOOD = mat('Hood', 0x16131a, 0, .95, 'cloth')
BONE = mat('Bone', 0xb2a587, 0, .6, 'leather'); DLEATH = mat('DarkLeather', 0x1f1712, 0, .58, 'leather'); SILVER = mat('Silver', 0x6e7682, .9, .34, 'brass')
DARK = mat('Socket', 0x050404, 0, .9, 'flat'); GLASS = mat('Vial', 0x0a1a10, 0, .1, 'flat')
_hh, _ht = J['head']; hcy = (_hh.y + _ht.y) / 2 + .005; hez = EYES['l'].z + .005; hneck = J['neck_01'][0].z
def slv(bn, t, xmin):
    c_, n_ = ax(bn, -3, t)[1]; return (c_, n_, xmin)
_n0 = J['neck_01'][0]
def neckhole(c):
    d2 = c.x ** 2 + (c.y - _n0.y) ** 2
    return not ((d2 < .064 ** 2 and c.z > _n0.z - .03) or (abs(c.x) < .03 and c.y < _n0.y - .02 and c.z > _n0.z - .1 + abs(c.x) * 1.6))
PRE = []; TABS = []
def wset(o, wf):
    for n in ('pelvis', 'spine_01', 'thigh_l', 'thigh_r', 'spine_02', 'spine_03', 'head', 'neck_01'): o.vertex_groups.new(name=n)
    for v in o.data.vertices:
        for n, w in wf(v.co).items():
            if w > 1e-4: o.vertex_groups[n].add([v.index], w, 'REPLACE')
def ss(a, b, x): t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t)

def skirt(m, z0=None, z1=.07, fl=.6, mx=.034, myf=.05, myb=.03, rag=.06, name='Skirt', slot='base', folds=9):
    z0 = pz + .05 if z0 is None else z0
    hv = [v.co for v in body.data.vertices if abs(v.co.z - (pz - .03)) < .025]
    rx0 = max(abs(p.x) for p in hv) + mx; ya, yb = min(p.y for p in hv) - myf, max(p.y for p in hv) + myb; yc = (ya + yb) / 2; ry0 = (yb - ya) / 2
    NR, NS = 40, 22; Vs = []; Fs = []
    for i in range(NS + 1):
        t = i / NS; z = z0 - t * (z0 - z1); rx = rx0 * (1 + fl * t ** .85); ry = ry0 * (1 + fl * 1.08 * t ** .85)
        for j in range(NR):
            a_ = 2 * math.pi * j / NR; fold = 1 + (.035 * math.sin(a_ * folds) + .02 * math.sin(a_ * 5 + 1)) * t
            Vs.append((math.cos(a_) * rx * fold, yc + math.sin(a_) * ry * fold, z - (random.uniform(0, rag) if i == NS else 0)))
    for i in range(NS):
        for j in range(NR): a = i * NR + j; b = i * NR + (j + 1) % NR; Fs.append((a, b, b + NR, a + NR))
    me = bpy.data.meshes.new('skirt'); me.from_pydata(Vs, [], Fs); sk = link(bpy.data.objects.new(name, me)); me.materials.append(m)
    so_ = sk.modifiers.new('so', 'SOLIDIFY'); so_.thickness = .005; so_.offset = 1; apply_mods(sk)
    for p_ in sk.data.polygons: p_.use_smooth = True
    L_ = max(1e-3, z0 - .07)
    def skw(c):
        t = max(0, min(1, (z0 - c.z) / L_)); pw = max(0, 1 - 1.15 * t ** .6); rest = 1 - pw; sl = ss(-.55, .55, c.x / max(.05, rx0 * (1 + fl * t)))
        return {'pelvis': pw, 'thigh_l': rest * sl, 'thigh_r': rest * (1 - sl)}
    wset(sk, skw); sk['slot'] = slot; PRE.append(sk); return sk
def hairtail(m, w=.13, L=.36, bend=.09, slot='base', y0=.095, z0=.0):
    o = cloth((0, hcy + y0, hez + z0), w, L, m, folds=7, depth=.006, flare=1.15, ragged=.05, seg=16, th=.006, bend=bend)
    top = max(v.co.z for v in o.data.vertices)
    def hw(c):
        k = max(0, min(1, (top - c.z) / L)); return {'head': max(0, 1 - k * 1.7), 'neck_01': min(1, k * 1.7) * (1 - k), 'spine_03': k * k}
    wset(o, hw); o['slot'] = slot; PRE.append(o); return o
def eyes(iris):
    for k in ('l', 'r'):
        e = EYES[k]; P(prim('uv_sphere', (e.x, e.y, e.z), (.0118, .0118, .0118), m=EYEW, segments=16, ring_count=10))
        P(prim('uv_sphere', (e.x, e.y - .0105, e.z), (.0058, .0025, .0058), m=iris, segments=12, ring_count=6))
def braid(m, L=.42, r=.022, n=16, slot='base', x0=0.):
    """sırtı izleyen örgü: üst üste binen elipsoid düğümler; baş → boyun → sırt ağırlıklı"""
    z0 = hez - .0; obs = []; bv = [v.co for v in body.data.vertices if abs(v.x - x0) < .045] if False else [v.co for v in body.data.vertices if abs(v.co.x - x0) < .045]
    for i in range(n):
        t = i / (n - 1); z = z0 - t * L; near = [p.y for p in bv if abs(p.z - z) < .015]
        y = (max(near) if near else hcy + .1) + r * (1 - .35 * t) + .004; rr = r * (1 - .45 * t)
        o = prim('uv_sphere', (x0 + (.006 if i % 2 else -.006), y, z), (rr, rr * .85, rr * 1.5), rot=(0, (.35 if i % 2 else -.35), 0), m=m, segments=12, ring_count=8); obs.append(o)
    o = prim('cone', (x0, y + .002, z - .03), (rr * .9, rr * .8, .03), rot=(math.pi, 0, 0), m=m, vertices=10); obs.append(o)
    sel(*obs, act=obs[0]); bpy.ops.object.join(); o = C.object; o.name = 'Braid'
    top = z0 + r
    def bw(c):
        k = max(0, min(1, (top - c.z) / (L + .05))); return {'head': max(0, 1 - k * 2.2), 'neck_01': max(0, min(1, k * 2.2)) * max(0, 1 - k * 1.6), 'spine_03': max(0, k * 1.6 - .35)}
    wset(o, bw); o['slot'] = slot; PRE.append(o); return o
# ======== DEMİR ARBALETÇİ ========
CAPE = []
TUN = mat('Tunic', 0x5c4a36, 0, .9, 'cloth'); TROU = mat('Trousers', 0x3a3026, 0, .88, 'cloth'); LEA = mat('Leather', 0x3a2818, 0, .55, 'leather')
IRON = mat('Iron', 0x5e6064, .85, .42, 'plate'); BRASS = mat('BrassA', 0x8a6a38, .9, .4, 'brass'); CHAIN = mat('ChainA', 0x55575c, .9, .55, 'chain')
HAIRM = mat('HairB', 0x3a2a1a, 0, .7, 'hair'); IRISA = mat('IrisA', 0x3a3a3a, 0, .2, 'flat'); WOOD = mat('Wood', 0x4a3220, 0, .7, 'leather')
SLOT = 'base'
P(plate(TORSO, .01, TUN, th=.004, sm=3, name='Tunic', keep=neckhole, cuts=[(V(0, 0, pz - .1), V(0, 0, 1)), slv('upperarm_l', .5, .18), slv('upperarm_r', .5, .18)]))
P(plate(['pelvis', 'thigh', 'calf'], .009, TROU, th=.003, sm=2, name='Trousers', cuts=[(V(0, 0, pz + .06), V(0, 0, -1))] + ax('calf_l', -3, .62)[1:] + ax('calf_r', -3, .62)[1:]))
P(plate(['pelvis', 'spine_01'], .021, LEA, th=.006, sm=6, name='Girdle', cuts=[(V(0, 0, pz + .03), V(0, 0, 1)), (V(0, 0, pz + .068), V(0, 0, -1))]))
eyes(IRISA)
P(plate(['head'], .004, HAIRM, th=.004, sm=3, name='HairC', keep=lambda c: c.z > hez + .015 - .45 * (c.y - hcy) - .045 * min(1, (abs(c.x) / .07) ** 2)))
P(plate(['head'], .005, HAIRM, th=.004, sm=3, name='Beard', keep=lambda c: c.y < hcy - .02 and c.z < hez - .07 and c.z > hez - .16 and not (abs(c.x) < .024 and c.z > hez - .1)))
SLOT = 'shoes'
for s_ in 'lr': P(boot(s_, m=.01, mt=LEA, name='Shoe'))
P(plate(['calf'], .013, LEA, th=.004, sm=3, name='ShoeTop', cuts=ax('calf_l', .55, 9)[:1]))
SLOT = 'helm'
# demir şapka (chapel de fer): kubbe + geniş kenar
hh_ = max(v.co.z for v in body.data.vertices); cz = hez + .045
bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=1, location=(0, hcy, cz)); dm = C.object; dm.scale = (.108, .12, .1); bpy.ops.object.transform_apply(scale=True)
bm = bmesh.new(); bm.from_mesh(dm.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < cz - .002], context='VERTS'); bm.to_mesh(dm.data); bm.free()
dm.data.materials.append(IRON); s_ = dm.modifiers.new('so', 'SOLIDIFY'); s_.thickness = .005; apply_mods(dm); bpy.ops.object.shade_smooth(); P(dm)
bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=1, depth=.006, location=(0, hcy, cz - .004)); br_ = C.object; br_.scale = (.17, .18, 1); bpy.ops.object.transform_apply(scale=True)
bm = bmesh.new(); bm.from_mesh(br_.data)
for v in bm.verts:
    rr = math.hypot(v.co.x, (v.co.y - hcy) / 1.06)
    if rr > .12: v.co.z -= (rr - .12) * .45
bm.to_mesh(br_.data); bm.free(); br_.data.materials.append(IRON); bpy.ops.object.shade_smooth(); P(br_)
bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=.04, major_segments=40, minor_segments=6, location=(0, hcy, cz + .002)); t_ = C.object; t_.scale = (.11, .122, .12); bpy.ops.object.transform_apply(scale=True); t_.data.materials.append(BRASS); bpy.ops.object.shade_smooth(); P(t_)
P(prim('cube', (0, hcy, cz + .06), (.006, .1, .042), m=IRON))
SLOT = 'armor'
bg = P(plate(['spine_01', 'spine_02', 'spine_03', 'clavicle'], .03, LEA, th=.008, sm=8, name='Brigandine', keep=lambda c: not (c.x ** 2 + (c.y - _n0.y) ** 2 < .072 ** 2 and c.z > _n0.z - .05), cuts=[(V(0, 0, pz + .02), V(0, 0, 1)), (V(.165, 0, 1.3), V(-1, 0, -.12)), (V(-.165, 0, 1.3), V(1, 0, -.12))]))
P(rim(bg, .005, LEA)); P(rivets(bg, BRASS, step=.035, r=.005, inset=.02)); P(rivets(bg, BRASS, step=.05, r=.005, inset=.05))
P(plate(['upperarm'], .016, CHAIN, th=.004, sm=2, name='MailSleeve', cuts=ax('upperarm_l', -3, .55)[1:] + ax('upperarm_r', -3, .55)[1:]))
g = P(plate(['neck_01', 'spine_03', 'clavicle'], .04, IRON, th=.007, sm=10, name='Gorget', cuts=[(V(0, 0, 1.45), V(0, -.2, 1)), (V(0, 0, 1.53), V(0, .1, -1)), (V(.13, 0, 0), V(-1, 0, 0)), (V(-.13, 0, 0), V(1, 0, 0))]))
P(rim(g, .004, BRASS))
for s, sg in (('l', 1), ('r', -1)):
    h, t = J['upperarm_' + s]; d = (t - h).normalized(); u = up_of('upperarm_' + s)
    pl = P(plate(['clavicle', 'upperarm', 'spine_03'], .05, IRON, th=.008, sm=12, name='Spaulder', cuts=[(h + d * -.08, d), (h + d * .1, -d), (h - u * .04, u), (V(sg * .11, 0, 0), V(sg, 0, 0))]))
    P(rim(pl, .005, BRASS))
# çapraz kayış: cıvata bandolyesi (sağ omuzdan sol kalçaya)
pts = [(-.16 + .32 * t, -.155 + .03 * math.sin(t * math.pi) * 0, 1.42 - .38 * t) for t in [i / 10 for i in range(11)]]
cr = bpy.data.curves.new('band', 'CURVE'); cr.dimensions = '3D'; cr.bevel_depth = .012; cr.bevel_resolution = 1; sp = cr.splines.new('POLY'); sp.points.add(len(pts) - 1)
bv_ = [v.co for v in body.data.vertices]
for i, (x, y, z) in enumerate(pts):
    near = [p.y for p in bv_ if abs(p.z - z) < .015 and abs(p.x - x) < .02]; y = (min(near) if near else -.15) - .042; sp.points[i].co = (x, y, z, 1)
ob = link(bpy.data.objects.new('Bandolier', cr)); sel(ob); bpy.ops.object.convert(target='MESH'); ob = C.object; ob.scale = (1, 1, .55); ob.data.materials.append(LEA); P(ob)
for i in range(2, 9):
    x, y, z = sp.points[i].co[:3] if False else pts[i]; near = [p.y for p in bv_ if abs(p.z - z) < .015 and abs(p.x - x) < .02]; y = (min(near) if near else -.15) - .05
    P(prim('cylinder', (x, y, z + .03), (.005, .005, .035), m=IRON, vertices=6)); P(prim('cone', (x, y, z + .07), (.007, .007, .01), m=IRON, vertices=6))
SLOT = 'gloves'
for s in 'lr':
    cf = P(plate(['lowerarm'], .02, IRON, th=.007, sm=6, name='Cuff', cuts=ax('lowerarm_' + s, .55, .95))); P(rim(cf, .004, BRASS))
P(plate(['hand'] + ['%s_0%d' % (f, i) for f in ('thumb', 'index', 'middle', 'ring', 'pinky') for i in (1, 2, 3)], .007, LEA, th=.004, sm=1, name='Glove'))
SLOT = 'boots'
for s in 'lr':
    P(boot(s, m=.016, mt=LEA, name='Boot'))
    kn = P(plate(['thigh', 'calf'], .036, IRON, th=.008, sm=12, name='Poleyn', keep=lambda c: c.y < J['calf_l'][0].y + .01, cuts=ax('thigh_' + s, .86, 3)[:1] + ax('calf_' + s, -3, .12)[1:])); P(rim(kn, .004, BRASS))
P(plate(['calf'], .022, LEA, th=.006, sm=4, name='BootTop', cuts=ax('calf_l', .3, 9)[:1]))
SLOT = 'belt'
P(plate(['pelvis', 'spine_01'], .045, LEA, th=.008, sm=8, name='Belt', cuts=[(V(0, 0, pz + .015), V(0, 0, 1)), (V(0, 0, pz + .052), V(0, 0, -1))]))
P(prim('cube', (0, -.18, pz + .033), (.024, .008, .018), m=BRASS))
P(prim('cone', (.13, -.1, pz - .04), (.022, .022, .07), rot=(.4, -.3, .9), m=WOOD, vertices=12))  # barut boynuzu
P(prim('cylinder', (.16, -.07, pz - .02), (.008, .008, .012), rot=(.4, -.3, .9), m=BRASS, vertices=8))
P(prim('cube', (-.13, -.12, pz - .03), (.035, .025, .045), rot=(0, 0, -.5), m=LEA))

print('parça', len(PARTS))

# ---------------- birleştir, ağırlık aktar ----------------
def tag(o, sl):
    a = o.data.attributes.get('slot') or o.data.attributes.new('slot', 'INT', 'FACE'); a.data.foreach_set('value', [SLOTS.index(sl)] * len(o.data.polygons))
for o in PARTS:
    if o.type == 'MESH': tag(o, o['slot'])
for o in TABS + CAPE: tag(o, 'armor')
for o in PRE: tag(o, o['slot'])
tag(body, 'base')
armor = [o for o in PARTS if o and o.type == 'MESH']
sel(*armor, act=armor[0]); bpy.ops.object.join(); ARMOR = C.object
for p_ in ARMOR.data.polygons: pass; ARMOR.name = 'Armor'
for p in ARMOR.data.polygons: p.use_smooth = True
# gövdenin örtülen kısımlarını sil (yalnız ağız-burun çevresi kalır: miğfer kapalı) → üçgen tasarrufu, z-çakışması yok
for g in body.vertex_groups: ARMOR.vertex_groups.new(name=g.name)
dt = ARMOR.modifiers.new('dt', 'DATA_TRANSFER'); dt.object = body
# ağırlık kaynağı: gövdenin silinmemiş tam kopyası
full = bpy.data.objects.new('BodyFull', None)
body2, ARM2, *_ = mh_build(name='Tmp', **MHP)
curl(ARM2, body2)
dt.object = body2; dt.use_vert_data = True; dt.data_types_verts = {'VGROUP_WEIGHTS'}; dt.vert_mapping = 'POLYINTERP_NEAREST'
dt.layers_vgroup_select_src = 'ALL'; dt.layers_vgroup_select_dst = 'NAME'
sel(ARMOR); bpy.ops.object.datalayout_transfer(modifier='dt'); bpy.ops.object.modifier_apply(modifier='dt')
bpy.data.objects.remove(body2); bpy.data.objects.remove(ARM2)
for o in PRE:  # kendi ağırlığıyla gelen parçalar (etek)
    for g in ARMOR.vertex_groups:
        if g.name not in o.vertex_groups: o.vertex_groups.new(name=g.name)
    sel(o, ARMOR, act=ARMOR); bpy.ops.object.join()
# pelerin: yalnız sırt kemiklerine bağlı (bacakla yırtılmasın)
for o in TABS:  # tabard leğene sabit: bacak açılınca gerilip arma bozulmasın
    for g in ARMOR.vertex_groups:
        if g.name not in o.vertex_groups: o.vertex_groups.new(name=g.name)
    o.vertex_groups['pelvis'].add([v.index for v in o.data.vertices], 1.0, 'REPLACE'); sel(o, ARMOR, act=ARMOR); bpy.ops.object.join()
for o in CAPE:
    for g in ARMOR.vertex_groups:
        if g.name not in o.vertex_groups: o.vertex_groups.new(name=g.name)
    n = len(o.data.vertices); top_z = max(v.co.z for v in o.data.vertices); bot_z = min(v.co.z for v in o.data.vertices)
    for v in o.data.vertices:
        k = (top_z - v.co.z) / max(1e-6, top_z - bot_z)
        o.vertex_groups['spine_03'].add([v.index], max(0, 1 - k * 1.6), 'REPLACE'); o.vertex_groups['spine_02'].add([v.index], min(1, k * 1.6) * (1 - k), 'REPLACE'); o.vertex_groups['pelvis'].add([v.index], k * k, 'REPLACE')
    sel(o, ARMOR, act=ARMOR); bpy.ops.object.join()
sel(body, ARMOR, act=ARMOR); bpy.ops.object.join()
HERO = ARMOR; HERO.name = 'AshKnight'
HERO.parent = ARM
if not any(m.type == 'ARMATURE' for m in HERO.modifiers): HERO.modifiers.new('arm', 'ARMATURE').object = ARM
hi_tris = sum(len(p.vertices) - 2 for p in HERO.data.polygons); print('yüksek üçgen', hi_tris)
def beauty(tag):
    S.frame_set(1); S.cycles.samples = 48; S.cycles.use_denoising = True; S.render.resolution_x = 900; S.render.resolution_y = 1200
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.03, .032, .04, 1)
    cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))); S.camera = cam; cam.data.lens = 55
    cam.location = (1.4, -3.4, 1.3); cam.rotation_euler = (Vector((0, 0, 1.0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    for loc, en, col, sz in (((2.4, -2.4, 3.0), 650, (1, .82, .62), 1.5), ((-2.4, 2.0, 2.6), 520, (.35, .8, .85), 1), ((-2.2, -2.8, 1.2), 90, (.6, .65, .8), 3)):
        l = link(bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA'))); l.data.energy = en; l.data.color = col; l.data.size = sz; l.location = loc
        l.rotation_euler = (Vector((0, 0, 1.1)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    bpy.ops.mesh.primitive_plane_add(size=10); fl = C.object; fm = bpy.data.materials.new('f'); fm.use_nodes = True; fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.05, .045, .04, 1); fl.data.materials.append(fm)
    S.render.filepath = os.path.join(OUT, 'arbalet_%s.png' % tag); bpy.ops.render.render(write_still=True)
    cam.location = (.55, -1.1, 1.62); cam.data.lens = 70; cam.rotation_euler = (Vector((0, 0, 1.52)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    S.render.resolution_x = 800; S.render.resolution_y = 800; S.render.filepath = os.path.join(OUT, 'arbalet_%s_yakin.png' % tag); bpy.ops.render.render(write_still=True)
    cam.location = (-1.6, 3.2, 1.35); cam.data.lens = 55; cam.rotation_euler = (Vector((0, 0, 1.0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    S.render.resolution_x = 900; S.render.resolution_y = 1200; S.render.filepath = os.path.join(OUT, 'arbalet_%s_arka.png' % tag); bpy.ops.render.render(write_still=True)
def split(o, ids, name):
    c = o.copy(); c.data = o.data.copy(); link(c); c.name = name
    bm = bmesh.new(); bm.from_mesh(c.data); lay = bm.faces.layers.int.get('slot')
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[lay] not in ids], context='FACES')
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(c.data); bm.free(); return c
if '--hi' in ARG:
    if '--naked' in ARG: n_ = split(HERO, {0, 1}, 'nk'); bpy.data.objects.remove(HERO); HERO = n_
    beauty('hi'); print('hi render ok'); sys.exit(0)

# ---------------- yüksekten düşüğe pişirme ----------------
while len(HERO.data.uv_layers): HERO.data.uv_layers.remove(HERO.data.uv_layers[0])
HERO.data.uv_layers.new(name='UV'); sel(HERO); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.002); bpy.ops.object.mode_set(mode='OBJECT')
LO = HERO.copy(); LO.data = HERO.data.copy(); link(LO); LO.name = 'AshKnight_lo'
sel(LO); d = LO.modifiers.new('dc', 'DECIMATE'); d.ratio = TRI / hi_tris; d.use_collapse_triangulate = True
bpy.ops.object.modifier_move_to_index(modifier='dc', index=0); bpy.ops.object.modifier_apply(modifier='dc')
lo_tris = sum(len(p.vertices) - 2 for p in LO.data.polygons); print('düşük üçgen', lo_tris, 'yuva', sorted(set(LO.data.attributes['slot'].data[i].value for i in range(len(LO.data.polygons)))))
sel(LO); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(rotate=True, margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
# pişirme sırasında poz: dinlenme (iskelet etkisiz)
for o in (HERO, LO):
    for m in o.modifiers:
        if m.type == 'ARMATURE': m.show_render = m.show_viewport = False
imgs = {k: bpy.data.images.new('arbalet_' + k, RES, RES, alpha=False) for k in ('col', 'nrm', 'rgh', 'emi')}
for k in ('nrm', 'rgh'): imgs[k].colorspace_settings.name = 'Non-Color'
# düşük ağ: tek pişirme malzemesi
LM = bpy.data.materials.new('KnightLo'); LM.use_nodes = True; tn = LM.node_tree.nodes.new('ShaderNodeTexImage'); tn.name = 'BAKE'; LM.node_tree.nodes.active = tn
LO.data.materials.clear(); LO.data.materials.append(LM)
for p in LO.data.polygons: p.material_index = 0
S.render.bake.use_selected_to_active = True; S.render.bake.cage_extrusion = .015; S.render.bake.max_ray_distance = .035; S.render.bake.margin = 6
S.render.bake.margin = 3
PAIRS = [(split(HERO, {0, 1}, 'HIb'), split(LO, {0, 1}, 'LOb')), (split(HERO, {2, 3, 4, 5, 6}, 'HIa'), split(LO, {2, 3, 4, 5, 6}, 'LOa'))]
def bake(kind, img, **kw):
    tn.image = img
    for i, (h_, l_) in enumerate(PAIRS):  # ayrı geçiş: zırh tabanın dokusuna (eldiven → el vb.) karışmasın
        sel(h_, l_, act=l_); bpy.ops.object.bake(type=kind, use_clear=(i == 0), **kw)
    print('pişti', kind, flush=True)
S.cycles.samples = 24; bake('DIFFUSE', imgs['col'], pass_filter={'COLOR'})
S.cycles.samples = 1; bake('NORMAL', imgs['nrm'], normal_space='TANGENT'); bake('ROUGHNESS', imgs['rgh'])
for m_ in [EYE] + [globals()[k] for k in ('STORM', 'GLOW2') if k in globals()]: m_.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 1
bake('EMIT', imgs['emi'])
metal_img = bpy.data.images.new('arbalet_met', RES, RES, alpha=False); metal_img.colorspace_settings.name = 'Non-Color'
for m in [x for x in HERO.data.materials if x]:  # geçici: metal değerini yayım olarak ver
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    for l in list(b.inputs['Emission Color'].links): nt.links.remove(l)
    b.inputs['Emission Color'].default_value = (m['metal'],) * 3 + (1,); b.inputs['Emission Strength'].default_value = 1
bake('EMIT', metal_img)
OS = int(ARG[ARG.index('--out') + 1]) if '--out' in ARG else 2048
def arr(im): return np.array(im.pixels[:], dtype=np.float32).reshape(-1, 4)
def put(im, a): im.pixels.foreach_set(a.ravel())
# oyun ışığı loş: renk açılır; metal azaltılır (karanlık ortam haritasında tam metal kapkara kalır)
c = arr(imgs['col']); mx_ = c[:, :3].max(1, keepdims=True); k_ = 1 + .55 * np.clip((.45 - mx_) / .3, 0, 1); c[:, :3] = np.clip(c[:, :3] * k_, 0, 1); put(imgs['col'], c)
orm = bpy.data.images.new('arbalet_orm', RES, RES, alpha=False); orm.colorspace_settings.name = 'Non-Color'
o_ = arr(metal_img); o_[:, 0] = 1; o_[:, 1] = arr(imgs['rgh'])[:, 0]; o_[:, 2] = arr(metal_img)[:, 0] * .6; put(orm, o_)
for k, im in (('col', imgs['col']), ('nrm', imgs['nrm']), ('emi', imgs['emi']), ('orm', orm)):
    im.filepath_raw = os.path.join(OUT, 'arbalet_%s.png' % k); im.file_format = 'PNG'; im.save()
    if OS != RES: im.scale(OS, OS)
nt = LM.node_tree; N = nt.nodes; L = nt.links; b = N['Principled BSDF']; N.remove(tn)
def tex(img):
    t = N.new('ShaderNodeTexImage'); t.image = img; return t
L.new(tex(imgs['col']).outputs['Color'], b.inputs['Base Color'])
nm = N.new('ShaderNodeNormalMap'); L.new(tex(imgs['nrm']).outputs['Color'], nm.inputs['Color']); L.new(nm.outputs['Normal'], b.inputs['Normal'])
sp_ = N.new('ShaderNodeSeparateColor'); L.new(tex(orm).outputs['Color'], sp_.inputs['Color']); L.new(sp_.outputs['Green'], b.inputs['Roughness']); L.new(sp_.outputs['Blue'], b.inputs['Metallic'])
L.new(tex(imgs['emi']).outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 1
for m in LO.modifiers:
    if m.type == 'ARMATURE': m.show_render = m.show_viewport = True
for h_, l_ in PAIRS: bpy.data.objects.remove(h_); bpy.data.objects.remove(l_)
bpy.data.objects.remove(HERO)
for i, n_ in enumerate(SLOTS):
    pc = split(LO, {i}, 'kg_' + n_)
    if not len(pc.data.polygons): bpy.data.objects.remove(pc); continue
    pc.data.attributes.remove(pc.data.attributes['slot'])
bpy.data.objects.remove(LO)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'arbalet.glb'), export_format='GLB', export_apply=True, export_animations=False, export_yup=True,
                          export_image_format='WEBP', export_image_quality=88, use_selection=False)
print('glb', os.path.getsize(os.path.join(OUT, 'arbalet.glb')) // 1024, 'KB, üçgen', lo_tris)
if '--render' in ARG:
    beauty('lo'); print('render ok')
