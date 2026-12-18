#!/usr/bin/env python3
"""588 · Kül Şövalyesi ve Fırtına Cadısı için 100'er hareket kaydı (70 dövüş, 30 diğer). Yalnız NumPy (+ node, açıcı).

Kaynaklar (yalnız ticari oyunda kullanımı açıkça serbest olanlar):
  CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu): "This data is free for use in research and commercial
    projects worldwide." BVH dönüşümü B. Hahne (cgspeed), github.com/meshula/cmu-mocap aynası. Gerçek optik mocap.
  Mesh2Motion insan animasyon kütüphanesi (github.com/Mesh2Motion/mesh2motion-app), sanat varlıkları CC0.
Ham kayıt depoya ve oyuna girmez. Her klip 455'in yöntemiyle oyunun kendi iskeletine (sovalye.glb, cadi.glb) yeniden
hedeflenir: omurga, boyun, baş, köprücük, kol, ön kol, el. Leğen, bacak, kök, hasar, yön ve hız oyunun kendi hareketinde.

  python3 tools/mocap_yuz588.py tara --cmu DIZIN [--m2m DIZIN] [--dosya 02_07]   kayıtları vuruşlara böler, rapor
  python3 tools/mocap_yuz588.py yaz  --cmu DIZIN --m2m DIZIN                       assets/hareket/mocap588.bin + 588 dizini
DIZIN: --cmu *.bvh klasörü; --m2m mesh2motion-app/static/assets/human (animations/*.glb).
"""
import argparse, hashlib, json, re, sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import mocap_beceri455 as M  # noqa: E402  (aynı yeniden hedefleme: Rig, Retarget, Clip, quaternion)

ROOT = Path(__file__).resolve().parents[1]
MODULE = ROOT / 'src/js/x/588_mocap_yuz.js'
BIN = ROOT / 'assets/hareket/mocap588.bin'
OUT, BONES, TIPS = M.OUT, M.BONES, M.TIPS
HZ = 15            # oyunda anahtar sıklığı (sn başına); kısa vuruşlar en az 12 anahtar
KMIN, KMAX = 12, 48

# ---------------- CMU BVH ----------------
CMU_MAP = {'pelvis': 'Hips', 'spine_01': 'LowerBack', 'spine_02': 'Spine', 'spine_03': 'Spine1', 'neck_01': 'Neck',
           'head': 'Head', 'clavicle_r': 'RightShoulder', 'upperarm_r': 'RightArm', 'lowerarm_r': 'RightForeArm',
           'hand_r': 'RightHand', 'middle_01_r': 'RightFingerBase', 'clavicle_l': 'LeftShoulder', 'upperarm_l': 'LeftArm',
           'lowerarm_l': 'LeftForeArm', 'hand_l': 'LeftHand', 'middle_01_l': 'LeftFingerBase',
           'thigh_l': 'LeftUpLeg', 'thigh_r': 'RightUpLeg'}


def _rx(a):
    c, s = np.cos(a), np.sin(a); o, z = np.ones_like(a), np.zeros_like(a)
    return np.stack([np.stack([o, z, z], -1), np.stack([z, c, -s], -1), np.stack([z, s, c], -1)], -2)
def _ry(a):
    c, s = np.cos(a), np.sin(a); o, z = np.ones_like(a), np.zeros_like(a)
    return np.stack([np.stack([c, z, s], -1), np.stack([z, o, z], -1), np.stack([-s, z, c], -1)], -2)
def _rz(a):
    c, s = np.cos(a), np.sin(a); o, z = np.ones_like(a), np.zeros_like(a)
    return np.stack([np.stack([c, -s, z], -1), np.stack([s, c, z], -1), np.stack([z, z, o], -1)], -2)
ROT = {'X': _rx, 'Y': _ry, 'Z': _rz}


class Bvh:
    """CMU (Hahne) BVH: 0. kare T duruşu (dinlenme), hareket 1. kareden başlar. Birim: boy 1,7 m'ye ölçeklenir."""
    def __init__(s, path):
        raw = Path(path).read_bytes(); s.sha = hashlib.sha256(raw).hexdigest(); s.name = Path(path).stem
        head, mot = raw.decode('latin1').split('MOTION')
        joints, stack, cnt, cur = [], [], 0, None
        for ln in head.splitlines():
            t = ln.split()
            if not t: continue
            if t[0] in ('ROOT', 'JOINT'): cur = t[1]
            elif t[0] == 'End': cur = joints[stack[-1]]['n'] + '_End'
            elif t[0] == '{':
                joints.append({'n': cur, 'p': stack[-1] if stack else -1, 'o': np.zeros(3), 'ch': [], 'c0': cnt}); stack.append(len(joints)-1)
            elif t[0] == '}': stack.pop()
            elif t[0] == 'OFFSET': joints[stack[-1]]['o'] = np.array(t[1:4], float)
            elif t[0] == 'CHANNELS':
                j = joints[stack[-1]]; j['ch'] = t[2:]; j['c0'] = cnt; cnt += int(t[1])
        L = [l for l in mot.splitlines() if l.strip()]
        s.dt = float(L[1].split()[-1]); data = np.array([l.split() for l in L[2:]], float)
        n = len(data); s.n = n
        W, P = {}, {}
        for k, j in enumerate(joints):
            R = np.repeat(np.eye(3)[None], n, 0); T = np.repeat(j['o'][None], n, 0)
            for i, c in enumerate(j['ch']):
                col = data[:, j['c0']+i]
                if c.endswith('position'): T = T.copy(); T[:, 'XYZ'.index(c[0])] += col
                else: R = R @ ROT[c[0]](np.radians(col))
            if j['p'] < 0: W[k], P[k] = R, T
            else:
                pw, pp = W[j['p']], P[j['p']]
                W[k] = pw @ R; P[k] = pp + np.einsum('nij,nj->ni', pw, T)
        idx = {j['n']: k for k, j in enumerate(joints)}
        s.rot = {b: W[idx[CMU_MAP[b]]] for b in BONES+TIPS}; s.pos = {b: P[idx[CMU_MAP[b]]] for b in BONES+TIPS}
        # LowerBack leğenle aynı noktada: konumu leğen ile Spine'ın ortasına alınır (yalnız doğrultu hizası için).
        s.pos['spine_01'] = .5*(s.pos['pelvis']+s.pos['spine_02'])
        # Neck ve FingerBase de sıfır uzunlukta: doğrultu hizası için Neck1 ve HandIndex1 konumu kullanılır (dönüş aynı eklemin)
        s.pos['neck_01'] = P[idx['Neck1']]
        s.pos['middle_01_r'] = P[idx['RightHandIndex1']]; s.pos['middle_01_l'] = P[idx['LeftHandIndex1']]
        ys = np.concatenate([P[k][0:1, 1] for k in range(len(joints))])
        s.scale = 1.7/max(1e-6, ys.max()-ys.min())
        s.fps = 1/s.dt; s.dur = (n-2)*s.dt   # 0. kare T duruşu
    def frame(s, t):
        return int(np.clip(round(1+t*s.fps), 1, s.n-1))
    def pose(s, t, rest=False):
        f = 0 if rest else s.frame(t)
        return {b: (s.pos[b][f]*s.scale, M.mquat(s.rot[b][f])) for b in BONES+TIPS}
    def poses(s, t0, t1, n):
        return [s.pose(t) for t in np.linspace(t0, t1, n)]


# ---------------- Mesh2Motion (CC0) ----------------
class Glb(M.Clip):
    def __init__(s, path):
        super().__init__(path); s.sha = hashlib.sha256(Path(path).read_bytes()).hexdigest(); s.name = Path(path).stem


# ---------------- bölme ----------------
def energy(clip, t0, t1, hz=30):
    n = max(3, int((t1-t0)*hz)); ts = np.linspace(t0, t1, n); P = [clip.pose(t) for t in ts]; e = np.zeros(n)
    for b in ('spine_03', 'upperarm_r', 'lowerarm_r', 'hand_r', 'upperarm_l', 'lowerarm_l', 'hand_l'):
        for i in range(1, n):
            d = M.qmul(P[i][b][1], M.qinv(P[i-1][b][1])); e[i] += 2*np.arccos(min(1, abs(d[3])))
    e *= hz
    k = np.ones(5)/5; return ts, np.convolve(e, k, 'same'), P


def segments(clip, pre=.35, post=.45, gap=.55, rel=.35):
    """vuruş tepeleri: kol/göğüs açısal hızı yerel en büyük ve tepe değerinin rel katının üstü"""
    ts, e, _ = energy(clip, 0, clip.dur)
    pk = [i for i in range(2, len(e)-2) if e[i] >= e[i-1] and e[i] > e[i+1] and e[i] > rel*e.max()]
    out = []
    for i in sorted(pk, key=lambda i: -e[i]):
        t = ts[i]
        if any(abs(t-o) < gap for o, *_ in out): continue
        a, b = max(0, t-pre), min(clip.dur, t+post)
        out.append((t, a, b, e[i]))
    return sorted(out)


def feat(clip, t0, t1, n=12):
    """benzerlik için: iki el ve başın leğene göre yolu (karakter ekseninde, metre)"""
    v = []
    for p in [clip.pose(t) for t in np.linspace(t0, t1, n)]:
        F = M.frame_of(p)
        for h in ('hand_r', 'hand_l', 'head'): v.append(F.T @ (p[h][0]-p['pelvis'][0]))
    return np.array(v)


def fark(a, b):
    """1'in altı neredeyse aynı hareket: kare kare ortalama yer farkı (0,16 m = 1) ya da biçim farkı (ortalaması çıkarılmış)"""
    rms = np.sqrt(((a-b)**2).sum(1).mean())
    va, vb = a-a.mean(0), b-b.mean(0)
    return max(rms/.16, np.linalg.norm(va-vb)/max(1e-6, np.linalg.norm(va)))/.35


# ---------------- yeniden hedefleme ----------------
def bake(rig, clip, t0, t1, mirror=None):
    if mirror is None: mirror = M.weapon_mirror(clip, t0, t1)   # iş gören el → silahın durduğu hand_l
    R = M.Upright(rig, clip.pose(0, rest=True), mirror)          # kalça eğimi omurgaya, açılar doğal sınırda
    n = int(np.clip(round((t1-t0)*HZ)+1, KMIN, KMAX))
    keys = [R.local(clip.pose(t0+(t1-t0)*i/(n-1))) for i in range(n)]
    q = np.array([[keys[i][b] for b in OUT] for i in range(n)])
    assert np.isfinite(q).all(), f'{clip.name}: geçersiz dönüş'
    for b in range(len(OUT)):
        if q[0, b, 3] < 0: q[0, b] *= -1
        for i in range(1, n):
            if q[i, b] @ q[i-1, b] < 0: q[i, b] *= -1
    return q, mirror


def cmd_tara(a):
    files = sorted(Path(a.cmu).glob('*.bvh')) if a.cmu else []
    if a.dosya: files = [f for f in files if f.stem in a.dosya.split(',')]
    for f in files:
        c = Bvh(f); seg = segments(c)
        print(f'{f.stem:7} {c.dur:5.1f}s {len(seg):2} vuruş: ' + ' '.join(f'{t:.1f}' for t, *_ in seg))


# ---------------- seçki ----------------
SEL = ROOT/'tools/mocap_yuz588.json'


def resolve(src, rec, cache):
    """rec: {k: cmu|m2m, f: dosya, t: [t0,t1] | s: vuruş sırası, m: ayna}"""
    key = (rec['k'], rec['f'])
    if key not in cache:
        if rec['k'] == 'cmu': cache[key] = Bvh(Path(src['cmu'])/(rec['f']+'.bvh'))
        else: cache[key] = Glb(Path(src['m2m'])/'animations'/(rec['f']+'.glb'))
    c = cache[key]
    if 't' in rec: t0, t1 = rec['t']
    elif 's' in rec:
        seg = segments(c, **rec.get('seg', {})); _, t0, t1, _ = seg[rec['s'] % len(seg)]
    else: t0, t1 = M.window(c)
    return c, max(0, t0), min(c.dur, t1)


def cmd_yaz(a):
    sel = json.loads(SEL.read_text(encoding='utf-8'))
    rigs = {c: M.Rig(p) for c, p in M.RIG.items()}
    src = {'cmu': a.cmu, 'm2m': a.m2m}; cache = {}
    blob = bytearray(); index = {c: [] for c in rigs}; shas = {}; rep = []
    for cls, rows in sel['siniflar'].items():
        rig = rigs[cls]; feats = []
        for r in rows:
            c, t0, t1 = resolve(src, r, cache); q, mir = bake(rig, c, t0, t1, r.get('m'))
            fv = feat(c, t0, t1)
            near = min((fark(fv, g) for g, _ in feats), default=9)
            feats.append((fv, r['id']))
            off = len(blob); a16 = np.clip(np.round(q.reshape(-1)*32767), -32767, 32767).astype('<i2'); blob += a16.tobytes()
            index[cls].append([r['id'], r['y'], r.get('d', round(t1-t0, 2)), r.get('w', .85), len(q), off//2, r['k'][0]+':'+r['f']])
            shas[r['k']+':'+r['f']] = c.sha[:16]
            rep.append(f"{cls:7} {r['id']:16} {r['y']:14} {r['k']:6} {r['f']:28} {t0:6.2f}-{t1:6.2f} {'ayna' if mir else '    '} "
                       f"{len(q):2} anahtar  en yakın komşu farkı {near:.2f}")
    return blob, index, shas, rep


def js(index, shas, nbytes, sha):
    L = ['// <588-veri> tools/mocap_yuz588.py yaz ile üretildi; elle düzenleme',
         '// sütunlar: kimlik, yuva, oyundaki süre (sn), harman ağırlığı, anahtar sayısı, int16 ofseti, kaynak (c: CMU, m: Mesh2Motion)',
         'const MOCAP588_BIN={url:"assets/hareket/mocap588.bin",v:"%s",bytes:%d};' % (sha[:10], nbytes),
         'const MOCAP588_IDX=' + json.dumps(index, ensure_ascii=False, separators=(',', ':')) + ';',
         '// kaynak sha256 (ilk 16): ' + json.dumps(shas, separators=(',', ':')),
         '// </588-veri>']
    return '\n'.join(L)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('komut', choices=['tara', 'yaz', 'rapor'])
    ap.add_argument('--cmu'); ap.add_argument('--m2m'); ap.add_argument('--dosya')
    a = ap.parse_args()
    if a.komut == 'tara': return cmd_tara(a)
    blob, index, shas, rep = cmd_yaz(a)
    print('\n'.join(rep))
    for c, v in index.items(): print(c, len(v), 'klip')
    if a.komut == 'yaz':
        BIN.write_bytes(bytes(blob)); sha = hashlib.sha256(bytes(blob)).hexdigest()
        t = MODULE.read_text(encoding='utf-8'); blk = js(index, shas, len(blob), sha)
        assert '// <588-veri>' in t, 'veri bloğu bulunamadı'
        MODULE.write_text(re.sub(r'// <588-veri>.*?// </588-veri>', lambda m: blk, t, flags=re.S), encoding='utf-8')
        print('yazıldı', BIN.relative_to(ROOT), len(blob)//1024, 'KB')


if __name__ == '__main__': main()
