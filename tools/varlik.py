#!/usr/bin/env python3
"""Varlık Atölyesi dosyalarını oyuna ekler (assets/varlik/).

  python3 tools/varlik.py ekle DOSYA.kmvarlik.json [...]   doğrula, assets/varlik/<id>.kmvarlik.json olarak yaz, index.json'u yenile
  python3 tools/varlik.py liste                            oyundaki varlıklar
  python3 tools/varlik.py sil KIMLIK                       varlığı kaldır

Oyun (src/js/x/72_varlik.js) açılışta assets/varlik/index.json'u okur; silahlar ganimet havuzuna, dekorlar zindan odalarına girer.
"""
import base64, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, 'assets', 'varlik')
TUR = {'silah', 'kalkan', 'migfer', 'zirh', 'dekor', 'esya', 'karakter'}
BUTCE = 1500


def hata(m):
    print('✘ ' + m)
    sys.exit(1)


def dogrula(a, ad):
    if a.get('fmt') != 'kmvarlik':
        hata(f'{ad}: atölye dosyası değil (fmt)')
    if not re.fullmatch(r'[a-z0-9_]{2,40}', a.get('id', '')):
        hata(f'{ad}: kimlik geçersiz: {a.get("id")!r}')
    if a.get('tur') not in TUR:
        hata(f'{ad}: tür geçersiz: {a.get("tur")!r}')
    if not (a.get('ad') or '').strip():
        hata(f'{ad}: ad boş')
    m = a.get('mesh') or {}
    for k in ('p', 'c', 'i'):
        if not m.get(k):
            hata(f'{ad}: oyun hali eksik (mesh.{k})')
    idx = base64.b64decode(m['i'])
    tri = len(idx) // (4 if m.get('i32') else 2) // 3
    pos = len(base64.b64decode(m['p'])) // 12
    lim = 2000 if a.get('tur') == 'karakter' else BUTCE
    if tri > lim:
        hata(f'{ad}: {tri} üçgen > {lim}')
    if a.get('tur') == 'karakter' and any(not g.get('e') for g in (m.get('g') or [])):
        hata(f'{ad}: karakter oyun halinde eklemsiz grup var')
    if len(base64.b64decode(m['c'])) != pos * 3:
        hata(f'{ad}: renk sayısı köşe sayısıyla uyuşmuyor')
    y = (a.get('meta') or {}).get('yerine')
    if y:
        if not re.fullmatch(r'(glb|silah|prop|dusman|boss|rig):[A-Za-z0-9_\-]+', y):
            hata(f'{ad}: yerine anahtarı geçersiz: {y!r}')
        if y.startswith('glb:') and not os.path.exists(os.path.join(os.path.dirname(DIR), y[4:] + '.glb')):
            hata(f'{ad}: yerine geçeceği model yok: assets/{y[4:]}.glb')
        if y.startswith('glb:') and not ((a['meta'].get('kaynak') or {}).get('k')):
            hata(f'{ad}: GLB yerine geçmede meta.kaynak.k (ölçek) eksik')
    return tri, pos


def index_yaz():
    L = sorted(f for f in os.listdir(DIR) if f.endswith('.kmvarlik.json'))
    with open(os.path.join(DIR, 'index.json'), 'w', encoding='utf-8') as f:
        json.dump({'v': 1, 'list': L}, f, ensure_ascii=False)
    return L


def main():
    os.makedirs(DIR, exist_ok=True)
    if len(sys.argv) < 2:
        print(__doc__)
        return
    k = sys.argv[1]
    if k == 'ekle':
        for p in sys.argv[2:]:
            with open(p, encoding='utf-8') as f:
                a = json.load(f)
            tri, pos = dogrula(a, os.path.basename(p))
            for x in ('_p', 'yerel'):
                a.pop(x, None)
            out = os.path.join(DIR, a['id'] + '.kmvarlik.json')
            yeni = not os.path.exists(out)
            with open(out, 'w', encoding='utf-8') as f:
                json.dump(a, f, ensure_ascii=False, separators=(',', ':'))
            m = a.get('meta') or {}
            ek = f" · oyunda yerine geçer: {m['yerine']}" if m.get('yerine') else f" · tip {m.get('m')}, sınıf {m.get('cls') or 'herkes'}, kademe {m.get('t', 0)}" if a['tur'] == 'silah' else \
                 f" · bölüm {m.get('bolum') or 'hepsi'}, sıklık %{m.get('siklik', 35)}" if a['tur'] == 'dekor' else ''
            for x in ('_ge',):
                a.pop(x, None)
            print(f"✔ {'eklendi' if yeni else 'güncellendi'}: {a['id']} ({a['ad']}, {a['tur']}{ek}) · {tri} üçgen, {pos} köşe, {os.path.getsize(out)//1024} KB")
            if a.get('not'):
                print('  not: ' + a['not'])
        index_yaz()
    elif k == 'liste':
        for f in index_yaz():
            with open(os.path.join(DIR, f), encoding='utf-8') as h:
                a = json.load(h)
            print(f"{a['id']:<28} {a['tur']:<7} {a['ad']}  ({a.get('ucgen', '?')} üçgen)")
    elif k == 'sil':
        p = os.path.join(DIR, sys.argv[2] + '.kmvarlik.json')
        if not os.path.exists(p):
            hata('yok: ' + sys.argv[2])
        os.remove(p)
        index_yaz()
        print('✔ silindi: ' + sys.argv[2])
    else:
        print(__doc__)


if __name__ == '__main__':
    main()
