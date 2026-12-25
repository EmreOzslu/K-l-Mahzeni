"""Açılış oyuncularının hareket paketi: talim416'daki ACCAD yakalamalarından (CC BY 3.0) kesilir, dikişsiz döngüye çevrilir.
python3 hareket.py KISI.glb CIKTI.json · adım hızı ayak temasından ölçülür; oyun yürüme hızını buna bağlar (ayak kaymaz)."""
import json, struct, base64, sys, numpy as np
D = __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), '../../../assets/hareket/talim416/')
idx = json.load(open(D + 'index.json'))['items']; PK = {}
def al(i):
    p = [x for x in idx if x['id'] == i][0]['pack']; PK.setdefault(p, json.load(open(D + p))); it = [x for x in PK[p]['items'] if x['id'] == i][0]; c = it['clip']; R = {}
    for b, w, s in c['t']:
        a = np.frombuffer(base64.b64decode(s), '<i2').reshape(c['n'], w).astype('f8'); R[(it['kemik'][b], w)] = a / 32767 if w == 4 else a
    return c['n'], c['sn'], R
g = open(sys.argv[1], 'rb').read(); n = struct.unpack('<I', g[12:16])[0]; J = json.loads(g[20:20 + n]); N = J['nodes']; NM = {x['name']: i for i, x in enumerate(N)}; UST = {c: i for i, x in enumerate(N) for c in x.get('children', [])}
def qm(a, b): x, y, z, w = np.moveaxis(a, -1, 0); X, Y, Z, W = np.moveaxis(b, -1, 0); return np.stack([w * X + x * W + y * Z - z * Y, w * Y - x * Z + y * W + z * X, w * Z + x * Y - y * X + z * W, w * W - x * X - y * Y - z * Z], -1)
def qr(q, v): u = q[..., :3]; t = 2 * np.cross(u, v); return v + q[..., 3:] * t + np.cross(u, t)
def fk(R, k, name):
    zin = []; i = NM[name]
    while i is not None: zin.append(i); i = UST.get(i)
    Q = np.array([0, 0, 0, 1.]); P = np.zeros(3)
    for i in zin[::-1]:
        x = N[i]; t = np.array(x.get('translation', [0, 0, 0.])); q = np.array(x.get('rotation', [0, 0, 0, 1.])); nm = x['name']
        if (nm, 4) in R: q = R[(nm, 4)][k]; q = q / np.linalg.norm(q)
        if (nm, 3) in R: t = R[(nm, 3)][k] * OL
        P = P + qr(Q, t); Q = qm(Q, q)
    return P, Q
OL = 1.
if '--bak' in sys.argv:
    for i in ('accad419_b1', 'accad419_b2', 'accad419_b9', 'accad419_b16', 'accad419_b20', 'accad419_a4', 'walk', 'idle'):
        n, sn, R = al(i); print(i, n, sn, {k: (v[0].round(1).tolist(), v[-1].round(1).tolist()) for k, v in R.items() if k[1] == 3 or k[0] == 'Root'})
        for k in np.linspace(0, n - 1, 14).astype(int): print('  ', k, *[fk({a: b for a, b in R.items() if a[1] == 4}, k, j)[0].round(2).tolist() for j in ('pelvis', 'foot_l', 'foot_r', 'hand_l')])
    print({x: N[NM[x]].get('translation') for x in ('Root', 'pelvis')}, {x: N[NM[x]].get('rotation') for x in ('Root', 'pelvis')}); sys.exit()
KEM = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head', 'clavicle_l', 'clavicle_r', 'upperarm_l', 'lowerarm_l', 'hand_l', 'upperarm_r', 'lowerarm_r', 'hand_r', 'thigh_l', 'calf_l', 'foot_l', 'ball_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_r']
OL = 1 / 12000
def duzelt(R):
    """yakalamalarda leğen kemiğinin dinlenme eğimi (69°) düşmüş: leğene geri ver, omurga ve uyluklardan geri al"""
    R = dict(R); r = np.array(N[NM['pelvis']]['rotation']); m = R[('pelvis', 4)]; R[('pelvis', 4)] = t = qm(m, np.broadcast_to(r, m.shape)); g = qm(t * [-1, -1, -1, 1], m)
    for b in ('spine_01', 'thigh_l', 'thigh_r'): R[(b, 4)] = qm(g, R[(b, 4)])
    return R
def poz(R): return np.stack([R[(b, 4)] / np.linalg.norm(R[(b, 4)], axis=1, keepdims=True) for b in KEM], 1), R[('pelvis', 3)] / 12000
def isaret(Q):
    Q = Q.copy()
    for k in range(1, len(Q)): s = np.sign((Q[k] * Q[k - 1]).sum(-1, keepdims=True)); s[s == 0] = 1; Q[k] *= s
    return Q
def slerp(a, b, t):
    d = (a * b).sum(-1, keepdims=True); b = np.where(d < 0, -b, b); q = a * (1 - t) + b * t; return q / np.linalg.norm(q, axis=-1, keepdims=True)
OUT = {}
def yaz(ad, Q, P, sn, dongu, **ek):
    Q = isaret(Q); OUT[ad] = {'sn': round(sn, 4), 'n': len(Q), 'd': int(dongu), 'q': base64.b64encode(np.clip(np.round(Q * 32767), -32767, 32767).astype('<i2').tobytes()).decode(), 'p': base64.b64encode(np.round(P * 12000).astype('<i2').tobytes()).decode(), **ek}; print(ad, len(Q), round(sn, 2), ek)
AG = np.array([3, 1, 1, 1, .5, .3, .5, .5, 1, .6, .2, 1, .6, .2, 3, 3, 1, .4, 3, 3, 1, .4])[:, None]
def dongu(ad, src, a, b, lo=27, hi=40, bl=9):
    """en iyi kapanan adım çifti; son bl kare başa harmanlanır"""
    n, sn, R = al(src); R = duzelt(R); f = (n - 1) / sn; Q, P = poz(R); Q = isaret(Q); en = (9e9,)
    for i in range(a, b):
        for L in range(lo, hi):
            j = i + L
            if j + bl >= n or j > b + 2: continue
            e = sum((np.abs((np.abs((Q[i + d] * Q[j + d]).sum(-1)) - 1))[:, None] * AG).sum() for d in (0, 3, 6)); en = min(en, (e, i, L))
    e, i, L = en; q = Q[i:i + L].copy(); p = P[i:i + L].copy(); p[:, 0] -= P[i:i + L, 0].mean(); p[:, 1] -= P[i:i + L, 1].mean()
    for k in range(bl):  # baştaki bl kare, döngü sonrasının devamından gerçek başa akar
        t = (k + 1) / (bl + 1); q[k] = slerp(Q[i + L + k], q[k], t); p[k, 2] = P[i + L + k, 2] * (1 - t) + p[k, 2] * t
    q = np.concatenate([q, q[:1]]); p = np.concatenate([p, p[:1]]); RR = {(b_, 4): q[:, z] for z, b_ in enumerate(KEM)}; RR[('pelvis', 3)] = p * 12000
    F = {s: np.array([fk(RR, k, 'ball_' + s)[0] for k in range(L + 1)]) for s in 'lr'}; hz = []
    for s in 'lr':
        y = F[s][:, 1]; v = -np.diff(F[s][:, 2]) * f; m = (y[:-1] < y.min() + .022) & (v > .3); hz += list(v[m])
    fi = float(np.argmin(F['l'][:, 2] - F['r'][:, 2])) / L; yaz(ad, q, p, L / f, 1, hiz=round(float(np.median(hz)), 3), faz=round(fi, 3), hata=round(float(e), 3))
def kes(ad, src, a=0, b=None, dng=0):
    n, sn, R = al(src); R = duzelt(R); f = (n - 1) / sn; Q, P = poz(R); b = b or n; P = P.copy(); P[:, 0] -= P[a, 0]; P[:, 1] -= P[a, 1]; yaz(ad, Q[a:b], P[a:b], (b - a - 1) / f, dng)
dongu('yuru1', 'accad419_b1', 74, 165); dongu('yuru2', 'accad419_b2', 14, 140); dongu('yuru3', 'accad419_b9', 24, 106); dongu('kutu', 'accad419_b20', 26, 165)
kes('bak', 'accad419_a4'); kes('kol', 'accad419_a3'); kes('kaldir', 'accad419_a6'); kes('dur2', 'accad419_b2', 178, 182); kes('dur1', 'accad419_a4', 0, 3)
json.dump({'v': 1, 'kaynak': 'ACCAD / The Ohio State University Open Motion Project · CC BY 3.0', 'kemik': KEM, 'klip': OUT}, open(sys.argv[2], 'w'), separators=(',', ':')); print(__import__('os').path.getsize(sys.argv[2]) // 1024, 'KB')
