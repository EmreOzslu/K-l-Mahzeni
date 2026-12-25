# DOVUS-770 · Dövüş okunur ve güçlü (23 Ara 2026)

Emre'nin isteği: dövüşte ne olduğu anlaşılsın, düşman görünsün, cadının temel sesi oyuncak gibi olmasın, can ve mana dövüşten 5 sn sonra dolsun, %60 ve %20 can kademeleri belli olsun, atış silahın ucundan çıksın, beceriler anlamıyla büyük olsun.

| Dosya | İş | Kapatma |
|---|---|---|
| `x/770_dovus_kural.js`, `css/770_dovus.css` | dolma kuralı, can kademeleri, yönlü vuruş | `SET.dolma770`, `SET.can770` |
| `x/771_dovus_cikis.js` | mermi, zincir ve nefes silah ucundan (yalnız görüntü) | `SET.uc771` |
| `x/772_dovus_okunur.js` | düşman gövde ışığı, ayak izi, durum yazısı süzgeci | `SET.govde772`, `iz772`, `soz772` |
| `x/773_beceri_dili.js` | arketip biçimi × element deseni; 8 sınıf | `SET.beceri773` |
| `x/774_dovus_ses.js`, `tools/ses774.py` | Kıvılcım Oku atış, isabet, ağır vuruş kayıtları | `SET.ses774` |

Hepsi birden: adreste `?d770=0`.

## Ayar
`DVS770.CFG`: `bekle` 5 (sn), `uyari` .60, `kritik` .20, `pay` .03 (geri dönüş payı), `goz` 14 (düşmanın dövüş saydığı uzaklık).

## Dövüşte can ve mana kaynakları
Kapanan: taban yenilenme (can 1+0,15·sv/sn; mana en çok maks'ın %5'i/sn ya da 2,4+%1,8 maks). Dövüş bitince gelen %6 can 5. saniyeye taşındı.
Kalan: can emme (sn'de en çok %6), eşya ve ağaç yenilenme ekleri, temel saldırının ürettiği kaynak, küreler, iksir (Akıllı iksir dahil), yoldaş, tılsım, güvenli oda.

## Bulunan eski hata
628'in düşman kenar ışığı model geç yüklendiği için çoğu düşmana hiç uygulanmıyordu; 772 düşmanları sırayla yeniden tarıyor.

## Kural
Zindanda `ringFx` yer halkaları 13 Aralık kararıyla hep beyaz ve en çok .20. Kalıcı izler öyle kalır; renk yalnız becerinin kısa ömürlü biçimindedir. Yeni beceri eklerken `DIL773.IMZA[arketip]` yeter, ayrıca ayak halkası ekleme.

## Sesin kaynağı
`tools/ses774.py` depodaki CC0 kayıtları (Kenney, `assets/ash580`) katmanlar; dış indirme yok.

## Test
`tools/tests/dovus770_web.py` (`--mod=kalabalik|beceri|gorunur|kural|hiz`, `--eski` taban karşılaştırması), Actions: `dovus770.yml` (dal bitti, iş akışı kaldırıldı; gerekirse git geçmişinde).
