#!/usr/bin/env python3
"""736 · Diyar ve patron müziği (V9-B26). Prosedürel; dış ses örneği ve bilinen ezgi yok. NumPy + ffmpeg.

603'ün ses üreticilerini (dron, çan, davul, koro, dairesel yankı) kullanır. Kül mahzeni 603'ün kendi katmanlarıyla çalar;
burada dört diyar (buz, bahce, kor, bosluk) için üçer katman ve üç patron teması yazılır:
  assets/muzik/d736_<diyar>_{0 sakin,1 gerilim,2 dovus}.mp3
  assets/muzik/p736_{vorh,muhafiz,lord}.mp3      tek başına çalan tam parça
Her döngü 8 ölçü, 4/4; tempo ve makam diyara özgü. Baş ve sonda PAD sn kopya vardır (MP3 kodlayıcı kayması için, 603 ile aynı).
  python3 tools/diyar_muzik736.py [ad ...]
"""
import subprocess, sys, tempfile
from pathlib import Path
import numpy as np
ROOT = Path(__file__).resolve().parents[1]; OUTD = ROOT / 'assets/muzik'
G = {'__file__': str(ROOT / 'tools/katmanli_muzik603.py')}
exec((ROOT / 'tools/katmanli_muzik603.py').read_text().split('# ---------------- katman 0')[0], G)
hz, additive, bell, drum, frame, cymbal_swell, choir, SR, PAD = (G[k] for k in 'hz additive bell drum frame cymbal_swell choir SR PAD'.split())
BARS = 8
# diyar: vuruş, 8 akor (kök MIDI, aralıklar), ezgi dizisi
MI, MA, SUS, DIM, FL = (0, 3, 7), (0, 4, 7), (0, 5, 7), (0, 3, 6), (0, 1, 7)
D = {'buz': (64, [(42, MI), (42, SUS), (38, MA), (45, MA), (42, MI), (47, MI), (38, MA), (37, SUS)], [66, 69, 71, 73, 76, 78, 81]),
     'bahce': (72, [(45, MI), (50, MA), (45, MI), (43, MA), (45, MI), (52, MI), (50, MA), (43, MA)], [57, 59, 60, 64, 66, 67, 69, 72]),
     'kor': (96, [(40, FL), (41, MA), (40, MI), (38, MI), (40, FL), (45, MI), (41, MA), (40, SUS)], [52, 53, 56, 57, 59, 60, 64]),
     'bosluk': (76, [(36, DIM), (42, DIM), (39, MA), (45, DIM), (36, DIM), (38, FL), (42, DIM), (35, SUS)], [60, 62, 64, 66, 68, 70, 72]),
     'vorh': (84, [(38, MI), (38, FL), (34, MA), (33, MA), (38, MI), (41, MA), (39, MA), (33, MA)], [62, 65, 69, 70, 74, 77]),
     'muhafiz': (104, [(43, MI), (43, MI), (39, MA), (41, MA), (43, MI), (46, MA), (41, MA), (38, MA)], [55, 58, 60, 62, 65, 67]),
     'lord': (92, [(37, MI), (37, DIM), (33, MA), (40, MA), (37, MI), (42, MI), (44, MA), (44, MA)], [61, 64, 66, 68, 71, 73])}
class K:
    def __init__(s, ad):
        bpm, s.ch, s.dz = D[ad]; s.B = 60 / bpm; s.bar = 4 * s.B; s.N = int(round(BARS * s.bar * SR)); s.r = np.random.default_rng(sum(map(ord, ad)) + 736); G['N'] = s.N; G['rng'] = s.r; s.y = np.zeros(s.N); s.t = np.arange(s.N) / SR
    def put(s, t, x, g): G['put'](s.y, t % (BARS * s.bar), x, g)
    def ton(s, m, d, **k): return additive(hz(m), d, **k)
    def dron(s, L):
        for m, g, k in L: s.y += g * np.sin(2 * np.pi * round(hz(m) * s.N / SR) / (s.N / SR) * s.t) * (.75 + .25 * np.sin(2 * np.pi * k * s.t / (s.N / SR)))
    def ruzgar(s, fc, g, k=2):
        w = G['lowpass'](s.r.standard_normal(s.N), fc) * (.55 + .45 * np.sin(2 * np.pi * k * s.t / (s.N / SR))); s.y += w / np.abs(w).max() * g
    def hali(s, okt, g, roll=1.6, nh=7, ko=False):
        for b, (m, iv) in enumerate(s.ch):
            for i in iv:
                n = m + i + okt; s.put(b * s.bar - .3, choir(hz(n), s.bar + 1.1) if ko else s.ton(n, s.bar + 1.2, nh=nh, roll=roll, a=1., r=1.2), g)
    def son(s, sec, dec, mix, rms):
        y = G['circ_reverb'](s.y, sec, dec, mix, 7); return y * rms / np.sqrt((y ** 2).mean())
def tel(f, dur, dec):   # çekilen tel / kalimba
    t = np.arange(int(dur * SR)) / SR; return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 14)) * np.exp(-t * dec) * np.minimum(1, t / .002)
def ors(r, f=820):      # örs: uyumsuz çelik kısmiler
    t = np.arange(int(.9 * SR)) / SR; return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * d) for k, a, d in ((1, 1, 7), (1.51, .7, 9), (2.67, .5, 12), (4.1, .3, 18))) * np.minimum(1, t / .001) + r.standard_normal(len(t)) * np.exp(-t * 90) * .5
def ters(x): return x[::-1].copy()
def tahta(r): 
    t = np.arange(int(.12 * SR)) / SR; return np.sin(2 * np.pi * 620 * t) * np.exp(-t * 60) + r.standard_normal(len(t)) * np.exp(-t * 200) * .3

def buz(i):
    k = K('buz')
    if i == 0:
        k.dron([(30, .4, 1), (42, .22, 2), (49, .12, 3)]); k.ruzgar(900, .16, 3); k.hali(24, .045, 2.2, 5)
        for b in range(8):
            for s in ((0, 1.5, 3) if b % 2 == 0 else (2,)): k.put(b * k.bar + s * k.B, bell(hz(k.dz[(b * 3 + int(s * 2)) % 7] + 12), 3.2), .09)
        return k.son(4, 1.3, .8, .05)
    if i == 1:
        for b, (m, iv) in enumerate(k.ch):
            for q in range(8): k.put(b * k.bar + q * k.B / 2, k.ton(m + (12 if q % 4 == 2 else 0) + (iv[1] if q % 8 == 7 else 0), k.B * .45, nh=10, roll=1.3, a=.02, r=.1, decay=4), .1)
            k.put(b * k.bar, drum(40, 1.6, 20, .05, 4), .34); k.put(b * k.bar + 2.5 * k.B, ters(bell(hz(78), 1.4)), .05)
        return k.son(3, .9, .5, .045)
    for b, (m, iv) in enumerate(k.ch):
        for s in (0, 1, 2, 2.75, 3): k.put(b * k.bar + s * k.B, drum(46, 1.2, 60, .4, 5), .5 if s in (0, 2) else .3)
        for q in range(16): k.put(b * k.bar + q * k.B / 4, frame(.12, 2.2), .1 if q % 4 else .15)
        for s in (0, .75, 1.5, 2, 2.75, 3.5): k.put(b * k.bar + s * k.B, k.ton(m, k.B * .3, nh=18, roll=.95, detune=.004, a=.005, r=.06, decay=5), .15)
        for s in (0, 2): k.put(b * k.bar + s * k.B, bell(hz(k.dz[(b + int(s)) % 7] + 12), 1.4), .08)
    return k.son(2.4, .6, .35, .07)
def bahce(i):
    k = K('bahce')
    if i == 0:
        k.dron([(33, .35, 1), (45, .22, 2), (52, .12, 3)]); k.ruzgar(520, .1, 2); k.hali(12, .05, 1.5, 6)
        for b in range(8):
            for s in (0, .75, 1.5, 2.5, 3.25):
                if k.r.random() < .72: k.put(b * k.bar + s * k.B, tel(hz(k.dz[int(k.r.integers(8))] + 12), 1.6, 3.2), .13)
        return k.son(2.6, .7, .45, .052)
    if i == 1:
        for b, (m, iv) in enumerate(k.ch):
            for q in range(12): k.put(b * k.bar + q * k.B / 3, tel(hz(m + (iv[q % 3] if q % 6 else 0)), .5, 7), .17 if q % 3 == 0 else .1)
            for s in (0, 1.67, 3): k.put(b * k.bar + s * k.B, tahta(k.r), .14)
            k.put(b * k.bar, drum(52, .7, 26, .06, 8), .3)
        return k.son(1.8, .5, .3, .046)
    for b, (m, iv) in enumerate(k.ch):
        for s in (0, .67, 1.67, 2, 3): k.put(b * k.bar + s * k.B, drum(66, .8, 70, .35, 7), .45 if s in (0, 2) else .28)
        for q in range(12): k.put(b * k.bar + q * k.B / 3, tahta(k.r) if q % 3 else frame(.16, .8), .13)
        for q in range(12):
            if q % 6 != 5: k.put(b * k.bar + q * k.B / 3, k.ton(m + (0, 0, iv[1], 0, iv[2], 0)[q % 6], k.B * .28, nh=16, roll=1., detune=.005, a=.005, r=.05, decay=6), .13)
    return k.son(1.8, .45, .28, .072)
def kor(i):
    k = K('kor')
    if i == 0:
        k.dron([(28, .5, 1), (40, .24, 2), (41, .05, 3)]); k.ruzgar(240, .2, 4); k.hali(12, .045, 1.3, 8)
        for b in range(8):
            if b % 2 == 0: k.put(b * k.bar + 2 * k.B, ors(k.r, 540), .05)
            k.put(b * k.bar + (1 if b % 3 else 3) * k.B, k.ton(k.dz[(b * 2) % 7], k.B * 3, nh=9, roll=1.3, a=.2, r=.8), .08)
        return k.son(3, .8, .5, .054)
    if i == 1:
        for b, (m, iv) in enumerate(k.ch):
            for q in range(8): k.put(b * k.bar + q * k.B / 2, k.ton(m - 12 + (1 if q == 7 else 0), k.B * .45, nh=16, roll=.95, detune=.003, a=.006, r=.06, decay=4), .16 if q % 2 == 0 else .1)
            k.put(b * k.bar + 3 * k.B, ors(k.r, 700), .06); k.put(b * k.bar, drum(44, .8, 30, .1, 7), .34)
        return k.son(1.8, .5, .3, .05)
    for b, (m, iv) in enumerate(k.ch):
        for s in (0, 1, 2, 3): k.put(b * k.bar + s * k.B, drum(50, .9, 80, .4, 6), .5)
        for s in (.5, 1.5, 2.5, 3.25, 3.5): k.put(b * k.bar + s * k.B, ors(k.r, 820 if s != 3.25 else 960), .12)
        for q in range(16): k.put(b * k.bar + q * k.B / 4, frame(.1, 1.4), .08)
        for q in range(8): k.put(b * k.bar + q * k.B / 2, k.ton(m + (0, 0, 12, 0, 1, 0, 12, 7)[q], k.B * .3, nh=18, roll=.85, detune=.005, a=.004, r=.05, decay=5), .15)
    return k.son(1.5, .4, .24, .075)
def bosluk(i):
    k = K('bosluk')
    if i == 0:
        k.dron([(24, .5, 1), (36, .22, 2), (42, .14, 5)]); k.ruzgar(300, .12, 1); k.hali(24, .035, ko=True)
        for b in range(8): k.put(b * k.bar + 1.5 * k.B, ters(bell(hz(k.dz[(b * 5) % 7]), 2.6)), .11); k.put(b * k.bar + 3.5 * k.B, bell(hz(k.dz[(b * 3) % 7] - 12), 2), .06)
        return k.son(5, 1.6, .9, .05)
    if i == 1:
        for b, (m, iv) in enumerate(k.ch):
            for s in (0, 1.5, 3): k.put(b * k.bar + s * k.B, k.ton(m, k.B * 1.2, nh=12, roll=1.1, detune=.012, a=.25, r=.3), .16)
            for s in (.0, .3, 2., 2.3): k.put(b * k.bar + s * k.B, drum(38, .7, 14, .03, 8), .3)
            k.put(b * k.bar + 3 * k.B, ters(cymbal_swell(k.B)), .05)
        return k.son(3.4, 1, .6, .046)
    for b, (m, iv) in enumerate(k.ch):
        for s in (0, .75, 1.5, 2.25, 3, 3.5): k.put(b * k.bar + s * k.B, drum(44, 1.1, 90, .5, 5), .45 if s in (0, 1.5, 3) else .3)
        for q in range(16): k.put(b * k.bar + q * k.B / 4, frame(.2, .6), .1 if q % 3 else .16)
        for s in (0, .75, 1.5, 2.25, 3): k.put(b * k.bar + s * k.B, k.ton(m + (6 if s in (.75, 2.25) else 0), k.B * .4, nh=18, roll=.8, detune=.014, a=.005, r=.08, decay=4), .16)
        k.put(b * k.bar + 2 * k.B, ters(choir(hz(m + 24), 2 * k.B)), .06)
    return k.son(2.4, .7, .4, .072)
def patron(ad):
    k = K(ad); dv, br, sv = {'vorh': ((0, 1.5, 2, 3.5), (0, 2.5), 1), 'muhafiz': ((0, .5, 1, 2, 2.5, 3), (0, 1, 2, 3.5), 0), 'lord': ((0, .75, 1.5, 2.25, 3), (0, 1.5, 3), 1)}[ad]
    k.dron([(k.ch[0][0] - 12, .16, 1)])
    for b, (m, iv) in enumerate(k.ch):
        t0 = b * k.bar
        for i in iv:
            k.put(t0 - .15, choir(hz(m + i + 24), k.bar + .7), .055 if sv else .03)
            for s in br: k.put(t0 + s * k.B, k.ton(m + i + 12, k.B * (.95 if sv else .6), nh=16, roll=.82, detune=.003, a=.02, r=.18), .085)
        for s in dv: k.put(t0 + s * k.B, drum(44, 1.2, 70, .42, 4.6), .5 if s in (0, 2) else .34)
        for q in range(16): k.put(t0 + q * k.B / 4, frame(.14, 1.2), .08 if q % 4 else .13)
        for q in range(8): k.put(t0 + q * k.B / 2, k.ton(m + (0, 0, 12, 0, iv[1], 0, iv[2], 12)[q], k.B * .4, nh=18, roll=.9, detune=.004, a=.005, r=.06, decay=4), .13)
        # ezgi: her patronun kendi dört notalı çağrısı, iki ölçüde bir cevaplanır
        cag = {'vorh': (0, 2, 3, 1), 'muhafiz': (0, 1, 3, 2), 'lord': (5, 3, 4, 2)}[ad]
        for j, s in enumerate((0, 1.5, 2, 3) if b % 2 == 0 else (0, 2)):
            n = k.dz[(cag[j] + (b // 2) * (1 if b % 4 else 0)) % len(k.dz)]; k.put(t0 + s * k.B, k.ton(n, k.B * (1.4 if s in (0, 2) else .8), nh=12, roll=1.05, detune=.004, a=.04, r=.25), .13)
        if ad == 'muhafiz': k.put(t0 + 2 * k.B, ors(k.r, 640), .1)
        if ad == 'lord' and b % 2: k.put(t0 + 3 * k.B, bell(hz(k.dz[5] + 12), 1.8), .1)
        if b % 4 == 3: k.put(t0 + k.bar - 2 * k.B, cymbal_swell(2 * k.B), .2)
    return k.son(2.6, .7, .38, .12)
def yaz(ad, y):
    y = np.tanh(y / .9) * .9 if np.abs(y).max() > .9 else y; p = int(PAD * SR); y = np.concatenate([y[-p:], y, y[:p]]); out = OUTD / f'{ad}.mp3'
    with tempfile.TemporaryDirectory() as d:
        w = Path(d) / 'k.raw'; w.write_bytes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', str(w), '-c:a', 'libmp3lame', '-b:a', '64k', str(out)], check=True)
    print(f'{ad}: {len(y)/SR-2*PAD:.2f} sn · tepe {np.abs(y).max():.2f} · {out.stat().st_size//1024} KB', flush=True)
if __name__ == '__main__':
    ist = sys.argv[1:]
    for f in (buz, bahce, kor, bosluk):
        for i in range(3):
            ad = f'd736_{f.__name__}_{i}'
            if not ist or f.__name__ in ist: yaz(ad, f(i))
    for a in ('vorh', 'muhafiz', 'lord'):
        if not ist or a in ist: yaz('p736_' + a, patron(a))
