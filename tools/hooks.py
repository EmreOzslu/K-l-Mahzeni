#!/usr/bin/env python3
"""Sarmalama zinciri haritası: her global fonksiyonun hangi modülde tanımlandığını ve hangi modüllerin
hangi sırayla sardığını (const _x=fn; fn=function(){..._x..}) listeler. Çıktı: docs/oto/HOOKS.md
Ayrıca sarmalamadan üzerine yazılan (önceki sarmalayıcıları silen) atamaları uyarı olarak işaretler."""
import re, pathlib, collections
ROOT = pathlib.Path(__file__).resolve().parent.parent
import sys; sys.path.insert(0, str(ROOT / 'tools'))
import srcmap
files = [pathlib.Path(p) for p in srcmap.js_modules(str(ROOT))]
order = {f.name: i for i, f in enumerate(files)}
defs, wraps, over = {}, collections.defaultdict(list), collections.defaultdict(list)
ons = collections.defaultdict(list)
ONRE = re.compile(r"\bON\.add\(\s*'(\w+)'(?:[\s\S]{0,4000}?),\s*(-?[\d.]+)\s*,\s*'([\w$-]+)'\s*\)")
DEF = re.compile(r'(?:^|[;}\s])(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(')
WRAP = re.compile(r'(?:const|let|var)\s+([\w$]+)\s*=\s*([A-Za-z_$][\w$]*)\s*[;,](?:(?!\bfunction\b)[\s\S]){0,500}?\b\2\s*=\s*(?:async\s+)?function')
ALIAS = re.compile(r'(?<![\w$.])([\w$]+)\s*=\s*([A-Za-z_$][\w$]*)\s*(?=[;,)\n])')  # V7-26: const _x=fn … (ayrı satırda / araya function girse de) sarmalama sayılır
TALIAS = re.compile(r"(?<![\w$.])([\w$]+)\s*=\s*typeof\s+([A-Za-z_$][\w$]*)\s*===?\s*['\"]function['\"]\s*\?\s*\2\s*:")  # const _x=typeof fn==='function'?fn:null da sarmalamadır
KAST = 'hooks:kasıtlı'  # V7-26: bilerek yapılan üzerine yazma; aynı ya da önceki satıra yaz
kast = collections.defaultdict(list)
ASSIGN = re.compile(r'(?:^|[;{}\s])([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?function\b')
for f in files:
    s = f.read_text(encoding='utf-8')
    for m in DEF.finditer(s):
        defs.setdefault(m.group(1), f.name)
    wrapped_here = set()
    for m in WRAP.finditer(s):
        wraps[m.group(2)].append(f.name); wrapped_here.add(m.group(2))
    for m in [*ALIAS.finditer(s), *TALIAS.finditer(s)]:
        if m.group(2) in defs and m.group(2) not in wrapped_here and m.group(1) != m.group(2):
            wraps[m.group(2)].append(f.name); wrapped_here.add(m.group(2))
    for m in ONRE.finditer(s):
        ons[m.group(1)].append((float(m.group(2)), m.group(3), f.name))
    for m in ASSIGN.finditer(s):
        n = m.group(1)
        if n in defs and n not in wrapped_here and defs[n] != f.name:
            a = s.rfind('\n', 0, s.rfind('\n', 0, m.start()) ); b = s.find('\n', m.end())
            (kast if KAST in s[a + 1:b if b > 0 else None] else over)[n].append(f.name)
out = ['# Sarmalama zinciri haritası', '', 'Otomatik üretilir: `python3 tools/hooks.py`. Modüller dosya adı sırasıyla birleşir; listede **sonra gelen sarmalayıcı dışta** çalışır (önce o çağrılır).', '',
       f'{len(wraps)} fonksiyon sarılıyor, toplam {sum(len(v) for v in wraps.values())} sarmalayıcı.', '']
if over:
    out += ['## ⚠ Sarmalamadan üzerine yazma', 'Bu atamalar kendinden ÖNCEKİ sarmalayıcıları siler. "Silinen" sütunu boşsa zararsızdır (öncesinde sarmalayıcı yok).', '', '| Fonksiyon | Tanım | Üzerine yazan | Silinen sarmalayıcılar |', '|---|---|---|---|']
    for n in sorted(over):
        last = max(order[x] for x in over[n]); lost = [w for w in wraps.get(n, []) if order[w] < last]  # V7-26: birleşme sırası, ad sırası değil
        out.append(f'| `{n}` | {defs.get(n, "?")} | {", ".join(over[n])} | {", ".join(lost) or "—"} |')
    out.append('')
if kast:
    out += ['## Kasıtlı üzerine yazma', f'Kodda `{KAST}` işaretli; önceki sarmalayıcıları bilerek devre dışı bırakır.', '']
    out += [f'- `{n}` · {", ".join(kast[n])}' for n in sorted(kast)] + ['']
if ons:
    out += ['## ON olay dinleyicileri', 'Yeni kodda sarmalama yerine `ON.add(olay,fn,öncelik,kimlik)` (bkz. src/js/cekirdek/99zzzzzz_on.js). Öncelik büyük olan önce çalışır.', '', '| Olay | Dinleyiciler (öncelik sırasıyla) |', '|---|---|']
    for ev in sorted(ons):
        L = sorted(ons[ev], key=lambda x: -x[0])
        out.append(f'| `{ev}` | {" → ".join(f"{i} ({p:g}, {n.replace(chr(46)+chr(106)+chr(115), chr(32)).strip()})" for p, i, n in L)} |')
    out.append('')
out += ['## En çok sarılanlar', '', '| Fonksiyon | Tanım | Sarmalayıcı sayısı | Zincir (içten dışa) |', '|---|---|---|---|']
for n, L in sorted(wraps.items(), key=lambda x: -len(x[1])):
    out.append(f'| `{n}` | {defs.get(n, "?")} | {len(L)} | {" → ".join(x.replace(".js", "") for x in L)} |')
(ROOT / 'docs' / 'oto' / 'HOOKS.md').write_text('\n'.join(out) + '\n', encoding='utf-8')
print(f'docs/oto/HOOKS.md · {len(wraps)} fonksiyon · {sum(len(v) for v in wraps.values())} sarmalayıcı · {sum(len(v) for v in ons.values())} ON dinleyici · {len(over)} üzerine yazma')
