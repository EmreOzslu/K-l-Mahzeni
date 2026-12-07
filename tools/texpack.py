#!/usr/bin/env python3
"""Doku araç zinciri (V1-10 · DOKU_PAKET §4) · bir kaynak klasörü oyunun üç haritalı webp'ine çevirir, dikişsizliği denetler.

  python3 tools/texpack.py yap KLASÖR [--ad AD] [--boyut 1024] [--rboyut 512] [--guc 1.0] [--dikis] [--isik] [--hedef 150]
      KLASÖR içinde renk görseli (adında diff/albedo/color/basecolor/col geçen ya da tek görsel), isteğe bağlı yükseklik
      (height/disp/bump) ve pürüzlülük (rough/gloss — gloss ise ters çevrilir). Çıktı: assets/tex/AD_{diff,nor,rough}.webp
      ve qa_out/texpack/AD_2x2.webp önizlemesi (2×2 döşeme + kenar çizgileri kapalı; dikiş varsa göz hemen görür).
        --dikis  kenarlar uyuşmuyorsa yarım kaydırılmış kopyayla en az hata yolundan kesip (yamalama) dikişsizleştir (önce/sonra puanı yazılır)
        --isik   renkteki büyük ölçekli ışık eğimini sil (albedo kuralı: boyanmış gölge çift karartır)
        --hedef  renk haritası için KB üst sınırı; webp kalitesi sınıra sığana kadar düşer (en az 60)
      Yükseklik yoksa renkten türetilir (yüksek geçiren parlaklık); normal yükseklikten, sarmalı Sobel ile (dikişsiz).
      Pürüzlülük yoksa yükseklikten: çukur kir/aşınma daha pürüzlü, tümsek daha cilalı.
  python3 tools/texpack.py denetle [DESEN] [--sinir 1.3]   assets/tex altındaki renk haritalarının dikiş puanı, boyut, KB
  python3 tools/texpack.py onizle AD                       var olan dokunun 2×2 önizlemesi
  python3 tools/texpack.py onar AD [--yaz] [--zorla]       var olan dokuyu (üç harita birlikte) dikişsizleştir; --yaz olmadan
                                                           yalnız qa_out/texpack/AD_onar.webp önce/sonra önizlemesi

Dikiş puanı: karşı kenar farkının (sol↔sağ, üst↔alt) iç sütun farklarının 90. yüzdeliğine oranı ve kenar bantlarının farkının
iç bant farkına oranı; dikişsiz dokuda ≤1, 1,3 üstü gözle görülür dikiş. Ayrıntı: docs/fikir/DOKU_PAKET.md §4. Gerçek cihazda ölçülmedi."""
import sys, os, re, io, glob
import numpy as np
from PIL import Image, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX = os.path.join(ROOT, 'assets', 'tex')
PRE = os.path.join(ROOT, 'qa_out', 'texpack')
IMG = ('.png', '.jpg', '.jpeg', '.webp', '.tga', '.bmp', '.tif', '.tiff')
LUM = np.array([.299, .587, .114], np.float32)


def arg(a, k, d=None, cast=str):
    if k in a:
        i = a.index(k); v = a[i + 1]; del a[i:i + 2]; return cast(v)
    return d


def flag(a, k):
    if k in a: a.remove(k); return True
    return False


def load(p, mode='RGB'):
    return np.asarray(Image.open(p).convert(mode), np.float32)


def gray(x):
    return x @ LUM if x.ndim == 3 else x


def seam(x):
    """(yatay, dikey, bant) dikiş puanları: 1 ≈ dikişsiz."""
    g = gray(x); eps = 1e-3
    # kenar çifti farkı / iç sütun (satır) farklarının 90. yüzdeliği: harç, tahta arası gibi yapı çizgileri iç farkta da
    # bulunur; kenar bunlardan bile belirgin sıçrıyorsa dikiştir (yapı çizgisinin kenara denk gelmesi dikiş sayılmaz)
    ch = np.abs(np.diff(g, axis=1)).mean(0); cv = np.abs(np.diff(g, axis=0)).mean(1)
    eh = np.abs(g[:, 0] - g[:, -1]).mean() / (np.percentile(ch, 90) + eps)
    ev = np.abs(g[0] - g[-1]).mean() / (np.percentile(cv, 90) + eps)
    b = max(4, g.shape[0] // 64)
    def bd(m):  # sarmal sınırda yan yana iki bant farkı / iç noktalarda yan yana bant farkı
        W = m.shape[1]; d = lambda c: np.abs(np.roll(m, -c, 1)[:, :b].mean(1) - np.roll(m, -c, 1)[:, -b:].mean(1)).mean()
        return d(0) / (np.mean([d(int(W * f)) for f in (.2, .35, .5, .65, .8)]) + eps)
    band = max(bd(g), bd(g.T))
    return float(eh), float(ev), float(band), float(g.std())


def seam_bad(s, lim):
    """2 = belirgin dikiş, 1 = sınırda (göz kontrolü: onizle), 0 = dikişsiz. Düşük karşıtlıkta oran şişer, eşik gevşer."""
    k = 1.6 if s[3] < 9 else 1
    if max(s[0], s[1]) > 1.8 * k: return 2
    return 1 if max(s[0], s[1]) > lim * k or s[2] > 1.8 * k else 0


def _cut(E, c0, c1):
    """dikey en az hata yolu (görüntü yamalama / quilting): her satırda [c0,c1) içinde bir sütun, satırdan satıra ±1."""
    e = E[:, c0:c1]; H, W = e.shape; acc = e.copy(); bk = np.zeros((H, W), np.int8)
    for y in range(1, H):
        p = acc[y - 1]; l = np.r_[np.inf, p[:-1]]; r = np.r_[p[1:], np.inf]
        st = np.stack([l, p, r]); k = st.argmin(0); acc[y] += st[k, np.arange(W)]; bk[y] = k - 1
    path = np.zeros(H, int); path[-1] = int(acc[-1].argmin())
    for y in range(H - 1, 0, -1): path[y - 1] = path[y] + bk[y, path[y]]
    return path + c0


def _seam_pass(x):
    """yatayda dikişsizleştir: kenar bölgeleri yarım kaydırılmış kopyadan, orta özgünden; ikisini harç/çatlak gibi
    farkın en az olduğu yerden kesen iki eğri yolla ayır, yol boyunca 3 px yumuşat. Yapılı dokuda (tuğla, parke)
    harmanlamanın bıraktığı çift görüntü (hayalet) oluşmaz."""
    H, W = x.shape[:2]; r = np.roll(x, W // 2, 1)
    d = np.abs(x - r); E = blur(d.sum(-1) if d.ndim == 3 else d, 1.5)
    L = _cut(E, int(W * .12), int(W * .38)); R = _cut(E, int(W * .62), int(W * .88))
    xx = np.arange(W)[None, :].astype(np.float32)
    m = np.clip((xx - L[:, None]) / 3 + .5, 0, 1) * np.clip((R[:, None] - xx) / 3 + .5, 0, 1)  # 1 = özgün
    if x.ndim == 3: m = m[..., None]
    return x * m + r * (1 - m)


def detile(x):
    """iki geçiş (yatay, sonra devrik üzerinde dikey) en az hata kesimli dikişsizleştirme; sonuç her iki yönde sarmalı."""
    y = _seam_pass(x)
    t = np.swapaxes(y, 0, 1); t = _seam_pass(t)
    return np.swapaxes(t, 0, 1)


def blur(x, rad):
    """sarmalı Gauss bulanıklığı (FFT: doğası gereği dairesel → kenarda karşı kenarı görür, dikiş üretmez)."""
    H, W = x.shape[:2]
    fy = np.fft.fftfreq(H)[:, None]; fx = np.fft.rfftfreq(W)[None, :]
    k = np.exp(-2 * (np.pi * rad) ** 2 * (fy * fy + fx * fx))
    f = lambda m: np.fft.irfft2(np.fft.rfft2(m) * k, s=(H, W))
    return (f(x) if x.ndim == 2 else np.stack([f(x[..., c]) for c in range(x.shape[2])], -1)).astype(np.float32)


def delight(x):
    """büyük ölçekli aydınlık eğimini sil, ortalamayı koru."""
    lo = blur(x, max(x.shape[:2]) / 6)
    return np.clip(x - lo + x.reshape(-1, x.shape[-1]).mean(0), 0, 255)


def height_from(col):
    g = gray(col); h = g - blur(g, max(g.shape) / 10)
    lo, hi = np.percentile(h, [1, 99]); return np.clip((h - lo) / max(hi - lo, 1e-3), 0, 1)


def normal_from(h, k):
    """sarmalı Sobel → teğet uzayı normal (OpenGL +Y; three.js varsayılanı)."""
    hp = np.pad(h, 1, mode='wrap')
    dx = (hp[:-2, 2:] + 2 * hp[1:-1, 2:] + hp[2:, 2:]) - (hp[:-2, :-2] + 2 * hp[1:-1, :-2] + hp[2:, :-2])
    dy = (hp[2:, :-2] + 2 * hp[2:, 1:-1] + hp[2:, 2:]) - (hp[:-2, :-2] + 2 * hp[:-2, 1:-1] + hp[:-2, 2:])
    n = np.stack([-dx * k, dy * k, np.ones_like(dx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return ((n * .5 + .5) * 255).round()


def rough_from(h, col):
    """çukur (kir, aşınma) pürüzlü, tümsek cilalı; renkteki karanlık lekeler de pürüzlülüğü artırır."""
    g = gray(col) / 255; dark = 1 - g / max(g.mean(), 1e-3)
    return np.clip(180 - (h - .5) * 70 + dark * 25, 90, 245)


def resize(x, n, mode='RGB'):
    if x.shape[0] == n and x.shape[1] == n: return x
    im = Image.fromarray(np.clip(x, 0, 255).astype(np.uint8), mode if x.ndim == 3 else 'L')
    return np.asarray(im.resize((n, n), Image.LANCZOS), np.float32)


def save_webp(x, path, q0, kb=None):
    im = Image.fromarray(np.clip(x, 0, 255).astype(np.uint8))
    q = q0
    while True:
        b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6)
        if kb is None or b.tell() <= kb * 1024 or q <= 60: break
        q = max(60, q - 4)
    with open(path, 'wb') as f: f.write(b.getvalue())
    return b.tell() // 1024, q


def preview(ad, col, nor=None, out=None):
    os.makedirs(PRE, exist_ok=True)
    c = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)); n = 512
    c = c.resize((n, n), Image.LANCZOS)
    W = n * 2 + (n * 2 if nor is not None else 0)
    sheet = Image.new('RGB', (W, n * 2), (20, 18, 16))
    for i in range(2):
        for j in range(2): sheet.paste(c, (j * n, i * n))
    if nor is not None:
        m = Image.fromarray(np.clip(nor, 0, 255).astype(np.uint8)).resize((n, n), Image.LANCZOS)
        for i in range(2):
            for j in range(2): sheet.paste(m, (n * 2 + j * n, i * n))
    p = out or os.path.join(PRE, f'{ad}_2x2.webp'); sheet.save(p, quality=86)
    return p


def find(folder):
    fs = [f for f in sorted(os.listdir(folder)) if f.lower().endswith(IMG)]
    pick = lambda pat: next((os.path.join(folder, f) for f in fs if re.search(pat, f, re.I)), None)
    col = pick(r'(diff|albedo|base.?colou?r|_col\b|_col\.|color|colour)')
    if not col:
        rest = [f for f in fs if not re.search(r'(nor|height|disp|bump|rough|gloss|ao|metal|spec|mask)', f, re.I)]
        col = os.path.join(folder, rest[0]) if rest else None
    return col, pick(r'(height|disp|bump)'), pick(r'(rough)'), pick(r'(gloss|smooth)')


def yap(a):
    src = a.pop(0) if a else None
    ad = arg(a, '--ad'); N = arg(a, '--boyut', 1024, int); RN = arg(a, '--rboyut', 512, int)
    k = arg(a, '--guc', 1.0, float); kb = arg(a, '--hedef', 150, int); out = arg(a, '--cikti', TEX)
    fix = flag(a, '--dikis'); dl = flag(a, '--isik'); lim = arg(a, '--sinir', 1.3, float)
    if not src or not os.path.exists(src): sys.exit('kullanım: texpack.py yap KLASÖR [--ad AD] …')
    if os.path.isfile(src): colp, hp, rp, gp = src, None, None, None; base = os.path.dirname(src)
    else: colp, hp, rp, gp = find(src); base = src
    if not colp: sys.exit('✘ renk görseli bulunamadı: ' + src)
    ad = ad or re.sub(r'[^a-z0-9_]+', '_', os.path.basename(os.path.normpath(base if os.path.isdir(src) else os.path.splitext(src)[0])).lower()).strip('_')
    col = load(colp)
    if col.shape[0] != col.shape[1]:
        s = min(col.shape[:2]); col = col[:s, :s]; print(f'  ⚠ kare değil, {s}² kırpıldı')
    col = resize(col, N)
    h = resize(load(hp, 'L'), N, 'L') / 255 if hp else None
    r = resize(load(rp, 'L'), RN, 'L') if rp else (255 - resize(load(gp, 'L'), RN, 'L') if gp else None)
    s0 = seam(col); print(f'  dikiş önce: yatay {s0[0]:.2f} · dikey {s0[1]:.2f} · bant {s0[2]:.2f}')
    if dl: col = delight(col); print('  ışık eğimi silindi')
    if fix and seam_bad(s0, lim):
        col = detile(col)
        if h is not None: h = detile(h)
        if r is not None: r = detile(r)
    elif fix: print('  dikiş eşiğin altında, harman gerekmedi')
    s1 = seam(col)
    if h is None: h = height_from(col); print('  yükseklik renkten türetildi')
    nor = normal_from(blur(h, N / 600), k * N / 256)  # piksel gürültüsü normalde kum gibi görünür, webp'yi de şişirir
    if r is None: r = resize(rough_from(h, col), RN, 'L')
    os.makedirs(out, exist_ok=True)
    o = lambda m: os.path.join(out, f'{ad}_{m}.webp')
    dk, dq = save_webp(col, o('diff'), 84, kb); nk, nq = save_webp(nor, o('nor'), 86, kb * 1.4)
    rk, rq = save_webp(r, o('rough'), 80)
    pv = preview(ad, col, nor)
    bad = seam_bad(s1, lim) == 2
    print(f'{"✘" if bad else "✔"} {ad}: dikiş sonra yatay {s1[0]:.2f} · dikey {s1[1]:.2f} · bant {s1[2]:.2f}')
    print(f'  diff {N}² {dk} KB (q{dq}) · nor {N}² {nk} KB (q{nq}) · rough {RN}² {rk} KB · önizleme {os.path.relpath(pv, ROOT)}')
    if dk > kb: print(f'  ⚠ renk haritası hedefin ({kb} KB) üstünde; --boyut 512 düşün')
    return 1 if bad else 0


def denetle(a):
    lim = arg(a, '--sinir', 1.3, float); pat = a[0] if a else ''
    rows = []
    for p in sorted(glob.glob(os.path.join(TEX, '*_diff.webp'))):
        ad = os.path.basename(p)[:-10]
        if pat and pat not in ad: continue
        x = load(p); s = seam(x); kbs = os.path.getsize(p) // 1024
        have = [m for m in ('nor', 'rough') if os.path.exists(os.path.join(TEX, f'{ad}_{m}.webp'))]
        rows.append((ad, x.shape[0], kbs, s, have))
    bad = mid = 0
    print(f'{"doku":28} {"boy":>5} {"KB":>4}  yatay dikey  bant  haritalar')
    for ad, n, kbs, s, have in rows:
        b = seam_bad(s, lim); fx = ad.startswith('fx_'); bad += (b == 2 and not fx); mid += (b == 1 and not fx)
        print(f'{ad:28} {n:5} {kbs:4}  {s[0]:5.2f} {s[1]:5.2f} {s[2]:5.2f}  {"+".join(have) or "—":10} {("· efekt" if fx else ("✘ dikiş" if b == 2 else "? sınırda")) if b else ""}'
              + ('  ⚠ >150KB' if kbs > 150 else ''))
    print(f'{len(rows)} doku · belirgin dikiş {bad} · sınırda {mid} (efekt dokuları toplamsal, dikiş kuralı dışı)')
    return 0


def onizle(a):
    if not a: sys.exit('kullanım: texpack.py onizle AD')
    ad = a[0]; p = os.path.join(TEX, f'{ad}_diff.webp')
    if not os.path.exists(p): sys.exit('✘ yok: ' + p)
    np_ = os.path.join(TEX, f'{ad}_nor.webp')
    pv = preview(ad, load(p), load(np_) if os.path.exists(np_) else None)
    s = seam(load(p)); print(f'{ad}: dikiş yatay {s[0]:.2f} · dikey {s[1]:.2f} · bant {s[2]:.2f} → {os.path.relpath(pv, ROOT)}')
    return 0


def onar(a):
    w = flag(a, '--yaz')
    if not a: sys.exit('kullanım: texpack.py onar AD [--yaz]')
    ad = a[0]; P = lambda m: os.path.join(TEX, f'{ad}_{m}.webp')
    if not os.path.exists(P('diff')): sys.exit('✘ yok: ' + P('diff'))
    col = load(P('diff')); s0 = seam(col); c1 = detile(col); s1 = seam(c1)
    print(f'{ad}: önce yatay {s0[0]:.2f} dikey {s0[1]:.2f} bant {s0[2]:.2f} → sonra {s1[0]:.2f} {s1[1]:.2f} {s1[2]:.2f}')
    n = 512; sh = Image.new('RGB', (n * 2, n), (0, 0, 0))
    for k, x in enumerate((col, c1)):
        t = Image.fromarray(np.clip(x, 0, 255).astype(np.uint8)).resize((n // 2, n // 2), Image.LANCZOS)
        for i in range(2):
            for j in range(2): sh.paste(t, (k * n + j * n // 2, i * n // 2))
    os.makedirs(PRE, exist_ok=True); pv = os.path.join(PRE, f'{ad}_onar.webp'); sh.save(pv, quality=88)
    print('  önce | sonra →', os.path.relpath(pv, ROOT))
    if not w: return 0
    if seam_bad(s0, 1.3) < 2 and not flag(a, '--zorla'):
        print('  belirgin dikiş yok, yazılmadı (yeniden kodlama kalite kaybettirir; gerekirse --zorla)'); return 0
    kb0 = os.path.getsize(P('diff')) // 1024
    save_webp(c1, P('diff'), 84, max(150, kb0))
    if os.path.exists(P('nor')):
        nm = load(P('nor')) / 127.5 - 1; nm = detile(nm); nm /= np.linalg.norm(nm, axis=-1, keepdims=True) + 1e-6
        kb1 = os.path.getsize(P('nor')) // 1024; save_webp((nm * .5 + .5) * 255, P('nor'), 86, max(150, kb1))
    if os.path.exists(P('rough')):
        save_webp(detile(load(P('rough'), 'L')), P('rough'), 80)
    print('  ✔ yazıldı (diff, nor, rough)')
    swp = os.path.join(ROOT, 'sw.js'); sw = open(swp, encoding='utf-8').read(); m = re.search(r"const ESK=\[(.*?)\];", sw)
    if m:  # service worker varlıkları önce önbellekten verir: aynı adla değişen dosya eski oyuncuda bayat kalmasın
        L = sorted(set(re.findall(r"'([^']+)'", m.group(1))) | {f'tex/{ad}_{k}.webp' for k in ('diff', 'nor', 'rough') if os.path.exists(P(k))})
        open(swp, 'w', encoding='utf-8').write(sw[:m.start()] + 'const ESK=[' + ','.join(f"'{x}'" for x in L) + '];' + sw[m.end():])
        print('  sw.js ESK listesine eklendi (eski önbellek düşer)')
    return 0


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] in ('-h', '--help', 'yardim'): print(__doc__); sys.exit(0)
    cmd = a.pop(0)
    sys.exit({'yap': yap, 'denetle': denetle, 'onizle': onizle, 'onar': onar}.get(cmd, lambda _: sys.exit('bilinmeyen komut: ' + cmd))(a))
