#!/usr/bin/env python3
"""603 · Katmanlı zindan müziği: dört eş uzunlukta döngü katmanı (prosedürel; dış ses örneği yok). Yalnız NumPy + ffmpeg.

Neden: D4 ve PoE2'de müzik dövüşün yoğunluğuna göre katman ekler/çıkarır. Bu araç aynı tempo, aynı ton ve aynı
uzunlukta dört katman yazar; oyun (src/js/x/603_katmanli_muzik.js) hepsini aynı anda başlatıp yalnız seslerini açar:
  kat603_0  keşif   : alçak re dronu, rüzgâr, seyrek çan/kalimba notaları, yumuşak akor halısı
  kat603_1  gerilim : alçak yay ostinatosu (sekizlik), kalp atışı davulu
  kat603_2  dövüş   : taiko benzeri büyük davul, tomlar, çerçeve davulu onaltılıkları, kesik yaylar
  kat603_3  patron  : bakır benzeri akor vuruşları, koro benzeri ünlü halısı, büyük davul ve zil kabarması
Re minör, 80 vuruş, 4/4, 8 ölçü (24 sn). Akorlar: Dm Bb Gm A | Dm F Gm A. Notalar bu dosyada elle yazıldı;
bilinen bir parçadan alınmadı. Sonuç Emre'nin projesine aittir.
Dikişsiz döngü: her şey dairesel (modülo N) yazılır, yankı dairesel evrişimle sarılır. MP3 kodlayıcı başa birkaç ms
ekler; bu yüzden her dosyanın başına ve sonuna döngünün PAD saniyelik kopyası eklenir. Oyun loopStart=PAD,
loopEnd=PAD+24 kullanır: kayma ne olursa olsun bir tam periyot çalar ve dört katmanda aynıdır.

  python3 tools/katmanli_muzik603.py     assets/muzik/kat603_[0-3].mp3 yazar (tohum sabit: her çalıştırma aynı)
"""
import subprocess, tempfile
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUTD = ROOT / 'assets/muzik'
SR = 44100
BPM = 80
BEAT = 60 / BPM
BAR = 4 * BEAT
BARS = 8
N = int(round(BARS * BAR * SR))          # 1 058 400 örnek = 24 sn
PAD = 0.5                                # oyunla aynı olmalı (603_katmanli_muzik.js PAD)
rng = np.random.default_rng(603)

def hz(m): return 440 * 2 ** ((m - 69) / 12)

# akor kökleri (MIDI) ve minör/majör
CH = [(50, 1), (46, 0), (43, 1), (45, 0), (50, 1), (41, 0), (43, 1), (45, 0)]   # Dm Bb Gm A Dm F Gm A

def tri(m, minor): return [m, m + (3 if minor else 4), m + 7]

def put(buf, t, x, g=1.):
    """dairesel yaz: döngü sonunu aşan kuyruk başa sarılır"""
    i = int(round(t * SR)) % N; n = len(x)
    idx = (np.arange(n) + i) % N
    np.add.at(buf, idx, g * x)

def env_adsr(n, a, r, sus=1.):
    t = np.arange(n) / SR; d = n / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.clip((d - t) / max(r, 1e-4), 0, 1)
    return e * sus

def additive(f, dur, nh, roll=1., odd=False, detune=0., a=.01, r=.2, decay=0.):
    n = int(dur * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for k in range(1, nh + 1):
        if odd and k % 2 == 0: continue
        fk = f * k
        if fk > 11000: break
        amp = 1 / k ** roll
        ph = rng.uniform(0, 6.28)
        y += amp * np.sin(2 * np.pi * fk * t + ph)
        if detune: y += amp * .6 * np.sin(2 * np.pi * fk * (1 + detune) * t + ph * .7)
    y *= env_adsr(n, a, r)
    if decay: y *= np.exp(-t * decay)
    return y / max(1e-9, np.abs(y).max())

def bell(f, dur=2.4):
    n = int(dur * SR); t = np.arange(n) / SR
    y = (np.sin(2 * np.pi * f * t) + .45 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 3)
         + .25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 6))
    return y * np.exp(-t * 1.6) * np.minimum(1, t / .003)

def drum(f0=55, dur=.9, punch=60, noise=.25, dec=6.):
    n = int(dur * SR); t = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(f0 + punch * np.exp(-t * 28)) / SR
    y = np.sin(ph) * np.exp(-t * dec)
    nz = rng.standard_normal(n) * np.exp(-t * 35) * noise
    nz = np.convolve(nz, np.ones(10) / 10, 'same')
    return (y + nz) * np.minimum(1, t / .002)

def frame(dur=.18, bright=1.):
    n = int(dur * SR); t = np.arange(n) / SR
    nz = rng.standard_normal(n) * np.exp(-t * 45)
    k = max(2, int(8 / bright)); nz = np.convolve(nz, np.ones(k) / k, 'same')
    return (nz + .5 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30)) * .7

def cymbal_swell(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    nz = rng.standard_normal(n); nz = nz - np.convolve(nz, np.ones(6) / 6, 'same')   # tiz
    return nz * (t / dur) ** 2.2 * np.clip((dur - t) / .05, 0, 1) * .5

def choir(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    vib = 1 + .006 * np.sin(2 * np.pi * 5.3 * t + rng.uniform(0, 6))
    ph = 2 * np.pi * f * np.cumsum(vib) / SR; y = np.zeros(n)
    for k in range(1, 18):   # "ah" ünlüsüne yakın biçimlendirici zarf (~700 ve ~1150 Hz)
        fk = f * k
        if fk > 6000: break
        form = np.exp(-((fk - 700) / 260) ** 2) + .7 * np.exp(-((fk - 1150) / 300) ** 2) + .25 / k
        y += form * np.sin(k * ph)
    y *= env_adsr(n, .6, .8)
    return y / max(1e-9, np.abs(y).max())

def circ_reverb(x, sec, decay, mix, seed):
    g = np.random.default_rng(seed); n = int(sec * SR); t = np.arange(n) / SR
    ir = g.standard_normal(n) * np.exp(-t / decay); ir = np.convolve(ir, np.ones(8) / 8, 'same'); ir[0] = 0
    ir /= np.sqrt((ir ** 2).sum()); h = np.zeros(N); h[:n] = ir
    w = np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(h), N)   # dairesel: kuyruk başa sarılır
    return x + w * mix

def lowpass(x, fc, slope=2.):
    F = np.fft.rfft(x); f = np.fft.rfftfreq(N, 1 / SR)
    return np.fft.irfft(F / (1 + (f / fc) ** (2 * slope)) ** .5, N)

# ---------------- katman 0 · keşif ----------------
def stem_explore():
    y = np.zeros(N); t = np.arange(N) / SR
    # dron: re ve la, çok yavaş nefes alan genlik (döngüye tam oturan periyotlar: 24 sn / k)
    for m, g, k in ((38, .5, 1), (45, .28, 2), (50, .16, 3)):
        y += g * np.sin(2 * np.pi * hz(m) * t) * (.75 + .25 * np.sin(2 * np.pi * k * t / (N / SR)))
    wind = rng.standard_normal(N); wind = lowpass(wind, 420) * (.5 + .5 * np.sin(2 * np.pi * t / (N / SR) * 2)) * .9
    y += wind / max(1e-9, np.abs(wind).max()) * .12
    # akor halısı
    for b, (m, mi) in enumerate(CH):
        for n in tri(m + 12, mi):
            put(y, b * BAR - .3, additive(hz(n), BAR + 1.2, 7, roll=1.6, a=1.1, r=1.3), .05)
    # seyrek çan: re minör pentatonik
    pent = [62, 65, 67, 69, 72, 74, 77]
    for b in range(BARS):
        for s in (0, 2.5) if b % 2 == 0 else (1.5,):
            if rng.random() < .8:
                put(y, b * BAR + s * BEAT + rng.normal(0, .01), bell(hz(pent[rng.integers(len(pent))])), .14)
    return circ_reverb(y, 3.2, .9, .55, 11)

# ---------------- katman 1 · gerilim ----------------
def stem_tension():
    y = np.zeros(N)
    for b, (m, mi) in enumerate(CH):
        for i in range(8):                       # sekizlik ostinato, kök + oktav
            nn = m - 12 if i % 4 != 3 else m - 5
            x = additive(hz(nn), BEAT * .48, 14, roll=1.0, detune=.003, a=.008, r=.08, decay=3)
            put(y, b * BAR + i * BEAT / 2, x, .16 if i % 2 == 0 else .11)
        for bt in (0, 2):                        # kalp atışı
            put(y, b * BAR + bt * BEAT, drum(48, .6, 30, .08, 9), .32)
            put(y, b * BAR + bt * BEAT + .22, drum(46, .5, 22, .05, 10), .2)
    y = lowpass(y, 1800)
    return circ_reverb(y, 2.4, .6, .35, 12)

# ---------------- katman 2 · dövüş ----------------
def stem_combat():
    y = np.zeros(N)
    big = [0, 1.5, 2, 3.5]                       # taiko deseni (vuruş)
    tom = [.75, 2.75, 3.25]
    for b, (m, mi) in enumerate(CH):
        t0 = b * BAR
        for bt in big: put(y, t0 + bt * BEAT, drum(52, 1.0, 70, .35, 5.5), .5 if bt in (0, 2) else .34)
        for bt in tom: put(y, t0 + bt * BEAT, drum(110, .45, 60, .3, 9), .2)
        for i in range(16): put(y, t0 + i * BEAT / 4 + rng.normal(0, .004), frame(), .09 if i % 4 else .14)
        for bt in (0, .75, 1.5, 2.5, 3, 3.5):     # kesik yaylar
            x = additive(hz(m - 12 + (7 if bt == 3 else 0)), BEAT * .22, 18, roll=.95, detune=.004, a=.004, r=.05, decay=6)
            put(y, t0 + bt * BEAT, x, .13)
        if b % 4 == 3:                            # ölçü sonu dolgusu
            for i in range(4): put(y, t0 + 3 * BEAT + i * BEAT / 4, drum(130 - i * 12, .35, 50, .3, 11), .22)
    return circ_reverb(y, 2.0, .45, .28, 13)

# ---------------- katman 3 · patron ----------------
def stem_boss():
    y = np.zeros(N)
    for b, (m, mi) in enumerate(CH):
        t0 = b * BAR; notes = tri(m, mi)
        for n in notes + [m - 12]:                # koro halısı
            put(y, t0 - .2, choir(hz(n + 12 if n < 48 else n), BAR + .9), .07)
        for bt in (0, 2.5) if b % 2 == 0 else (0, 1.5, 3):   # bakır vuruşları
            for n in notes:
                x = additive(hz(n + 12), BEAT * .9, 16, roll=.85, detune=.002, a=.03, r=.25)
                put(y, t0 + bt * BEAT, x, .07)
        put(y, t0, drum(42, 1.4, 50, .45, 3.8), .5)
        put(y, t0 + 2 * BEAT, drum(42, 1.2, 50, .4, 4.2), .36)
        if b % 4 == 3: put(y, t0 + BAR - 2.2 * BEAT, cymbal_swell(2.2 * BEAT), .2)
    return circ_reverb(y, 3.0, .8, .45, 14)

stems = [stem_explore(), stem_tension(), stem_combat(), stem_boss()]
# katman dengesi: her katman hedef RMS'e (keşif sessiz zemin, dövüş ve patron öne çıkar)
TARGET = [.055, .05, .075, .07]
stems = [s * (g / np.sqrt((s ** 2).mean())) for s, g in zip(stems, TARGET)]
# ortak ölçek: dört katman birlikte çalınca bile kırpılmasın (karışım dengesi korunur)
peak = np.abs(sum(stems)).max()
scale = min(1., .92 / peak)
OUTD.mkdir(parents=True, exist_ok=True)
p = int(PAD * SR)
for i, s in enumerate(stems):
    s = s * scale
    s = np.concatenate([s[-p:], s, s[:p]])
    pcm = (np.clip(s, -1, 1) * 32767).astype('<i2')
    out = OUTD / f'kat603_{i}.mp3'
    with tempfile.TemporaryDirectory() as d:
        w = Path(d) / 'k.raw'; w.write_bytes(pcm.tobytes())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', str(w),
                        '-c:a', 'libmp3lame', '-b:a', '80k', str(out)], check=True)
    print(f'yazıldı {out.relative_to(ROOT)} · {N / SR:.1f} sn döngü (+{PAD} sn kenar) · {out.stat().st_size // 1024} KB')
