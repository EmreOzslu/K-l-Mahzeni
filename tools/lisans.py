#!/usr/bin/env python3
"""Lisans denetimi (V5-13): assets/ altındaki her varlık bir CREDITS.md kaydıyla eşleşmeli.

  python3 tools/lisans.py            eşleşmeyenleri klasör klasör uyarır (çıkış 0)
  python3 tools/lisans.py --kati     eşleşmeyen varsa çıkış 1 (CI/ship kapısı için)
  python3 tools/lisans.py -v         eşleşmeyen dosyaların tam listesi

Bir dosya şu durumlarda kayıtlı sayılır:
  1) assets/ içindeki herhangi bir CREDITS.md'nin "## Eşleme" bölümünde `desen` ile eşleşir
     (satır biçimi: - `tex/nc_skin_e*` · kaynak, lisans; desen o CREDITS.md'nin klasörüne göredir, fnmatch);
  2) aynı klasördeki CREDITS.md metninde dosya adı ya da uzantısız adı `ters tırnak` içinde geçer.
Veri dosyaları (.json .md .txt) denetlenmez. Eşleme bölümüne yalnız kaynağı bilinen varlıkları yaz; bilinmeyen uyarı olarak kalsın.
"""
import fnmatch, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(ROOT, 'assets')
SKIP = ('.json', '.md', '.txt')

def credits():
    out = []  # (klasör, desenler, adlar)
    for d, _, fs in os.walk(A):
        if 'CREDITS.md' not in fs: continue
        t = open(os.path.join(d, 'CREDITS.md'), encoding='utf-8').read()
        rel = os.path.relpath(d, A).replace(os.sep, '/'); rel = '' if rel == '.' else rel + '/'
        m = re.search(r'^## Eşleme.*?$(.*?)(?=^## |\Z)', t, re.M | re.S)
        pats = [rel + p for p in re.findall(r'^- `([^`]+)`', m.group(1), re.M)] if m else []
        names = set(re.findall(r'`([^`\s]+)`', t)) | {x.strip() for y in re.findall(r'`([^`]+)`', t) for x in y.split(',')}
        out.append((rel, pats, names))
    return out

def main():
    kati, v = '--kati' in sys.argv, '-v' in sys.argv
    cr = credits(); bad = {}; n = 0; used = set()
    for d, _, fs in os.walk(A):
        for f in sorted(fs):
            if f.endswith(SKIP): continue
            n += 1; p = os.path.relpath(os.path.join(d, f), A).replace(os.sep, '/'); stem = os.path.splitext(f)[0]; ok = False
            for rel, pats, names in cr:
                for q in pats:
                    if fnmatch.fnmatchcase(p, q): ok = True; used.add(q)
                if p.startswith(rel) and '/' not in p[len(rel):] and (f in names or stem in names): ok = True
            if not ok: bad.setdefault(os.path.dirname(p) or '.', []).append(f)
    k = sum(len(x) for x in bad.values())
    print(f'lisans: {n} varlık · kayıtlı {n - k} · kayıtsız {k}')
    for dd in sorted(bad, key=lambda x: -len(bad[x])):
        fs = bad[dd]; print(f'  ⚠ assets/{dd}: {len(fs)} dosya' + ('' if v else ' · örn. ' + ', '.join(fs[:3])))
        if v: print('     ' + ' '.join(fs))
    boş = [q for _, pats, _ in cr for q in pats if q not in used and not q.endswith(SKIP)]
    for q in boş: print(f'  · eşleme deseni hiçbir dosyaya uymuyor: {q}')
    if k: print('  → kaynağı bilinenleri assets/CREDITS.md "## Eşleme" bölümüne ekle; bilinmeyeni kaynağını bulmadan yayınlama')
    sys.exit(1 if (kati and k) else 0)

if __name__ == '__main__': main()
