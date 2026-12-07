#!/usr/bin/env python3
"""Deri dokusu üretici · Emre'nin yüz/beden atlaslarından döşenebilir deri (renk + normal + pürüzlülük) üretir.
Atlas UV'leri oyunun kodla kurulan bedenleriyle (torna gövde, konik uzuv) uyuşmadığı için atlas doğrudan giydirilmez;
alın gibi düz bir bölgeden alınan yumuşak kenarlı parçalar sarmalı (dikişsiz) 384 px karoya serpiştirilir.
Renk nötrlenir: canlının kendi ten rengi (hMat('skin', renk)) tonu belirler, doku yalnız gözenek/çil/kırışık/kir verir.
Kullanım: python3 tools/deri.py <atlas.png> <satır> <sütun> <satır_sayısı> <sütun_sayısı> <x0> <y0> <x1> <y1> <ad>
  x0..y1: hücre içindeki alın bölgesi (0–1). Çıktı: assets/tex/<ad>_{diff,nor,rough}.webp
Kaynak atlaslar depoya girmez (çıplak gövde içerebilir; yalnız türetilmiş küçük karolar girer)."""
import sys, os, random
import numpy as np
from PIL import Image, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = 384; REF = np.array([158.6, 148.1, 142.2])  # nc_skin_0 ortalaması: tex12 aynı çarpanla çalışsın

def main():
    src, r, c, R, C, x0, y0, x1, y1, ad = sys.argv[1:11]
    r, c, R, C = map(int, (r, c, R, C)); x0, y0, x1, y1 = map(float, (x0, y0, x1, y1))
    im = Image.open(src).convert('RGB'); W, H = im.size; w, h = W / C, H / R
    ce = im.crop((int(c * w), int(r * h), int((c + 1) * w), int((r + 1) * h)))
    cw, ch = ce.size
    p = np.asarray(ce.crop((int(x0 * cw), int(y0 * ch), int(x1 * cw), int(y1 * ch))), dtype=np.float32)
    # yamanın büyük ölçekli ışık eğimini sil (alın kenarı koyu, orta açık) → yalnız ince ayrıntı kalsın
    blur = np.asarray(Image.fromarray(p.astype(np.uint8)).filter(ImageFilter.GaussianBlur(max(p.shape[:2]) / 4)), dtype=np.float32)
    p = p - blur + p.reshape(-1, 3).mean(0)
    sc = 1.0; ph, pw = int(p.shape[0] * sc), int(p.shape[1] * sc)
    p = np.asarray(Image.fromarray(np.clip(p, 0, 255).astype(np.uint8)).resize((pw, ph), Image.LANCZOS), dtype=np.float32)
    # sarmalı serpiştirme: yumuşak eliptik maske, rastgele çevirme
    yy, xx = np.mgrid[0:ph, 0:pw]; m = 1 - np.clip(((xx - pw / 2) / (pw / 2)) ** 2 + ((yy - ph / 2) / (ph / 2)) ** 2, 0, 1)
    m = m ** 1.5
    acc = np.zeros((N, N, 3), np.float32); wt = np.zeros((N, N), np.float32) + 1e-4
    rnd = random.Random(ad)
    for _ in range(int(N * N / (pw * ph) * 9)):
        q = p[:, ::-1] if rnd.random() < .5 else p
        q = q[::-1] if rnd.random() < .5 else q
        ox, oy = rnd.randrange(N), rnd.randrange(N)
        ix = (np.arange(pw) + ox) % N; iy = (np.arange(ph) + oy) % N
        acc[np.ix_(iy, ix)] += q * m[..., None]; wt[np.ix_(iy, ix)] += m
    t = acc / wt[..., None]
    # renk nötrleme: parlaklık ayrıntısı + nc_skin_0 sıcaklığı; yerel karşıtlık biraz açılır (büyütme yumuşatır)
    L = t @ np.array([.299, .587, .114]); lo, hi = np.percentile(L, [1.5, 98.5]); L = np.clip(L, lo, hi); L = (L - L.mean()) * float(os.environ.get('DERI_K', '2.2'))
    diff = np.clip(REF[None, None, :] + L[..., None] * (REF / REF.mean())[None, None, :], 0, 255)
    os.makedirs(os.path.join(ROOT, 'assets/tex'), exist_ok=True)
    out = lambda k: os.path.join(ROOT, 'assets/tex', f'{ad}_{k}.webp')
    Image.fromarray(diff.astype(np.uint8)).save(out('diff'), quality=82, method=6)
    # normal: parlaklıktan yükseklik (sarmalı türev → dikişsiz)
    hgt = np.asarray(Image.fromarray(np.clip(L + 128, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1)), dtype=np.float32) / 255
    dx = (np.roll(hgt, -1, 1) - np.roll(hgt, 1, 1)) * 2.2; dy = (np.roll(hgt, -1, 0) - np.roll(hgt, 1, 0)) * 2.2
    n = np.stack([-dx, -dy, np.ones_like(dx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    Image.fromarray(((n * .5 + .5) * 255).astype(np.uint8)).save(out('nor'), quality=85, method=6)
    rough = np.clip(178 - L * .8, 120, 230)
    Image.fromarray(rough.astype(np.uint8)).save(out('rough'), quality=82, method=6)
    print(ad, 'ortalama', diff.reshape(-1, 3).mean(0).round(1), '→', out('diff'))

if __name__ == '__main__': main()
