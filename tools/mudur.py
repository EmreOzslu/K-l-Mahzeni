#!/usr/bin/env python3
"""Müdür · fabrikanın baş modülü. Bandı çalıştırmadan önce en ucuz ve en hızlı operasyonu kurar, iş emirlerini açar, düğmeye basar.

Ne yapar (LLM harcamaz, saniyeler sürer):
  1 kuyruk     plan.py durumundan alınabilir maddeler (bitti, başka oturumda sahipli, bağımlılığı bitmemiş olanlar elenir;
               "cihaz / göz onayı / Emre" isteyenler atlanır, raporlanır)
  2 bütçe      boy başına kota tahmini (Pro 5 saatlik pencerenin %'si: S 3, M 12, L 35); bütçeye sığan kadar madde alır
  3 rota       madde/kabul/alan metninden istasyonlar; S boy → yalnız 'ana' (uzman yok); alan dosyası belliyse bulucu atlanır
  4 model      istasyon başına en ucuz yeterli model (bulucu haiku · uzman sonnet · testçi hızlı sonnet · kalite S'de haiku)
  5 parti      art arda S maddeler tek partide: tek kalite geçişi, tek ship (ship başına ~5 dk ve kota tasarrufu)
  6 sahiplen   --al ile seçilenleri plan.py al ile sahiplenip dala iter: başka oturum/hesap aynı maddeyi almaz
  7 düğme      fabrika.py ile iş emirlerini açar, qa_out/fabrika/OPERASYON.md yazar, "▶ DÜĞME" satırıyla bitirir

Kullanım:
  python3 tools/mudur.py [N | KOD… | faz N | surekli] [--butce 100] [--hat V3] [--al] [--kuru]
    N           ilk N madde (varsayılan 1)          KOD…     yalnız bu maddeler
    faz N       docs/plan/README.md 5 faz satırı     surekli  bütçe bitene dek
    --butce P   5 saatlik pencerenin en çok %P'si (varsayılan 100 = bir pencere)
    --hat V3    yalnız bu paket (birden çok oturum aynı anda: her oturum ayrı hat alır, çakışmaz)
    --al        seçilenleri sahiplen (plan.py al: commit + dal push)    --kuru  yalnız planı göster, iş emri açma
"""
import os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import plan as P  # noqa: E402
import fabrika as F  # noqa: E402

KOTA = {'S': 3, 'M': 12, 'L': 35}
DAKIKA = {'S': 8, 'M': 35, 'L': 110}
BEKLER = re.compile(r'cihazda|göz onay|emre\'?(nin|ye|den)?\b|karar bekl', re.I)
DOSYA = re.compile(r'`[^`]+\.(js|css|html|py)`')


def faz_kodlari(n):
    for ln in open(os.path.join(ROOT, 'docs', 'plan', 'README.md'), encoding='utf-8'):
        if ln.startswith(f'| {n} |'): return re.findall(r'V\d-\d{2}', ln.split('|')[3])
    sys.exit(f'✘ faz {n} README tablosunda yok')


def main(a):
    butce = float(a[a.index('--butce') + 1]) if '--butce' in a else 100
    hat = a[a.index('--hat') + 1].upper() if '--hat' in a else ''
    poz = [x for i, x in enumerate(a) if not x.startswith('--') and (i == 0 or a[i - 1] not in ('--butce', '--hat'))]
    subprocess.run(['git', '-C', ROOT, 'fetch', '-q', 'origin'], capture_output=True)
    it = P.items(); st = P.state(it)
    kodlar = [x.upper() for x in poz if re.match(r'V\d-\d{2}$', x, re.I)]
    adet = None
    if poz[:1] == ['faz']: kodlar = faz_kodlari(poz[1])
    elif poz and poz[0].isdigit(): adet = int(poz[0])
    elif poz[:1] == ['surekli'] or poz[:1] == ['sürekli']: adet = 999
    elif not kodlar: adet = 1
    aday = kodlar or list(it)

    secilen, atlanan, harcama = [], [], 0.0
    for k in aday:
        if k not in it: atlanan.append((k, 'planda yok')); continue
        if hat and it[k]['pk'] != hat: continue
        s, kim = st[k]
        if s == 'bitti':
            if kodlar: atlanan.append((k, 'bitti'))
            continue
        if s == 'sahip': atlanan.append((k, f'sahipli: {kim}')); continue
        um = [d for d in P.unmet(it, st, k) if d not in {x for x, _ in secilen}]  # bu operasyonda önce yapılacaklar bağımlılığı karşılar
        if um and um != ['V1-01']: atlanan.append((k, 'bağımlılık: ' + ','.join(um))); continue
        if BEKLER.search(it[k]['madde'] + ' ' + it[k]['kabul']): atlanan.append((k, 'Emre/cihaz onayı ister')); continue
        boy = (it[k]['boy'] or 'M')[:1].upper(); boy = boy if boy in KOTA else 'M'
        if harcama + KOTA[boy] > butce and secilen: atlanan.append((k, 'bütçe')); continue
        harcama += KOTA[boy]; secilen.append((k, boy))
        if adet and len(secilen) >= adet: break

    # rota, model, parti
    emirler, parti_no, onceki_s = [], 0, False
    for k, boy in secilen:
        m = it[k]; metin = ' '.join((m['madde'], m['kabul'], m['alan']))
        uz = F.oneri(k, metin)
        if boy != 'S' and uz in (['ana'], ['ana', 'testci']): uz = ['teknik'] + uz[1:]  # orta/büyük işi ana oturum üretmez
        rota = (['ana'] + [x for x in uz if x == 'testci']) if boy == 'S' else uz
        if boy != 'S' and not DOSYA.search(m['alan']): rota = ['bulucu'] + rota
        model = {'bulucu': 'haiku', 'teknik': 'sonnet', 'gorsel': 'sonnet', 'arayuz': 'sonnet',
                 'testci': 'opus' if boy == 'L' else 'sonnet', 'kalite': 'haiku' if boy == 'S' else 'sonnet'}
        model = {s: v for s, v in model.items() if s in rota or s == 'kalite'}
        if boy == 'S' and onceki_s: parti = f'P{parti_no}'
        else: parti_no += 1; parti = f'P{parti_no}'
        onceki_s = boy == 'S'
        perf = (boy != 'S' and '.js' in m['alan']) or bool(re.search(r'çizim çağrısı|fps|kare', m['kabul'].lower()))
        emirler.append(dict(kod=k, boy=boy, rota=rota, model=model, parti=parti, perf=perf))

    sat = [f'# Operasyon planı · {len(emirler)} madde · ~%{harcama:.0f} pencere · ~{sum(DAKIKA[b] for _, b in secilen)} dk', '']
    for p in dict.fromkeys(e['parti'] for e in emirler):
        grup = [e for e in emirler if e['parti'] == p]
        sat.append(f'## {p} · {len(grup)} madde · tek kalite + tek ship' + (' --perf' if any(e['perf'] for e in grup) else ''))
        for e in grup:
            r = ' → '.join(['planlama'] + [s + ':' + e['model'].get(s, 'ana') for s in F.tam_rota(e['rota']) if s not in ('planlama',)])
            sat.append(f'- {e["kod"]} [{e["boy"]}] {it[e["kod"]]["madde"][:70]}\n  rota: {r}')
    if atlanan:
        onemli = [(k, n) for k, n in atlanan if kodlar or not n.startswith(('bütçe', 'bağımlılık', 'bitti'))]
        say = {t: sum(1 for _, n in atlanan if n.startswith(t)) for t in ('bütçe', 'bağımlılık', 'bitti')}
        sat += ['', '## Atlanan'] + [f'- {k}: {n}' for k, n in onemli]
        if not kodlar: sat.append('- ' + ' · '.join(f'{t}: {v}' for t, v in say.items() if v))
    sat += ['', 'Ekonomi kuralı: istasyonlar ardışık; uzmana yalnız iş emri + harita + önceki rapor gider (belge okutma yok);',
            'parti içinde tek ship; red en çok 2; L maddede plan Opus ana oturumda, uygulama Sonnet uzmanda.']
    plan_md = '\n'.join(sat)
    print(plan_md)
    if '--kuru' in a or not emirler:
        if not emirler: print('\nalınabilecek madde yok: bant çalışmayacak')
        return
    os.makedirs(F.DIR, exist_ok=True)
    open(os.path.join(F.DIR, 'OPERASYON.md'), 'w', encoding='utf-8').write(plan_md + '\n')
    for e in emirler:
        if '--al' in a:
            r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'plan.py'), 'al', e['kod']], capture_output=True, text=True)
            if r.returncode: print(f'⚠ {e["kod"]} alınamadı (başka oturum aldı): {r.stdout.strip() or r.stderr.strip()}'); continue
        mod = ','.join(f'{s}={v}' for s, v in e['model'].items())
        F.cmd_ac([e['kod'], '--rota', ','.join(e['rota']), '--model', mod, '--parti', e['parti'], '--not', f'boy {e["boy"]}' + (' · perf' if e['perf'] else '')])
    if '--al' in a:  # yeni oturum dalının upstream'i yoksa plan.py al itmez: sahiplik başka oturumlara görünsün diye it
        br = P.branch()
        for i in range(4):
            if subprocess.run(['git', '-C', ROOT, 'push', '-q', '-u', 'origin', br], capture_output=True).returncode == 0: break
        else: print('⚠ sahiplik dalı itilemedi: başka oturumlar bu maddeleri görmeyebilir')
    print('\n▶ DÜĞME: bant başlıyor (qa_out/fabrika/OPERASYON.md)')


if __name__ == '__main__':
    if '-h' in sys.argv or '--help' in sys.argv: print(__doc__); sys.exit(0)
    main(sys.argv[1:])
