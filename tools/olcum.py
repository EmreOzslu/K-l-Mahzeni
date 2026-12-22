#!/usr/bin/env python3
"""Gerçek cihaz ölçümünü repoya alır ve ölçümleri karşılaştırır.
Kullanım: python3 tools/olcum.py km-olcum-....txt "Cihaz adı (ör. Redmi Note 12, Chrome 131)" [not]
          python3 tools/olcum.py --karsilastir a.txt b.txt      (iki ölçüm/rota dosyası, aşama aşama fark)
Oyun içinde: Ayarlar → Performans profili → Ölç (10 sn) → İndir  (ya da adres ?prof)
             Ayarlar → Ölçüm rotası → Koş (kale → zindan → savaş, V8-01) → İndir  (ya da adres ?rota)
Dosyayı docs/olcum/ altına tarih+cihaz adıyla kopyalar, docs/olcum/README.md tablosuna her aşama için özet satırı ekler.
"60 FPS" iddiası yalnız bu tablodaki gerçek cihaz satırlarına dayanabilir."""
import sys, json, re, pathlib, datetime
ROOT = pathlib.Path(__file__).resolve().parent.parent
D = ROOT / 'docs' / 'olcum'


def kayitlar(txt):
    """Dosyadaki tüm KMJSON satırları (tek ölçümde 1, rotada aşama başına 1)."""
    return [json.loads(m.group(1)) for m in re.finditer(r'^KMJSON (.+)$', txt, re.M)]


def isaret(R):
    return '✔' if R.get('fps', 0) >= 58 and R.get('long33', 99) <= 3 else ('~' if R.get('fps', 0) >= 45 else '✘')


def karsilastir(a, b):
    A, B = (kayitlar(pathlib.Path(p).read_text(encoding='utf-8', errors='replace')) for p in (a, b))
    if not A or not B:
        sys.exit('✘ iki dosyada da KMJSON satırı olmalı')
    ad = lambda R, i: R.get('stage') or R.get('zone') or str(i)
    bm = {ad(R, i): R for i, R in enumerate(B)}
    print(f'{"aşama":10} {"alan":8} {"A":>9} {"B":>9} {"fark":>9}')
    for i, ra in enumerate(A):
        rb = bm.get(ad(ra, i))
        if not rb:
            print(f'{ad(ra, i):10} (B\'de yok)'); continue
        for k, iyi in (('fps', 1), ('p95', -1), ('p99', -1), ('worst', -1), ('long33', -1), ('calls', -1), ('xtick', -1), ('dom', -1)):
            va, vb = ra.get(k), rb.get(k)
            if not isinstance(va, (int, float)) or not isinstance(vb, (int, float)):
                continue
            d = vb - va
            z = '' if abs(d) < 1e-9 else (' ▲' if d * iyi > 0 else ' ▼')
            print(f'{ad(ra, i):10} {k:8} {va:>9} {vb:>9} {d:>+9.1f}{z}')
    print('▲ = B daha iyi · ▼ = B daha kötü (yazılım çizici değil, gerçek cihaz dosyası karşılaştırılmalı)')


def main():
    if len(sys.argv) >= 2 and sys.argv[1] == '--karsilastir':
        if len(sys.argv) != 4:
            sys.exit(__doc__)
        return karsilastir(sys.argv[2], sys.argv[3])
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(1)
    src = pathlib.Path(sys.argv[1]); dev = sys.argv[2].strip(); note = ' '.join(sys.argv[3:]).strip()
    txt = src.read_text(encoding='utf-8', errors='replace')
    RR = kayitlar(txt)
    if not RR:
        sys.exit('✘ KMJSON satırı yok: oyun içindeki "İndir" düğmesiyle alınmış dosya gerekli')
    D.mkdir(parents=True, exist_ok=True)
    slug = re.sub(r'[^a-z0-9]+', '-', dev.lower()).strip('-')[:40] or 'cihaz'
    day = (RR[0].get('t') or datetime.datetime.utcnow().isoformat())[:10]
    dst = D / f'{day}_{slug}.txt'
    i = 2
    while dst.exists():
        dst = D / f'{day}_{slug}_{i}.txt'; i += 1
    dst.write_text(txt, encoding='utf-8')
    idx = D / 'README.md'
    if not idx.exists():
        idx.write_text('# Gerçek cihaz ölçümleri\n\nYalnız gerçek cihazda, gerçek oyunda alınan profil raporları. Ekleme: `python3 tools/olcum.py dosya.txt "Cihaz"` (bkz. AGENT_QUICK).\n'
                       '✔ = ≥58 FPS ve ≤3 uzun (>33 ms) kare · ~ = ≥45 FPS · ✘ = altı.\n\n'
                       '| Tarih | Cihaz | Sürüm | Bölge | Kalite | DPR | FPS | En kötü ms | >33ms | Çizim | XTICK ms | Not | Dosya |\n'
                       '|---|---|---|---|---|---|---|---|---|---|---|---|---|\n', encoding='utf-8')
    with idx.open('a', encoding='utf-8') as f:
        for R in RR:
            bolge = R.get('zone', '?') + (f" ({R['stage']})" if R.get('stage') else '')
            fps = f"**{R.get('fps','?')}** {isaret(R)}" + (f" · p95 {R['p95']}" if R.get('p95') is not None else '')
            f.write(f"| {day} | {dev} | {R.get('ver','?')} | {bolge} | {R.get('q','?')}/lv{R.get('lv','?')} | {R.get('dpr','?')} | {fps} | {R.get('worst','?')} | {R.get('long33','?')} | {R.get('calls','?')} | {R.get('xtick','?')} | {note or '—'} | [{dst.name}]({dst.name}) |\n")
    for R in RR:
        print(f'✔ {R.get("stage") or R.get("zone","?")}: FPS {R.get("fps")} {isaret(R)} · p95 {R.get("p95","—")} ms · en kötü {R.get("worst")} ms')
    print(f'✔ {dst.relative_to(ROOT)} · README\'ye {len(RR)} satır eklendi')


if __name__ == '__main__':
    main()
