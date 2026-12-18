# Ashbelow 580 · Savaş sesleri

Kayıt kaynakları ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)):

- rubberduck, [100 CC0 Metal and Wood SFX](https://opengameart.org/content/100-cc0-metal-and-wood-sfx): nesne, darbe ve büyülerin işlenmiş dokuları.
- EZduzziteh, [Hurt Sound Effects](https://opengameart.org/content/hurt-sound-effects): d11.
- Nocturnal_Vanguard, [Female Hurt Grunts & Groans](https://opengameart.org/content/female-hurt-grunts-groans): d12.
- Ogrebane, [Monster Sound Effects Pack](https://lpc.opengameart.org/content/monster-sound-effects-pack): d13, d14, e10.

Kesim, ses katmanları, gövde, basınç, kıvılcım, uğultu ve karışım Ashbelow için hazırlandı. Buradaki kayıt notu yalnızca bu dizin içindir; oyunun eski/yedek seslerine veya başka bir dizine ait değildir.

## Paketleme ve olaylar

`python3 tools/ash580.py <ana-kayıtlar>` üç ses paketinin kendi manifest.csv dosyalarından ve kayıpsız 48 kHz mono kaynaklarından bu klasörü ve 580 tablosunu üretir. Her dosya bir ailedir. `d` Darbe (14 × 3), `e` Epik Dövüş (10 × 5), `w` Cadı (10 × 5). Dosya adının ilk harfini ve uzantısını çıkarıp `_01`, `_02` … eklemek özgün varyant kimliğini verir. İki biçim aynı 142 varyantı içerir; bunlar 284 ayrı ses değildir. Her varyantın iki yanında 2.400 örnek koruma boşluğu bulunur.

- d01–04, d06, d08–10, e01–04, e08–09: doğrulanmış temas, malzeme, ağır vuruş, bitiriş. d05 kırılan küp, e05 devrilen sütun, e06 çözülen büyük düşman yer darbesi. d07 blok, e07 son kalkanın kırılması.
- d11–12 gerçek can kaybı; d13 yaratık irkilmesi, d14 seçkin yaratığın ilk saldırganlaşması; e10 ikinci evre.
- w01 atış ve w02 doğrudan isabet ayrıdır. w03 ilk tutuşmada 640 ms ile sınırlıdır, döngüye girmez. w04 ölümcül Göktaşı, w05 Kıvılcım Oku, w06 Zincir Şimşek, w07 Yıldırım Fırtınası, w08 Buz Halkası, w09 Kar Fırtınası, w10 gerçekleşen Işınlanma.
- `SET.ash580=false` yeni sesleri devre dışı bırakır. Henüz çözülmemiş bir kaydı sonradan çalmak yerine özgün oyun sesi kullanılır.

## Eşleme

- `*.ogg` · Yukarıdaki CC0 kayıtları ve Ashbelow için hazırlanan özgün katmanlar, Vorbis.
- `*.mp3` · Aynı kayıtların MP3 uyumluluk biçimi.
