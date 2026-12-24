"""Yolcu gemisi: klinker kaplama tekne, kıç kamarası (kapısı menteşeli), dümen, direk, halatlar. +X pruva, +Y iskele, Z yukarı; su hattı z=0.
Hareketli parçalar ayrı düğüm: kapi, mandal, dumen, borda (iskele geçidi), tahta (iniş tahtası), boom'suz serenle seren. python gemi.py [--bak]"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yapi import *
GZ, KZ = 1.50, 3.62          # ana güverte, kıç üstü
KX0, KX1 = -11.3, -5.9       # kamara
def ss(a, b, x): t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def en(x): return 3.25 * max(0, 1 - abs(x / 12.9) ** 3.0) ** .62 if x > 0 else 3.25 * (1 - .40 * abs(x / 12.) ** 2.6)
def ust(x): return 2.66 + (1.25 * (x / 12.6) ** 2.4 if x > 0 else .55 * (-x / 12.) ** 2)
def alt(x): return -1.45 + (1.9 * ss(7.5, 12.9, x) if x > 0 else 1.1 * ss(-8, -12, x))
def kes(x, s):  # borda eğrisi: s 0 omurga → 1 küpeşte
    b = en(x); zt, zk = ust(x), alt(x); p = 1.75 - .6 * ss(5, 12.5, x); return V(x + (.55 * s ** 2 * ss(8, 12.9, x)), b * (1 - max(0, 1 - s) ** p) ** .62 * (1 + .03 * math.sin(s * 3)), zk + (zt - zk) * s)
def ic(x, z):  # iç yarı genişlik (güverte hizası)
    lo, hi = 0, 1
    for _ in range(24): m = (lo + hi) / 2; (lo, hi) = (m, hi) if kes(x, m).z < z else (lo, m)
    return kes(x, lo).y - .10
Y = Yapi('govde')
IST = [-12 + i * 24.9 / 34 for i in range(35)]; GA, GB = 2.35, 3.65  # sancak geçidi (küpeştede açıklık)
KAT = 13
for sg in (1, -1):
    for k in range(KAT):
        s0, s1 = k / KAT, (k + 1) / KAT
        for i in range(len(IST) - 1):
            x0, x1 = IST[i], IST[i + 1]; t = 1 + .13 * math.sin(k * 7.3 + int((i + k * 3) / 6) * 4.1)
            if sg < 0 and k >= KAT - 3 and x1 > GA and x0 < GB:
                if x0 < GA: x1 = GA
                elif x1 > GB: x0 = GB
                else: continue
            def P(x, s, o): q = kes(x, s); return V(q.x, sg * (q.y + o), q.z)
            a, b, c, d = P(x0, s0, .045), P(x1, s0, .045), P(x1, s1 + .012, .0), P(x0, s1 + .012, .0); q = [a, b, c, d]; w = (kes(0, s1) - kes(0, s0)).length; uv = [(x0, k * .31), (x1, k * .31), (x1, k * .31 + w), (x0, k * .31 + w)]
            if sg > 0: q = q[::-1]; uv = uv[::-1]
            Y.yuz('govde', q, uv, t); e = P(x0, s0, .045), P(x1, s0, .045), P(x1, s0, 0), P(x0, s0, 0); Y.yuz('govde', e if sg > 0 else e[::-1], [(x0, 0), (x1, 0), (x1, .05), (x0, .05)], t * .7)
            # iç yüz
            if s1 > .55: a, b, c, d = P(x0, s0, -.07), P(x1, s0, -.07), P(x1, s1, -.07), P(x0, s1, -.07); q = [a, b, c, d]; q = q if sg > 0 else q[::-1]; uv2 = [(x0, k * .31), (x1, k * .31), (x1, k * .31 + w), (x0, k * .31 + w)]; Y.yuz('ahsap', q, uv2 if sg > 0 else uv2[::-1], t)
    # borda kuşakları ve küpeşte
    for s, h, w in ((.60, .13, .10), (.80, .10, .08)):
        for i in range(len(IST) - 1):
            x0, x1 = IST[i], IST[i + 1]
            if sg < 0 and s > .78 and x1 > GA and x0 < GB: continue
            a, b = kes(x0, s), kes(x1, s); Y.kiris('ahsap', (a.x, sg * (a.y + .05), a.z), (b.x + .01, sg * (b.y + .05), b.z), w, h, .82)
    for i in range(len(IST) - 1):
        x0, x1 = IST[i], IST[i + 1]
        if sg < 0 and x1 > GA and x0 < GB:
            if x0 < GA: x1 = GA
            elif x1 > GB: x0 = GB
            else: continue
        a, b = kes(x0, 1), kes(x1, 1); Y.kiris('ahsap', (a.x, sg * (a.y - .03), a.z + .035), (b.x + .015, sg * (b.y - .03), b.z + .035), .26, .075, 1.05)
    for i in range(18):  # iç ıskarmozlar
        x = -5.4 + i * .92
        if x > 11 or (sg < 0 and GA - .1 < x < GB + .1): continue
        a = kes(x, .74); b = kes(x, .985); z0 = GZ; y0 = ic(x, GZ); Y.kiris('ahsap', (x, sg * (y0 - .03), z0), (x, sg * (b.y - .15), b.z - .02), .11, .13, .85, yuk=(1, 0, 0))
# omurga, baş ve kıç bodoslaması, ayna kıç
Y.kiris('ahsap', (-11.4, 0, -1.55), (8.2, 0, -1.55), .26, .34, .7)
bod = [V(8, 0, -1.5), V(10.2, 0, -.9), V(11.9, 0, .5), V(12.95, 0, 2.2), V(13.45, 0, 4.1), V(13.35, 0, 5.0)]
for a, b in zip(bod[:-1], bod[1:]): Y.kiris('ahsap', a - (b - a) * .04, b, .30, .34, .8, yuk=(0, 1, 0))
Y.boru('ahsap', [V(13.35, 0, 4.9), V(13.25, 0, 5.35), V(12.95, 0, 5.55), V(12.72, 0, 5.36), V(12.80, 0, 5.12)], .16, 8, .9, rs=[.17, .16, .14, .12, .09])
kk = [kes(-12, i / 10) for i in range(11)]
for i in range(10): a, b = kk[i], kk[i + 1]; Y.yuz('govde', (V(-12, -a.y - .04, a.z), V(-12, -b.y - .04, b.z), V(-12, b.y + .04, b.z), V(-12, a.y + .04, a.z)), ((-a.y, a.z), (-b.y, b.z), (b.y, b.z), (a.y, a.z)), 1 + .1 * math.sin(i * 5))
Y.kiris('ahsap', (-12.12, 0, -1.5), (-12.3, 0, 2.9), .24, .26, .8, yuk=(1, 0, 0)); Y.kutu('ahsap', (-12.65, 0, .1), (.75, .09, 2.9), t=.75)  # dümen yelpazesi
# ana güverte: ayrı tahtalar
def guverte(x0, x1, z, yf, m='guverte', w=.215, delik=None, L=3.4):
    Y.kutu('ahsap', ((x0 + x1) / 2, 0, z - .055), (x1 - x0, .02, .02), t=.2); n = int(3.3 / w) + 1
    for j in range(-n, n):
        yc = (j + .5) * w; o = (j * 1.37) % L; x = x0 - o
        while x < x1:
            a, b = max(x, x0), min(x + L, x1); x += L
            if b - a < .05: continue
            N = max(1, int((b - a) / 1.1)); t = 1 + R.uniform(-.15, .13)
            for k in range(N):
                p0, p1 = a + (b - a) * k / N, a + (b - a) * (k + 1) / N; e0, e1 = yf(p0), yf(p1); y0, y1 = yc - w / 2 + .006, yc + w / 2 - .006
                if min(abs(y0), abs(y1)) > max(e0, e1): continue
                if delik and delik[0] < (p0 + p1) / 2 < delik[1] and abs(yc) < delik[2]: continue
                cl = lambda y, e: max(-e, min(e, y)); q = [(p0 + .004 * (k == 0), cl(y0, e0), z), (p1 - .004 * (k == N - 1), cl(y0, e1), z), (p1 - .004 * (k == N - 1), cl(y1, e1), z), (p0 + .004 * (k == 0), cl(y1, e0), z)]; Y.yuz(m, q, [(p0, j * .37), (p1, j * .37), (p1, j * .37 + w), (p0, j * .37 + w)], t)
    G = [[(x0 + (x1 - x0) * i / 12, s * yf(x0 + (x1 - x0) * i / 12), z - .022) for s in (-1, 1)] for i in range(13)]; Y.yuzey('ahsap', G, t=.10)
AMB = (3.0, 5.3, .95)
guverte(KX0, 11.7, GZ, lambda x: ic(x, GZ), delik=None)
Y.M = Matrix.Identity(4)
# ambar ağzı: mezarna + ızgara
x0, x1, hy = AMB
for s in (1, -1): Y.kutu('ahsap', ((x0 + x1) / 2, s * (hy + .05), GZ + .15), (x1 - x0 + .2, .12, .30), t=.8)
for x in (x0, x1): Y.kutu('ahsap', (x, 0, GZ + .15), (.12, 2 * hy, .30), t=.8)
Y.kutu('ahsap', ((x0 + x1) / 2, 0, GZ + .10), (x1 - x0, hy * 2, .03), t=.12)
for i in range(12): Y.kutu('ahsap', (x0 + .12 + i * (x1 - x0 - .24) / 11, 0, GZ + .265), (.065, hy * 2, .05), t=.95 + .1 * math.sin(i * 3))
for i in range(9): Y.kutu('ahsap', ((x0 + x1) / 2, -hy + .1 + i * (2 * hy - .2) / 8, GZ + .245), (x1 - x0, .065, .05), t=.9)
# ---- kıç kamarası ----
KY = .72; KG = .50  # kapı merkezi, yarı genişlik
yi = lambda x: ic(x, GZ + .7)
def perde(x, kapi):  # tahta bölme (iki yüzlü)
    e = yi(x) + .05; n = int(2 * e / .235); w = 2 * e / n
    for i in range(n):
        y = -e + (i + .5) * w; z0, z1 = GZ, KZ - .02
        if kapi and abs(y - KY) < KG + w * .5:
            z0 = GZ + 1.93
            a, b = max(y - w / 2, -9), y + w / 2
            if y - w / 2 < KY - KG: Y.kutu('ahsap', ((y - w / 2 + KY - KG) / 2 * 0 + x, (y - w / 2 + KY - KG) / 2, (GZ + z0) / 2), (.07, KY - KG - y + w / 2, z0 - GZ), eks=2)
            if y + w / 2 > KY + KG: Y.kutu('ahsap', (x, (y + w / 2 + KY + KG) / 2, (GZ + z0) / 2), (.07, y + w / 2 - KY - KG, z0 - GZ), eks=2)
        Y.kutu('ahsap', (x, y, (z0 + z1) / 2), (.07 + .012 * (i % 2), w - .008, z1 - z0), eks=2, bol=3 if z1 - z0 > 1 else 1)
perde(KX1, True)
for s in (-1, 1): Y.kutu('ahsap', (KX1 + .01, KY + s * (KG + .06), GZ + .99), (.17, .13, 1.98), t=.78)
Y.kutu('ahsap', (KX1 + .01, KY, GZ + 2.0), (.19, 2 * KG + .30, .15), t=.78); Y.kutu('ahsap', (KX1 + .01, KY, GZ + .035), (.20, 2 * KG, .07), t=.8)
# kıç üstü güvertesi, kirişler, korkuluk
guverte(KX0 - .65, KX1 + .28, KZ, lambda x: ic(x, KZ - 1.0) + .08)
Y.kiris('ahsap', (KX1 + .26, -yi(KX1) - .15, KZ - .10), (KX1 + .26, yi(KX1) + .15, KZ - .10), .12, .24, .8)
for i in range(7):
    x = KX0 + .3 + i * (KX1 - KX0 - .45) / 6; e = yi(x) + .04; Y.kiris('ahsap', (x, -e, KZ - .14), (x, e, KZ - .14), .15, .17, .72)
    for s in (1, -1): Y.kiris('ahsap', (x, s * (e - .02), GZ + 1.35), (x, s * (e - .42), KZ - .20), .10, .12, .75, yuk=(1, 0, 0)); Y.kiris('ahsap', (x, s * (ic(x, GZ) - .02), GZ), (x, s * (e - .01), KZ - .1), .12, .12, .74, yuk=(1, 0, 0))
YK = lambda x: min(ic(x, KZ - 1.0) + .02, ic(x, KZ - 1.) + .02)
def korkuluk(p, q, n, h=.92):
    p, q = Vector(p), Vector(q); d = q - p
    for i in range(n + 1): a = p + d * i / n; Y.sil('ahsap', (a.x, a.y, a.z + h / 2), .038, h, 6, t=.9); Y.sil('ahsap', (a.x, a.y, a.z + h * .52), .058, .12, 6, t=.9)
    Y.kiris('ahsap', p + V(0, 0, h), q + V(0, 0, h), .13, .075, 1.05); Y.kiris('ahsap', p + V(0, 0, .10), q + V(0, 0, .10), .08, .05, .9)
xk = KX1 + .24; ee = YK(KX1)
korkuluk((xk, -ee + 1.05, KZ), (xk, ee, KZ), 13)
for s in (1, -1):
    P_ = [KX1 + .24, -8, -10, KX0 - .60]
    for a, b in zip(P_[:-1], P_[1:]): korkuluk((a, s * YK(a), KZ), (b, s * YK(b), KZ), 6)
korkuluk((KX0 - .62, -YK(KX0 - .6), KZ), (KX0 - .62, YK(KX0 - .6), KZ), 10)
# yan duvarların üstü (küpeşteden kıç üstüne)
for s in (1, -1):
    for i in range(8):
        xa, xb = KX0 - .7 + i * (KX1 - KX0 + .98) / 8, KX0 - .7 + (i + 1) * (KX1 - KX0 + .98) / 8; a, b = kes(xa, 1), kes(xb, 1)
        for (o, tr) in ((.02, s < 0), (-.05, s > 0)): q = [(xa, s * (a.y + o), a.z), (xb, s * (b.y + o), b.z), (xb, s * (YK(xb) + .06 + o), KZ), (xa, s * (YK(xa) + .06 + o), KZ)]; uv = [(xa, a.z), (xb, b.z), (xb, KZ), (xa, KZ)]; Y.yuz('ahsap', q if tr else q[::-1], uv if tr else uv[::-1], 1 + .06 * math.sin(i))
for s in (1, -1):  # kamara pencereleri: içte ve dışta çerçeve + cam
    for x in (-8.9, -7.2):
        y = s * (yi(x) + .02); Y.kutu('cam', (x, y, GZ + 1.32), (.40, .20, .30), t=1.)
        for d in (-.23, .23): Y.kutu('ahsap', (x + d, y, GZ + 1.32), (.07, .30, .44), t=.8)
        for d in (-.185, .185): Y.kutu('ahsap', (x, y, GZ + 1.32 + d), (.52, .30, .07), t=.8)
        Y.kutu('demir', (x, y, GZ + 1.32), (.025, .23, .32), t=.8)
perde(KX0, False)
# sıralar, ranza, sandık, masa
for s in (1, -1):
    for xa, xb in ((-10.6, -8.5), (-8.35, -6.6)):
        y = s * (yi((xa + xb) / 2) - .42)
        for k in range(3): Y.kutu('ahsap', ((xa + xb) / 2, y + s * (k - 1) * .155, GZ + .445), (xb - xa, .148, .045))
        for x in (xa + .12, xb - .12): Y.kutu('ahsap', (x, y, GZ + .21), (.07, .40, .42), t=.8)
        Y.kutu('ahsap', ((xa + xb) / 2, y + s * .20, GZ + .30), (xb - xa, .03, .12), t=.8)
Y.kutu('ahsap', (-9.6, 0, GZ + .24), (.95, .55, .42), t=.9); Y.kutu('ahsap', (-9.6, 0, GZ + .50), (1.0, .60, .12), t=1.0)
for x in (-9.95, -9.25): Y.kutu('demir', (x, 0, GZ + .29), (.05, .62, .55), t=.9)
Y.fici('ahsap', 'demir', (-10.75, .15, GZ + .43), .30, .86); Y.fici('ahsap', 'demir', (-10.75, -.60, GZ + .36), .25, .72)
for (x, y, r) in ((-10.8, 1.0, .27), (-10.55, 1.42, .22)): Y.boru('bez', [(x, y, GZ), (x, y, GZ + .18), (x + .02, y, GZ + .40), (x + .03, y + .02, GZ + .52), (x + .02, y, GZ + .60)], r, 9, .9, rs=[r * .85, r * 1.05, r, r * .45, r * .55])
# merdiven (sancak): ana güverteden kıç üstüne
my = -ee + .52
for i in range(9): t = i / 9; Y.kutu('ahsap', (KX1 + 1.78 - t * 1.72, my, GZ + .235 * (i + 1) - .02), (.25, .82, .045))
for s in (-1, 1): Y.kiris('ahsap', (KX1 + 1.95, my + s * .44, GZ + .02), (KX1 + .20, my + s * .44, KZ - .02), .06, .24, .82); Y.kiris('ahsap', (KX1 + 1.90, my + s * .46, GZ + .95), (KX1 + .22, my + s * .46, KZ + .92), .06, .07, 1.05); Y.sil('ahsap', (KX1 + 1.88, my + s * .46, GZ + .50), .04, 1.0, 6)
# ---- direk ve arma ----
DX = 1.15; Y.boru('ahsap', [(DX, 0, GZ - .05), (DX, 0, 5), (DX, 0, 9), (DX, 0, 13), (DX, 0, 15.6)], .23, 12, .95, rs=[.25, .235, .21, .165, .09])
for z in (GZ + .32, GZ + .9, 4.4, 7.2, 10.4): Y.boru('demir', [(DX, 0, z - .035), (DX, 0, z + .035)], .25, 12, .85, rs=[.262 - (z - 1.5) * .006] * 2, kap=False)
Y.sil('ahsap', (DX, 0, GZ + .10), .40, .20, 10, t=.8)  # yaka
for s in (-1, 1): Y.kutu('ahsap', (DX + .62, s * .42, GZ + .55), (.13, .13, 1.1), t=.85)
Y.kutu('ahsap', (DX + .62, 0, GZ + .86), (.12, 1.15, .11), t=.95)  # armadora
for i in range(5): Y.sil('ahsap', (DX + .62, -.40 + i * .20, GZ + .90), .017, .34, 6, t=1.1); Y.halka('ip', (DX + .62, -.40 + i * .20, GZ + .80), .045, .014, 8, 5, (0, .3, 1)); Y.halka('ip', (DX + .62, -.40 + i * .20, GZ + .76), .050, .014, 8, 5, (0, -.3, 1)) if i != 2 else None
Y.sil('ahsap', (DX, 0, 13.15), .62, .10, 12, t=.85); 
for i in range(10): a = i * math.pi / 5; Y.sil('ahsap', (DX + .58 * math.cos(a), .58 * math.sin(a), 13.55), .02, .75, 5)
Y.halka('ahsap', (DX, 0, 13.92), .58, .03, 14, 5)
def ip(a, b, r=.016, sark=0., n=5, t=None):
    a, b = Vector(a), Vector(b); N = 8 if sark else 1; Y.boru('ip', [a.lerp(b, i / N) - V(0, 0, sark * math.sin(math.pi * i / N)) for i in range(N + 1)], r, n, t or .8, kap=False, uk=2)
for s in (1, -1):  # çarmık + iskalarya
    KP = [(DX - .95 + i * .62) for i in range(4)]; U = V(DX, s * .16, 12.9); alt_ = [V(x, s * (kes(x, 1).y + .06), kes(x, 1).z + .10) for x in KP]
    for p in alt_: ip(p, U, .017); Y.sil('ahsap', (p.x, p.y, p.z + .12), .055, .11, 7, t=.7); Y.kutu('demir', (p.x, p.y + s * .02, p.z - .32), (.035, .02, .62), t=.7)
    for k in range(1, 26):
        t = k / 29; a, b = alt_[0].lerp(U, t), alt_[-1].lerp(U, t); ip(a, b, .010, n=4)
ip((DX, 0, 13.0), (13.2, 0, 4.7), .02); ip((DX, 0, 13.0), (-11.8, 1.6, KZ + .95), .018); ip((DX, 0, 13.0), (-11.8, -1.6, KZ + .95), .018)
# babalar (ahşap, demir çemberli), ırgat, halat kangalları, fıçılar, sandıklar
def baba(x, s, z=GZ):
    y = s * (ic(x, GZ) - .42)
    for d in (-.24, .24): Y.sil('ahsap', (x + d, y, z + .30), .085, .60, 9, r2=.095, t=.85); Y.sil('demir', (x + d, y, z + .595), .100, .035, 9, t=.8)
    Y.kutu('ahsap', (x, y, z + .30), (.78, .12, .11), t=.85)
    for k in range(3): Y.halka('ip', (x - .24, y, z + .40 + k * .036), .108, .019, 12, 5, t=.8)
for x, s in ((-3.2, 1), (-3.2, -1), (7.6, 1), (7.6, -1)): baba(x, s)
Y.sil('ahsap', (8.8, 0, GZ + .55), .24, 1.9, 10, eks='y', t=.9)
for s in (-1, 1): Y.kutu('ahsap', (8.8, s * 1.02, GZ + .45), (.34, .16, .95), t=.8); Y.sil('demir', (8.8, s * .82, GZ + .55), .27, .07, 10, eks='y', t=.8)
for k in range(9): Y.halka('ip', (8.8, -.30 + k * .062, GZ + .55), .262, .030, 12, 5, (0, 1, .04))
def kangal(x, y, r=.30, n=4, z=GZ):
    for k in range(n): Y.halka('ip', (x, y, z + .03 + k * .045), r - .012 * k, .028, 16, 6, (.03 * math.sin(k), .03, 1)); Y.halka('ip', (x, y, z + .03 + k * .045), r - .075 - .01 * k, .028, 14, 6, (0, .03, 1)) if k < 3 else None
kangal(-1.6, 2.05); kangal(2.3, 1.6, .26, 3); kangal(6.7, -1.2, .28, 3); kangal(-4.4, 2.3, .24, 3); kangal(-7.2, -1.9, .26, 3, KZ)
for x, y in ((-4.9, 2.2), (-5.25, 1.62), (6.4, 1.35), (6.95, 1.05)): Y.fici('ahsap', 'demir', (x, y, GZ + .43), .29, .86)
def sandik(x, y, w, d, h, r=0, z=GZ):
    M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(r, 4, 'Z'); Y.M = M; n = 4
    for i in range(n): Y.kutu('ahsap', (0, 0, h * (i + .5) / n), (w, d, h / n - .008), eks=0)
    for sx in (-1, 1):
        for sy in (-1, 1): Y.kutu('ahsap', (sx * (w / 2 - .03), sy * (d / 2 + .003), h / 2), (.07, .035, h + .01), t=.78); Y.kutu('ahsap', (sx * (w / 2 + .003), sy * (d / 2 - .03), h / 2), (.035, .07, h + .01), t=.78)
    for i in range(4): Y.kutu('ahsap', (0, -d / 2 + (i + .5) * d / 4, h + .015), (w + .03, d / 4 - .008, .03), eks=0)
    Y.M = Matrix.Identity(4)
sandik(6.1, .15, .82, .62, .58, .06); sandik(6.05, .10, .56, .48, .42, -.18, GZ + .61); sandik(-3.9, 1.35, .74, .56, .52, .12)
Y.boru('ip', [(5.65, -.25, GZ + .02), (5.68, -.2, GZ + .62), (5.8, .1, GZ + 1.06), (6.3, .1, GZ + 1.06), (6.52, .1, GZ + .62), (6.55, .12, GZ + .02)], .016, 5, .8)
# baş kasarası rampası, çapa
Y.halka('demir', (10.6, -1.35, 2.95), .12, .025, 10, 5, (0, 1, 0)); Y.boru('demir', [(10.6, -1.45, 2.85), (10.62, -1.62, 2.1), (10.64, -1.70, 1.35)], .045, 6, .8); Y.boru('demir', [(10.15, -1.60, 1.75), (10.38, -1.70, 1.42), (10.64, -1.72, 1.30), (10.9, -1.70, 1.42), (11.12, -1.58, 1.75)], .05, 6, .8, rs=[.02, .05, .06, .05, .02]); Y.kutu('ahsap', (10.6, -1.52, 2.55), (.9, .09, .10), t=.8)
# usturmaçalar (hasır tampon) sancakta
for x in (-6.5, -1.5, 5.4): p = kes(x, .74); Y.boru('ip', [(x, -(p.y + .17), 1.75), (x, -(p.y + .19), 1.6), (x, -(p.y + .19), .95), (x, -(p.y + .17), .8)], .15, 9, .9, rs=[.05, .15, .15, .05], uk=6); q = kes(x, 1); ip((x, -(p.y + .17), 1.75), (x, -q.y - .02, q.z + .08), .014)
# fener direkleri (kıç, baş, kapı üstü, direk)
FN = {'kic': V(KX0 - .55, 0, KZ + 1.75), 'bas': V(11.55, .0, 5.15), 'kapi': V(KX1 + .42, KY - .95, GZ + 1.72), 'direk': V(DX - .42, 0, GZ + 2.55), 'kamara': V(-8.25, .1, KZ - .62)}
Y.boru('demir', [(KX0 - .55, 0, KZ), (KX0 - .55, 0, KZ + 1.30), (KX0 - .55, 0, KZ + 1.55)], .032, 6, .8); Y.boru('demir', [(12.9, 0, 4.7), (12.4, 0, 5.45), (11.85, 0, 5.70), (11.55, 0, 5.50)], .026, 6, .8); Y.boru('demir', [(KX1 + .03, KY - .95, GZ + 1.98), (KX1 + .30, KY - .95, GZ + 2.08), (KX1 + .42, KY - .95, GZ + 2.02)], .018, 6, .8); Y.boru('demir', [(DX - .2, 0, GZ + 2.80), (DX - .34, 0, GZ + 2.92), (DX - .42, 0, GZ + 2.86)], .02, 6, .8)
def fener(Q, p, k=1.):
    x, y, z = p; Q.sil('pirinc', (x, y, z - .15 * k), .085 * k, .03 * k, 8, t=.9); Q.sil('pirinc', (x, y, z + .125 * k), .085 * k, .07 * k, 8, r2=.03 * k, t=.9); Q.sil('cam', (x, y, z - .02 * k), .058 * k, .22 * k, 8, t=1.); Q.halka('demir', (x, y, z + .20 * k), .035 * k, .007 * k, 8, 4, (0, 1, 0))
    for i in range(4): a = i * math.pi / 2 + .78; Q.kutu('pirinc', (x + .074 * k * math.cos(a), y + .074 * k * math.sin(a), z - .02 * k), (.012 * k, .012 * k, .24 * k), t=.9)
fener(Y, FN['kic'], 1.7); fener(Y, FN['bas'], 1.25); fener(Y, FN['kapi'], 1.); fener(Y, FN['direk'], 1.)
G = Y.nesne()
# ---- hareketli parçalar ----
K = Yapi('kapi'); hy_ = KY - KG + .012; w = (2 * KG - .024) / 5
for i in range(5): K.kutu('ahsap', (KX1, hy_ + (i + .5) * w, GZ + 1.0), (.055, w - .007, 1.84), eks=2, bol=3)
for z in (.42, 1.0, 1.62): K.kutu('ahsap', (KX1 - .045, hy_ + 2.5 * w, GZ + z), (.04, 5 * w - .06, .13), t=.8)
for z in (.42, 1.62): K.kutu('demir', (KX1 + .034, hy_ + 2.0 * w, GZ + z), (.014, 4.0 * w, .055), t=.8); K.sil('demir', (KX1 + .03, hy_ + .0, GZ + z), .026, .12, 7, t=.8)
K.halka('demir', (KX1 + .055, hy_ + 4.45 * w, GZ + 1.02), .055, .010, 12, 5, (1, 0, 0), t=.9); K.halka('demir', (KX1 - .080, hy_ + 4.45 * w, GZ + 1.02), .055, .010, 12, 5, (1, 0, 0), t=.9); KP = K.nesne(kay=(KX1, hy_, GZ))
M_ = Yapi('mandal'); M_.kutu('demir', (KX1 - .075, hy_ + 4.55 * w, GZ + 1.18), (.022, .30, .035), t=.9); MN_ = M_.nesne(kay=(KX1 - .075, hy_ + 3.75 * w, GZ + 1.18)); Yb = None
D = Yapi('dumen'); DZ = KZ + 1.02; DXX = -7.55
D.halka('ahsap', (DXX, 0, DZ), .52, .036, 24, 7, (1, 0, 0), t=.95); D.halka('pirinc', (DXX, 0, DZ), .47, .014, 24, 5, (1, 0, 0), t=.9); D.sil('ahsap', (DXX, 0, DZ), .11, .17, 10, eks='x', t=.85); D.sil('pirinc', (DXX, 0, DZ), .055, .20, 10, eks='x', t=.9)
for i in range(8): a = i * math.pi / 4; c, s = math.cos(a), math.sin(a); D.boru('ahsap', [(DXX, c * .09, DZ + s * .09), (DXX, c * .5, DZ + s * .5), (DXX, c * .60, DZ + s * .60), (DXX, c * .74, DZ + s * .74)], .024, 6, .95, rs=[.024, .020, .016, .026])
DM = D.nesne(kay=(DXX, 0, DZ))
A = Yapi('dumenlik'); 
for s in (0,): A.kutu('ahsap', (DXX + .24, 0, KZ + .52), (.20, .30, 1.04), t=.82, daral=.15); A.kutu('ahsap', (DXX + .24, 0, KZ + .05), (.36, .60, .10), t=.75); A.sil('demir', (DXX + .13, 0, DZ), .04, .30, 8, eks='x', t=.8)
AA = A.nesne()
S_ = Yapi('seren'); SZ = 11.0; S_.boru('ahsap', [(DX + .34, y, SZ) for y in (-4.7, -2.4, 0, 2.4, 4.7)], .11, 9, .95, rs=[.055, .095, .12, .095, .055])
S_.halka('ip', (DX + .16, 0, SZ), .32, .03, 12, 5, (0, .15, 1))
for s in (1, -1):
    S_.boru('ip', [(DX + .34, s * 4.5, SZ), (DX, s * .12, 13.0)], .013, 4, .8, kap=False)
    for k in range(4): S_.boru('ip', [(DX + .34, s * (.6 + k * 1.2), SZ - .1), (DX + .34, s * (.6 + k * 1.2), SZ - .85)], .009, 4, .8, kap=False)
    S_.boru('ip', [(DX + .34, s * (.5 + 3.9 * k / 8), SZ - .85 - .10 * math.sin(math.pi * k / 8 * 4 % math.pi)) for k in range(9)], .015, 4, .8, kap=False)
SR = S_.nesne(kay=(DX + .34, 0, SZ))
B_ = Yapi('borda')
for k in range(3): B_.kutu('ahsap', ((GA + GB) / 2, -(kes(3, .83 + k * .07).y + .01), kes(3, .82 + k * .075).z), (GB - GA - .03, .07, .30), eks=0)
B_.kutu('ahsap', ((GA + GB) / 2, -(kes(3, 1).y - .03), kes(3, 1).z + .035), (GB - GA - .02, .24, .075), t=1.05); BO = B_.nesne(kay=((GA + GB) / 2, -3.2, GZ + .1))
T_ = Yapi('tahta'); L = 4.4
for i in range(4): T_.kutu('guverte', (0, -L / 2, 0), (.0, .0, .0)) if 0 else T_.kutu('guverte', (-.42 + i * .28, -L / 2, 0), (.27, L, .055), eks=1, bol=4)
for i in range(10): T_.kutu('ahsap', (0, -.3 - i * .42, .042), (1.10, .05, .03), t=.8)
for x in (-.40, .40): T_.kutu('ahsap', (x, -L / 2, -.065), (.07, L - .1, .08), t=.75)
TH = T_.nesne()
# kaba gölge: kamara tavanı, güverte ve gövde birlikte
TH.hide_render = True; golge([G, AA], 1.5, 40); golge([DM, SR], .4, 24); TH.hide_render = False; golge([KP, MN_, BO, TH], .25, 24)
for o in (G, SR, DM, AA): yumusat(o, 42)
for k_, p in FN.items(): bos('fener_' + k_, p)
bos('el_mandal', (KX1 - .06, hy_ + 4.5 * w, GZ + 1.18))
KF = Yapi('fener'); fener(KF, (0, 0, -.22), 1.05); KF.boru('demir', [(0, 0, 0), (0, 0, -.02)], .012, 6, .8); kf = KF.nesne(); golge([kf], .1, 16)
if '--bak' in sys.argv:
    kf.location = FN['kamara'] + V(0, 0, .22); TH.location = ((GA + GB) / 2, -3.1, GZ + .05)
    bak('gemi', [((17, -19, 9), (0, 0, 3), 40), ((-3.2, -1.8, 3.1), (-7.5, .7, 2.6), 24), ((-6.7, -.6, 3.0), (-3, .6, 2.6), 22), ((9.5, 2.2, 4.4), (-3, 0, 2.6), 28), ((-11.3, 1.2, 6.2), (3, -.4, 2.8), 26), ((-10.4, -.5, 2.9), (-6, .5, 2.4), 22)], dict(govde=0x5a4532, ahsap=0x7a5c3e, guverte=0x9a8468, demir=0x3c3e40, pirinc=0xa88448, ip=0x9a8458, bez=0xa89878, cam=0xffb060))
else: ver('gemi1081')
