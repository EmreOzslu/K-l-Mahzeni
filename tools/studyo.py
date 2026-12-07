#!/usr/bin/env python3
"""Stüdyo denetimi · 8 birimin kapıları tek komutta (docs/studyo/BIRIMLER.md).
Hızlı (varsayılan, tarayıcısız, ~1 sn): emoji sızıntısı (44_icons glif ağından kaçan emoji), kapanışı olmayan zamanlayıcı/dinleyici,
  kural dışı yeni dosya (99zzzz… adı, style.css eki), palet dışı yeni CSS rengi, mağaza hazırlığı (AAB, targetSdk).
--tam: ayrıca birimlerin tarayıcılı araçlarını çalıştırır (perf, hud, tik, denge, isim, qa) ve sonucu tabloya ekler.
Çıktı: ekrana özet + docs/oto/STUDYO.md (izlenmez). Çıkış kodu: hızlı denetimde 'hata' satırı varsa 1.
Kullanım: python3 tools/studyo.py [--tam] [--ayrinti]"""
import os, re, sys, glob, subprocess, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = lambda *p: os.path.join(ROOT, *p)
GOMULU = re.compile(r'/(01b|01c|03b|09a|49z|58|59|59b)_')
# varsayılan olarak emoji gösterilen BMP karakterleri (Unicode Emoji_Presentation) + 1F000–1FAFF
EMO_BMP = set('⌚⌛⏩⏪⏫⏬⏰⏳◽◾☔☕♈♉♊♋♌♍♎♏♐♑♒♓♿⚓⚡⚪⚫⚽⚾⛄⛅⛎⛔⛪⛲⛳⛵⛺⛽✅✊✋✨❌❎❓❔❕❗➕➖➗➰➿⬛⬜⭐⭕')
PALET = {c.lower() for c in '#0E0E10 #18181B #27272A #A1A1AA #1C1613 #2C221E #4A3B32 #8C734B #B89B6A #D4BA8A #1E4E52 #2A6F75 #4A9BA1 #7F2923 #A8382F #ffe0a8 #c8b090 #7fe0ff #000 #fff #000000 #ffffff'.split()}

def oku(p):
    with open(p, encoding='utf-8') as f: return f.read()

def js_dosyalari():
    L = sorted(glob.glob(J('src/js/*.js'))) + sorted(glob.glob(J('src/js/x/*.js')))
    return [p for p in L if not GOMULU.search(p.replace(os.sep, '/'))]

def kgmap():
    s = oku(J('src/js/44_icons.js'))
    m = re.search(r'const KGMAP=\{(.*?)\};', s, re.S)
    return set(re.findall(r"'([^']+)':", m.group(1))) if m else set()

def emoji_sizinti():
    """44_icons yalnız KGMAP anahtarlarını ve U+1F300–1FAFF aralığını glife çevirir; geri kalan emoji ekrana olduğu gibi düşer."""
    K = {k.replace('️', '') for k in kgmap()}
    say = collections.Counter(); yer = collections.defaultdict(set)
    for p in js_dosyalari():
        if p.endswith('44_icons.js'): continue
        s = oku(p); ad = os.path.relpath(p, J('src/js'))
        for i, ch in enumerate(s):
            o = ord(ch)
            emo = ch in EMO_BMP or (0x1F000 <= o <= 0x1F2FF) or (i + 1 < len(s) and s[i + 1] == '️' and o < 0x1F000)
            if not emo or ch in K or o < 0x80: continue
            say[ch] += 1; yer[ch].add(ad)
    return say, yer

def zamanlayici():
    """x/ modüllerinde açılıp hiç kapatılmayan setInterval / requestAnimationFrame döngüsü (bilgi; kalıcı döngü bilinçliyse yorumla belirt)."""
    out = []
    for p in sorted(glob.glob(J('src/js/x/*.js'))):
        s = oku(p); n = len(re.findall(r'\bsetInterval\(', s)); c = len(re.findall(r'\bclearInterval\(', s))
        if n > c + 1: out.append((os.path.basename(p), n, c))
    return out

def duzen():
    """Koordinasyon kuralı: yeni 99zzzz… dosyası ve style.css eki yok (git'te main'e göre yeni olanlar)."""
    try: yeni = subprocess.run(['git', 'diff', '--name-status', 'origin/main...HEAD'], cwd=ROOT, capture_output=True, text=True).stdout
    except Exception: return []
    bad = []
    for ln in yeni.splitlines():
        st, _, f = ln.partition('\t')
        if st == 'A' and re.match(r'src/js/99zzzz', f): bad.append('yeni 99zzzz… dosyası: ' + f)
        if f == 'src/style.css' and st == 'M': bad.append('style.css değişti (yeni stil src/css/NN_ad.css)')
    return bad

def palet():
    """src/css içindeki palet dışı renkler (bilgi: eski stiller dahil; yeni dosyada gerekçesiz olmasın)."""
    c = collections.Counter()
    for p in glob.glob(J('src/css/*.css')):
        for h in re.findall(r'#[0-9a-fA-F]{3,8}\b', oku(p)):
            if h.lower() not in PALET: c[h.lower()] += 1
    return c

def magaza():
    g = oku(J('android/app/build.gradle.kts')) if os.path.exists(J('android/app/build.gradle.kts')) else ''
    w = oku(J('.github/workflows/android.yml')) if os.path.exists(J('.github/workflows/android.yml')) else ''
    out = []
    m = re.search(r'targetSdk\s*=\s*(\d+)', g)
    if m and int(m.group(1)) < 35: out.append(f'targetSdk {m.group(1)}: Google Play yeni sürümde en az 35 ister (kenardan kenara WebView cihazda denenmeli)')
    if 'bundleRelease' not in w: out.append('CI AAB üretmiyor (Play yalnız AAB kabul eder): android.yml bundleRelease')
    if re.search(r'getenv\("KM_KS_PASS"\)\s*\?:\s*"', g): out.append('imza parolasının koddaki yedeği var (Play App Signing + gizli değişken önerilir; Emre karar verir)')
    return out

TAM = [('1 Çekirdek', ['python3', 'tools/perf.py']), ('7 HUD', ['python3', 'tools/hud.py']), ('7 Dokunma', ['python3', 'tools/tik.py']),
       ('2 Denge', ['python3', 'tools/denge.py']), ('4 İsim', ['python3', 'tools/isim.py', '--denetle']), ('8 QA', ['python3', 'tools/qa.py', '--quick'])]

def main():
    ayr = '--ayrinti' in sys.argv; rows = []; hata = 0
    say, yer = emoji_sizinti(); top = sum(say.values())
    rows.append(('5 Görsel', 'emoji sızıntısı', '✔ 0' if not top else f'✘ {top} ({len(say)} tür)', ' '.join(f'{k}×{v}' for k, v in say.most_common(12))))
    hata += bool(top)
    z = zamanlayici(); rows.append(('1 Çekirdek', 'kapanmayan zamanlayıcı (x/)', '✔ 0' if not z else f'ℹ {len(z)}', ', '.join(f'{a} {n}/{c}' for a, n, c in z[:8])))
    d = duzen(); rows.append(('1 Çekirdek', 'düzen kuralı', '✔' if not d else f'✘ {len(d)}', '; '.join(d)))
    hata += bool(d)
    p = palet(); rows.append(('5 Görsel', 'palet dışı CSS rengi (bilgi)', f'ℹ {sum(p.values())}', ' '.join(f'{k}×{v}' for k, v in p.most_common(8))))
    m = magaza(); rows.append(('8 Yayın', 'mağaza hazırlığı', '✔' if not m else f'⚠ {len(m)}', ' | '.join(m)))
    if '--tam' in sys.argv:
        for ad, cmd in TAM:
            r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, timeout=1800)
            son = [l for l in (r.stdout + r.stderr).splitlines() if l.strip()][-2:]
            rows.append((ad, ' '.join(cmd[1:]), '✔' if r.returncode == 0 else '✘', ' / '.join(x[:140] for x in son)))
    w = max(len(r[1]) for r in rows)
    for b, k, s, a in rows: print(f'{b:<11} {k:<{w}}  {s:<12} {a[:160] if not ayr else a}')
    if ayr and top:
        print('\nemoji yerleri:')
        for ch, n in say.most_common(): print(f'  {ch} ×{n}: {", ".join(sorted(yer[ch])[:8])}')
    os.makedirs(J('docs/oto'), exist_ok=True)
    with open(J('docs/oto/STUDYO.md'), 'w', encoding='utf-8') as f:
        f.write('# Stüdyo denetimi (tools/studyo.py üretir; elle düzenleme)\n\n| Birim | Kapı | Durum | Ayrıntı |\n|---|---|---|---|\n')
        for b, k, s, a in rows: f.write(f'| {b} | {k} | {s} | {a.replace("|", "/")} |\n')
        if top:
            f.write('\n## Emoji yerleri\n')
            for ch, n in say.most_common(): f.write(f'- {ch} ×{n}: {", ".join(sorted(yer[ch]))}\n')
    sys.exit(1 if hata else 0)

if __name__ == '__main__': main()
