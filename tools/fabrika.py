#!/usr/bin/env python3
"""Fabrika · fordist bant. Her iş emri istasyonlardan SABİT sırayla geçer; kalite damgası olmadan sevkiyat (ship.sh) yok.

Bant sırası (atlanan istasyon rotada yoksa geçilir, sıra asla değişmez):
  1 planlama  ana oturum   sync, madde seçimi, iş emri (kapsam + kabul ölçütü + rota)
  0 mudur     ana oturum   tools/mudur.py: kuyruk, bütçe, rota, model, parti; iş emirlerini açar ve düğmeye basar
  2 bulucu    haiku        kod haritası (isteğe bağlı: alan dosyaları belliyse müdür atlar)
  3 teknik    sonnet       mantık, veri, kare döngüsü, FPS, kanca
  4 gorsel    sonnet       model, beden, animasyon, doku, efekt
  5 arayuz    sonnet       HUD, panel, girdi, mobil/Safari
  6 ana       ana oturum   küçük iş (tek dosya, < 20 satır): uzman yerine ana oturum üretir
  7 testci    opus         oyuncu gözüyle deneme (HUD/şehir/NPC/etkileşim değiştiyse)
  8 kalite    sonnet       tüm kapılar + kural denetimi; ONAY → ship.sh (main + dal push) + plan.py bitir

Durum oturuma özeldir: qa_out/fabrika/<KOD>.json (git'e girmez).

Kullanım:
  python3 tools/fabrika.py ac KOD [--rota teknik,arayuz,testci] [--model teknik=sonnet,…] [--parti P1] [--not "iş emri"]
                                                iş emri aç (normalde müdür açar: tools/mudur.py; rota verilmezse plan satırından önerilir)
  python3 tools/fabrika.py damga KOD ISTASYON gecti|red "not"   istasyonu damgala (red → üretim istasyonuna geri döner)
  python3 tools/fabrika.py durum [KOD]          bant durumu; KOD yoksa açık iş emirleri
  python3 tools/fabrika.py siradaki KOD         sıradaki istasyon (bant bittiyse "sevk")
  python3 tools/fabrika.py sevk KOD             sevk izni: rota + kalite geçtiyse 0, değilse 1 (kalite ship.sh'tan önce çağırır)
  python3 tools/fabrika.py kapat KOD [SHA]      sevk edildi, iş emrini kapat
"""
import datetime, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, 'qa_out', 'fabrika')
BANT = ['planlama', 'bulucu', 'teknik', 'gorsel', 'arayuz', 'ana', 'testci', 'kalite']
URETIM = ['teknik', 'gorsel', 'arayuz', 'ana']
MAX_RED = 2
IPUCU = {
    'teknik': r'\b(fps|perf|kare|döngü|kanca|derle|ci\b|android|ağ|online|kayıt|sızıntı|yapay zekâ|spawn|denge|hasar|seed|harita üret|çizim çağrısı)',
    'gorsel': r'\b(model|beden|rig|animasyon|klip|tutuş|postür|doku(?!n)|efekt|ışık|siluet|duvar|kale|kit|mesh|gölge|parçacık|partikül|decal|çıkartma|toz|huzme|sis)',
    'arayuz': r'\b(hud|panel|menü|buton|tuş|dokun|mobil|ipad|safari|kumanda|yazı tipi|font|arayüz|ui)',
    'testci': r'\b(hud|şehir|npc|etkileşim|dokun|mobil|menü|panel|kalabalık)',
}


def yol(k): return os.path.join(DIR, k + '.json')
def simdi(): return datetime.datetime.now().strftime('%Y-%m-%d %H:%M')


def oku(k):
    if not os.path.exists(yol(k)): sys.exit(f'✘ {k}: iş emri yok (önce: fabrika.py ac {k})')
    return json.load(open(yol(k), encoding='utf-8'))


def yaz(k, d):
    os.makedirs(DIR, exist_ok=True)
    json.dump(d, open(yol(k), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def oneri(k, t=None):
    if t is None:
        r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'plan.py'), 'bak', k], capture_output=True, text=True)
        t = ' '.join(l for l in r.stdout.lower().splitlines() if l.startswith(('madde', 'kabul', 'alan')))
    t = t.lower()
    rota = [s for s in ('teknik', 'gorsel', 'arayuz') if re.search(IPUCU[s], t)] or ['ana']
    if re.search(IPUCU['testci'], t): rota.append('testci')
    return rota


def tam_rota(r):
    r = set(r) | {'planlama', 'kalite'}  # bulucu isteğe bağlı: müdür alan dosyaları belliyse atlar
    if not r & set(URETIM): r.add('ana')
    return [s for s in BANT if s in r]


def siradaki(d):
    for s in d['rota']:
        if d['damga'].get(s, {}).get('d') != 'gecti': return s
    return 'sevk'


def cmd_ac(a):
    k = a[0]; rota = None; notu = ''; model = {}; parti = ''
    if '--rota' in a: rota = [x.strip() for x in a[a.index('--rota') + 1].split(',') if x.strip()]
    if '--not' in a: notu = a[a.index('--not') + 1]
    if '--model' in a: model = dict(x.split('=') for x in a[a.index('--model') + 1].split(',') if '=' in x)
    if '--parti' in a: parti = a[a.index('--parti') + 1]
    bad = [s for s in (rota or []) if s not in BANT]
    if bad: sys.exit(f'✘ bilinmeyen istasyon: {bad} (bant: {", ".join(BANT)})')
    d = {'kod': k, 'acildi': simdi(), 'rota': tam_rota(rota or ['bulucu'] + oneri(k)), 'not': notu, 'model': model, 'parti': parti,
         'damga': {}, 'red': 0, 'gecmis': []}
    yaz(k, d); print(f'iş emri {k} · rota: {" → ".join(s + (":" + model[s] if s in model else "") for s in d["rota"])} → sevk' + (f' · parti {parti}' if parti else ''))


def cmd_damga(a):
    k, s, sonuc = a[0], a[1], a[2]; notu = ' '.join(a[3:])
    d = oku(k)
    if s not in d['rota']: sys.exit(f'✘ {s} bu iş emrinin rotasında yok: {" → ".join(d["rota"])}')
    beklenen = siradaki(d)
    if sonuc == 'gecti' and s != beklenen and BANT.index(s) > BANT.index(beklenen):
        sys.exit(f'✘ bant sırası: önce {beklenen} damgalanmalı')
    d['gecmis'].append([simdi(), s, sonuc, notu])
    if sonuc == 'gecti':
        d['damga'][s] = {'d': 'gecti', 'not': notu, 't': simdi()}
    elif sonuc == 'red':
        d['red'] += 1
        # red: hatalı istasyon (nottaki ad ya da rotadaki son üretim istasyonu) ve sonrası yeniden açılır
        geri = next((x for x in URETIM if x in d['rota'] and x in notu.split(':')[0]), None) \
            or [x for x in d['rota'] if x in URETIM][-1]
        i = d['rota'].index(geri)
        for x in d['rota'][i:]: d['damga'].pop(x, None)
        if d['red'] > MAX_RED:
            yaz(k, d); print(f'✘ {k}: {d["red"]}. red, bant DURDU. Emre\'ye bildir: {notu}'); sys.exit(3)
        print(f'↩ red ({d["red"]}/{MAX_RED}) → {geri} istasyonuna geri')
    else: sys.exit('✘ sonuç: gecti | red')
    yaz(k, d); print(f'{k} · sıradaki: {siradaki(d)}')


def cmd_durum(a):
    if not a:
        if not os.path.isdir(DIR): return print('açık iş emri yok')
        for f in sorted(x for x in os.listdir(DIR) if x.endswith('.json')):
            d = json.load(open(os.path.join(DIR, f), encoding='utf-8'))
            if not d.get('kapandi'): print(f'{d["kod"]:8} sıradaki: {siradaki(d):9} red {d["red"]}')
        return
    d = oku(a[0])
    for s in d['rota']:
        x = d['damga'].get(s); m = d.get('model', {}).get(s, '')
        print(f'  {"✔" if x else "·"} {s:9} {m:7} {x["not"] if x else ""}')
    print(f'  sıradaki: {siradaki(d)} · red {d["red"]}/{MAX_RED}' + (f' · kapandı {d["kapandi"]}' if d.get('kapandi') else ''))


def cmd_sevk(a):
    d = oku(a[0]); s = siradaki(d)
    if s != 'sevk': print(f'✘ sevk izni yok: {s} istasyonu damgasız'); sys.exit(1)
    print(f'✔ {a[0]} sevk izni: {" → ".join(d["rota"])}')


def cmd_kapat(a):
    d = oku(a[0]); d['kapandi'] = (a[1] if len(a) > 1 else '') + ' ' + simdi(); yaz(a[0], d); print(f'✔ {a[0]} kapandı')


CMDS = {'ac': cmd_ac, 'damga': cmd_damga, 'durum': cmd_durum, 'siradaki': lambda a: print(siradaki(oku(a[0]))),
        'sevk': cmd_sevk, 'kapat': cmd_kapat}
if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in CMDS:
        print(__doc__); sys.exit(0 if len(sys.argv) < 2 else 2)
    CMDS[sys.argv[1]](sys.argv[2:])
