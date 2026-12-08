#!/usr/bin/env python3
"""XTICK denetimi (60 FPS şiarı · madde 11): her `XTICK.push(...)` gövdesinde kare başına çöp üreten ya da DOM'a dokunan
kalıpları sayar. Erken dönüş/kısma (`if(now<X.t)return`, `t+=dt;if(t<..)return`) varsa satır "kısıtlı" sayılır ve puanı düşer.
Çıktı: docs/oto/XTICK_AUDIT.md (en riskli 40 kanca). Kullanım: python3 tools/xtick_audit.py [-q]"""
import os, re, glob, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP = re.compile(r'/(01b|01c|03b|09a|49z|58|59|59b)_')
PAT = {
    'new': re.compile(r'\bnew\s+(?!Set\b|Map\b)[A-Z][\w.]*'),
    'dizi': re.compile(r'\.(map|filter|slice|concat|flatMap)\(|\[\.\.\.'),
    'kapanış': re.compile(r'=>\s*\{|function\s*\('),
    'dom-oku': re.compile(r'querySelector(All)?\(|getElementById\(|\$\(\'|getBoundingClientRect|offset(Width|Height|Parent)'),
    'dom-yaz': re.compile(r'innerHTML\s*=|textContent\s*=|\.style\.\w+\s*=|classList\.(add|remove|toggle)|setAttribute\('),
    'şablon': re.compile(r'`[^`]*\$\{'),
}
W = {'new': 3, 'dizi': 2, 'kapanış': 1, 'dom-oku': 3, 'dom-yaz': 2, 'şablon': 1}
THR = re.compile(r'if\s*\(\s*(now|performance\.now\(\))\s*<|if\s*\(\s*\w+\s*<\s*[\d.]+\s*\)\s*return|t\s*\+=\s*dt\s*;\s*if|if\s*\(\s*!\s*\w+\.on\b|if\s*\(\s*!\s*inDungeon\(\)|%\s*\d+')

def bodies(src):
    i = 0
    while True:
        i = src.find('XTICK.push(', i)
        if i < 0: return
        j, d, k = i + 11, 1, i + 11
        while k < len(src) and d:
            c = src[k]
            if c in '([{': d += 1
            elif c in ')]}': d -= 1
            elif c in '\'"`':
                q = c; k += 1
                while k < len(src) and src[k] != q:
                    if src[k] == '\\': k += 1
                    k += 1
            k += 1
        yield i, src[j:k - 1]
        i = k

rows = []
for f in sorted((p for p in glob.glob(os.path.join(ROOT, 'src/js/**/*.js'), recursive=True) if '/x/' not in p), key=os.path.basename):
    if SKIP.search(f): continue
    src = open(f, encoding='utf-8').read()
    for pos, b in bodies(src):
        line = src.count('\n', 0, pos) + 1
        c = {k: len(p.findall(b)) for k, p in PAT.items()}
        c['kapanış'] = max(0, c['kapanış'] - 1)
        sc = sum(W[k] * v for k, v in c.items())
        thr = bool(THR.search(b[:260]))
        if thr: sc = sc / 4
        rows.append((sc, os.path.basename(f), line, thr, c, len(b), b[:70].replace('|', '¦')))
rows.sort(key=lambda r: -r[0])
out = ['# XTICK denetimi (otomatik · tools/xtick_audit.py)', '',
       f'Toplam kanca: **{len(rows)}** · kısıtlı (erken dönüş/kısma): {sum(r[3] for r in rows)} · puanı > 6: {sum(r[0] > 6 for r in rows)}', '',
       'Puan = 3·new + 2·dizi + 1·kapanış + 3·DOM okuma + 2·DOM yazma + 1·şablon; kısıtlı kancada ÷4. Yüksek puan = kare başına çöp/DOM riski; '
       'gerçek maliyeti oyun içi profil (Ayarlar → Performans profili) ya da `tools/perf.py -v` ile doğrula.', '',
       '| Puan | Dosya:satır | Kısıtlı | new | dizi | kapanış | DOM oku | DOM yaz | şablon | Boy | Baş |', '|---|---|---|---|---|---|---|---|---|---|---|']
for sc, f, l, thr, c, n, h in rows[:40]:
    out.append(f"| {sc:.1f} | {f}:{l} | {'✓' if thr else ''} | {c['new']} | {c['dizi']} | {c['kapanış']} | {c['dom-oku']} | {c['dom-yaz']} | {c['şablon']} | {n} | `{h}` |")
os.makedirs(os.path.join(ROOT, 'docs/oto'), exist_ok=True)
open(os.path.join(ROOT, 'docs/oto/XTICK_AUDIT.md'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
if '-q' not in sys.argv:
    print(f'XTICK: {len(rows)} kanca · puanı > 6: {sum(r[0] > 6 for r in rows)} → docs/oto/XTICK_AUDIT.md')
    for r in rows[:8]: print(f'  {r[0]:5.1f}  {r[1]}:{r[2]}  {r[6][:60]}')
