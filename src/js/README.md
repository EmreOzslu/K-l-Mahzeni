# src/js · oyun kodu

Klasörler yalnız **düzen** içindir: yükleme sırası her zaman **dosya adına** göredir (`tools/srcmap.py`); bir dosyayı başka klasöre taşımak oyunu değiştirmez.
Önce bu klasörlerdeki modüller ada göre, ardından `x/` altındaki yeni modüller sonek numarasına göre yüklenir; hepsi tek kapsamda birleşip derlenir.

| Klasör | İçerik |
|---|---|
| `cekirdek/` | motor, ana döngü, ayarlar, 60 FPS ve performans, olay sistemi (`ON`), güvenlik ağı |
| `oynanis/` | dövüş, beceri, düşman, eşya, ganimet, denge, ilerleme, yükseliş yolları, oyun veri tabloları |
| `dunya/` | kale, zindan üretimi, bölgeler, biyomlar, arazi, doku, ışık, dekor |
| `gorsel/` | iskelet (rig), animasyon, kahraman ve düşman gövdesi, silah tutuşu, efekt |
| `arayuz/` | HUD, paneller, menüler, mobil, kumanda, girdi, ayarlar, çeviri, ikonlar |
| `ses/` | efekt sesleri, seslendirme, ses ayarı |
| `ag/` | online co-op, oda, parti, hesap, bulut kayıt |
| `paket/` | birden çok alana dokunan eski içerik ve düzeltme paketleri |
| `veri/` | gömülü base64 ses, görsel, müzik (MB'larca, tek satır): **okunmaz, düzenlenmez** |
| `x/` | yeni modüller: `python3 tools/plan.py sonek <ad>` → `x/<NN>_<ad>.js` |

Kod arama: `python3 tools/kx.py d AD` · `kx.py g 'desen'` · `kx.py m 'anahtar'`. Uzun `99zzz…` adlar eski sıralama yöntemindendir; yeni dosya bu adla açılmaz.
