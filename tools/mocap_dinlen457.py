#!/usr/bin/env python3
"""457 · Dinlenme taşında bağdaş kurma: Mesh2Motion (CC0) "kneel" (oturuş) ve "meditate" (bağdaş) kliplerini
Kül Şövalyesi ve Fırtına Cadısı iskeletlerine tüm gövdeyle (leğen, bacaklar, ayaklar dahil) yeniden hedefler.
Yöntem 455 ile aynı (tools/mocap_beceri455.py): kaynak dinlenme duruşu kemik doğrultusuyla oyunun bağlamasına
hizalanır, dünya dönüşü oyunun kafes uzayına taşınır, ebeveyne göre yerel dönüşe çevrilir. Leğen kökü (Root)
ebeveyn sayılır; leğen yüksekliği kaynak dinlenme yüksekliğine oranla yazılır (oyunda boya göre ölçeklenir).
Ham klip depoya girmez; yalnız anahtarlar 457'ye gömülür.

  python3 tools/mocap_dinlen457.py --kaynak DIZIN [--write]
"""
import argparse, base64, hashlib, json, re, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
import mocap_beceri455 as m

ROOT = m.ROOT
MODULE = ROOT / 'src/js/x/457_dinlenme_tasi.js'
LEG = ['thigh_l', 'calf_l', 'foot_l', 'ball_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_r']
OUT = ['pelvis'] + m.OUT + LEG
PARENT = dict(m.PARENT, pelvis=None, thigh_l='pelvis', calf_l='thigh_l', foot_l='calf_l', ball_l='foot_l',
              thigh_r='pelvis', calf_r='thigh_r', foot_r='calf_r', ball_r='foot_r')
CHILD = dict(m.CHILD, thigh_l='calf_l', calf_l='foot_l', foot_l='ball_l', thigh_r='calf_r', calf_r='foot_r', foot_r='ball_r')
m.BONES = ['pelvis'] + m.OUT + LEG
# hareket: (dosya, pencere başı, pencere sonu (None: son), anahtar sayısı, oyundaki süre)
CLIPS = {'otur': ('kneel', .45, 1.95, 10, 1.05), 'bagdas': ('meditate', 0., None, 8, 2.8)}
SHA = {}


def root_rot(path):
    """oyun iskeletinde leğenin ebeveyni (Root) kafes uzayında: düğüm zincirinin dönüşü"""
    doc, _ = m.glb(path); N = doc['nodes']; par = m.tree(doc); i = [n.get('name') for n in N].index('pelvis')
    R = np.eye(3); j = par.get(i)
    chain = []
    while j is not None: chain.append(j); j = par.get(j)
    for j in reversed(chain): R = R @ m.qmat(m.local(N[j])[1])
    return R


class Full:
    def __init__(s, rig, rest, Rroot):
        H = m.frame_of(rest); s.M = rig.F @ H.T; s.O = {}; s.Rr = Rroot
        for b in OUT:
            Sr = s.M @ m.qmat(rest[b][1]); c = CHILD.get(b)
            A = m.qmat(m.arc(s.M @ (rest[c][0] - rest[b][0]), rig.p[c] - rig.p[b])) if c else np.eye(3)
            s.O[b] = (A @ Sr).T @ m.qmat(rig.q[b])
        s.h0 = rest['pelvis'][0][1]
    def local(s, P):
        W = {b: s.M @ m.qmat(P[b][1]) @ s.O[b] for b in OUT}
        out = {b: m.mquat((W[PARENT[b]] if PARENT[b] else s.Rr).T @ W[b]) for b in OUT}
        return out, P['pelvis'][0][1] / s.h0


def build(src):
    out, rep = {}, []
    for c, path in m.RIG.items():
        rig = m.Rig(path); Rr = root_rot(path); out[c] = {}
        for k, (f, a, b, n, dur) in CLIPS.items():
            p = Path(src) / 'animations' / (f + '.glb'); SHA[f] = hashlib.sha256(p.read_bytes()).hexdigest()
            clip = m.Clip(p); b = clip.dur if b is None else b
            R = Full(rig, clip.pose(0, rest=True), Rr)
            keys = [R.local(clip.pose(a + (b - a) * i / (n - 1))) for i in range(n)]
            q = np.array([[kk[0][bn] for bn in OUT] for kk in keys]); h = np.array([kk[1] for kk in keys])
            for j in range(len(OUT)):
                for i in range(1, n):
                    if q[i, j] @ q[i - 1, j] < 0: q[i, j] *= -1
            out[c][k] = dict(dur=dur, q=q, h=h)
            rep.append(f'{c:8} {k:7} {f:10} {a:.2f}-{b:.2f}s  {n} anahtar  leğen yüksekliği {h.min():.2f}-{h.max():.2f}')
    return out, rep


def js(rows):
    d = {'bones': OUT, 'sovalye': {}, 'cadi': {}}
    for c in rows:
        for k, v in rows[c].items():
            d[c][k] = dict(dur=v['dur'], h=[round(float(x), 3) for x in v['h']],
                           q=base64.b64encode(np.clip(np.round(v['q'].reshape(-1) * 32767), -32767, 32767).astype('<i2').tobytes()).decode())
    sha = ' '.join(f'{f}:{h[:12]}' for f, h in sorted(SHA.items()))
    return (f'// <457-veri> tools/mocap_dinlen457.py üretir, elle düzenleme · Mesh2Motion CC0 · {sha}\n'
            f'const DIN457_DATA={json.dumps(d, separators=(",", ":"), ensure_ascii=False)};\n// </457-veri>')


if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--kaynak', required=True); ap.add_argument('--write', action='store_true')
    a = ap.parse_args(); rows, rep = build(a.kaynak); print('\n'.join(rep))
    if a.write:
        s = MODULE.read_text(); blk = js(rows)
        s2 = re.sub(r'// <457-veri>.*?// </457-veri>', lambda _: blk, s, flags=re.S); assert s2 != s or blk in s, 'veri işareti yok'
        MODULE.write_text(s2); print('yazıldı', MODULE.relative_to(ROOT), len(blk) // 1024, 'KB')
