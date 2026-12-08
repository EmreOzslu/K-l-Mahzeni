#!/usr/bin/env python3
"""Sarmalayıcı ve katman haritası (madde 94–95). src/js içindeki `const _x=F;F=function` sarmalayıcılarını sayar,
her fonksiyonun tanım dosyasını ve sarmalayan modülleri (yükleme sırasıyla) listeler; en çok sarılan 40 fonksiyon ve
modül başına sarmalayıcı sayısı → docs/oto/WRAP_MAP.md.  Kullanım: python3 tools/wrap_map.py"""
import glob, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = sorted((p for p in glob.glob(os.path.join(ROOT, 'src/js/**/*.js'), recursive=True) if '/x/' not in p), key=os.path.basename)
W = re.compile(r'const\s+(_\w+)\s*=\s*([A-Za-z_$][\w$]*)\s*;\s*\2\s*=\s*(?:async\s+)?function')
D = re.compile(r'(?:^|[;}\s])(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(')
defs, wraps, per = {}, {}, {}
for f in files:
    b = os.path.basename(f); s = open(f, encoding='utf-8').read()
    for m in D.finditer(s): defs.setdefault(m.group(1), b)
    for m in W.finditer(s):
        wraps.setdefault(m.group(2), []).append(b); per[b] = per.get(b, 0) + 1
top = sorted(wraps.items(), key=lambda kv: -len(kv[1]))
out = ['# Sarmalayıcı haritası (otomatik)', '', f'{len(files)} modül · {sum(per.values())} sarmalayıcı · {len(wraps)} sarılan fonksiyon.',
       'Zincir yükleme sırasıdır: son modül en dışta çalışır. Uzun zincir = hata ayıklaması zor nokta; birleştirme adayı.', '',
       '## En çok sarılan 40', '', '| fonksiyon | sayı | tanım | sarmalayanlar (içten dışa) |', '|---|---|---|---|']
for k, L in top[:40]:
    out.append(f"| `{k}` | {len(L)} | {defs.get(k,'?')} | {' → '.join(x.replace('.js','') for x in L)} |")
out += ['', '## Modül başına', '', '| modül | sarmalayıcı |', '|---|---|']
for b, n in sorted(per.items(), key=lambda kv: -kv[1])[:40]: out.append(f'| {b} | {n} |')
os.makedirs(os.path.join(ROOT, 'docs/oto'), exist_ok=True)
open(os.path.join(ROOT, 'docs/oto/WRAP_MAP.md'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(f'{sum(per.values())} sarmalayıcı, {len(wraps)} fonksiyon; en uzun: ' + ', '.join(f'{k}×{len(L)}' for k, L in top[:6]))
