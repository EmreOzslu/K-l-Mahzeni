# P45-04 · Bölge kaynak ömrü

Taban b512585f8d8863bfd924a645886d96d63821fcc1. Yeni görsel, mekanik, loot, hasar veya RNG değişikliği yoktur. **5 ölçülmüş çalışma optimizasyonu + 7 kalite/güvenilirlik düzeltmesi**; önceki 633 süpürmesi ve su/doku cache işleri tekrar sayılmadı. FPS/MB kazancı değildir.

| Çalışma | Eski → Yeni |
|---|---|
| Aynı materyalde kaynak alanlarını yeniden okuma | 80 örnekli gerçek Three.js fixture: 160→1 getter okuması; korumalı eski materyal dedupe zaten mevcut, kaynak build kazanımı ve korumalı uyum ayrı tutuldu |
| Bölge grubu içindeki düşman/ground kökleri ikinci kez dolaşma | 246→166 retire node callback ziyareti; gerçek Three root altı tekrar taraması kaldırıldı |
| Grup içindeki düşman skeleton sahipliğini ikinci kez tarama | 48 skeleton, 96→48 root traversal; 48 kemik dokusu tam ve aynı bırakıldı |
| CUL12 listesinde geçici filter dizisi | 2 dispose çağrısında 2→0 sonuç dizisi; mevcut liste kimliği korunur |
| Aynı bölgenin eşzamanlı bekleyen cleanup zamanlayıcıları | 2→1 bekleyen ve çalışan callback; sadece en yeni zamanlayıcı geçerli |

## Kalite
1. Park edilmiş DZ doğrudan freeZone12 çağrısıyla bırakılmaz.
2. Başka eski bölgeden paylaşılan park edilmiş geometri/malzeme/doku serbest bırakılmaz.
3. Aktif scene içindeki geçici, TOWN/Z/P kökleri dışındaki paylaşılan kaynaklar korunur.
4. Çok materyalli mesh null slot'u tüm diğer kaynakların dispose edilmesini kesmez.
5. Tek bir dispose callback hata atarsa sonraki kaynaklar yine işlenir.
6. ImageBitmap olmayan tarayıcıda düz prosedürel resim nesnesi yanlışlıkla ImageBitmap sayılmaz; kaynak/doku cache korumaları sürer.
7. Eski bölgenin iç içe gruplarındaki CUL12 referansı, doğrudan üst grup olmasa bile kaldırılır.

## Kanıt
- `node tools/tests/p45_04_life.cjs`: gerçek Three r147 kaynak nesneleri, eski ve yeni gerçek fonksiyon, kontrollü timer ve hata fixture. Park fixture'da eski release görülür, aday 0; aktif scene aynı. Kaynakların sayısı ve owner scope ayrı test edilir.
- Gerçek oyun Chromium151 `tools/tests/p45_04_life_web.py BASE CANDIDATE`: gerçek kat 1, 70×88, 43 düşman; gerçek switchZone ile park, eski detached bölgede paylaşılan kaynak bırakma. Eski park/live/retired 1/1/1, aday 0/0/1; park geri açılışı oyuncu durumu, RNG çağrı farkı 0, layout, draw [113,123512] ve GL hata 0 birebir.
- Mevcut `asset_ownership.cjs` 3/3; protected zone-resource test eski→native 9.604→7 alan okuması, disposal sırası ve 8 kaynak birebir. Protected patch-game exact native anchor korunur, eski patch fallback sürer, karışık/çift anchor reddedilir. `build.py --check`, `--verify --check`: 869 modül, 409 ses bağlantısı. Fiziksel cihaz FPS ve gerçek bellek miktarı ölçülmedi. Main ve yayın yok.
