"""Kül Kalesi kent takımı: evler, depo, sur, kule, şehir kapısı, rıhtım, vinç, sokak eşyası → kasaba.glb (her parça ayrı düğüm, aynı malzeme ailesi).
Ön yüz −Y (oyunda +Z). python kasaba.py [--bak]"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yapi import *
PI = math.pi; AD = []
def bas(ad):
    y = Yapi(ad); y.ton = .13; AD.append(y); return y
# ---------- ortak öğeler ----------
def pencere(z, x, y, h, w=.62, H=.86, yan=0, kep=True, isik=True, bol=2):
    """−Y yüzünde pencere; yan: 0 ön, 1 sağ (+X), −1 sol, 2 arka"""
    E_ = z.M; z.M = z.M @ {0: Matrix.Translation((x, y, 0)), 1: Matrix.Translation((x, y, 0)) @ Matrix.Rotation(PI / 2, 4, 'Z'), -1: Matrix.Translation((x, y, 0)) @ Matrix.Rotation(-PI / 2, 4, 'Z'), 2: Matrix.Translation((x, y, 0)) @ Matrix.Rotation(PI, 4, 'Z')}[yan]
    z.kutu('cam' if isik else 'demir', (0, -.015, h), (w, .05, H), t=R.uniform(.55, 1.) if isik else .3, yok='+y-x+x+z-z')
    for s in (-1, 1): z.kutu('ahsap', (s * (w / 2 + .045), -.05, h), (.09, .13, H + .18), yok='+y')
    z.kutu('ahsap', (0, -.06, h + H / 2 + .05), (w + .24, .16, .10), yok='+y'); z.kutu('ahsap', (0, -.09, h - H / 2 - .05), (w + .30, .22, .08), yok='+y')
    z.kutu('ahsap', (0, -.045, h), (.045, .05, H), yok='+y-z+z')
    if bol > 1: z.kutu('ahsap', (0, -.045, h + H * .12), (w, .05, .045), yok='+y-x+x')
    if kep:
        for s in (-1, 1): z.kutu('boya', (s * (w / 2 + .09 + w * .24), -.045, h), (w * .48, .05, H + .04), r=(0, 0, s * R.uniform(.05, .35)), yok='', t=R.uniform(.8, 1.05))
    z.M = E_
def kapi_(z, x, y, w=1.02, H=2.05, z0=.0, sacak=True, fen=True):
    z.kutu('ahsap', (x, y - .02, z0 + H / 2), (w, .09, H), yok='+y-z', eks=2, t=.72)
    for s in (-1, 1): z.kutu('tas', (x + s * (w / 2 + .13), y - .05, z0 + H / 2), (.26, .20, H + .02), yok='+y-z', bol=1)
    z.kutu('tas', (x, y - .06, z0 + H + .15), (w + .62, .24, .30), yok='+y')
    for h in (.42, 1.62): z.kutu('demir', (x, y - .07, z0 + h), (w * .9, .03, .07), yok='+y')
    z.halka('demir', (x + w * .32, y - .10, z0 + 1.05), .07, .014, 10, 4, (0, 1, 0))
    z.kutu('tas', (x, y - .42, z0 - .10), (w + .5, .7, .22), yok='-z'); 
    if sacak:
        z.kutu('arduvaz', (x, y - .48, z0 + H + .72), (w + .95, 1.0, .07), r=(.42, 0, 0))
        for s in (-1, 1): z.kiris('ahsap', (x + s * (w / 2 + .28), y - .03, z0 + H + .05), (x + s * (w / 2 + .28), y - .82, z0 + H + .52), .08)
    if fen: fener(z, x + w / 2 + .62, y - .16, z0 + 2.1)
def fener(z, x, y, h, k=1.):
    z.kutu('demir', (x, y + .06, h + .24 * k), (.035, .30, .035)); z.kutu('cam', (x, y - .08, h), (.13 * k, .13 * k, .22 * k), t=1.6, yok='+z-z'); z.sil('demir', (x, y - .08, h + .17 * k), .13 * k, .12 * k, 6, .02); z.kutu('demir', (x, y - .08, h - .13 * k), (.17 * k, .17 * k, .035))
    for a in (-1, 1):
        for b in (-1, 1): z.kutu('demir', (x + a * .07 * k, y - .08 + b * .07 * k, h), (.018, .018, .24 * k), yok='-z+z')
def baca(z, x, y, z0, h, w=.62):
    z.kutu('tas', (x, y, z0 + h / 2), (w, w * .82, h), yok='-z', daral=.06, eks=0, bol=1); z.kutu('tas', (x, y, z0 + h + .06), (w + .18, w * .82 + .18, .14))
    for s in (-1, 1): z.sil('kiremit', (x + s * w * .22, y, z0 + h + .30), .10, .36, 7, .085)
def cati(z, x0, x1, y0, y1, h0, egim, yon='x', sac=.42, kal=.12, mt='arduvaz', sarkma=.06, alin='siva'):
    """beşik çatı; yon mahya yönü"""
    def P(u, v, h): return V(u, v, h) if yon == 'x' else V(v, u, h)
    a0, a1, b0, b1 = (x0, x1, y0, y1) if yon == 'x' else (y0, y1, x0, x1); c = (b0 + b1) / 2; hf = (b1 - b0) / 2; H = hf * egim; n = 4; m = 3; nx = max(2, int((a1 - a0) / 1.9))
    for s in (-1, 1):
        G = []; Ga = []
        for i in range(nx + 1):
            u = a0 - sac + (a1 - a0 + 2 * sac) * i / nx; sk = -sarkma * math.sin(PI * i / nx); r = []; ra = []
            for j in range(n + 1):
                q = j / n; v = c + s * (hf + sac) * (1 - q); h = h0 + H * (q * (hf + sac) - sac) / hf + sk * q + .10 * (1 - q) ** 3; r.append(P(u, v, h + kal)); ra.append(P(u, v, h))
            G.append(r); Ga.append(ra)
        tt = (s > 0) == (yon == 'x'); z.yuzey(mt, G, tf=lambda i, j: 1 + .10 * math.sin(i * 7.1 + j * 3.3)); z.yuzey('ahsap', Ga, t=.5)
        if True:
            for r, ra in ((G[0], Ga[0]), (G[-1], Ga[-1])):
                for j in range(n): z.kiris('ahsap', (r[j] + ra[j]) / 2 - V(0, 0, .06), (r[j + 1] + ra[j + 1]) / 2 - V(0, 0, .06), .07, .22, t=.8)
        z.kiris(mt, G[0][0] - V(0, 0, kal / 2), G[-1][0] - V(0, 0, kal / 2), .05, kal, t=.75)
    z.kiris(mt, P(a0 - sac, c, h0 + H + kal + .03), P(a1 + sac, c, h0 + H + kal + .03 - 0), .30, .13, t=.7, bol=1)
    for a, s in ((a0, -1), (a1, 1)):  # alınlık
        z.yuz(alin, [P(a, b0, h0), P(a, b1, h0), P(a, c, h0 + H)] if (s > 0) == (yon == 'x') else [P(a, b1, h0), P(a, b0, h0), P(a, c, h0 + H)], [(0, 0), (b1 - b0, 0), (hf, H)], 1.)
    return h0 + H
def duvar(z, m, x0, x1, y0, y1, h0, h1, t=1.):
    z.kutu(m, ((x0 + x1) / 2, (y0 + y1) / 2, (h0 + h1) / 2), (x1 - x0, y1 - y0, h1 - h0), yok='-z+z', t=t, eks=0)
def cerceve(z, x0, x1, y, h0, h1, n, yan=0, capraz=True):
    """ahşap karkas (−Y yüzü ya da yan yüz)"""
    def P(u, h): return V(u, y - .03, h) if yan == 0 else V(y + yan * .03, u, h)
    for h, q in ((h0 + .10, .20), (h1 - .09, .18)): z.kiris('ahsap', P(x0, h), P(x1, h), .12, q, yuk=(0, 0, 1))
    for i in range(n + 1): u = x0 + .08 + (x1 - x0 - .16) * i / n; z.kiris('ahsap', P(u, h0 + .2), P(u, h1 - .18), .15, .12, yuk=(0, 1, 0) if yan == 0 else (1, 0, 0))
    if capraz:
        a = (x1 - x0 - .16) / n
        z.kiris('ahsap', P(x0 + .16, h0 + .24), P(x0 + .02 + a, h1 - .22), .11, .13, yuk=(0, 1, 0) if yan == 0 else (1, 0, 0)); z.kiris('ahsap', P(x1 - .16, h0 + .24), P(x1 - .02 - a, h1 - .22), .11, .13, yuk=(0, 1, 0) if yan == 0 else (1, 0, 0))
def ev(ad, w, d, kat=2, mahya='x', kx=0., cumba=.34, egim=1.0, tente=False, baca_=1, z1=2.75, kepenk=True, dormer=0):
    z = bas(ad); x0, x1, y0, y1 = -w / 2, w / 2, -d / 2, d / 2
    z.kutu('tas', (0, 0, .14), (w + .28, d + .28, .56), yok='-z', t=.72); duvar(z, 'tas', x0, x1, y0, y1, .3, z1)
    for a in (x0, x1):
        for k in range(5): z.kutu('tas', (a, y0 + .10, .62 + k * .48), (.44 if k % 2 else .60, .30, .40), t=R.uniform(1.0, 1.2), yok='+y')
    kapi_(z, kx, y0, z0=.36, sacak=not tente)
    for px in ([-w * .30, w * .30] if abs(kx) < .3 else [-math.copysign(w * .24, kx)]): pencere(z, px, y0, 1.72, w=.82 if abs(kx) > .3 else .60, H=.95, kep=kepenk)
    h = z1; yy0 = y0; g = 0
    for k in range(1, kat):
        c = cumba if k == 1 else cumba * .5; g += c; yy0 = y0 - g; h1 = h + 2.42 - .12 * k
        z.kutu('ahsap', (0, (yy0 + y1) / 2, h + .08), (w + .10, y1 - yy0 + .06, .20), t=.8)
        for i in range(5): u = x0 + .22 + (w - .44) * i / 4; z.kiris('ahsap', (u, y0 - g + c + .02 if k > 1 else y0, h - .42), (u, yy0 + .08, h + .02), .11, .13); z.kutu('ahsap', (u, yy0 - .05, h + .08), (.15, .22, .17))
        duvar(z, 'siva', x0, x1, yy0, y1, h + .16, h1); n = max(4, int(w / 1.35)); cerceve(z, x0, x1, yy0, h + .16, h1, n)
        cerceve(z, yy0, y1, x1, h + .16, h1, 4, 1, k == 1); cerceve(z, yy0, y1, x0, h + .16, h1, 4, -1, k == 1)
        a = (w - .16) / n; js = [1, n - 2] if n > 4 else [1, 2]
        if n >= 5: js = sorted({1, n - 2, (n - 1) // 2})
        for j in js: pencere(z, x0 + .08 + a * (j + .5), yy0 - .02, (h + h1) / 2 + .14, w=min(.66, a - .34), H=1.02, kep=False, isik=R.random() < .72)
        for s, a_ in ((1, x1), (-1, x0)): pencere(z, a_ + s * .02, (yy0 + y1) / 2 + .55, (h + h1) / 2 + .14, yan=s, w=.55, H=.9, kep=False, isik=R.random() < .5)
        h = h1
    if mahya == 'x': t = cati(z, x0, x1, yy0, y1, h, egim, 'x')
    else:
        t = cati(z, x0, x1, yy0, y1, h, egim, 'y'); hh = (t - h)
        pencere(z, 0, yy0 - .02, h + hh * .36, w=.6, H=.85, kep=False); z.kiris('ahsap', (x0 * .62, yy0 - .03, h + hh * .10), (x1 * .62, yy0 - .03, h + hh * .10), .1, .15); z.kiris('ahsap', (0, yy0 - .03, h + hh * .62), (0, yy0 - .03, h + hh * .96), .14, .1, yuk=(0, 1, 0))
        z.kiris('ahsap', (0, yy0 - .75, t - .16), (0, yy0 + .3, t - .16), .16, .18); 
    for i in range(dormer):
        dx = (i - (dormer - 1) / 2) * w * .46; dy = yy0 + .95; dh = h + egim * .95 * ((y1 - yy0) / 2) / ((y1 - yy0) / 2); hy = yy0 + .55; b = h + egim * .55
        z.kutu('siva', (dx, hy + .7, b + .55), (1.05, 1.5, 1.15), yok='-z'); pencere(z, dx, hy - .05, b + .58, w=.5, H=.66, kep=False); cati(z, dx - .52, dx + .52, hy, hy + 1.9, b + 1.12, .95, 'y', sac=.18, kal=.08, sarkma=0)
    if baca_: baca(z, w * .27 * baca_, y1 * .30, h + (t - h) * .42, (t - h) * .72 + .7)
    if tente:
        G = [[V(x0 + .25 + (w - .5) * i / 8, y0 - .05 - 1.55 * j / 4, z1 - .25 - .62 * j / 4 - .10 * math.sin(PI * j / 4) + .03 * math.sin(i * 2.2)) for j in range(5)] for i in range(9)]; z.yuzey('tente', G, tf=lambda i, j: 1.05 if i % 2 else .62); z.yuzey('tente', [[p - V(0, 0, .012) for p in r] for r in G], ters=True, t=.4)
        for s in (-1, 1): z.kiris('ahsap', (s * (w / 2 - .3), y0 - 1.55, .0), (s * (w / 2 - .3), y0 - 1.55, z1 - .92), .09)
        z.kutu('ahsap', (-w * .22, y0 - .85, .52), (w * .42, .72, .08)); [z.kutu('ahsap', (-w * .22 + s * w * .19, y0 - .85, .25), (.07, .6, .5)) for s in (-1, 1)]
        for i in range(6): z.sil(('kiremit', 'boya', 'bez')[i % 3], (-w * .39 + i * w * .068, y0 - .85 + .12 * (i % 2), .66), .10, .20, 7, .085)
    z.kutu('demir', (x1 - .10, yy0 - .06, h / 2 + .2), (.07, .07, h - .2), yok='-z+z')  # yağmur borusu
    return z
ev('ev_a', 6.2, 6.6, 3, 'y', kx=-1.4, egim=1.25); ev('ev_b', 7., 6.8, 2, 'x', egim=.98, dormer=2); ev('ev_c', 5.6, 6.6, 3, 'y', kx=1.2, egim=1.42, cumba=.42, baca_=-1); ev('ev_d', 7., 6.8, 2, 'x', kx=1.9, egim=1.08, tente=True, dormer=1, baca_=-1); ev('ev_e', 6.6, 6.6, 3, 'x', kx=0., egim=.92, baca_=1); ev('ev_f', 6., 6.4, 2, 'y', kx=-1.2, egim=1.15, tente=False, baca_=-1)
# ---------- depo ----------
z = bas('depo'); w, d = 11., 6.
z.kutu('tas', (0, 0, .1), (w + .3, d + .3, .5), yok='-z', t=.7); duvar(z, 'tas', -w / 2, w / 2, -d / 2, d / 2, .2, 1.6); duvar(z, 'ahsap', -w / 2, w / 2, -d / 2, d / 2, 1.6, 3.5, t=.8); cerceve(z, -w / 2, w / 2, -d / 2, 1.6, 3.5, 8, 0, False); cerceve(z, -d / 2, d / 2, w / 2, 1.6, 3.5, 4, 1); cerceve(z, -d / 2, d / 2, -w / 2, 1.6, 3.5, 4, -1); cati(z, -w / 2, w / 2, -d / 2, d / 2, 3.5, .72, 'x', alin='ahsap')
for s in (-1, 1): z.kutu('ahsap', (s * .78, -d / 2 - .08, 1.45), (1.5, .10, 2.7), eks=2, t=.65, yok='+y'); [z.kutu('demir', (s * .78, -d / 2 - .15, h), (1.3, .03, .09)) for h in (.6, 2.3)]; fener(z, s * 2.1, -d / 2 - .1, 2.4, 1.2); pencere(z, s * 3.9, -d / 2 - .03, 2.5, w=.8, H=.6, kep=False)
z.kiris('ahsap', (0, -d / 2 + 1.5, 4.7), (0, -d / 2 - 1.3, 4.7), .2, .24); z.boru('ip', [(0, -d / 2 - 1.15, 4.6), (0, -d / 2 - 1.15, 2.9)], .02, 5); z.halka('demir', (0, -d / 2 - 1.15, 2.8), .1, .02, 10, 5, (0, 1, 0))
# ---------- sur, kule, kapı ----------
def siper(z, x0, x1, y, h, kal=.5, bos_=.62, dol=.95):
    n = max(1, round((x1 - x0) / (bos_ + dol))); a = (x1 - x0) / n
    for i in range(n): z.kutu('tas', (x0 + a * (i + .5), y, h + .42), (a * .60, kal, .84), t=R.uniform(.92, 1.12), yok='-z'); z.kutu('tas', (x0 + a * (i + .5), y, h + .88), (a * .60 + .10, kal + .12, .10), t=1.1)
z = bas('sur'); L = 6.
z.kutu('tas', (0, 0, .4), (L, 2.5, .9), yok='-z-x+x', t=.72); z.kutu('tas', (0, 0, 2.55), (L, 2., 3.6), yok='-z-x+x+z', eks=0, bol=2); z.kutu('tas', (0, 0, 4.45), (L, 2.5, .24), yok='-x+x', t=1.08); siper(z, -L / 2, L / 2, -1.0, 4.55); siper(z, -L / 2, L / 2, 1.0, 4.55)
for i in range(6): z.kutu('tas', (-L / 2 + .5 + i, -1.12, 4.2), (.24, .34, .34)); 
z.kutu('demir', (1.5, -1.08, 2.7), (.16, .10, .9), t=.2)
def kule_(z, x, y, r, h, n=12, ko=1.5, pen=True, sac=.45):
    z.boru('tas', [(x, y, 0), (x, y, .9), (x, y, h)], r, n, 1., rs=[r * 1.16, r * 1.04, r], kap=False); z.boru('tas', [(x, y, h), (x, y, h + .35), (x, y, h + 1.5)], r, n, 1.08, rs=[r, r + .32, r + .32], kap=True)
    for i in range(n): a = 2 * PI * (i + .5) / n; z.kutu('tas', (x + math.cos(a) * (r + .18), y + math.sin(a) * (r + .18), h + .12), (.34, .22, .34), r=(0, 0, a))
    z.boru('arduvaz', [(x, y, h + 1.35), (x, y, h + 1.75), (x, y, h + 1.6 + r * ko * .55), (x, y, h + 1.6 + r * ko * 1.25)], r, n, 1., rs=[r + .32 + sac, r + .12, r * .52, .04], kap=False); z.boru('ahsap', [(x, y, h + 1.36), (x, y, h + 1.34)], r, n, .4, rs=[r + .3 + sac, .1], kap=False)
    z.sil('demir', (x, y, h + 1.9 + r * ko * 1.25), .035, 1., 5, .01)
    if pen:
        for i, a in enumerate((-PI / 2, -PI / 2 + 1.1, -PI / 2 - 1.1)):
            q = Matrix.Translation((x + math.cos(a) * (r + .33), y + math.sin(a) * (r + .33), 0)) @ Matrix.Rotation(a + PI / 2, 4, 'Z'); E_ = z.M; z.M = z.M @ q; pencere(z, 0, 0, h + .92, w=.42, H=.7, kep=False); z.M = E_
        for k in range(2): z.kutu('cam', (x + math.cos(-PI / 2) * (r + .02), y - r * 1.02, 2.4 + k * (h - 3.6)), (.16, .10, .75), t=.9)
z = bas('kule'); kule_(z, 0, 0, 2.3, 6.6)
z = bas('kapi')  # açıklık 7.4 m
for s in (-1, 1): kule_(z, s * 5.9, 0, 2.15, 7.8, 12, 1.7)
KH = 4.3; AR = 3.55; n = 10
for yf in (-1.35, 1.35):
    for i in range(n):
        a, b = PI * i / n, PI * (i + 1) / n
        def P(t, r): return V(-math.cos(t) * r, yf, 2.0 + math.sin(t) * r * .72)
        q = [P(a, AR), P(b, AR), V(P(b, AR).x, yf, 5.6), V(P(a, AR).x, yf, 5.6)]; q = q if yf < 0 else q[::-1]; z.yuz('tas', q, [(p.x, p.z) for p in q], 1.)
        c = (a + b) / 2; p = P(c, AR + .16); z.kutu('tas', p + V(0, -.06 * (1 if yf < 0 else -1), 0), (.36, .34, (P(a, AR) - P(b, AR)).length * 1.02), r=(0, math.atan2(math.sin(c) * .72, math.cos(c)) * -1 + PI / 2 - PI / 2 if False else -(c - PI / 2) * .82 + PI / 2, 0), t=1.18)
    for s in (-1, 1): z.kutu('tas', (s * (AR + .1), yf * .98, 1.0), (.5, .4, 2.2), t=1.12, yok='-z')
for i in range(n):  # kemer içi
    a, b = PI * i / n, PI * (i + 1) / n; P = lambda t, y: V(-math.cos(t) * AR, y, 2.0 + math.sin(t) * AR * .72); z.yuz('tas', [P(a, 1.35), P(b, 1.35), P(b, -1.35), P(a, -1.35)], [(0, i * .5), (0, i * .5 + .5), (2.7, i * .5 + .5), (2.7, i * .5)], .7)
for s in (-1, 1): z.kutu('tas', (s * AR, 0, 1.0), (.12, 2.7, 2.0), yok='-z', t=.8); z.kutu('ahsap', (s * (AR - .1), -.1, 1.75), (.14, 2.3, 3.3), eks=2, t=.62, yok='-z'); [z.kutu('demir', (s * (AR - .19), -.1, h), (.03, 2.1, .12)) for h in (.7, 1.8, 2.8)]
z.kutu('tas', (0, 0, 5.7), (8.4, 3.1, .26), t=1.1); duvar(z, 'siva', -4., 4., -1.5, 1.5, 5.8, 7.9); cerceve(z, -4., 4., -1.5, 5.8, 7.9, 7)
for x in (-2.7, -.95, .95, 2.7): pencere(z, x, -1.52, 6.95, w=.6, H=1., kep=False)
cati(z, -4., 4., -1.5, 1.5, 7.9, 1.15, 'x', sac=.35)
for i in range(9): z.kutu('demir', (-2.6 + i * .65, .55, 4.05 + .4 * math.sin(PI * i / 8)), (.07, .07, .8 + .8 * math.sin(PI * i / 8)), daral=0)
for s in (-1, 1): fener(z, s * 4.35, -1.75, 3.0, 1.9)
G = [[V(-.62 + 1.24 * i / 4, -1.66 - .05 * math.sin(i * 1.7 + j * .8), 5.5 - 2.2 * j / 6 - (0 if j < 6 else .22 * (1 - abs(i - 2) / 2))) for j in range(7)] for i in range(5)]
for k in (-1, 1): z.M = Matrix.Translation((k * 5.9, -.86, 1.3)); z.yuzey('sancak', G, t=1.); z.yuzey('sancak', [[p + V(0, .01, 0) for p in r] for r in G], ters=True, t=.5); z.kiris('ahsap', (-.74, -1.66, 5.54), (.74, -1.66, 5.54), .06); z.kutu('pirinc', (0, -1.72, 4.55), (.36, .02, .36), r=(0, PI / 4, 0))
z.M = Matrix.Identity(4)
# ---------- rıhtım ----------
z = bas('rihtim'); L = 6.
z.kutu('tas', (0, .5, -1.1), (L, 1., 2.3), yok='-x+x+y-z', eks=0, bol=2, t=.8)
for i in range(4): z.kutu('tas', (-L / 2 + .75 + i * 1.5, .42, .02), (1.47, 1.12, .24), t=R.uniform(.95, 1.15), yok='-z')
for i in range(3): z.boru('ahsap', [(-2 + i * 2, -.17, -2.4), (-2 + i * 2, -.17, .22)], .15, 8, .7)
z.kutu('ahsap', (0, -.2, -.42), (L, .12, .26), t=.72)
z = bas('baba_'); z.boru('demir', [(0, 0, 0), (0, 0, .1), (0, 0, .5), (0, 0, .62), (0, 0, .72)], .17, 10, 1., rs=[.24, .17, .15, .22, .17])
for k in range(3): z.halka('ip', (0, 0, .22 + k * .06), .20, .03, 12, 5)
z = bas('vinc')
z.kutu('ahsap', (0, 0, .2), (2.6, 2.6, .4), t=.8); 
for s in (-1, 1): z.kiris('ahsap', (s * .8, 0, .4), (0, 0, 4.2), .2); z.kiris('ahsap', (0, s * .8, .4), (0, 0, 3.4), .16)
z.kiris('ahsap', (0, 0, .4), (0, 0, 5.2), .28); z.kiris('ahsap', (0, 1.1, 3.6), (0, -4.3, 6.3), .24, .3); z.kiris('ahsap', (0, .1, 2.2), (0, -2.3, 5.1), .15); z.boru('ip', [(0, -4.2, 6.2), (0, -4.2, 2.3)], .028, 5); z.sil('demir', (0, -4.2, 6.15), .2, .1, 12, eks='x'); z.kutu('demir', (0, -4.2, 2.2), (.12, .12, .26)); z.fici('ahsap', 'demir', (0, -4.2, 1.55), .36, .95); z.halka('ip', (0, -4.2, 1.9), .37, .03, 12, 5)
for s in (-1, 1): z.halka('ahsap', (s * 1.05, .5, 1.25), .8, .06, 16, 5, (1, 0, 0)); [z.kiris('ahsap', (s * 1.05, .5, 1.25), (s * 1.05, .5 + .8 * math.cos(a), 1.25 + .8 * math.sin(a)), .06) for a in [i * PI / 3 for i in range(6)]]
z.sil('ip', (0, .5, 1.25), .24, 1.6, 10, eks='x')
z = bas('masa')  # kâtibin rıhtım masası + tente
z.kutu('ahsap', (0, 0, .78), (1.9, .85, .07), bol=1); [z.kutu('ahsap', (sx * .82, sy * .32, .38), (.09, .09, .76)) for sx in (-1, 1) for sy in (-1, 1)]; z.kutu('ahsap', (0, .30, .5), (1.6, .04, .44)); z.kutu('ahsap', (0, 1.0, .46), (.52, .46, .05)); [z.kutu('ahsap', (a * .21, 1.0 + b * .18, .22), (.05, .05, .44)) for a in (-1, 1) for b in (-1, 1)]; z.kutu('ahsap', (0, 1.24, .82), (.5, .04, .66))
for s in (-1, 1): z.kiris('ahsap', (s * 1.55, -.85, 0), (s * 1.55, -.85, 2.45), .09); z.kiris('ahsap', (s * 1.55, 1.7, 0), (s * 1.55, 1.7, 2.95), .09); z.kiris('ahsap', (s * 1.55, -.95, 2.42), (s * 1.55, 1.8, 2.98), .07)
G = [[V(-1.75 + 3.5 * i / 10, -1.05 + 2.95 * j / 6, 2.46 + .56 * j / 6 - .10 * math.sin(PI * i / 10) * math.sin(PI * j / 6)) for j in range(7)] for i in range(11)]; z.yuzey('tente', G, tf=lambda i, j: 1.05 if i % 2 else .62, ters=True); z.yuzey('tente', [[p - V(0, 0, .015) for p in r] for r in G], t=.35)
G = [[V(-1.75 + 3.5 * i / 20, -1.06, 2.46 - .26 * j - (.07 * abs(math.sin(PI * i / 2)) if j else 0)) for j in range(2)] for i in range(21)]; z.yuzey('tente', G, tf=lambda i, j: 1.05 if (i // 2) % 2 else .62); fener(z, 1.2, -.75, 2.05, 1.3)
# ---------- sokak eşyası ----------
z = bas('direk'); z.kutu('tas', (0, 0, .16), (.42, .42, .34), daral=.25, yok='-z'); z.boru('demir', [(0, 0, .3), (0, 0, 2.7)], .05, 7, rs=[.065, .045]); z.boru('demir', [(0, 0, 2.6), (0, -.12, 2.92), (0, -.42, 3.02), (0, -.6, 2.92)], .025, 5); fener(z, 0, -.52, 2.68, 1.55)
z = bas('fici3'); z.fici('ahsap', 'demir', (-.36, 0, .43)); z.fici('ahsap', 'demir', (.32, .12, .43)); z.fici('ahsap', 'demir', (0, .1, 1.14), .28, .8, eks='x')
z = bas('sandik3'); z.kutu('ahsap', (0, 0, .36), (.95, .75, .72), eks=0, yok='-z'); z.kutu('ahsap', (.95, .1, .28), (.7, .7, .56), r=(0, 0, .2), yok='-z'); z.kutu('ahsap', (.1, .02, .98), (.72, .6, .52), r=(0, 0, -.12), yok='-z'); [z.kutu('demir', (s * .36, 0, .36), (.05, .78, .74)) for s in (-1, 1)]
z.yuzey('bez', [[V(.62 + .7 * i / 5, -.32 + .8 * j / 5, .60 + .14 * math.sin(PI * i / 5) * math.sin(PI * j / 5)) for j in range(6)] for i in range(6)], ters=False)
z = bas('araba')
z.kutu('ahsap', (0, 0, .82), (1.35, 2.5, .08), eks=1, bol=1); [z.kutu('ahsap', (s * .68, 0, 1.08), (.05, 2.5, .44), eks=1) for s in (-1, 1)]; z.kutu('ahsap', (0, 1.25, 1.08), (1.35, .05, .44)); [z.kiris('ahsap', (s * .5, -1.2, .8), (s * .42, -2.9, .50), .08) for s in (-1, 1)]; z.sil('demir', (0, .2, .62), .05, 1.75, 6, eks='x')
for s in (-1, 1): z.halka('ahsap', (s * .82, .2, .62), .56, .055, 18, 5, (1, 0, 0)); z.halka('demir', (s * .82, .2, .62), .60, .03, 18, 4, (1, 0, 0)); [z.kiris('ahsap', (s * .82, .2, .62), (s * .82, .2 + .55 * math.cos(a), .62 + .55 * math.sin(a)), .05) for a in [i * PI / 4 for i in range(8)]]
z.fici('ahsap', 'demir', (-.25, .7, 1.28), .28, .82); z.yuzey('bez', [[V(-.6 + 1.2 * i / 6, -1.1 + 1.4 * j / 5, .9 + .42 * math.sin(PI * i / 6) ** .6 * math.sin(PI * j / 5) ** .6) for j in range(6)] for i in range(7)], ters=False)
z = bas('tezgah'); z.kutu('ahsap', (0, 0, .82), (2.5, .95, .08)); [z.kutu('ahsap', (a * 1.15, b * .38, .4), (.09, .09, .8)) for a in (-1, 1) for b in (-1, 1)]; z.kutu('ahsap', (0, -.44, .5), (2.4, .04, .5))
for s in (-1, 1): z.kiris('ahsap', (s * 1.2, -.55, .8), (s * 1.2, -.55, 2.25), .07); z.kiris('ahsap', (s * 1.2, .5, .8), (s * 1.2, .5, 2.65), .07)
G = [[V(-1.4 + 2.8 * i / 8, -.95 + 1.6 * j / 5, 2.18 + .52 * j / 5 - .08 * math.sin(PI * j / 5)) for j in range(6)] for i in range(9)]; z.yuzey('tente', G, tf=lambda i, j: 1.05 if i % 2 else .6, ters=True); z.yuzey('tente', [[p - V(0, 0, .014) for p in r] for r in G], t=.35)
for i in range(14): z.sil(('kiremit', 'boya', 'bez', 'pirinc')[i % 4], (-1.05 + (i % 7) * .35, -.2 + .38 * (i // 7), .98), .11, .24, 7, .07 + .03 * (i % 3))
z = bas('sandal')
G = []
for i in range(11): u = i / 10; b = .72 * math.sin(PI * min(1, .12 + u * .88)) ** .55; k = .42 + .25 * abs(u - .5) ** 2 * 4 * .6; G.append([V(b * math.cos(a) * 1., -2. + 4. * u, k + (.45) * (-math.sin(a)) * (1 if b > .1 else .4)) for a in [PI * j / 8 for j in range(9)]])
z.yuzey('ahsap', G, tf=lambda i, j: .8 + .12 * (j % 2)); z.yuzey('ahsap', [[V(p.x * .93, p.y, p.z + .04) for p in r] for r in G], ters=True, t=.6); [z.kutu('ahsap', (0, y, .36), (1.25, .24, .05)) for y in (-.7, .5)]; z.kiris('ahsap', (-.4, -1.2, .5), (.35, 1.5, .55), .06)
z = bas('flama')  # sokak üstü flama ipi (7 m)
N = 24; ip = [V(-3.6 + 7.2 * i / N, 0, 4.7 - 1.0 * (1 - (2 * i / N - 1) ** 2)) for i in range(N + 1)]; z.boru('ip', ip, .018, 4)
for i in range(1, N, 2): p = ip[i]; z.yuz('sancak' if (i // 2) % 2 else 'tente', [p + V(-.2, -.01, 0), p + V(.02, -.05, -.52), p + V(.2, -.01, 0)], [(0, 0), (.2, .5), (.4, 0)], R.uniform(.8, 1.1)); z.yuz('sancak' if (i // 2) % 2 else 'tente', [p + V(.2, .01, 0), p + V(.02, -.03, -.52), p + V(-.2, .01, 0)], [(0, 0), (.2, .5), (.4, 0)], .7)
z = bas('camasir'); ip = [V(-2.2 + 4.4 * i / 14, 0, 2.5 - .3 * (1 - (2 * i / 14 - 1) ** 2)) for i in range(15)]; z.boru('ip', ip, .012, 4); [z.kiris('ahsap', (s * 2.2, 0, 0), (s * 2.2, 0, 2.55), .08) for s in (-1, 1)]
for k, (a, w_, h_) in enumerate(((-1.7, .7, .9), (-.7, .5, .7), (.1, .9, 1.1), (1.25, .6, .8))): G = [[V(a + w_ * i / 5, .06 * math.sin(i * 1.4 + j * .9 + k) * j / 4, 2.28 - h_ * j / 4) for j in range(5)] for i in range(6)]; z.yuzey('bez', G, t=(1.1, .8, 1.2, .95)[k]); z.yuzey('bez', [[p + V(0, .01, 0) for p in r] for r in G], ters=True, t=.7)
z = bas('agac'); rr = random.Random(3)
def dal(p, d, L, r, k):
    pts = [p]; q = Vector(p); dd = Vector(d)
    for i in range(3): dd = (dd + V(rr.uniform(-.25, .25), rr.uniform(-.25, .25), rr.uniform(-.05, .2))).normalized(); q = q + dd * L / 3; pts.append(q.copy())
    z.boru('ahsap', pts, r, 6 if k > 1 else 4, .55, rs=[r, r * .85, r * .7, r * .5], kap=False)
    if k > 0:
        for i in range(3 if k > 1 else 2): a = rr.uniform(0, 2 * PI); dal(pts[-1] if i else pts[2], (dd + V(math.cos(a), math.sin(a), .25) * .8).normalized(), L * .68, r * .55, k - 1)
dal(V(0, 0, 0), V(.08, 0, 1), 2.2, .17, 3); z.kutu('tas', (0, 0, .12), (1.3, 1.3, .3), yok='-z')
z = bas('bank'); z.kutu('ahsap', (0, 0, .46), (1.7, .42, .07)); [z.kutu('tas', (s * .65, 0, .21), (.18, .38, .42), yok='-z') for s in (-1, 1)]
if __name__ == '__main__':
    L = []
    for i, y in enumerate(AD): o = y.nesne(); o.location = ((i % 6) * 26, (i // 6) * 26, 0); L.append(o)
    me = bpy.data.meshes.new('yer'); me.from_pydata([(-40, -40, 0), (200, -40, 0), (200, 200, 0), (-40, 200, 0)], [], [(0, 1, 2, 3)]); yer = bpy.data.objects.new('yer', me); C.collection.objects.link(yer); C.view_layer.update()
    ORN = 12 if '--bak' in sys.argv else 40
    rih = [o for o in L if o.name == 'rihtim']; golge([o for o in L if o not in rih], 2.4, ORN); yer.location.z = -30; C.view_layer.update(); golge(rih, 1.6, ORN); yer.location.z = 0
    for o in L: yumusat(o, 32)
    if '--bak' in sys.argv:
        RK = {'tas': 0x7a7b78, 'siva': 0xb0a48e, 'ahsap': 0x4a3526, 'arduvaz': 0x3c464e, 'demir': 0x33363a, 'cam': 0xffb050, 'boya': 0x3e5a5c, 'tente': 0x7a3a34, 'bez': 0xa89a80, 'ip': 0x9a8460, 'pirinc': 0xb08a48, 'sancak': 0x2A6F75, 'kiremit': 0x8a4a34}
        bak('kasaba', [((22, -30, 20), (32, 0, 3), 30), ((118, -16, 14), (100, 2, 3), 30), ((40, 4, 14), (40, 28, 3), 34), ((110, 2, 14), (110, 26, 2), 34), ((30, 36, 12), (52, 54, 1), 34), ((100, 34, 10), (104, 54, 1), 40)], RK)
    else:
        bpy.data.objects.remove(yer)
        for o in L: o.location = (0, 0, 0)
        ver('kasaba')
        for o in L: print(o.name, sum(len(p.vertices) - 2 for p in o.data.polygons), end=' ')
