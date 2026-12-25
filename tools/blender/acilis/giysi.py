"""Kişilerin kıyafetleri. Her giysi insan.py'nin araçlarıyla bedenden üretilir; ad başına bir işlev."""
def kur(G):
    globals().update(G); globals()[AD]()
def adiruj(f): return f

def _cizme(m, boy=.30, off=.013):
    for s in 'lr': P(cizme(s, m, boy, off))
def _ip(z, m, off=0.):  # bele dolanan ip
    c = [Vector(q) for q, d in zip(CO, DOM) if abs(q[2] - z) < .015 and abs(q[0]) < .22]; n = 26; pts = []
    for a in np.linspace(0, 2 * math.pi, n):
        d = V(math.cos(a), math.sin(a), 0); o = V(0, J['spine_01'][0].y, z); q = DIS().ray_cast(o + d * .30, -d); R = (q[0] - o).length if q[0] else .13; pts.append(o + d * (R + .006) + V(0, 0, .006 * math.sin(a * 3)))
    P(boru(pts, .009, m, 'spine_01', n=5)); P(boru([pts[19] + V(0, -.006, 0), pts[19] + V(.01, -.022, -.05), pts[19] + V(.014, -.02, -.16)], .008, m, 'pelvis', n=5))
def _bicak(x, m, m2, z=None):
    z = z or pz - .02; y = hy + .02; q = DIS().ray_cast(V(x * 3.4, y, z), V(-x, 0, 0))[0]; X = q.x + (.010 if x > 0 else -.010)
    P(prim('cube', (X, y, z - .06), (.010, .020, .085), m, rot=(.18, 0, 0), bn='pelvis')); P(prim('cylinder', (X, y - .018, z + .055), (.011, .011, .045), m2, rot=(.18, 0, 0), bn='pelvis', vertices=8)); 
def _kese(x, m, z=None):
    z = z or pz - .03; q = V(0, on_y(x, z), 0); P(prim('uv_sphere', (x, q.y - .022, z - .02), (.045, .030, .052), m, bn='pelvis', segments=12, ring_count=8)); P(prim('torus', (x, q.y - .020, z + .028), (.022, .018, .008), m, bn='pelvis', major_segments=10, minor_segments=5, major_radius=1, minor_radius=.35))
def _kep(m, sm=8, z0=.040, off=.020, yuk=.035, kat=True, renk2=None):
    """yün denizci kepi: kıvrık kenarlı"""
    P(bas(m, off, lambda c: c.z > ez + z0 - .55 * max(0, c.y - hy + .01), sm=sm, yuk=yuk, arka=.018))
    if kat:
        o = bas(renk2 or m, off + .011, lambda c: ez + z0 - .004 - .55 * max(0, c.y - hy + .01) < c.z < ez + z0 + .034 - .55 * max(0, c.y - hy + .01), sm=5); P(o)
def _kemerli(m, t, z=None, h=.045, off=.036): P(kemer(m, z or pz + .075, h, off, t))
def _caprazkayis(m, s=1, off=.034, w=.026):
    def kp(c): 
        d = (c.z - (pz + .10)) * .72 - (s * c.x + .16) * .78; return abs(d) < w
    P(kabuk(TORSO, off, m, keep=kp, sm=2, wr=0, kol=.012, ust_=.010, name='Kayis'))
def _isla(o):  # kapüşon açıklığı
    return o
def kapuson(m, off=.034, yuk=.02, arka=.05):
    o = kabuk(['head', 'neck_01', 'spine_03', 'clavicle'], off, m, keep=lambda c: not (c.y < hy - .010 and abs(c.x) < .066 * HB and ez - .115 * HB < c.z < ez + .062) and (c.z > nz - .03 or (c.x ** 2 + (c.y - J['neck_01'][0].y) ** 2) < (.17 * HB) ** 2), cuts=[(V(0, 0, nz - .07), V(0, 0, 1))], sm=12, wr=.010, name='Kapuson'); zt = max(v.co.z for v in o.data.vertices)
    for v in o.data.vertices: k_ = ss(zt - .07, zt, v.co.z) * ss(hy - .03, hy + .08, v.co.y); v.co.z += yuk * k_; v.co.y += arka * k_
    o['yuz'] = 0; return P(o)

def sunniva():
    kaban = mat('Kaban', 0x1c2a36, .52, mud=.30); ic = mat('Yelek', 0x6a5638, .85); kum = mat('Gomlek', 0xa89a80); der = mat('Deri', 0x3a2418, .6, kind='deri', mud=.16); pir = mat('Pirinc', 0xa88448, .4, .9, kind='metal'); sc = mat('Sac', 0x7c6c54, .6, kind='sac', hx2=0xa89c88); atk = mat('Atki', 0x8a5a1c, .92, kind='yun')
    P(pantolon(mat('Pan', 0x2e2822, mud=.3), .012))
    P(ust(kum, .010, .97, wr=.003)); _cizme(der, .33, .015)
    P(ust(kaban, .028, .88, alt=pz + .03, wr=.009, sm=8, yaka=-.03)); P(etek(pz + .075, .40 * HB, kaban, flare=.30, aci=(-math.pi / 2 + .16, 1.5 * math.pi - .16), off=.044, sal=.030, on=.02, sub=(48, 16)))
    P(yaka(kaban, .030, -.03, .045, .004)); P(atki(atk, 2, .021, .20, 1)); _kemerli(der, pir, off=.050, h=.05); _caprazkayis(der, 1, .044)
    for s, sg in (('l', 1), ('r', -1)):  # kol kapağı + pirinç düğme
        P(kabuk(['lowerarm', 'hand'], .036, kaban, cuts=[(ax('lowerarm_' + s, .66)[0], ax('lowerarm_' + s, .66)[1]), (ax('lowerarm_' + s, .92)[0], -ax('lowerarm_' + s, .92)[1])], keep=lambda c: c.x * sg > 0, sm=8, wr=.004, name='Kapak'))
        for i in range(4):
            z = 1.30 * HB - i * .085; q = V(0, on_y(sg * .075, z), 0); P(prim('uv_sphere', (sg * .075, q.y - .003, z), (.011, .006, .011), pir, segments=8, ring_count=5))
    tie = V(0, hy + .102, ez - .030); sac_(sc, sacci(.050, .006), geri(tie), .012, .10, 1900, 26, .05)
    t0 = V(0, hy + .108, ez - .035); P(boru([t0 + V(0, -.02, .02), t0 + V(0, .012, -.03), t0 + V(.01, .010, -.10), t0 + V(.016, .0, -.18)], .024, sc, 'head', rs=[.020, .030, .026, .008], n=9)); _bicak(-.09, der, pir)
def aslak():
    kz = mat('Kazak', 0x4c4e4c, .95, kind='yun'); mus = mat('Musamba', 0x3c3018, .42, mud=.36); der = mat('Deri', 0x2c1c12, .62, kind='deri', mud=.16); sc = mat('Sakal', 0x64301a, .7, kind='sac', hx2=0x9a5c30)
    P(pantolon(mat('Pan', 0x2a2c2e, mud=.32), .018, wr=.012))
    P(ust(kz, .024, .93, alt=pz - .06, wr=.007, sm=6)); P(yaka(kz, .024, -.02, .05, .007)); _cizme(der, .31, .017)
    on = lambda c: c.y < .0 and abs(c.x) < .185 * HB  # muşamba önlük
    P(kabuk(['spine_01', 'spine_02', 'spine_03', 'pelvis'], .040, mus, keep=lambda c: c.y < .02 and abs(c.x) < .115 + .10 * ss(1.30, 1.05, c.z), cuts=[(V(0, 0, 1.36 * HB), V(0, 0, -1)), (V(0, 0, pz + .04), V(0, 0, 1))], sm=8, wr=.005, name='Onluk'))
    P(etek(pz + .06, .50 * HB, mus, flare=.12, aci=(math.pi + .25, 2 * math.pi - .25), off=.052, sal=.016, on=.03, sub=(22, 12))); _ip(pz + .085, mat('Ip', 0x8a7450, .95), .052)
    P(sakal(sc, .085, .016)); sac_(sc, sacci(.04), geri(V(0, hy + .11, ez - .06)), .010, .06, 700); _kep(mat('Kep', 0x23303a, .95, kind='yun'), off=.022)
def skarde():
    post = mat('Post', 0x8a7a60, .97, kind='post'); g = mat('Cizgili', 0xa69a86, kind='cizgili', hx2=0x2c3a48); der = mat('Deri', 0x40281a, .6, kind='deri', mud=.16); pir = mat('Pirinc', 0xb08c4c, .35, .9, kind='metal'); sc = mat('Biyik', 0x1c1410, .7, kind='sac', hx2=0x4a3a30)
    P(pantolon(mat('Pan', 0x35291e, mud=.3), .018, wr=.012))
    P(ust(g, .013, .42, wr=.006)); P(kabuk(TORSO + ['upperarm'], .036, post, keep=lambda c: boyunalti(-.03)(c) and not (c.y < 0 and abs(c.x) < .055 + .05 * ss(1.0, 1.4, c.z)), cuts=[(V(0, 0, pz - .02), V(0, 0, 1))] + [(ax('upperarm_' + s, .12)[0], -ax('upperarm_' + s, .12)[1], J['upperarm_l'][0].x * .9) for s in 'lr'], sm=5, wr=.012, name='Yelek'))
    _cizme(der, .22, .015); _kemerli(der, pir, off=.046, h=.06); _bicak(.09, der, pir)
    for s in 'lr': P(kabuk(['lowerarm'], .012, der, cuts=[(ax('lowerarm_' + s, .62)[0], ax('lowerarm_' + s, .62)[1]), (ax('lowerarm_' + s, .93)[0], -ax('lowerarm_' + s, .93)[1])], sm=3, wr=.002, keep=lambda c, s=s: (c.x > 0) == (s == 'l')))
    b = tel(sc, 150, .042, lambda c: abs(c.x) < .032 and lipz + .006 < c.z < lipz + .020 and c.y < lipy + .015, lambda c: (3.2 * c.x / .03, .1, -.55), r=.0022, kal=.004, lo=True); b['yuz'] = 1; P(b)
    n0 = J['neck_01'][0]; pts = []  # boyunda lostromo düdüğü
    for t in np.linspace(-1, 1, 15): x = .062 * math.sin(t * math.pi / 2); z = n0.z + .02 - .17 * (1 - abs(t) ** 1.6); q = V(0, on_y(x, z), 0); pts.append(V(x, q.y - .004, z))
    P(boru(pts, .0035, der, 'spine_03', n=4)); p = pts[7]; P(boru([p, p + V(0, -.004, -.03), p + V(0, -.004, -.075)], .008, pir, 'spine_03', rs=[.006, .010, .006], n=8))
def toke():
    g = mat('Gomlek', 0x9c8e74, mud=0); pan = mat('Pan', 0x3a3a34, mud=.3); der = mat('Deri', 0x4a2e1c, .6, kind='deri', mud=.12); sc = mat('Sac', 0x8e7040, .65, kind='sac', hx2=0xc4a468)
    P(pantolon(pan, .018, alt=.16, wr=.012))
    P(ust(g, .017, .30, wr=.010, bolluk=.012)); _cizme(der, .16, .012)
    _ip(pz + .07, mat('Ip', 0x8a7450, .95), .030); sac_(sc, sacci(.050, .008), lambda c: (c.x * 4 + .25, .1 if c.z > ez + .07 else .5, -.1 if c.z > ez + .07 else -.9), .020, .05, 1500, 170, .045, .0034, .5, kaba=.010); P(atki(mat('Fular', 0x7a2c20, .9), 1, .017, 0))
def tyge():
    g = mat('Gomlek', 0x8a5e2a, mud=0); pan = mat('Pan', 0x2c3034, mud=.3); der = mat('Deri', 0x36221a, .6, kind='deri', mud=.16); f = mat('Yemeni', 0x7c1f18, .9); sc = mat('Sac', 0x17110e, .7, kind='sac')
    P(pantolon(pan, .017, wr=.012))
    P(ust(g, .018, .55, alt=pz - .08, wr=.011, bolluk=.012)); P(etek(pz + .05, pz - .17, g, flare=.12, off=.036, sal=.018, sub=(36, 7))); _cizme(der, .24, .015); _kemerli(der, der, off=.044, h=.05); _bicak(-.09, der, der)
    P(bas(f, .010, lambda c: c.z > ez + .046 - .75 * max(0, c.y - hy + .02), sm=5, wr=.004)); t = V(.0, hy + .105, ez - .008); P(prim('uv_sphere', tuple(t), (.020, .014, .016), f, bn='head', segments=8, ring_count=6)); P(boru([t, t + V(.02, .03, -.05), t + V(.03, .025, -.12)], .014, f, 'head', rs=[.010, .020, .010], n=6)); P(boru([t, t + V(-.015, .03, -.04), t + V(-.03, .02, -.09)], .012, f, 'head', rs=[.010, .018, .008], n=6)); sac_(sc, sacci(.044), geri(V(0, hy + .11, ez - .06)), .008, .05, 600)
def einar():
    g = mat('Cizgili', 0x8e8874, kind='cizgili', hx2=0x5a2a22); pan = mat('Pan', 0x4a4438, mud=.26); der = mat('Deri', 0x4a3020, .6, kind='deri'); sc = mat('Sac', 0x33200f, .68, kind='sac', hx2=0x6a4828); ip = mat('Ip', 0x94805a, .95)
    P(pantolon(pan, .015, alt=.24, wr=.010))
    P(ust(g, .012, .60, wr=.006)); _cizme(der, .05, .009)
    P(kabuk(TORSO, .040, mat('Yelek', 0x2c3a3e, .9, mud=0), keep=lambda c: boyunalti(-.02)(c) and not (c.y < 0 and abs(c.x) < .045), cuts=[(V(0, 0, pz + .05), V(0, 0, 1))] + [(ax('upperarm_' + s, .02)[0], -ax('upperarm_' + s, .02)[1], J['upperarm_l'][0].x * .8) for s in 'lr'], sm=8, wr=.007)); _ip(pz + .10, ip, .052); _caprazkayis(ip, 1, .052, .012); sac_(sc, sacci(.046, .006), lambda c: (c.x * 6, -.35 if c.y < hy else .4, -.55), .024, .05, 1500, 200, .045, .0034, .8, kaba=.014)
def kandilci():
    cl = mat('Hirka', 0x4a3c2c, .95, mud=.3); pl = mat('Pelerin', 0x35322c, .95, mud=0, hx2=0x2a2824); der = mat('Deri', 0x32221a, .65, kind='deri', mud=.16); sc = mat('Sac', 0xaaa498, .75, kind='sac', hx2=0xd8d2c6)
    P(pantolon(mat('Pan', 0x2c2824, mud=.3), .014))
    P(ust(cl, .020, .95, wr=.010)); P(etek(pz + .06, .44 * HB, cl, flare=.24, off=.036, sal=.030)); _cizme(der, .20, .013); _ip(pz + .08, mat('Ip', 0x8a7450, .95), .040); P(pelerin(pl, .46, 1.12, .045, on=.44)); kapuson(pl, .034, .02, .05)
    P(sakal(sc, .17, .014)); _kese(.10, der)
def mico():
    kb = mat('Kaban', 0x3a4640, .92, mud=.28); g = mat('Gomlek', 0x9a8c74); pan = mat('Pan', 0x40382c, mud=.3); der = mat('Deri', 0x3a281c, .65, kind='deri', mud=.16); sc = mat('Sac', 0x5e3e22, .7, kind='sac', hx2=0x94683c)
    P(pantolon(pan, .018, wr=.014))
    P(ust(g, .010, .9, wr=.003)); P(ust(kb, .034, 1.0, alt=pz - .02, wr=.014, sm=8, yaka=-.03, bolluk=.016)); P(etek(pz + .05, pz - .24, kb, flare=.16, aci=(-math.pi / 2 + .2, 1.5 * math.pi - .2), off=.050, sal=.026, sub=(36, 9))); _cizme(der, .17, .016); P(yaka(kb, .036, -.03, .04, .006)); _kep(mat('Kep', 0x6a2c1c, .95, kind='yun'), z0=.030, off=.026, yuk=.05); sac_(sc, sacci(.030), lambda c: (c.x * 3, -.2 if c.y < hy else .3, -.9), .014, .05, 900, 60, .045); P(atki(mat('Atki', 0x8a7a4a, .95, kind='yun'), 2, .020, .18, -1))
def jorunn():
    gm = mat('Gambeson', 0x4a3a2a, .92, mud=0); pl = mat('Pelerin', 0x2c3e30, .93, mud=.34); der = mat('Deri', 0x2e1e14, .6, kind='deri', mud=.16); cel = mat('Celik', 0x6e7074, .45, .9, kind='metal'); sc = mat('Sac', 0x24150e, .62, kind='sac', hx2=0x5a3a26)
    P(pantolon(mat('Pan', 0x2c2824, mud=.3), .012))
    P(ust(gm, .022, .95, wr=.007)); P(etek(pz + .06, pz - .22, gm, flare=.16, off=.038, sal=.014, sub=(40, 9))); _cizme(der, .34, .015); _kemerli(der, cel, off=.050, h=.055); P(pelerin(pl, .98, 1.22, .055, on=.12, kapus=True))
    for s in 'lr': P(kabuk(['lowerarm'], .022, der, cuts=[(ax('lowerarm_' + s, .25)[0], ax('lowerarm_' + s, .25)[1]), (ax('lowerarm_' + s, .92)[0], -ax('lowerarm_' + s, .92)[1])], keep=lambda c, s=s: (c.x > 0) == (s == 'l'), sm=5, wr=.002))
    sac_(sc, sacci(.050, .006, .02), lambda c: (c.x * 5, .45, -.8), .024, .12, 2000, 130, .10, .0036, .35, dus=.1, kaba=.008); _bicak(-.09, der, cel)
def hroald():
    kb = mat('Kaban', 0x54432e, .95, mud=.3, hx2=0x3c3424); g = mat('Gomlek', 0x6e604a); der = mat('Deri', 0x2a1c14, .65, kind='deri', mud=.16); sc = mat('Sac', 0x18110e, .72, kind='sac', hx2=0x3e3028); post = mat('Post', 0x5a4c3a, .97, kind='post')
    P(pantolon(mat('Pan', 0x2c2a26, mud=.3), .016))
    P(ust(g, .012, .95, wr=.003)); P(ust(kb, .032, .90, alt=pz + .02, wr=.013, sm=7, yaka=-.03)); P(etek(pz + .07, .46 * HB, kb, flare=.20, aci=(-math.pi / 2 + .14, 1.5 * math.pi - .14), off=.048, sal=.028)); P(yaka(post, .046, -.055, .035, .012)); _cizme(der, .28, .018); _kemerli(der, der, off=.058, h=.06); P(sakal(sc, .11, .016)); sac_(sc, sacci(.044), lambda c: (c.x * 4, .6, -.6), .022, .08, 1700, 110, .06, .0036, .4, kaba=.010); _kese(-.12, der)
def vidar():
    cp = mat('Cuppe', 0x3e2a34, .93, mud=.26); ic = mat('Ic', 0x9a8e78); der = mat('Deri', 0x46301e, .62, kind='deri', mud=.12); sc = mat('Sac', 0x3e2816, .66, kind='sac', hx2=0x74522e); pir = mat('Pirinc', 0xa88448, .4, .9, kind='metal')
    P(pantolon(mat('Pan', 0x2a2622), .010))
    P(ust(cp, .020, .98, wr=.010, bolluk=.016)); P(etek(pz + .06, .16 * HB, cp, flare=.30, off=.036, sal=.034)); _cizme(der, .10, .010); P(yaka(ic, .012, -.012, .035, .003)); _ip(pz + .10, der, .036); _caprazkayis(der, -1, .032, .016)
    q = V(.20 * HB, .02, pz - .06); P(prim('cube', tuple(q), (.035, .10, .085), der, rot=(0, .08, 0), bn='pelvis')); P(prim('cube', (q.x + .012, q.y, q.z + .03), (.030, .104, .055), der, rot=(0, .12, 0), bn='pelvis'))
    sac_(sc, sacci(.056, .012), lambda c: (c.x * 5, .5, -.8), .019, .10, 1800, 80, .07, .0034, .3)
    for s, e in ((1, el), (-1, er)):  # tel gözlük
        o = prim('torus', (e.x, e.y - .024, e.z - .001), (.0165, .0165, .010), pir, rot=(math.pi / 2, 0, 0), bn='head', major_segments=14, minor_segments=5, major_radius=1, minor_radius=.075); o['yuz'] = 1; P(o); P(boru([V(e.x + s * .017, e.y - .023, e.z), V(s * .072, hy - .03, e.z + .002), V(s * .079, hy + .004, e.z)], .0014, pir, 'head', n=4))
    P(boru([V(.015, el.y - .025, ez + .003), V(0, el.y - .029, ez + .006), V(-.015, el.y - .025, ez + .003)], .0015, pir, 'head', n=4))
def ingrid():
    org = mat('Zincir', 0x54565a, .5, .85, kind='orgu'); pl = mat('Pelerin', 0x4a2a22, .94, mud=.34); gm = mat('Gambeson', 0x3a3630, .92, mud=.2); der = mat('Deri', 0x32221a, .62, kind='deri', mud=.16); sc = mat('Sac', 0x86827a, .7, kind='sac', hx2=0xb4b0a8); cel = mat('Celik', 0x6e7074, .45, .9, kind='metal')
    P(pantolon(mat('Pan', 0x2c2824, mud=.3), .014))
    P(ust(gm, .014, .95, wr=.004)); P(ust(org, .024, .28, alt=pz, wr=.004, yaka=-.01)); P(etek(pz + .06, pz - .20, org, flare=.12, off=.040, sal=.012, sub=(40, 8))); _cizme(der, .32, .015); _kemerli(der, cel, off=.050, h=.055); P(pelerin(pl, .92, 1.2, .088, on=.30, kapus=True)); sac_(sc, sacci(.048, .004), lambda c: (c.x * 4, .6, -.6), .017, .05, 1600, 90, .04, .0030, .4, kaba=.006)
def _muhafiz():
    org = mat('Zincir', 0x5c5e62, .5, .85, kind='orgu'); tb = mat('Tabard', 0x1f4a4c, .92, mud=.30); gm = mat('Gambeson', 0x3a322a, .93, mud=.3); der = mat('Deri', 0x2a1c14, .62, kind='deri', mud=.16); cel = mat('Celik', 0x7c7e80, .42, .95, kind='metal'); pir = mat('Pirinc', 0xb08c4c, .38, .9, kind='metal')
    P(pantolon(mat('Pan', 0x2c2824, mud=.3), .014))
    P(ust(gm, .020, .95, wr=.007)); P(ust(org, .030, .22, alt=pz + .02, wr=.003, yaka=-.02)); P(etek(pz + .07, pz - .24, org, flare=.14, off=.040, sal=.012, sub=(40, 9))); _cizme(der, .32, .016)
    P(kabuk(TORSO, .044, tb, keep=lambda c: abs(c.x) < .135 * HB and boyunalti(-.03)(c), cuts=[(V(0, 0, pz + .05), V(0, 0, 1))], sm=8, wr=.007, name='Tabard'))
    for a0, a1 in ((math.pi + .42, 2 * math.pi - .42), (.42, math.pi - .42)): P(etek(pz + .075, .52 * HB, tb, flare=.12, aci=(a0, a1), off=.054, sal=.020, on=.02, sub=(20, 12)))
    _kemerli(der, pir, off=.060, h=.055); z = 1.20 * HB; q = V(0, on_y(0, z), 0)  # Konsey mührü: halka içinde kuyu ağzı
    P(prim('torus', (0, q.y - .004, z), (.058, .058, .02), pir, rot=(math.pi / 2, 0, 0), major_segments=20, minor_segments=5, major_radius=1, minor_radius=.10)); P(prim('cylinder', (0, q.y - .003, z), (.026, .026, .004), pir, rot=(math.pi / 2, 0, 0), vertices=6))
    P(kabuk(['head', 'neck_01', 'spine_03', 'clavicle'], .018, org, keep=lambda c: not (c.y < hy - .02 and abs(c.x) < .058 * HB and ez - .100 * HB < c.z < ez + .05) and (c.z > nz - .04 or (c.x ** 2 + (c.y - J['neck_01'][0].y) ** 2) < (.18 * HB) ** 2), cuts=[(V(0, 0, nz - .06), V(0, 0, 1))], sm=8, wr=.003, ust_=.012, name='Baslik'))
    o = bas(cel, .034, lambda c: c.z > ez + .040, sm=12, wr=0, yuk=.022); P(o); zb = ez + .046; R = .128 * HB  # siperlikli çan miğfer
    Vs = []; Fs = []
    for i, (r, dz) in enumerate(((.100, .010), (.128, -.004), (.158, -.022), (.160, -.027), (.126, -.010))):
        for j in range(28): a = 2 * math.pi * j / 28; Vs.append((math.cos(a) * r * HB * .92, hy + .004 + math.sin(a) * r * HB * 1.08, zb + dz))
    for i in range(4):
        for j in range(28): a, b = i * 28 + j, i * 28 + (j + 1) % 28; Fs.append((a, b, b + 28, a + 28))
    me = bpy.data.meshes.new('siper'); me.from_pydata(Vs, [], Fs); o = link(bpy.data.objects.new('Siper', me)); me.materials.append(cel)
    for p in me.polygons: p.use_smooth = True
    P(tek(o, 'head')); P(boru([V(0, hy - .112 * HB, ez + .06), V(0, hy - .06, ez + .125), V(0, hy + .02, ez + .150), V(0, hy + .09, ez + .115)], .006, pir, 'head', n=5))
    for s in 'lr':
        h, d = ax('upperarm_' + s, .0); P(kabuk(['clavicle', 'upperarm'], .046, cel, cuts=[(h - d * .045, d), (h + d * .105, -d)], keep=lambda c, s=s: (c.x > 0) == (s == 'l') and c.z > h.z - .035, sm=10, wr=0, kol=.012, name='Omuzluk'))
        P(kabuk(['lowerarm', 'hand'], .024, der, cuts=[(ax('lowerarm_' + s, .30)[0], ax('lowerarm_' + s, .30)[1]), (ax('lowerarm_' + s, .98)[0], -ax('lowerarm_' + s, .98)[1])], keep=lambda c, s=s: (c.x > 0) == (s == 'l'), sm=5, wr=.002))
        P(kabuk(['hand'] + FINGERS, .0045, der, keep=lambda c, s=s: (c.x > 0) == (s == 'l'), sm=0, sub=0, wr=0, kol=0, name='Eldiven'))
def stig(): _muhafiz()
def birger():
    _muhafiz(); sc = mat('Biyik', 0x7a7066, .75, kind='sac', hx2=0xaaa298); b = tel(sc, 170, .055, lambda c: abs(c.x) < .036 and lipz + .005 < c.z < lipz + .021 and c.y < lipy + .015, lambda c: (3.4 * c.x / .03, -.05, -.75), r=.0024, kal=.005, lo=True); b['yuz'] = 1; P(b)
def oddvar():
    cp = mat('Cuppe', 0x17191c, .9, mud=.24); krk = mat('Kurk', 0x4a3626, .97, kind='post'); ic = mat('Ic', 0x6a1f1c, .85); bz = mat('Bez', 0xb4aa96); pir = mat('Pirinc', 0xc09a50, .32, .95, kind='metal'); der = mat('Deri', 0x241812, .55, kind='deri', mud=.12); sc = mat('Sac', 0x8e887e, .72, kind='sac', hx2=0xc0baae)
    P(etek(pz + .06, .14, ic, flare=.22, off=.016, sal=.01, sub=(30, 10))); P(ust(ic, .012, .97, wr=.004)); P(yaka(bz, .012, -.004, .034, .003)); P(ust(cp, .034, .80, alt=pz + .02, wr=.012, sm=9, yaka=-.035, bolluk=.026)); P(etek(pz + .07, .09, cp, flare=.42, aci=(-math.pi / 2 + .10, 1.5 * math.pi - .10), off=.050, sal=.040, sub=(52, 18))); _cizme(der, .08, .010)
    P(yaka(krk, .046, -.085, .020, .014)); on = lambda c: c.y < .0 and .018 < abs(c.x) < .062
    P(kabuk(TORSO, .050, krk, keep=lambda c: on(c) and c.z > pz + .04 and boyunalti(-.02)(c), sm=2, wr=.010, name='KurkSerit'))
    for s in 'lr': P(kabuk(['lowerarm', 'hand'], .060, krk, cuts=[(ax('lowerarm_' + s, .70)[0], ax('lowerarm_' + s, .70)[1]), (ax('lowerarm_' + s, .84)[0], -ax('lowerarm_' + s, .84)[1])], keep=lambda c, s=s: (c.x > 0) == (s == 'l'), sm=8, wr=.010))
    n0 = J['neck_01'][0]; pts = []  # görev zinciri
    for t in np.linspace(-1, 1, 23): x = .125 * math.sin(t * math.pi / 2); z = n0.z - .03 - .24 * (1 - abs(t) ** 1.7); q = V(0, on_y(x, z), 0); pts.append(V(x, q.y - .006, z))
    for i, p in enumerate(pts): P(prim('torus', tuple(p), (.0125, .0125, .008), pir, rot=(math.pi / 2, 0, (i % 2) * .9), major_segments=8, minor_segments=4, major_radius=1, minor_radius=.30))
    p = pts[11]; P(prim('cylinder', (p.x, p.y - .002, p.z - .040), (.034, .034, .005), pir, rot=(math.pi / 2, 0, 0), vertices=16)); P(prim('torus', (p.x, p.y - .008, p.z - .040), (.024, .024, .012), pir, rot=(math.pi / 2, 0, 0), major_segments=14, minor_segments=4, major_radius=1, minor_radius=.16))
    kd = mat('Kadife', 0x1c1e22, .95); P(bas(kd, .020, lambda c: c.z > ez + .052 - .25 * (c.y - hy), sm=8, yuk=.012)); zb = ez + .070; Vs = []; Fs = []
    for i, (r, dz) in enumerate(((.098, -.004), (.150, .010), (.165, .024), (.140, .040), (.06, .050))):
        for j in range(24): a = 2 * math.pi * j / 24; Vs.append((math.cos(a) * r * HB * .92 + .010, hy + .006 + math.sin(a) * r * HB * 1.02, zb + dz + .012 * math.cos(a) + .006 * math.sin(a * 5)))
    for i in range(4):
        for j in range(24): a, b = i * 24 + j, i * 24 + (j + 1) % 24; Fs.append((a, b, b + 24, a + 24))
    Fs.append(tuple(4 * 24 + j for j in range(24))); me = bpy.data.meshes.new('b'); me.from_pydata(Vs, [], Fs); o = link(bpy.data.objects.new('Bere', me)); me.materials.append(kd)
    for q in me.polygons: q.use_smooth = True
    P(tek(o, 'head')); sac_(sc, sacci(.052, .012, .015), lambda c: (c.x * 4, .8, .2 if c.y < hy - .04 else -.9), .013, .07, 1300, 50, .05); P(sakal(sc, .055, .009, gen=.62))
def thyra():
    # yağlı kumaş petrol yeşili ceket-elbise, deri korse, kiremit atkı, örgülü bakır saç
    pt = mat('Petrol', 0x24494a, .62, mud=.28); ic = mat('Keten', 0xa4957c); der = mat('Deri', 0x4a2c1a, .55, kind='deri', mud=.16); dk = mat('KoyuDeri', 0x2a1a12, .6, kind='deri', mud=.16); pir = mat('Pirinc', 0xb08c4c, .36, .9, kind='metal'); atk = mat('Atki', 0x8c3a20, .93, kind='yun'); sc = mat('Sac', 0x5c2a14, .55, kind='sac', hx2=0xa05a30)
    P(pantolon(mat('Pan', 0x33291f, mud=.3), .009, wr=.005))
    P(ust(ic, .009, .97, wr=.003)); P(ust(pt, .020, .74, alt=pz + .05, wr=.008, sm=6, yaka=-.035, bolluk=.010)); P(etek(pz + .085, .36 * HB, pt, flare=.44, aci=(-math.pi / 2 + .20, 1.5 * math.pi - .20), off=.034, sal=.036, on=.015, sub=(52, 18))); _cizme(dk, .36, .013)
    P(kabuk(['spine_01', 'spine_02'], .029, der, cuts=[(V(0, 0, pz + .055), V(0, 0, 1)), (V(0, 0, pz + .235 * HB), V(0, -.35, -1))], sm=8, wr=.002, name='Korse'))
    for i in range(5):
        z = pz + .085 + i * .030; q = V(0, on_y(0, z), 0)
        for s in (1, -1): P(boru([V(-.022 * s, q.y - .003, z - .010), V(.022 * s, q.y - .003, z + .012)], .0026, dk, 'spine_01', n=4))
    _kemerli(dk, pir, z=pz + .055, h=.034, off=.040); _kese(.105, der, pz - .02); _bicak(-.09, dk, pir)
    for s, sg in (('l', 1), ('r', -1)):
        P(kabuk(['lowerarm', 'hand'], .020, der, cuts=[(ax('lowerarm_' + s, .52)[0], ax('lowerarm_' + s, .52)[1]), (ax('lowerarm_' + s, .95)[0], -ax('lowerarm_' + s, .95)[1])], keep=lambda c, sg=sg: c.x * sg > 0, sm=5, wr=.002, name='Kolluk'))
        for i in range(3): z = 1.335 * HB - i * .060; x = .060 + .004 * i; q = V(0, on_y(sg * x, z), 0); P(prim('uv_sphere', (sg * x, q.y - .003, z), (.0085, .005, .0085), pir, segments=8, ring_count=5))
    P(yaka(pt, .026, -.035, .028, .005)); P(atki(atk, 2, .019, .22, 1))
    kp = sacci(.050, .008, .0)
    tie = V(0, hy + .098, ez - .045)
    sac_(sc, kp, geri(tie), .013, .10, 2600, 34, .05, .0022, .10)
    for sg in (1, -1):  # yüzü çerçeveleyen serbest tutamlar
        for k_, (y_, L_) in enumerate(((-.052, .13), (-.044, .17), (-.036, .11))):
            q = V(sg * .058, hy + y_, ez + .040); d = BV.find_nearest(q); q = d[0] + d[1] * .010; P(boru([q, q + V(sg * .014, -.008, -.03), q + V(sg * .018, -.006, -.03 - L_ * .4), q + V(sg * .010, -.004, -.03 - L_ * .75), q + V(sg * .014, -.010, -.03 - L_)], .005, sc, 'head', rs=[.003, .0045, .0042, .003, .001], n=5, ton=.5))
    n0 = J['neck_01'][0]; yol = []; N_ = 60  # örgü: üç tutam birbirine dolanır, sol omuzdan öne düşer
    kontrol = [tie, V(.030, hy + .110, n0.z + .06), V(.075, hy + .060, n0.z + .015), V(.098, hy - .020, n0.z - .035), V(.100, hy - .100, n0.z - .115), V(.094, hy - .118, n0.z - .21), V(.090, hy - .112, n0.z - .32)]
    def cat(t):
        n = len(kontrol) - 1; i = min(int(t * n), n - 1); u = t * n - i; a, b, c, d = kontrol[max(i - 1, 0)], kontrol[i], kontrol[i + 1], kontrol[min(i + 2, n)]; return .5 * ((2 * b) + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3)
    yol = [cat(i / (N_ - 1)) for i in range(N_)]
    gy = min(v.co.y for o in PARTS for v in o.data.vertices if .07 < v.co.x < .12 and n0.z - .30 < v.co.z < n0.z - .12)
    for p in yol:
        if p.z < n0.z - .09: p.y = min(p.y, gy - .004)
    def bw(c): t = ss(tie.z, n0.z + .03, c.z); u = ss(n0.z + .02, n0.z - .10, c.z); return {'head': (1 - t), 'neck_01': t * (1 - u) * .6, 'spine_03': t * (u + (1 - u) * .4)}
    for f in range(3):
        pts = []; rs = []
        for i, p in enumerate(yol):
            t = i / (N_ - 1); d = (yol[min(i + 1, N_ - 1)] - yol[max(i - 1, 0)]).normalized(); u = d.cross(V(0, 1, .2)).normalized(); w = d.cross(u); a = t * 26 + f * 2 * math.pi / 3; k_ = (1 - .45 * t); pts.append(p + u * math.sin(a) * .0135 * k_ + w * math.sin(2 * a) * .006 * k_); rs.append(.0120 * k_ * (1 if t < .94 else 1 - (t - .94) / .06 * .5))
        P(boru(pts, .012, sc, bw, rs=rs, n=7, ton=.34 + .08 * f))
    e = yol[-1]; P(prim('cylinder', tuple(e + V(0, 0, .012)), (.012, .012, .010), pir, vertices=10)); P(boru([e, e + V(0, -.002, -.03), e + V(.004, -.002, -.075)], .010, sc, 'spine_02', rs=[.009, .014, .002], n=7))
