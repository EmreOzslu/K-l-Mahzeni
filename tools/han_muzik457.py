#!/usr/bin/env python3
"""457 · Dinlenme taşı için özgün taverna ezgisi (prosedürel; dış ses örneği yok). Yalnız NumPy + ffmpeg.

Emre: "tatlı güzel rahatlatıcı bir taverna müziği". Sol majör, 3/4, 84 vuruş. Ud/lavta benzeri teller (harmonik
toplamı, üst harmonikler daha hızlı söner), blok flüt benzeri ezgi (yumuşak atak, geç gelen vibrato, nefes),
alçak bas teli, yumuşak çerçeve davulu ve çok kısık ocak çıtırtısı. 32 ölçü: A-B ezgi, A-B'nin ilk yarısı
yalnız tel, sonra ezgi döner. Yankı kuyruğu başa sarılır: döngü dikişsiz.
Ezgi ve akorlar bu dosyada elle yazıldı; bilinen bir parçadan alınmadı. Sonuç Emre'nin projesine aittir.

  python3 tools/han_muzik457.py            assets/muzik/han457.mp3 yazar (tohum sabit: her çalıştırma aynı)
"""
import subprocess, tempfile
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/muzik/han457.mp3'
SR = 44100
BPM = 84
BEAT = 60 / BPM
BAR = 3 * BEAT
rng = np.random.default_rng(457)

def hz(m): return 440 * 2 ** ((m - 69) / 12)

# akorlar (kök MIDI, majör/minör)
CH = {'G': (55, 0), 'Em': (52, 1), 'C': (48, 0), 'D': (50, 0), 'Bm': (47, 1)}
A = ['G', 'Em', 'C', 'D', 'G', 'Bm', 'C', 'D']
B = ['Em', 'C', 'G', 'D', 'Em', 'C', 'D', 'G']
CHORDS = A + B + A + B
# ezgi: ölçü başına (vuruş, süre, MIDI)
MA = [[(0, 1.5, 71), (1.5, .5, 69), (2, 1, 67)], [(0, 1, 67), (1, 1, 71), (2, 1, 76)], [(0, 2, 76), (2, 1, 74)],
      [(0, 1, 72), (1, 1, 71), (2, 1, 69)], [(0, 1.5, 71), (1.5, .5, 72), (2, 1, 74)], [(0, 2, 74), (2, 1, 71)],
      [(0, 1, 72), (1, 1, 76), (2, 1, 74)], [(0, 3, 69)]]
MB = [[(0, 1.5, 76), (1.5, .5, 78), (2, 1, 79)], [(0, 2, 76), (2, 1, 72)], [(0, 1.5, 74), (1.5, .5, 71), (2, 1, 67)],
      [(0, 1, 69), (1, 1, 71), (2, 1, 72)], [(0, 1.5, 71), (1.5, .5, 72), (2, 1, 74)], [(0, 1, 76), (1, 1, 74), (2, 1, 72)],
      [(0, 1, 71), (1, 1, 69), (2, 1, 66)], [(0, 3, 67)]]
MEL = MA + MB + [None] * 8 + MB

N = int(len(CHORDS) * BAR * SR)
TAIL = int(3 * SR)
L = np.zeros(N + TAIL); R = np.zeros(N + TAIL)

def put(buf, t, x, g):
    i = max(0, int(t * SR)); j = min(len(buf), i + len(x)); buf[i:j] += g * x[:j - i]

def pluck(f, dur, bright=1.):
    n = int(dur * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for k in range(1, 14):
        fk = f * k * (1 + .0004 * k * k)
        if fk > 9000: break
        a = (1 / k ** 1.1) * (1 if k > 1 else 1.2) * np.sin(np.pi * k * .23)   # koparma noktası
        y += a * np.sin(2 * np.pi * fk * t + rng.uniform(0, 6.28)) * np.exp(-t * (1.6 + .9 * k * bright))
    y *= np.minimum(1, t / .004)
    return y / 1.6

def flute(f, dur):
    n = int((dur + .25) * SR); t = np.arange(n) / SR
    vib = 1 + .0045 * np.sin(2 * np.pi * 5.1 * t) * np.clip((t - .28) / .3, 0, 1)
    ph = 2 * np.pi * f * np.cumsum(vib) / SR
    y = np.sin(ph) + .22 * np.sin(2 * ph) + .07 * np.sin(3 * ph)
    br = rng.standard_normal(n); br = np.convolve(br, np.ones(9) / 9, 'same') * .05
    env = np.minimum(1, t / .07) * np.clip((dur + .25 - t) / .25, 0, 1) * (1 - .12 * t / max(dur, .5))
    return (y + br) * env * .5

def drum(dur=.6):
    n = int(dur * SR); t = np.arange(n) / SR
    y = np.sin(2 * np.pi * (70 + 40 * np.exp(-t * 30)) * t) * np.exp(-t * 9)
    nz = rng.standard_normal(n) * np.exp(-t * 40) * .15
    return (y + np.convolve(nz, np.ones(12) / 12, 'same')) * .6

def chord_notes(name):
    r, minor = CH[name]; th = 3 if minor else 4
    return [r, r + 7, r + 12, r + 12 + th, r + 19, r + 24]

PAT = [0, 1, 2, 3, 4, 3]   # 3/4 sekizlik arpej
for b, name in enumerate(CHORDS):
    t0 = b * BAR; ns = chord_notes(name)
    # bas teli
    m = CH[name][0] - 12
    put(L, t0 + rng.normal(0, .004), pluck(hz(m), 2.6, .7), .55); put(R, t0, pluck(hz(m), 2.6, .7), .45)
    for i, k in enumerate(PAT):
        tt = t0 + i * BEAT / 2 + rng.normal(0, .006); g = (.42 if i == 0 else .3) * rng.uniform(.85, 1.05)
        x = pluck(hz(ns[k] + 12 * (b >= 16 and b < 24 and i == 5)), 1.8)
        put(L, tt, x, g * .62); put(R, tt + .008, x, g * .38)
    # çerçeve davulu: ölçü başı, B bölümünde 3. vuruşta da hafif
    if b % 8 != 7:
        put(L, t0, drum(), .16); put(R, t0, drum(), .16)
        if (b // 8) % 2 == 1: put(L, t0 + 2 * BEAT, drum(), .07); put(R, t0 + 2 * BEAT, drum(), .07)
    mel = MEL[b]
    if mel:
        for (bt, d, mm) in mel:
            x = flute(hz(mm), d * BEAT * .96); tt = t0 + bt * BEAT + rng.normal(0, .005)
            put(L, tt, x, .2); put(R, tt + .011, x, .3)

# ocak çıtırtısı (çok kısık)
for _ in range(int(N / SR * 3)):
    t = rng.uniform(0, N / SR); n = int(.012 * SR); c = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 600)
    put(L, t, c, .012 * rng.uniform(.3, 1)); put(R, t + .003, c, .012 * rng.uniform(.3, 1))

def reverb(x, seed):
    g = np.random.default_rng(seed); n = int(2.4 * SR); t = np.arange(n) / SR
    ir = g.standard_normal(n) * np.exp(-t / .55); ir = np.convolve(ir, np.ones(6) / 6, 'same'); ir[0] = 0
    ir /= np.sqrt((ir ** 2).sum())
    m = 1 << int(np.ceil(np.log2(len(x) + n)))
    w = np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[:len(x)]
    return x * .8 + w * .45

L = reverb(L, 1); R = reverb(R, 2)
# döngü: kuyruğu başa sar
L[:TAIL] += L[N:N + TAIL]; R[:TAIL] += R[N:N + TAIL]; L = L[:N]; R = R[:N]
# yumuşak alçak geçiren (sıcaklık)
k = np.exp(-np.arange(40) / 8); k /= k.sum()
L = np.convolve(L, k, 'same'); R = np.convolve(R, k, 'same')
st = np.stack([L, R], 1); st *= .8 / np.abs(st).max()
pcm = (st * 32767).astype('<i2')

OUT.parent.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as d:
    w = Path(d) / 'h.raw'; w.write_bytes(pcm.tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', str(w),
                    '-c:a', 'libmp3lame', '-b:a', '96k', str(OUT)], check=True)
print(f'yazıldı {OUT.relative_to(ROOT)} · {N / SR:.1f} sn · {OUT.stat().st_size // 1024} KB')
