#!/usr/bin/env python3
"""Kül Şövalyesi ve Fırtına Cadısı beceri hareketleri (455), CC0 hareket kayıtlarından. Yalnız NumPy (+ node, açıcı).

Kaynak: Mesh2Motion insan animasyon kütüphanesi (github.com/Mesh2Motion/mesh2motion-app,
static/assets/human/animations; sanat varlıkları CC0, kod MIT). Ham GLB depoya ve oyuna girmez; yalnız
buradaki yeniden hedefleme sonucu olan üst gövde anahtarları 455'e gömülür. Her kaynak dosya sha256 ile kayıtlı.

Yöntem: kaynak karede omurga, boyun, baş, köprücük, kol, ön kol ve elin dünya dönüşü alınır. Kaynak dinlenme
duruşu her kemikte oyunun bağlama duruşuna doğrultuyla hizalanır; böylece oyundaki kemik kaynaktaki yönü tutar.
Sonuç leğene göre yerel dönüşlere çevrilir: leğen, bacaklar ve kök oyunun kendi hareketinde kalır.
Silah ve büyü oyunda iskeletin hand_l kemiğinde: kaynak sağ elle vuruyorsa sağ-sol aynalanır (15 Ara düzeltmesi;
eskiden ters yöne aynalanıyor, vuruş boş elde kalıyordu). Kalça eğimi omurgaya aktarılır, açılar doğal sınırda tutulur.

  python3 tools/mocap_beceri455.py --kaynak DIZIN            rapor
  python3 tools/mocap_beceri455.py --kaynak DIZIN --write    455'in veri bloğunu yeniden yazar
DIZIN: mesh2motion-human-cc0 klasörü (animations/*.glb; meshopt sıkıştırması tools/meshopt_ac.js ile açılır).
"""
import argparse, base64, hashlib, json, re, struct
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
MODULE = ROOT / 'src/js/x/455_mocap_beceri.js'
RIG = {'sovalye': ROOT / 'assets/hero/sovalye.glb', 'cadi': ROOT / 'assets/hero/cadi.glb'}
# Oyuna yazılan kemikler (sıra veri biçimidir; 455 aynı sırayı okur)
OUT = ['spine_01', 'spine_02', 'spine_03', 'neck_01', 'head', 'clavicle_r', 'upperarm_r', 'lowerarm_r', 'hand_r',
       'clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l']
PARENT = {'spine_01': 'pelvis', 'spine_02': 'spine_01', 'spine_03': 'spine_02', 'neck_01': 'spine_03', 'head': 'neck_01',
          'clavicle_r': 'spine_03', 'upperarm_r': 'clavicle_r', 'lowerarm_r': 'upperarm_r', 'hand_r': 'lowerarm_r',
          'clavicle_l': 'spine_03', 'upperarm_l': 'clavicle_l', 'lowerarm_l': 'upperarm_l', 'hand_l': 'lowerarm_l'}
CHILD = {'pelvis': 'spine_01', 'spine_01': 'spine_02', 'spine_02': 'spine_03', 'spine_03': 'neck_01', 'neck_01': 'head',
         'clavicle_r': 'upperarm_r', 'upperarm_r': 'lowerarm_r', 'lowerarm_r': 'hand_r', 'hand_r': 'middle_01_r',
         'clavicle_l': 'upperarm_l', 'upperarm_l': 'lowerarm_l', 'lowerarm_l': 'hand_l', 'hand_l': 'middle_01_l'}
BONES = ['pelvis']+OUT+['thigh_l', 'thigh_r']
TIPS = ['middle_01_r', 'middle_01_l']

# hareket: (kaynak dosya, oyundaki süre sn, harman ağırlığı)
CLIPS = {
    'kanli':  ('sword-regular-b', .62, .9),
    'alev':   ('sword-regular-c', .75, .9),
    'ezici':  ('two-handed-overhead-slam', .8, .85),
    'deprem': ('attack-ground-pound', 1.1, .8),
    'kalkan': ('shield-dash-rm', .5, .8),
    'nara':   ('chest-open', .85, .8),
    'demir':  ('sword-block', .7, .85),
    'kilic':  ('spear-throw', .62, .9),
    'zincir': ('one-hand-slash-combo', 1.0, .85),
    'yatay':  ('two-handed-horizontal-swing', .85, .85),
    'firlat': ('spell-simple-shoot', .5, .85),
    'patlama': ('two-hand-blast', .6, .85),
    'mizrak': ('spear-throw', .62, .85),
    'burst':  ('power-burst', 1.0, .8),
    'cagir':  ('spell-simple-enter', .7, .85),
    'asa':    ('staff-spin', .8, .8),
    'yuksel': ('levitate-entrance', .9, .8),
}
# Beceri kimliği → hareket. Listede olmayan beceri 441'in elle yazılmış hareketine düşer (leap, whirl, dash).
SKILL = {
    'sovalye': {'s_kanli': 'kanli', 's_ezici': 'ezici', 's_alev': 'alev', 's_kalkan': 'kalkan',
                's_deprem': 'deprem', 's_kiyamet': 'deprem', 's_nara': 'nara', 's_demir': 'demir', 's_kilic': 'kilic',
                's_yeryarigi': 'ezici', 's_totem': 'nara', 's_gok': 'yatay', 's_zincir': 'zincir'},
    'cadi': {'c_atestopu': 'firlat', 'c_buzmizrak': 'mizrak', 'c_zincir': 'patlama',
             'c_ejder': 'patlama', 'c_alevduvar': 'patlama', 'c_buzhalka': 'burst', 'c_sifir': 'burst',
             'c_goktasi': 'burst', 'c_kar': 'yuksel', 'c_yildirim': 'yuksel', 'c_atesyag': 'cagir',
             'c_yorunge': 'asa', 'c_buzkalkan': 'cagir', 'c_tesla': 'cagir'},
}
NEED = {c: sorted(set(m.values())) for c, m in SKILL.items()}
KEYS = 12
SHA = {}

# ---------- quaternion (x,y,z,w) ----------
def qmul(a, b):
    x1, y1, z1, w1 = a; x2, y2, z2, w2 = b
    return np.array([w1*x2+x1*w2+y1*z2-z1*y2, w1*y2-x1*z2+y1*w2+z1*x2, w1*z2+x1*y2-y1*x2+z1*w2, w1*w2-x1*x2-y1*y2-z1*z2])
def qinv(q): return np.array([-q[0], -q[1], -q[2], q[3]])
def qmat(q):
    x, y, z, w = q / np.linalg.norm(q)
    return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)],
                     [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
def mquat(m):
    t = np.trace(m)
    if t > 0:
        S = np.sqrt(t+1)*2; return np.array([(m[2,1]-m[1,2])/S, (m[0,2]-m[2,0])/S, (m[1,0]-m[0,1])/S, .25*S])
    i = int(np.argmax([m[0,0], m[1,1], m[2,2]])); j, k = (i+1) % 3, (i+2) % 3
    S = np.sqrt(1+m[i,i]-m[j,j]-m[k,k])*2; q = np.zeros(4)
    q[i] = .25*S; q[j] = (m[j,i]+m[i,j])/S; q[k] = (m[k,i]+m[i,k])/S; q[3] = (m[k,j]-m[j,k])/S
    return q
def slerp(a, b, t):
    d = a @ b
    if d < 0: b, d = -b, -d
    if d > .9995: q = a+(b-a)*t; return q/np.linalg.norm(q)
    th = np.arccos(d); return (np.sin((1-t)*th)*a+np.sin(t*th)*b)/np.sin(th)
def euler_yxz(p, y, r):  # three.js Euler 'YXZ' → quaternion
    h = lambda a, ax: np.array([*(np.sin(a/2)*np.eye(3)[ax]), np.cos(a/2)])
    return qmul(qmul(h(y, 1), h(p, 0)), h(r, 2))
def unit(v): return v/max(1e-12, np.linalg.norm(v))


# ---------- glTF ----------
def glb(path):
    d = Path(path).read_bytes(); L = struct.unpack_from('<I', d, 12)[0]
    doc = json.loads(d[20:20+L]); off = 20+L
    bl = struct.unpack_from('<I', d, off)[0]; return doc, d[off+8:off+8+bl]
def accessor(doc, bin_, i):
    a = doc['accessors'][i]; v = doc['bufferViews'][a['bufferView']]
    dt, norm = {5126: (np.float32, 1), 5122: (np.int16, 32767), 5120: (np.int8, 127), 5123: (np.uint16, 65535), 5121: (np.uint8, 255)}[a['componentType']]
    n = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}[a['type']]; sz = np.dtype(dt).itemsize
    st = v.get('byteStride', sz*n); o = v.get('byteOffset', 0)+a.get('byteOffset', 0)
    x = np.array([np.frombuffer(bin_, dt, n, o+st*k) for k in range(a['count'])], float)
    return np.maximum(x/norm, -1) if a.get('normalized') else x
def tree(doc):
    par = {}
    for i, n in enumerate(doc['nodes']):
        for c in n.get('children', []): par[c] = i
    return par
def local(n):
    T = np.array(n.get('translation', [0, 0, 0]), float); Q = np.array(n.get('rotation', [0, 0, 0, 1]), float)
    S = np.array(n.get('scale', [1, 1, 1]), float)
    if 'matrix' in n:
        M = np.array(n['matrix'], float).reshape(4, 4).T; T = M[:3, 3]; S = np.linalg.norm(M[:3, :3], axis=0); Q = mquat(M[:3, :3]/S)
    return T, Q, S


# ---------- kaynak klip ----------
def opened(path):
    """meshopt ile sıkıştırılmışsa tools/meshopt_ac.js ile geçici düz GLB'ye açar"""
    doc, bin_ = glb(path)
    if 'EXT_meshopt_compression' not in doc.get('extensionsRequired', []): return doc, bin_
    import subprocess, tempfile
    with tempfile.TemporaryDirectory() as d:
        o = Path(d)/'ac.glb'; subprocess.run(['node', str(ROOT/'tools/meshopt_ac.js'), str(path), str(o)], check=True)
        return glb(o)


class Clip:
    def __init__(s, path):
        s.doc, s.bin = opened(path); s.par = tree(s.doc)
        s.idx = {n.get('name'): i for i, n in enumerate(s.doc['nodes'])}
        a = s.doc['animations'][0]; s.name = a['name']; s.tr = {}; s.dur = 0
        for c in a['channels']:
            sm = a['samplers'][c['sampler']]; t = accessor(s.doc, s.bin, sm['input'])[:, 0]
            v = accessor(s.doc, s.bin, sm['output']); s.tr[(c['target']['node'], c['target']['path'])] = (t, v, sm.get('interpolation', 'LINEAR'))
            s.dur = max(s.dur, t[-1])
    def val(s, node, path, t, dflt):
        k = s.tr.get((node, path))
        if k is None: return dflt
        ts, vs, ip = k
        if t <= ts[0]: return vs[0]
        if t >= ts[-1]: return vs[-1]
        j = int(np.searchsorted(ts, t))-1; u = (t-ts[j])/(ts[j+1]-ts[j])
        if ip == 'STEP': return vs[j]
        return slerp(vs[j], vs[j+1], u) if path == 'rotation' else vs[j]+(vs[j+1]-vs[j])*u
    def pose(s, t, rest=False):
        """kemik adı → (dünya konumu, dünya dönüşü) — sahne kökünden; rest: iskeletin kendi dinlenme duruşu"""
        W = {}
        def go(i):
            if i in W: return W[i]
            T, Q, S = local(s.doc['nodes'][i])
            if not rest: T = s.val(i, 'translation', t, T); Q = s.val(i, 'rotation', t, Q); S = s.val(i, 'scale', t, S)
            M = np.eye(4); M[:3, :3] = qmat(Q)*S; M[:3, 3] = T
            W[i] = (go(s.par[i]) @ M) if i in s.par else M; return W[i]
        out = {}
        for b in BONES+TIPS:
            M = go(s.idx[b]); R3 = M[:3, :3]/np.linalg.norm(M[:3, :3], axis=0); out[b] = (M[:3, 3].copy(), mquat(R3))
        return out


def frame_of(P):
    L = P['thigh_l'][0]-P['thigh_r'][0]; L[1] = 0; L = unit(L); U = np.array([0., 1, 0]); return np.column_stack((L, U, np.cross(L, U)))
def arc(a, b):
    a, b = unit(a), unit(b); x = np.cross(a, b); s = np.linalg.norm(x); c = float(np.clip(a @ b, -1, 1))
    if s < 1e-9: return np.array([0, 0, 0, 1.]) if c > 0 else np.array([*unit(np.cross(a, [1, .3, .1])), 0.])
    ang = np.arctan2(s, c); return np.array([*(np.sin(ang/2)*x/s), np.cos(ang/2)])


class Rig:
    """oyun iskeletinin bağlama duruşu (bağlama matrislerinden, kafes uzayında)"""
    def __init__(s, path):
        doc, bin_ = glb(path); sk = doc['skins'][0]; ibm = accessor(doc, bin_, sk['inverseBindMatrices'])
        s.p, s.q = {}, {}
        for k, j in enumerate(sk['joints']):
            n = doc['nodes'][j]['name']
            if n not in BONES+TIPS: continue
            B = np.linalg.inv(ibm[k].reshape(4, 4).T); R3 = B[:3, :3]/np.linalg.norm(B[:3, :3], axis=0)
            s.p[n] = B[:3, 3]; s.q[n] = mquat(R3)
        assert all(b in s.p for b in BONES+TIPS), 'iskelette kemik eksik'
        s.F = frame_of({b: (s.p[b], None) for b in ('thigh_l', 'thigh_r')})


MIR = np.diag([-1., 1, 1])
def swap(b): return b[:-2]+{'_l': '_r', '_r': '_l'}[b[-2:]] if b[-2:] in ('_l', '_r') else b
def mirrored(P, H):
    """kaynak pozu karakterin orta düzlemine göre aynala (H: karakter ekseni)"""
    Mw = H @ MIR @ H.T; o = P['pelvis'][0]
    return {b: (o+Mw @ (P[swap(b)][0]-o), mquat(Mw @ qmat(P[swap(b)][1]) @ Mw)) for b in P}


class Retarget:
    """kaynak dünya dönüşü → oyun yerel dönüşü. Dinlenme duruşları kemik doğrultusuyla hizalanır."""
    def __init__(s, rig, rest, mirror):
        H = frame_of(rest); s.mir = mirror; s.H = H
        if mirror: rest = mirrored(rest, H)
        s.M = rig.F @ H.T   # kaynak dünya → oyun kafes uzayı
        s.O = {}
        for b in ['pelvis']+OUT:
            Sr = s.M @ qmat(rest[b][1]); c = CHILD.get(b)
            A = qmat(arc(s.M @ (rest[c][0]-rest[b][0]), rig.p[c]-rig.p[b])) if c else np.eye(3)
            s.O[b] = (A @ Sr).T @ qmat(rig.q[b])
    def local(s, P):
        if s.mir: P = mirrored(P, s.H)
        W = {b: s.M @ qmat(P[b][1]) @ s.O[b] for b in ['pelvis']+OUT}
        return {b: mquat(W[PARENT[b]].T @ W[b]) for b in OUT}


# ---------- düzgün duruş ve silah eli (588 ile ortak, 15 Ara) ----------
# Oyunda silah her iki sınıfta da iskeletin hand_l kemiğinde (170: rig.handR → GLB hand_l; karakter +z'ye bakar,
# +x anatomik sol). Kaynakta iş gören el bu kemiğe gelmeli: sağ el belirgin biçimde çok çalışıyorsa aynala.
def weapon_mirror(clip, t0, t1, n=24):
    ts = np.linspace(t0, t1, n); P = [clip.pose(t) for t in ts]
    def path(h):
        x = [frame_of(p).T @ (p[h][0]-p['pelvis'][0]) for p in P]
        return sum(np.linalg.norm(x[i]-x[i-1]) for i in range(1, n))
    l, r = path('hand_l'), path('hand_r')
    if max(l, r) < .05:
        p = P[n//2]; f = lambda h: (frame_of(p).T @ (p[h][0]-p['pelvis'][0])) @ np.array([0, 1, 1.])
        return f('hand_r') > f('hand_l')+.05
    return r > 1.15*l


def rot_axis(ax, a):
    c, s = np.cos(a), np.sin(a); x, y, z = ax
    return np.array([[c+x*x*(1-c), x*y*(1-c)-z*s, x*z*(1-c)+y*s], [y*x*(1-c)+z*s, c+y*y*(1-c), y*z*(1-c)-x*s],
                     [z*x*(1-c)-y*s, z*y*(1-c)+x*s, c+z*z*(1-c)]])


def rpow(R, t):
    """dönüşün t kesri (aynı eksen)"""
    q = mquat(R); q = q if q[3] >= 0 else -q; a = 2*np.arccos(min(1, q[3]))
    if a < 1e-9: return np.eye(3)
    return rot_axis(unit(q[:3]), a*t)


def cap(R, deg):
    """dönüş açısını en çok deg dereceye indir"""
    q = mquat(R); q = q if q[3] >= 0 else -q; a = 2*np.arccos(min(1, q[3])); m = np.radians(deg)
    return R if a <= m else rot_axis(unit(q[:3]), m)


# sınırlar (derece; karakter ekseni x sol, y yukarı, z ileri; eğim + öne)
LIM = dict(chest_pitch=(-8, 34), chest_roll=22, chest_yaw=50, head_pitch=(-22, 28), head_roll=20,
           clavicle=20, elbow=150, wrist=55)


def yxz(R):
    """karakter ekseninde YXZ açıları (sapma, eğim, yan yatma)"""
    pitch = np.arcsin(np.clip(-R[1, 2], -1, 1)); yaw = np.arctan2(R[0, 2], R[2, 2]); roll = np.arctan2(R[1, 0], R[1, 1])
    return yaw, pitch, roll


def from_yxz(y, p, r): return rot_axis([0, 1, 0], y) @ rot_axis([1, 0, 0], p) @ rot_axis([0, 0, 1], r)


class Upright(Retarget):
    """Retarget + üç düzeltme: (1) kaynağın kalça eğimi omurgaya aktarılır (oyunda leğen dik kalır; eskiden göğüs
    geriye kıvrılıyordu), (2) göğüs/baş/köprücük/dirsek/bilek açıları doğal sınırda tutulur, (3) dinlenmeye göre yerel."""
    def __init__(s, rig, rest, mirror):
        super().__init__(rig, rest, mirror); s.rig = rig
        s.R0 = {b: rig.F.T @ qmat(rig.q[b]) for b in ['pelvis']+OUT}     # bağlama dünya dönüşü, karakter ekseninde
    def local(s, P):
        if s.mir: P = mirrored(P, s.H)
        F = s.rig.F
        W = {b: F.T @ s.M @ qmat(P[b][1]) @ s.O[b] for b in ['pelvis']+OUT}
        # (1) leğenin yalnız yönü (sapma) kalsın
        f = (W['pelvis'] @ s.R0['pelvis'].T) @ np.array([0, 0, 1.]); yaw = np.arctan2(f[0], f[2])
        Y = rot_axis([0, 1, 0], yaw); Wp = Y @ s.R0['pelvis']
        def fix(R, chain, extra=()):
            """R: istenen düzeltme (dünya); zincire kesirle dağıt, altındakilere tam uygula"""
            k = len(chain)
            for i, b in enumerate(chain): W[b] = rpow(R, (i+1)/k) @ W[b]
            for b in extra: W[b] = R @ W[b]
        # (2a) göğüs: yöne göre eğim / yan / dönme sınırı
        C = Y.T @ W['spine_03'] @ s.R0['spine_03'].T
        y_, p_, r_ = yxz(C); L = LIM
        y2 = np.clip(y_, *np.radians([-L['chest_yaw'], L['chest_yaw']]))
        p2 = np.clip(p_, *np.radians(L['chest_pitch'])); r2 = np.clip(r_, *np.radians([-L['chest_roll'], L['chest_roll']]))
        if (y2, p2, r2) != (y_, p_, r_):
            D = Y @ from_yxz(y2, p2, r2) @ C.T @ Y.T
            fix(D, ['spine_01', 'spine_02', 'spine_03'], ['neck_01', 'head', 'clavicle_r', 'upperarm_r', 'lowerarm_r', 'hand_r',
                                                         'clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l'])
        # (2b) baş: ufka yakın bakış
        Hh = Y.T @ W['head'] @ s.R0['head'].T; y_, p_, r_ = yxz(Hh)
        p2 = np.clip(p_, *np.radians(L['head_pitch'])); r2 = np.clip(r_, *np.radians([-L['head_roll'], L['head_roll']]))
        if (p2, r2) != (p_, r_):
            fix(Y @ from_yxz(y_, p2, r2) @ Hh.T @ Y.T, ['neck_01', 'head'])
        out = {}
        par = lambda b: Wp if PARENT[b] == 'pelvis' else W[PARENT[b]]
        for b in OUT:
            Lb = par(b).T @ W[b]
            rest = s.R0[PARENT[b]].T @ s.R0[b]
            lim = L['clavicle'] if b.startswith('clavicle') else L['wrist'] if b.startswith('hand') else None
            if lim is not None:
                Lb = rest @ cap(rest.T @ Lb, lim); W[b] = par(b) @ Lb
            if b.startswith('lowerarm'):
                # dirsek: kol ile ön kol arasındaki açı en çok LIM['elbow']
                c = CHILD[b]; ua = W[PARENT[b]] @ s.R0[PARENT[b]].T @ (F.T @ (s.rig.p[b]-s.rig.p[PARENT[b]]))
                fa = W[b] @ s.R0[b].T @ (F.T @ (s.rig.p[c]-s.rig.p[b]))
                ang = np.degrees(np.arccos(np.clip(unit(ua) @ unit(fa), -1, 1)))
                if ang > L['elbow']:
                    t = (ang-L['elbow'])/ang; Lb = rest @ rpow(rest.T @ Lb, 1-t)
                    W[b] = par(b) @ Lb
            out[b] = mquat(Lb)   # yerel dönüş eksen seçiminden bağımsız
        return out


def window(clip, n=60):
    """hareketin etkin penceresi: kol ve göğüs açısal hızı tepe değerinin %10'unun üstü"""
    ts = np.linspace(0, clip.dur, n); P = [clip.pose(t) for t in ts]; e = np.zeros(n)
    for b in ('spine_03', 'upperarm_r', 'lowerarm_r', 'upperarm_l', 'lowerarm_l'):
        for i in range(1, n):
            d = qmul(P[i][b][1], qinv(P[i-1][b][1])); e[i] += 2*np.arccos(min(1, abs(d[3])))
    if e.max() < 1e-3: return 0., clip.dur
    on = np.where(e > .1*e.max())[0]
    a, b = max(0, on[0]-2), min(n-1, on[-1]+2)
    return float(ts[a]), float(ts[b])


def dominant(clip, t0, t1, n=24):
    """penceredeki el yolu (leğene göre): sol el belirgin biçimde daha çok iş görüyorsa True (aynala)"""
    ts = np.linspace(t0, t1, n); P = [clip.pose(t) for t in ts]
    def path(h):
        x = [frame_of(p).T @ (p[h][0]-p['pelvis'][0]) for p in P]
        return sum(np.linalg.norm(x[i]-x[i-1]) for i in range(1, n))
    l, r = path('hand_l'), path('hand_r')
    if max(l, r) < .05:  # duran poz: yüksekte ve önde olan el iş görüyor
        p = P[n//2]; f = lambda h: (frame_of(p).T @ (p[h][0]-p['pelvis'][0])) @ np.array([0, 1, 1.])
        return f('hand_l') > f('hand_r')+.05
    return l > 1.15*r


def build(src):
    rigs = {c: Rig(p) for c, p in RIG.items()}
    out, report = {c: {} for c in rigs}, []
    for c, rig in rigs.items():
        for k in NEED[c]:
            f, dur, wt = CLIPS[k]; path = Path(src)/'animations'/(f+'.glb')
            SHA[f] = hashlib.sha256(path.read_bytes()).hexdigest()
            clip = Clip(path); t0, t1 = window(clip); mir = weapon_mirror(clip, t0, t1)
            R = Upright(rig, clip.pose(0, rest=True), mir)
            keys = [R.local(clip.pose(t0+(t1-t0)*i/(KEYS-1))) for i in range(KEYS)]
            q = np.array([[keys[i][b] for b in OUT] for i in range(KEYS)])          # KEYS×13×4
            for b in range(len(OUT)):                                                 # komşu anahtarlar aynı yarıkürede
                for i in range(1, KEYS):
                    if q[i, b] @ q[i-1, b] < 0: q[i, b] *= -1
            # oyundaki bağlamaya göre en büyük sapma (derece), rapor için
            dev = max(2*np.degrees(np.arccos(min(1, abs(q[i, j] @ unit(qmul(qinv(rig.q[PARENT[OUT[j]]]), rig.q[OUT[j]]))))))
                      for i in range(KEYS) for j in range(len(OUT)))
            out[c][k] = dict(dur=dur, w=wt, q=q)
            report.append(f'{c:8} {k:8} {f:28} {"ayna" if mir else "    "} kaynak {clip.dur:.2f}s pencere {t0:.2f}-{t1:.2f} '
                          f'oyunda {dur}s  en büyük kemik sapması {dev:.0f}°')
    return out, report


def pack(q):
    a = np.clip(np.round(q.reshape(-1)*32767), -32767, 32767).astype('<i2')
    return base64.b64encode(a.tobytes()).decode()


def js(rows):
    L = ['// <455-veri> tools/mocap_beceri455.py --write ile üretildi; elle düzenleme',
         'const MOCAP455_DATA={keys:%d,bones:%s,' % (KEYS, json.dumps(OUT, separators=(',', ':')))]
    for c, d in rows.items():
        L.append(f' {c}:{{')
        for k, r in d.items():
            L.append(f'  {k}:{{dur:{r["dur"]},w:{r["w"]},src:"{CLIPS[k][0]}",q:"{pack(r["q"])}"}},')
        L.append(' },')
    L.append('};')
    L.append('const MOCAP455_SKILL=' + json.dumps(SKILL, separators=(',', ':')) + ';')
    L.append('// kaynak sha256 (ilk 16): ' + json.dumps({k: v[:16] for k, v in sorted(SHA.items())}, separators=(',', ':')))
    L.append('// </455-veri>')
    return '\n'.join(L)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--kaynak', required=True); ap.add_argument('--write', action='store_true')
    a = ap.parse_args(); rows, rep = build(a.kaynak)
    print('\n'.join(rep))
    if a.write:
        t = MODULE.read_text(encoding='utf-8'); blk = js(rows)
        t2 = re.sub(r'// <455-veri>.*?// </455-veri>', lambda m: blk, t, flags=re.S)
        assert '// <455-veri>' in t, 'veri bloğu bulunamadı'
        MODULE.write_text(t2, encoding='utf-8'); print('yazıldı', MODULE.relative_to(ROOT), len(blk)//1024, 'KB')


if __name__ == '__main__': main()
