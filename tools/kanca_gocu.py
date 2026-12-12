#!/usr/bin/env python3
"""Kanca göçü (V8-02). Sıcak fonksiyonların sarmalayıcılarını sınıflar ve zincirin büyümesini durdurur.

Sınıflar:
  sonra   aslı çağrılır, sonra yalnız tepki verilir (ör. öldürmeden sonra sayaç) → ON olayına taşınabilir
  önce    aslından önce argüman/durum değiştirir ya da erken döner → preHit/hurt/cost gibi bir olay gerekir
  sarma   try/finally bayrağı, dönüş değerini değiştirme vb. → elle incelenir

Kullanım:
  python3 tools/kanca_gocu.py              özet + docs/oto/KANCA_GOCU.md (aday listesi)
  python3 tools/kanca_gocu.py --kapi       sıcak fonksiyonun sarmalayıcı sayısı tabandan (tools/kanca_taban.json) büyüdüyse çıkış 1
  python3 tools/kanca_gocu.py --taban      tabanı şimdiki sayılara indir (yalnız göç sonrası, sayı azaldığında)
Yeni kod sıcak fonksiyonu sarmalamaz: ON.add('kill'|'hit'|'preHit'|'hurt'|'skill'|'floor'…, fn, öncelik, 'kimlik').
"""
import glob, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOT = ['killEnemy', 'dealHit', 'enterFloor', 'renderPanel', 'enemyHitPlayer', 'useSkill', 'spawnProj', 'switchZone']
EVENT = {'killEnemy': 'kill', 'dealHit': 'hit', 'enterFloor': 'floor', 'useSkill': 'skill', 'enemyHitPlayer': 'hurt'}
TABAN = os.path.join(ROOT, 'tools', 'kanca_taban.json')
W = re.compile(r'const\s+(_\w+)\s*=\s*([A-Za-z_$][\w$]*)\s*;\s*\2\s*=\s*(?:async\s+)?function\s*\(([^)]*)\)\s*\{')


def files():
    fs = glob.glob(os.path.join(ROOT, 'src/js/**/*.js'), recursive=True)
    old = sorted((f for f in fs if '/x/' not in f), key=os.path.basename)
    new = sorted((f for f in fs if '/x/' in f), key=lambda f: int(re.match(r'\d+', os.path.basename(f)).group()))
    return old + new


def body(s, i):
    """i: gövdenin '{' sonrası; eşleşen '}' konumuna kadar metin (dizgiler kabaca atlanır)."""
    d, j, q = 1, i, None
    while j < len(s) and d:
        c = s[j]
        if q:
            if c == '\\':
                j += 1
            elif c == q:
                q = None
        elif c in '\'"`':
            q = c
        elif c == '{':
            d += 1
        elif c == '}':
            d -= 1
        j += 1
    return s[i:j - 1]


def classify(fn, inner, b):
    call = re.search(re.escape(inner) + r'\s*(?:\.apply|\.call|\()', b)
    if not call:
        return 'sarma'
    pre = b[:call.start()]
    if 'finally' in b or re.search(r'\breturn\b(?!\s*(?:r|res)?\s*;)', b[call.end():]) and 'return' in pre:
        return 'sarma'
    pre_clean = re.sub(r'const\s+(was|w)\s*=\s*e\s*&&\s*!?e\.dead\s*;?', '', pre).strip()
    if pre_clean and not re.fullmatch(r'(const|let)\s+\w+\s*=\s*', pre_clean):
        return 'önce'
    return 'sonra'


def scan():
    rows = []
    for f in files():
        s = open(f, encoding='utf-8').read()
        for m in W.finditer(s):
            fn = m.group(2)
            if fn not in HOT:
                continue
            b = body(s, m.end())
            rows.append(dict(fn=fn, file=os.path.relpath(f, ROOT), line=s.count('\n', 0, m.start()) + 1,
                             cls=classify(fn, m.group(1), b), size=len(b)))
    return rows


def main():
    rows = scan()
    cnt = {fn: sum(1 for r in rows if r['fn'] == fn) for fn in HOT}
    if '--taban' in sys.argv:
        json.dump(cnt, open(TABAN, 'w'), indent=1, ensure_ascii=False)
        print('taban yazıldı:', cnt); return
    if '--kapi' in sys.argv:
        base = json.load(open(TABAN)) if os.path.exists(TABAN) else {}
        bad = [f'{fn} {cnt[fn]} > taban {base[fn]}' for fn in HOT if fn in base and cnt[fn] > base[fn]]
        if bad:
            print('✘ sıcak fonksiyona yeni sarmalayıcı: ' + '; '.join(bad) + " → ON.add kullan (src/js/cekirdek/99zzzzzz_on.js, x/261_onfloor.js)")
            sys.exit(1)
        print('✔ kanca kapısı: sıcak fonksiyon sarmalayıcıları tabanı aşmadı'); return
    out = ['# Kanca göçü adayları (otomatik · tools/kanca_gocu.py)', '',
           'Sınıf **sonra** = aslı çağrıldıktan sonra yalnız tepki: `ON.add(olay, …)` ile taşınabilir. **önce** = olay gerekiyor. **sarma** = elle.', '',
           '| Fonksiyon | Toplam | sonra | önce | sarma | ON olayı |', '|---|---:|---:|---:|---:|---|']
    for fn in HOT:
        R = [r for r in rows if r['fn'] == fn]
        out.append(f"| `{fn}` | {len(R)} | {sum(r['cls']=='sonra' for r in R)} | {sum(r['cls']=='önce' for r in R)} | {sum(r['cls']=='sarma' for r in R)} | {EVENT.get(fn, '—')} |")
    out += ['', '## Taşınabilir (sonra) · küçükten büyüğe', '', '| Fonksiyon | Dosya:satır | Gövde |', '|---|---|---:|']
    for r in sorted((r for r in rows if r['cls'] == 'sonra' and r['fn'] in EVENT), key=lambda r: (r['fn'], r['size'])):
        out.append(f"| `{r['fn']}` | `{r['file']}:{r['line']}` | {r['size']} |")
    with open(os.path.join(ROOT, 'docs', 'oto', 'KANCA_GOCU.md'), 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(out) + '\n')
    for fn in HOT:
        R = [r for r in rows if r['fn'] == fn]
        print(f"{fn:15} {len(R):3}  sonra {sum(r['cls']=='sonra' for r in R):3}  önce {sum(r['cls']=='önce' for r in R):3}  sarma {sum(r['cls']=='sarma' for r in R):3}")
    print('→ docs/oto/KANCA_GOCU.md')


if __name__ == '__main__':
    main()
