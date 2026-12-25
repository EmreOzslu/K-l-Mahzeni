"""Kuzey tepe ve Konsey sarayı → saray.glb. Köken: tepenin eteği (şehrin kuzey suru), −Y şehre bakar. Uzaktan görülür; ayrıntı silüette ve pencerelerde.
python saray.py [--bak]"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kasaba as K
from yapi import *
PI = math.pi; from kasaba import pencere, baca, cati, duvar, siper, kule_, cerceve, fener
K.AD.clear(); R.seed(9)
def ss(a, b, x): t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t)
z = Yapi('tepe'); z.ton = .12
# teras yüksekliği: y (kuzey) ve x'e göre
def yuk(x, y):
    kn = ss(78, 40, abs(x + 2)); n = MN.noise(V(x * .06, y * .06, 1)) * 3.2 + MN.noise(V(x * .19, y * .19, 4)) * 1.1
    a = 5.6 * ss(1.5, 2.4 + 5 * ss(16, 40, abs(x)), y) + 6.2 * ss(12.5, 13.4 + 6 * ss(20, 44, abs(x)), y + n * .4 * ss(14, 26, abs(x))) + 6.4 * ss(24, 25 + 7 * ss(24, 44, abs(x)), y + n * .5 * ss(22, 30, abs(x)))
    k = ss(14, 30, abs(x)) ; return a * (.30 + .70 * kn) + n * .75 * k * ss(2, 10, y) + (3 * ss(40, 60, y) * k)
NX, NY = 84, 34; G = [[None] * (NY + 1) for _ in range(NX + 1)]
for i in range(NX + 1):
    for j in range(NY + 1): x = -84 + 168 * i / NX; y = -.5 + 66 * (j / NY) ** 1.25; G[i][j] = V(x, y, yuk(x, y))
z.yuzey('kaya', G, tf=lambda i, j: .8 + .25 * MN.noise(V(i * .3, j * .3, 0)))
# istinat duvarları + korkuluk
for y, h0, h1, w in ((2.0, 0, 5.75, 19), (13.0, 5.4, 11.95, 23), (24.6, 11.6, 18.35, 27)):
    n = int(w * 2 / 4)
    for i in range(n):
        x = -w + 4 * (i + .5) * (2 * w / (4 * n)); 
        if abs(x) < 3.2 and y < 20: continue
        z.kutu('tas', (x, y - .1, (h0 + h1) / 2), (2 * w / n, 1.3, h1 - h0 + .6), yok='-z-x+x', eks=0, t=R.uniform(.9, 1.05)); z.kutu('tas', (x - w / n, y - .75, (h0 + h1) / 2 - .4), (.8, .8, h1 - h0), daral=.18, yok='-z', t=.9)
    siper(z, -w, -3.2 if y < 20 else w, y - .5, h1 + .2)
    if y < 20: siper(z, 3.2, w, y - .5, h1 + .2)
    for s in (-1, 1): kule_(z, s * w, y + .3, 1.7, h1 + 1.0, 9, 1.6)
# orta merdiven
def merd(y0, h0, y1, h1, w):
    n = int((h1 - h0) / .42)
    for i in range(n): z.kutu('tas', (0, y0 + (y1 - y0) * (i + .5) / n, h0 + (h1 - h0) * (i + 1) / n - .6), (w, (y1 - y0) / n + .06, 1.2), yok='-z-x+x+y', eks=0, t=1 + .08 * (i % 2))
    for s in (-1, 1): z.kiris('tas', (s * (w / 2 + .25), y0, h0 + .5), (s * (w / 2 + .25), y1, h1 + .5), .5, 1.3, t=1.1); fener(z, s * (w / 2 + .25), y0, h0 + 1.9, 2.4); fener(z, s * (w / 2 + .25), y1, h1 + 2.0, 2.4)
merd(-6.5, 0, 2.8, 5.7, 5.2); merd(6.5, 5.7, 14.0, 11.9, 5.2); merd(17.2, 11.9, 25.4, 18.3, 5.8)
# teraslardaki konaklar
def konak(x, y, h, w, d, k, yon, e=1.2):
    z.M = Matrix.Translation((x, y, h)) @ Matrix.Rotation(R.uniform(-.12, .12), 4, 'Z'); duvar(z, 'tas', -w / 2, w / 2, -d / 2, d / 2, -1.5, 2.6); H = 2.6 + 2.3 * (k - 1); duvar(z, 'siva', -w / 2 - .1, w / 2 + .1, -d / 2 - .2, d / 2, 2.6, H) if k > 1 else None
    if k > 1: cerceve(z, -w / 2 - .1, w / 2 + .1, -d / 2 - .2, 2.6, H, max(3, int(w / 1.3)))
    for q in range(k):
        for a in range(max(2, int(w / 1.7))): u = -w / 2 + w * (a + .5) / max(2, int(w / 1.7)); z.kutu('cam', (u, -d / 2 - .24 if q else -d / 2 - .03, 1.4 + 2.35 * q), (.55, .08, .95), t=R.choice((.3, .8, 1.2, 1.3)))
    cati(z, -w / 2, w / 2, -d / 2, d / 2, H, e, yon, sac=.35); baca(z, w * .25, d * .2, H + .4, 3., .6); z.M = Matrix.Identity(4)
for x, y, h, w, d, k, yn in ((-14, 7.6, 5.5, 5.5, 5, 2, 'y'), (-8.2, 8, 5.5, 5, 5, 3, 'y'), (8, 8, 5.5, 5.6, 5, 2, 'x'), (14.2, 7.8, 5.5, 5, 5, 3, 'y'), (-18.5, 19, 11.6, 6, 5, 2, 'x'), (-11.5, 19.4, 11.6, 5.2, 5, 3, 'y'), (11, 19.2, 11.6, 5.6, 5, 3, 'y'), (17.6, 19, 11.6, 6.4, 5, 2, 'x'), (-28, 14, 5.2, 6, 5, 2, 'y'), (30, 15, 5.4, 6, 5, 2, 'y'), (-36, 20, 6, 6, 5, 2, 'x'), (38, 22, 6.2, 5.6, 5, 2, 'y'), (-46, 13, 3.2, 6, 5, 2, 'y'), (47, 12, 3, 6, 5, 2, 'x')): konak(x, y, max(h, yuk(x, y - 2) - .3), w, d, k, yn)
# ---------- saray ----------
B = 18.3; Y0 = 31.
def payanda(x, y, h, d=1.3): z.kutu('tas', (x, y, B + h * .5), (.95, d, h), daral=.22, yok='-z', eks=2, t=1.05); z.boru('tas', [(x, y, B + h), (x, y, B + h + 1.9)], .4, 4, 1., rs=[.42, .02], kap=False)
def ince(x, y, h, w, H, yan=0):
    """sivri kemerli yüksek pencere"""
    E_ = z.M; z.M = z.M @ Matrix.Translation((x, y, h)) @ Matrix.Rotation({0: 0, 1: PI / 2, -1: -PI / 2}[yan], 4, 'Z'); n = 5; P = [V(-w / 2, -.06, 0), V(w / 2, -.06, 0), V(w / 2, -.06, H)] + [V(w / 2 - w * i / n, -.06, H + w * .95 * math.sin(PI * min(i, n - i) / n)) for i in range(1, n)] + [V(-w / 2, -.06, H)]
    z.yuz('cam', P, [(p.x, p.z) for p in P], R.uniform(.7, 1.25)); 
    for s in (-1, 1): z.kutu('tas', (s * (w / 2 + .12), -.12, H / 2), (.2, .26, H + .2), t=1.15)
    z.kutu('tas', (0, -.09, H * .55), (.10, .10, H * 1.1), t=.7); z.kutu('tas', (0, -.1, H * .5), (w, .08, .09), t=.7); z.kutu('tas', (0, -.2, -.12), (w + .5, .45, .2), t=1.15); z.M = E_
duvar(z, 'tas', -20, 20, Y0, Y0 + 15, B - 1, B + 9.5); cati(z, -20, 20, Y0, Y0 + 15, B + 9.5, .82, 'x', sac=.5, alin='tas')
for i in range(9): x = -18 + i * 4.5; payanda(x, Y0 - .5, 9.4) if abs(x) > 5 else None
for i in range(8):
    x = -15.75 + i * 4.5
    if abs(x) > 6: ince(x, Y0, B + 1.4, 1.5, 4.6); z.kutu('cam', (x, Y0 - .05, B + 8.1), (.7, .1, .9), t=.9)
siper(z, -20, -6.4, Y0 - .3, B + 9.4); siper(z, 6.4, 20, Y0 - .3, B + 9.4)
for i in range(6): x = -15 + i * 6; cati(z, x - .7, x + .7, Y0 + 1.4, Y0 + 4.4, B + 12.1, 1.3, 'y', sac=.15, kal=.08, sarkma=0, alin='cam')
# orta kitle: kapı cephesi + ana kule
duvar(z, 'tas', -6.2, 6.2, Y0 - 3.2, Y0 + 9, B - 1, B + 15); cati(z, -6.2, 6.2, Y0 - 3.2, Y0 + 9, B + 15, 1.45, 'y', sac=.4, alin='tas')
for s in (-1, 1):
    payanda(s * 6.2, Y0 - 3.6, 15.5, 1.8); kule_(z, s * 7.6, Y0 - 1.6, 1.8, B + 16.5, 9, 2.4, True, .3)
    ince(s * 3.9, Y0 - 3.2, B + 6.8, 1.1, 5.2); z.kutu('sancak', (s * 5., Y0 - 3.45, B + 4.2), (.9, .05, 4.4), t=1.1)
ince(0, Y0 - 3.2, B + 7.2, 2.6, 6.2); z.halka('tas', (0, Y0 - 3.3, B + 17.6), 1.5, .2, 18, 5, (0, 1, 0)); z.sil('cam', (0, Y0 - 3.22, B + 17.6), 1.45, .08, 18, eks='y', t=1.3)
for r in (2.3, 1.95, 1.6): z.kutu('tas', (0, Y0 - 3.3 - (r - 1.6) * .6, B + 2.6), (r * 2, .5, 5.2 + r), t=1.1, yok='-z')
z.kutu('ahsap', (0, Y0 - 3.62, B + 2.4), (2.8, .16, 4.8), eks=2, t=.6); [z.kutu('demir', (0, Y0 - 3.72, B + h), (2.7, .05, .16)) for h in (1, 2.4, 3.8)]
z.M = Matrix.Translation((0, Y0 + 5, 0)); duvar(z, 'tas', -3.6, 3.6, -3.6, 3.6, B + 12, B + 30); 
for yn, sg in ((0, 0), (1, 1), (-1, -1)):
    for k in range(3): ince(3.6 * sg, -3.6 if yn == 0 else 0, B + 16.4 + k * 4.4, 1.1, 2.4, yn)
for s in (-1, 1):
    for q in (-1, 1): payanda(s * 3.6, q * 3.6, 30.5, 1.1)
z.kutu('tas', (0, 0, B + 30.1), (8.1, 8.1, .5), t=1.1); siper(z, -4, 4, -3.8, B + 30.3); z.boru('arduvaz', [(0, 0, B + 30.4), (0, 0, B + 31.2), (0, 0, B + 36), (0, 0, B + 45)], 4, 8, 1., rs=[4.3, 3.5, 2.0, .05], kap=False); z.sil('demir', (0, 0, B + 46), .07, 2.6, 5, .02); z.boru('cam', [(0, 0, B + 36.2), (0, 0, B + 37.6)], 1.9, 8, 1.4, rs=[1.98, 1.72], kap=False); z.M = Matrix.Identity(4)
# yan kuleler ve kanatlar
for s, h, r in ((-1, 21, 2.9), (1, 25, 3.1)):
    kule_(z, s * 20.5, Y0 + 1, r, B + h - 4, 12, 2.1, True, .4); [ince(s * 20.5, Y0 + 1 - r * 1.03, B + 3 + k * 5, .8, 2.) for k in range(3)]
    duvar(z, 'tas', s * 27 - 6.5, s * 27 + 6.5, Y0 + 4, Y0 + 13, B - 5, B + 6); cati(z, s * 27 - 6.5, s * 27 + 6.5, Y0 + 4, Y0 + 13, B + 6, .95, 'x', alin='tas'); [ince(s * 27 - 4.5 + i * 3, Y0 + 4, B + 1.2, 1., 2.6) for i in range(4)]
    kule_(z, s * 34.5, Y0 + 7, 2.1, B + h - 13, 10, 1.9, True, .35); kule_(z, s * 12.5, Y0 + 13, 2.2, B + h - 2, 10, 2.3, True, .35)
if __name__ == '__main__':
    o = z.nesne(); golge([o], 5., 12 if '--bak' in sys.argv else 32); yumusat(o, 32)
    if '--bak' in sys.argv: bak('saray', [((-6, -92, 9), (0, 20, 24), 30), ((38, -40, 26), (0, 30, 24), 32)], {'tas': 0x74777a, 'siva': 0xa89c88, 'ahsap': 0x4a3526, 'arduvaz': 0x36424c, 'demir': 0x33363a, 'cam': 0xffb050, 'sancak': 0x2A6F75, 'kaya': 0x4c4e4c, 'kiremit': 0x7a4434}, res=(900, 560))
    else: ver('saray')
