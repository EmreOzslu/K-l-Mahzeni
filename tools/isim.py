#!/usr/bin/env python3
"""Kül dünyası isim eşlemesi: modern Türkçe kişi adlarını oyun dünyasının isim diline çevirir.

Kural (ayrıntı docs/fikir/ISIMLER.md): unvan ve yer adları Türkçe kalır (Hancı, Demirci, Kör Ozan,
Kül Kalesi); kişi adı kısa, sert ünsüzlü, eski Kuzey/Cermen tınılı (Vorh, Ilse, Hask, Aurel gibi).
Kesme işaretli Türkçe ekler (Şükrü'nün → Brann'ın) yeni ismin ünlü uyumuna göre yeniden çekilir.

  python3 tools/isim.py            # değişiklikleri uygula ve özetle
  python3 tools/isim.py --kuru     # yalnız göster
  python3 tools/isim.py --denetle  # eski isim kaldı mı (CI/elle kontrol)
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = r'A-Za-zÇĞİÖŞÜçğıöşüâîûÂÎÛ'
# (eski desen, yeni ad). Desen bağlamlı olabilir (lookbehind): yaygın kelimeyle karışanlar yalnız unvanıyla değişir.
# "Ozan" bilerek yok: seslendirilmiş replikte geçiyor ve "ozan" zaten unvan.
MAP = [
    # kasaba ve kale
    (r'Şükrü', 'Brann'), (r'Ruşen', 'Garrod'), (r'Nergis', 'Wenna'), (r'(?<=Simyacı )Sevda', 'Ysolt'),
    (r'Lâl', 'Morwen'), (r'(?<=Kumarbaz )Zekâ', 'Ziska'), (r'Hamdi', 'Halvard'), (r'Kezban', 'Kethra'),
    (r'Ayla', 'Aldis'), (r'Selvi', 'Sigrun'), (r'(?<=Avcı )Doğan', 'Dorn'), (r'(?<=\^)Doğan', 'Dorn'),
    (r'Seyyale', 'Verdra'),
    # gezgin NPC'ler
    (r'Murat', 'Mord'), (r'Leman', 'Lenna'), (r'Kemal', 'Kell'), (r'(?<=Ozan )Aras', 'Aric'),
    # mahzen lordları
    (r'Kerem', 'Kerrick'), (r'Ilgaz', 'Ilvar'), (r'Danyal', 'Dagan'), (r'Orhun', 'Orrin'),
    (r'(?<=Gelini )Melis', 'Maelis'), (r'Zehra', 'Hild'), (r'Okyar', 'Ottar'), (r'(?<=Taçlı )Sema', 'Senna'), (r'Enver', 'Edvar'),
    (r'(?<=Örsçü )Bora', 'Borr'), (r'(?<=Ana )Hacer', 'Hekla'), (r'(?<=Şövalyesi )Tolga', 'Tolvar'), (r'(?<=Gelin )Asya', 'Asta'),
    (r'(?<=Devi )Yaman', 'Ymar'), (r'(?<=Melek )Lâle', 'Lilja'), (r'(?<=Bekçisi )Ateş', 'Eskil'),
    # mahalle esnafı (45_town3)
    (r'(?<=Kumaşçı )Nesrin', 'Ilka'), (r'(?<=Baharatçı )Bekir', 'Rurik'), (r'(?<=Mezarcı )Hayri', 'Holt'), (r'(?<=Bahçıvan )Gülbeyaz', 'Svala'),
    (r'(?<=Reis )Ferhat', 'Bjorn'), (r'(?<=Kaçakçı )Meltem', 'Vesla'), (r'(?<=Hafız )Bilge', 'Signe'),
    (r'Ruhi', 'Ruven'), (r'Selim', 'Selwyn'), (r'Sitare', 'Sitra'), (r'Hilmi', 'Hilmar'),
]
# yalnız kasaba sohbetleri (x/28_soz*): yan karakterler
MAP_SOZ = [
    (r'Bekir', 'Bram'), (r'Ayten', 'Elke'), (r'Elif', 'Liv'), (r'Cevdet', 'Corvin'), (r'Rıza', 'Rolf'), (r'Sabri', 'Sander'),
    (r'Hüsnü', 'Hollis'), (r'Hatice', 'Hedda'), (r'Haydar', 'Haldor'), (r'Nuri', 'Nils'), (r'Gülizar', 'Gunna'),
    (r'Zübeyde', 'Sabeth'), (r'Nesrin', 'Nessa'), (r'Tahsin', 'Tobin'), (r'Karaağaç', 'Varnholm'), (r'(?<=Adını )Bahar', 'Aster'),
    (r'Zekâ', 'Ziska'),
]
FILES = lambda: [os.path.join(d, f) for d in ('src/js', 'src/js/x') for f in sorted(os.listdir(os.path.join(ROOT, d))) if f.endswith('.js')] + ['src/template.html']

V = 'aeıioöuüâîû'
BACK = set('aıouâû')
HARD = set('çfhkpsşt')


def harm(name, suf):
    """Kesme sonrası eki yeni isme göre yeniden çek. Bilinmeyen ek olduğu gibi kalır."""
    n = name.lower()
    vs = [c for c in n if c in V]
    lv = vs[-1] if vs else 'e'
    endv = n[-1] in V
    hard = n[-1] in HARD
    i4 = {'a': 'ı', 'ı': 'ı', 'â': 'ı', 'e': 'i', 'i': 'i', 'î': 'i', 'o': 'u', 'u': 'u', 'û': 'u', 'ö': 'ü', 'ü': 'ü'}[lv]
    a2 = 'a' if lv in BACK else 'e'
    dt = 't' if hard else 'd'
    s = suf
    rules = [
        (r'(n?[ıiuü]n)(.*)', lambda r: ('n' if endv else '') + i4 + 'n' + r),          # tamlayan
        (r'(y?[ıiuü])$', lambda r: ('y' if endv else '') + i4),                          # belirtme
        (r'(y?[ae])$', lambda r: ('y' if endv else '') + a2),                            # yönelme
        (r'([dt][ae]n)(.*)', lambda r: dt + a2 + 'n' + r),                               # ayrılma
        (r'([dt][ae])(ki)?$', lambda r: dt + a2 + (r or '')),                             # bulunma
        (r'(y?l[ae])$', lambda r: ('y' if endv else '') + 'l' + a2),                     # vasıta
    ]
    for pat, f in rules:
        m = re.fullmatch(pat, s)
        if m:
            rest = m.group(2) if m.lastindex and m.lastindex >= 2 else None
            return f(rest if rest is not None else '')
    return None


def apply(text, table, log):
    for pat, new in table:
        rx = re.compile(r'(?<![' + L + r'])' + pat + r'(?![' + L + r'])((?:\\\\)?\\?\')?([a-zçğıöşü]+)?')

        def sub(m):
            ap, suf = m.group(1), m.group(2)
            if ap and suf:
                h = harm(new, suf)
                if h is None:
                    log.append(f'ek çözülemedi: {m.group(0)}')
                    return new + ap + suf
                return new + ap + h
            return new + (ap or '') + (suf or '')
        text, k = rx.subn(sub, text)
        if k:
            log.append(f'{pat} → {new}: {k}')
    return text


def main():
    kuru = '--kuru' in sys.argv
    if '--denetle' in sys.argv:
        bad = 0
        for f in FILES():
            t = open(os.path.join(ROOT, f), encoding='utf-8').read()
            tab = MAP + (MAP_SOZ if '/x/28_soz' in f else [])
            for pat, new in tab:
                for m in re.finditer(r'(?<![' + L + r'])' + pat + r'(?![' + L + r'])', t):
                    bad += 1
                    print(f'{f}: eski isim {m.group(0)} → {new}')
        sys.exit(1 if bad else 0)
    tot = 0
    for f in FILES():
        p = os.path.join(ROOT, f)
        t = open(p, encoding='utf-8').read()
        log = []
        n = apply(t, MAP + (MAP_SOZ if '/x/28_soz' in f else []), log)
        if n != t:
            tot += 1
            print(f, '·', '; '.join(log))
            if not kuru:
                open(p, 'w', encoding='utf-8').write(n)
    print(f'{tot} dosya {"değişecek" if kuru else "değişti"}')


if __name__ == '__main__':
    main()
