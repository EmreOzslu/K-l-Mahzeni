#!/usr/bin/env python3
"""1084 · ad ayıklama tablosu. Kural (Emre, 24 Ara 2026): kül bir yer ve hava durumudur; kişi, yaratık, beceri değil.
Kalanlar: Kül Kalesi/Denizi/Kuyusu/Mahzeni (seslendirilmiş yerler), Kül Yağmurları/Fırtınası/Kristali (sezon), eşya anahtarları (kayıtta durur).
python3 tools/ad_ayikla.py            uygula   ·   --say   yalnız say   ·   --geri   eski adlara dön
Okuması kapalı üretilmiş dosyalar (src/js/veri, 41 numaralı Thyra sesi) hiç açılmaz."""
import glob, os, re, sys
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# (Türkçe ek adı, yeni önek, İngilizce eskiler, İngilizce yeni)
T = [
 ('Şövalyesi','Pas',['Ash Knight'],'Rust Knight'), ('Mızrakçısı','Kıyı',['Ash Lancer','Ash Spearman'],'Shore Lancer'),
 ('Hamlesi','Çöküş',['Ash Leap'],'Collapse'), ('Kıyameti','Ocak',['Ash Apocalypse','Ash Doomsday'],'Tipped Furnace'),
 ('Süpürgesi','Kıyı',['Ash Sweep'],'Shore Sweep'), ('Hücumu','Omuz',['Ash Rush','Ash Charge'],'Shoulder Rush'),
 ('Girdabı','Değirmen',['Ash Vortex'],'Mill Vortex'), ('Avatarı','Ocak',['Ash Avatar'],'Furnace Avatar'),
 ('Bilgeliği','Ocak',['Ash Wisdom'],'Furnace Lore'), ('İnfazı','Zincir',['Ash Execution'],'Chain Execution'),
 ('Öfkesi','Ocak',['Ash Fury'],'Furnace Fury'), ('İvmesi','İniş',['Ash Momentum'],'Descent Momentum'),
 ('Hasadı','Kuyu',['Ash Harvest'],'Well Harvest'),
 ('İblisi','Baca',['Ash Fiend'],'Chimney Fiend'), ('Tazısı','Kazan',['Ash Hound'],'Boiler Hound'),
 ('Tarikatçısı','Mum',['Ash Cultist'],'Candle Cultist'), ('Korosu','Boğulanlar',['Ash Choir'],'Drowned Choir'),
 ('Yılanı','Kanal',['Ash Serpent'],'Drain Serpent'), ('Hırsızı','Kese',['Ash Thief'],'Cutpurse'),
 ('Leviathanı','Kuyu',['Ash Leviathan'],'Well Leviathan'), ('Celladı','Zincir',['Ash Executioner'],'Chain Executioner'),
 ('Devi','Kazan',['Ash Giant'],'Boiler Giant'), ('Böceği','Fitil',['Ash Beetle'],'Wick Beetle'),
 ('Kedisi','Baca',['Ash Kitten'],'Chimney Kitten'), ('Atı','Kömürcü',['Ash Horse'],"Collier's Horse"),
 ('Lordu','Dip',['Ash Lord'],'Lord of the Deep'), ('Yürüyücüsü','Merdiven',['Ash Walker'],'Stair Walker'),
 ('Kardeşliği','Kafes',['Ash Brotherhood'],'Cage Brotherhood'), ('Arenası','Zincir',['Ash Arena'],'Chain Arena'),
 ('Dağları','Kurşun',['Ash Mountains'],'Lead Mountains'), ('Bozkırı','Yel',['Ash Steppe'],'Wind Steppe'),
 ('Krateri','Cam',['Ash Crater'],'Glass Crater'), ('Bahçeleri','Duvar',['Ash Gardens'],'Wall Gardens'),
 ('Yolu','İskele',['Ash Road'],'Pier Road'), ('Haritası','Kesit',['Ash Map'],'Section Map'),
 ('Tahtı','Dip',['Ash Throne'],'Sunken Throne'), ('Gölgesi','Kuyu',['Ash Shadow'],'Well Shadow'),
 ('Seli','Kuyu',['Ash Flood'],'Well Flood'), ('Kasası','Kuyu',['Ash Vault'],'Well Vault'),
 ('Günlüğü','İniş',['Ash Journal'],'Descent Journal'), ('Şapeli','Gemici',['Ash Chapel'],"Sailors' Chapel"),
 ('Yarığı','Kuyu',['Ash Rift'],'Well Rift'), ('Ağacı','Avlu',['Ash Tree'],'Courtyard Tree'),
 ('Tohumu','Avlu',['Ash Seed'],'Courtyard Seed'), ('Kırığı','Kuyu',['Ash Fragment'],'Well Shard'),
 ('Yükü','İniş',['Ash Load'],'Descent Load'), ('Taşıyıcı','Fener',['Ash Bearer'],'Lantern Bearer'),
 ('Tanrısı','Ocak',['Ash God'],'Furnace God'), ('Yiyen','Cüruf',['Ash Eater'],'Slag Eater'),
 ('Ayini','Mum',['Ash Rite'],'Candle Rite'), ('Biçen','Kör',['Ash Reaper'],'Blind Reaper'),
 ('Kronikleri','Kale',['Ash Chronicles'],'Keep Chronicles'), ('İzi','Kor',['Ash Mark'],'Ember Mark'),
 ('Efendisi','Ocak',['Ash Master'],'Furnace Master'), ('Eşiği','Kuyu',['Ash Step'],'Well Step'),
 ('Ritüeli','Kuyu',['Ash Ritual'],'Well Ritual'), ('Sunağı','Kuyu',['Ash Altar'],'Well Altar'),
]
AN = re.compile(r'\b([Aa])n (' + '|'.join(sorted({t[3].split()[0] for t in T if t[3][0] not in 'AEIOU'})) + r')\b')   # an Ash Thief -> a Cutpurse
DISI = ('99zzzzzz_dov16.js',)          # eşsiz eşya adı "Kül Kardeşliği" kayıtta durur
def buyuk(s): return s.replace('i', 'İ').replace('ı', 'I').upper()
def dosyalar():
    L = []
    for d in ('oynanis', 'arayuz', 'dunya', 'cekirdek', 'paket', 'gorsel', 'ag', 'ses'): L += glob.glob(f'{KOK}/src/js/{d}/*.js')
    for k in ('[0-35-9]*', '4[02-9]*', '41[0-9]*'): L += glob.glob(f'{KOK}/src/js/x/{k}.js')
    return sorted(f for f in L + [f'{KOK}/src/template.html'] if os.path.basename(f) not in DISI)
def kurallar(geri):
    R = []
    for ek, on, eski, yeni in T:
        a, b = f'Kül {ek}', f'{on} {ek}'
        for x, y in ((a, b), (buyuk(a), buyuk(b))): R.append((y, x) if geri else (x, y))
        for e in (eski[:1] if geri else eski):
            for x, y in ((e, yeni), (e.upper(), yeni.upper())): R.append((y, x) if geri else (x, y))
    return R
def main():
    geri, say = '--geri' in sys.argv, '--say' in sys.argv; R = kurallar(geri); n = 0; D = 0
    harf = 'A-Za-zÇĞİÖŞÜçğıöşü'
    P = [(re.compile(rf'(?<![{harf}]){re.escape(a)}(?![A-ZÇĞİÖŞÜ])' if a.isupper() else rf'(?<![{harf}]){re.escape(a)}(?!s\\b)' if a.startswith('Ash V') else rf'(?<![{harf}]){re.escape(a)}'), b) for a, b in R]
    for f in dosyalar():
        s = open(f, encoding='utf-8', newline='').read(); cik = []; m = 0
        for l in s.split('\n'):
            if re.match(r'\s*(/\*|//|\*)', l) and not re.search(r'\*/\s*\S', l): cik.append(l); continue   # yorum satırı
            for r, b in P: l, k = r.subn(b.replace("'", '’'), l); m += k   # düz kesme tırnağı JS dizgisini böler
            if m and not geri: l = AN.sub(r'\1 \2', l)
            cik.append(l)
        if m:
            D += 1; n += m; print(f'{m:4} {os.path.relpath(f, KOK)}')
            if not say: open(f, 'w', encoding='utf-8', newline='').write('\n'.join(cik))
    print(n, 'değişiklik,', D, 'dosya', '(yalnız sayım)' if say else '')
main()
