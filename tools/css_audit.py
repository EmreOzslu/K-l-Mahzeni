#!/usr/bin/env python3
"""CSS denetimi: aynı seçicinin kaç kez tanımlandığı, !important sayısı, en çok çakışan seçiciler. Çıktı: docs/oto/CSS_AUDIT.md"""
import re, pathlib, collections
ROOT = pathlib.Path(__file__).resolve().parent.parent
import sys; sys.path.insert(0, str(ROOT / 'tools'))
import srcmap
s = '\n'.join(pathlib.Path(p).read_text(encoding='utf-8') for p in srcmap.css_files(str(ROOT)))
s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
cnt, imp, lines = collections.Counter(), collections.Counter(), collections.defaultdict(list)
for m in re.finditer(r'([^{}@]+)\{([^{}]*)\}', s):
    sels = [x.strip() for x in m.group(1).split(',') if x.strip()]
    n_imp = m.group(2).count('!important'); ln = s.count('\n', 0, m.start()) + 1
    for x in sels:
        cnt[x] += 1; imp[x] += n_imp; lines[x].append(ln)
tot = s.count('!important')
out = ['# CSS denetimi', '', 'Otomatik üretilir: `python3 tools/css_audit.py`.', '', f'Toplam `!important`: **{tot}** · farklı seçici: **{len(cnt)}** · birden çok kez tanımlanan: **{sum(1 for v in cnt.values() if v > 1)}**', '',
       '## En çok yeniden tanımlanan seçiciler', '', '| Seçici | Tanım | !important | Satırlar |', '|---|---|---|---|']
for k, v in cnt.most_common(40):
    if v < 3: break
    out.append(f'| `{k[:60]}` | {v} | {imp[k]} | {", ".join(map(str, lines[k][:8]))}{"…" if len(lines[k]) > 8 else ""} |')
out += ['', '## Kural', 'Yeni stil eklerken önce bu tabloda seçiciyi ara; aynı seçiciyi yeni bir blokta yeniden tanımlama, var olan bloğu düzenle. `!important` yalnız satır içi stili ezmek için.']
(ROOT / 'docs' / 'oto' / 'CSS_AUDIT.md').write_text('\n'.join(out) + '\n', encoding='utf-8')
print(f'docs/oto/CSS_AUDIT.md · !important {tot} · seçici {len(cnt)}')
