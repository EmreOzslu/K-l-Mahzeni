# V9-PARLAT · var olanı iyileştirme (25 maddelik liste)

Emre 25 maddenin hepsini istedi; sınıfa özel iş yalnız Kül Şövalyesi ve Fırtına Cadısı içindi, o yüzden 11 (Avcı/Rahip) yapılmadı.

| Dosya | İş | Kapatma |
|---|---|---|
| `x/990_iscilik.js` | sunak, heykel, dikili taş, sütun, kemer, kristal biçimleri; kilitli oda için demir parmaklık (iner, açılınca gürleyerek kalkar); duvar aşınması; meşale isi ve dumanı; dükkân içi eşyalar | `?c990=0` |
| `x/991_ganimet_yuz.js` | üç tür sandık, düşen kilit; yerdeki eşyanın yuvasına göre biçimi; kuruyan kan; kat özeti kartı; zırh/kumaş adımı ve düşman malzemesi sesleri | `?c991=0` |
| `x/992_arayuz_ince.js` + css | eşya kartında fark çubukları; beceri gösterisi; kilitli yuvada beceri gölgesi; İngilizcede kalan Türkçe; dokunmatikte klavye ipucu | `?c992=0` |
| `x/767_desen.js` | mozaik yumuşak ve derzli; 26–49. katların her birine ayrı yazıt | |
| `dunya/75_biomes.js` | kan, buz ve su birikintisi kenarları | |
| `x/29_halk.js` | halkta giysi tonu, kemer, atkı, başlık, beden ve yürüyüş hızı çeşidi | |

## Bilinmesi gerekenler
- Dükkân eşyası `userData.k21=1` ister; yoksa `relocate21` siler.
- Panel açıkken tek oyunculuda `XTICK` durur; beceri gösterisi kendi 80 ms'lik sayacını kullanır, panel kapanınca biter.
- Parmaklığın kalkışı yalnız görüntüdür; geçişi 499 aynı anda açar.
- 8 (çanta yerleşimi) 844×390'da zaten doğruydu, değişiklik yok.
- 26–49. katların işareti, adı, anıtı ve mekaniği 767'den geliyordu; eklenen yalnız yazıt.

## Test
`python3 tools/tests/ad990.py mahzen|kasaba|kapali` (ayrı ayrı, her biri ~1 dk).
`ad807.py` iki maddede kırmızı; aynı iki hata bu iş olmadan main'de de var.
