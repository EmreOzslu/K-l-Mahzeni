#!/usr/bin/env python3
"""Gerçek cihaz ölçümünü repoya alır.
Kullanım: python3 tools/olcum.py km-olcum-....txt "Cihaz adı (ör. Redmi Note 12, Chrome 131)" [not]
Oyun içinde: Ayarlar → Performans profili → Ölç (10 sn gerçek oyun) → İndir.  (ya da adres ?prof)
Dosyayı docs/olcum/ altına tarih+cihaz adıyla kopyalar, docs/olcum/README.md tablosuna özet satırı ekler.
"60 FPS" iddiası yalnız bu tablodaki gerçek cihaz satırlarına dayanabilir."""
import sys, json, re, pathlib, datetime
ROOT = pathlib.Path(__file__).resolve().parent.parent
D = ROOT / 'docs' / 'olcum'
if len(sys.argv) < 3:
    print(__doc__); sys.exit(1)
src = pathlib.Path(sys.argv[1]); dev = sys.argv[2].strip(); note = ' '.join(sys.argv[3:]).strip()
txt = src.read_text(encoding='utf-8', errors='replace')
m = re.search(r'^KMJSON (.+)$', txt, re.M)
if not m:
    sys.exit('✘ KMJSON satırı yok: oyun içindeki "İndir" düğmesiyle alınmış dosya gerekli')
R = json.loads(m.group(1))
D.mkdir(parents=True, exist_ok=True)
slug = re.sub(r'[^a-z0-9]+', '-', dev.lower()).strip('-')[:40] or 'cihaz'
day = (R.get('t') or datetime.datetime.utcnow().isoformat())[:10]
dst = D / f'{day}_{slug}.txt'
i = 2
while dst.exists():
    dst = D / f'{day}_{slug}_{i}.txt'; i += 1
dst.write_text(txt, encoding='utf-8')
ok = '✔' if R.get('fps', 0) >= 58 and R.get('long33', 99) <= 3 else ('~' if R.get('fps', 0) >= 45 else '✘')
row = f"| {day} | {dev} | {R.get('ver','?')} | {R.get('zone','?')} | {R.get('q','?')}/lv{R.get('lv','?')} | {R.get('dpr','?')} | **{R.get('fps','?')}** {ok} | {R.get('worst','?')} | {R.get('long33','?')} | {R.get('calls','?')} | {R.get('xtick','?')} | {note or '—'} | [{dst.name}]({dst.name}) |"
idx = D / 'README.md'
if not idx.exists():
    idx.write_text('# Gerçek cihaz ölçümleri\n\nYalnız gerçek cihazda, gerçek oyunda alınan profil raporları. Ekleme: `python3 tools/olcum.py dosya.txt "Cihaz"` (bkz. AGENT_QUICK).\n'
                   '✔ = ≥58 FPS ve ≤3 uzun (>33 ms) kare · ~ = ≥45 FPS · ✘ = altı.\n\n'
                   '| Tarih | Cihaz | Sürüm | Bölge | Kalite | DPR | FPS | En kötü ms | >33ms | Çizim | XTICK ms | Not | Dosya |\n'
                   '|---|---|---|---|---|---|---|---|---|---|---|---|---|\n', encoding='utf-8')
with idx.open('a', encoding='utf-8') as f:
    f.write(row + '\n')
print(f'✔ {dst.relative_to(ROOT)} · FPS {R.get("fps")} {ok} · en kötü {R.get("worst")} ms · README satırı eklendi')
