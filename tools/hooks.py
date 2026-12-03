#!/usr/bin/env python3
"""Sarmalama zinciri haritası: her global fonksiyonun hangi modülde tanımlandığını ve hangi modüllerin
hangi sırayla sardığını (const _x=fn; fn=function(){..._x..}) listeler. Çıktı: docs/oto/HOOKS.md
Ayrıca sarmalamadan üzerine yazılan (önceki sarmalayıcıları silen) atamaları uyarı olarak işaretler."""
import re, pathlib, collections
ROOT = pathlib.Path(__file__).resolve().parent.parent
import sys; sys.path.insert(0, str(ROOT / 'tools'))
import srcmap
files = [pathlib.Path(p) for p in srcmap.js_modules(str(ROOT))]
defs, wraps, over = {}, collections.defaultdict(list), collections.defaultdict(list)
DEF = re.compile(r'(?:^|[;}\s])(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(')
WRAP = re.compile(r'(?:const|let|var)\s+([\w$]+)\s*=\s*([A-Za-z_$][\w$]*)\s*[;,](?:(?!\bfunction\b)[\s\S]){0,500}?\b\2\s*=\s*(?:async\s+)?function')
ASSIGN = re.compile(r'(?:^|[;{}\s])([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?function\b')
for f in files:
    s = f.read_text(encoding='utf-8')
    for m in DEF.finditer(s):
        defs.setdefault(m.group(1), f.name)
    wrapped_here = set()
    for m in WRAP.finditer(s):
        wraps[m.group(2)].append(f.name); wrapped_here.add(m.group(2))
    for m in ASSIGN.finditer(s):
        n = m.group(1)
        if n in defs and n not in wrapped_here and defs[n] != f.name:
            over[n].append(f.name)
out = ['# Sarmalama zinciri haritası', '', 'Otomatik üretilir: `python3 tools/hooks.py`. Modüller dosya adı sırasıyla birleşir; listede **sonra gelen sarmalayıcı dışta** çalışır (önce o çağrılır).', '',
       f'{len(wraps)} fonksiyon sarılıyor, toplam {sum(len(v) for v in wraps.values())} sarmalayıcı.', '']
if over:
    out += ['## ⚠ Sarmalamadan üzerine yazma', 'Bu atamalar kendinden ÖNCEKİ sarmalayıcıları siler. "Silinen" sütunu boşsa zararsızdır (öncesinde sarmalayıcı yok).', '', '| Fonksiyon | Tanım | Üzerine yazan | Silinen sarmalayıcılar |', '|---|---|---|---|']
    for n in sorted(over):
        last = max(over[n]); lost = [w for w in wraps.get(n, []) if w < last]
        out.append(f'| `{n}` | {defs.get(n, "?")} | {", ".join(over[n])} | {", ".join(lost) or "—"} |')
    out.append('')
out += ['## En çok sarılanlar', '', '| Fonksiyon | Tanım | Sarmalayıcı sayısı | Zincir (içten dışa) |', '|---|---|---|---|']
for n, L in sorted(wraps.items(), key=lambda x: -len(x[1])):
    out.append(f'| `{n}` | {defs.get(n, "?")} | {len(L)} | {" → ".join(x.replace(".js", "") for x in L)} |')
(ROOT / 'docs' / 'oto' / 'HOOKS.md').write_text('\n'.join(out) + '\n', encoding='utf-8')
print(f'docs/oto/HOOKS.md · {len(wraps)} fonksiyon · {sum(len(v) for v in wraps.values())} sarmalayıcı · {len(over)} üzerine yazma')
