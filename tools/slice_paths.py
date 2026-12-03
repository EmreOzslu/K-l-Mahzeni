#!/usr/bin/env python3
"""Yükseliş yolu kart sayfalarını (6 sütun × 2 satır) keser → assets/ui/paths/<sınıf>_<1..6>.webp

Kullanım:
  python3 tools/slice_paths.py SAYFA1.jpg SAYFA2.jpg SAYFA3.jpg SAYFA4.jpg [--sheet önizleme.jpg]

Sayfa sırası (Emre'nin gönderdiği paket): 1) Avcı+Nekro  2) Savaşçı+Mızrak  3) Ayna+Büyücü  4) Arbalet+Bekçi.
Her hücrede üst başlık şeridi ve çerçeve otomatik bulunup kırpılır (satır/sütun doku sapmasıyla); yalnız resim kalır.
Çıktı 288×432 webp (q=80, ~20–35 KB). Ham sayfalar depoya girmez.
"""
import os, sys
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'ui', 'paths')
# sayfa → (üst satır sınıfı, alt satır sınıfı); oyun içi anahtarlar
PAGES = [('avci', 'rahip'), ('sovalye', 'rahibe'), ('dansci', 'cadi'), ('arbalet', 'bekci')]
W, H = 288, 432


def runs(mask):
    r, s = [], None
    for i, v in enumerate(mask):
        if v and s is None:
            s = i
        if not v and s is not None:
            r.append((s, i - 1)); s = None
    if s is not None:
        r.append((s, len(mask) - 1))
    return r


def gutters(prof, n, thr):
    """Profilde n-1 iç oluk merkezi (düşük sapmalı en geniş koşular, eşit aralığa en yakın)."""
    L = len(prof)
    cand = [(a + b) / 2 for a, b in runs(prof < thr) if b - a >= 1]
    out = []
    for k in range(1, n):
        want = L * k / n
        best = min(cand, key=lambda c: abs(c - want)) if cand else want
        out.append(best if abs(best - want) < L / n * .25 else want)
    return [0] + out + [L]


def art_box(g):
    """Hücre içindeki resim alanı: başlık şeridinin altındaki koyu ayraçtan sonra, çerçeve içi."""
    h, w = g.shape
    cx0, cx1 = int(w * .2), int(w * .8)
    rs = g[:, cx0:cx1].std(axis=1)
    top = int(h * .12)
    # başlık bölgesindeki (ilk %30) son düşük sapmalı koşu → resim bunun altında başlar
    lr = [r for r in runs(rs[: int(h * .3)] < 14) if r[1] - r[0] >= 2]
    if lr:
        top = lr[-1][1] + 1
    bot = h
    lb = [r for r in runs(rs[int(h * .88):] < 14) if r[1] - r[0] >= 2]
    if lb:
        bot = int(h * .88) + lb[0][0]
    cs = g[top:bot].std(axis=0)
    lc = runs(cs < 14)
    left = lc[0][1] + 1 if lc and lc[0][0] == 0 else 0
    right = lc[-1][0] if lc and lc[-1][1] == w - 1 else w
    # çerçeve çizgisini de at
    pad = max(4, int(w * .022))
    return left + pad, top + pad, right - pad, bot - pad


def slice_page(path, pair, sheet=None):
    im = Image.open(path).convert('RGB')
    a = np.asarray(im.convert('L')).astype(float)
    xs = gutters(a.std(axis=0), 6, 14)
    ys = gutters(a.std(axis=1), 2, 14)
    done = []
    for r in range(2):
        cls = pair[r]
        for c in range(6):
            x0, x1, y0, y1 = int(xs[c]), int(xs[c + 1]), int(ys[r]), int(ys[r + 1])
            l, t, rr, b = art_box(a[y0:y1, x0:x1])
            crop = im.crop((x0 + l, y0 + t, x0 + rr, y0 + b))
            # 2:3 orana üstten hizalı doldur (yüz/taç üstte kalsın)
            cw, ch = crop.size
            if cw / ch > W / H:
                nw = int(ch * W / H); ox = (cw - nw) // 2; crop = crop.crop((ox, 0, ox + nw, ch))
            else:
                nh = int(cw * H / W); crop = crop.crop((0, 0, cw, nh))
            crop = crop.resize((W, H), Image.LANCZOS)
            fn = os.path.join(OUT, f'{cls}_{c + 1}.webp')
            crop.save(fn, 'WEBP', quality=80, method=6)
            done.append((fn, crop))
    return done


def main():
    args = [x for x in sys.argv[1:] if not x.startswith('--')]
    sheet = None
    if '--sheet' in sys.argv:
        sheet = sys.argv[sys.argv.index('--sheet') + 1]
        args = [x for x in args if x != sheet]
    if len(args) != 4:
        print(__doc__); sys.exit(1)
    os.makedirs(OUT, exist_ok=True)
    allc = []
    for p, pair in zip(args, PAGES):
        allc += slice_page(p, pair)
    tot = sum(os.path.getsize(f) for f, _ in allc)
    print(f'{len(allc)} kart → {os.path.relpath(OUT, ROOT)} · {tot // 1024} KB')
    if sheet:
        s = Image.new('RGB', (12 * 96, 4 * 144), (10, 10, 12))
        for i, (_, c) in enumerate(allc):
            s.paste(c.resize((96, 144)), ((i % 12) * 96, (i // 12) * 144))
        s.save(sheet, quality=85)


if __name__ == '__main__':
    main()
