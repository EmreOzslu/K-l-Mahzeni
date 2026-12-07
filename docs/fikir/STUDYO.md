# Geliştirici Stüdyosu (DV81)

Kod: `src/js/x/81_studyo.js`, stil: `src/css/81_studyo.css`, sonek 81. Oyunun içinde edilgen bir katman; Varlık Atölyesi (`73_atolye`, model düzenleme) ile ayrı işler, ona dokunmaz.

## Korunan kurallar
- Motor, fizik/çarpışma kodu, beceri sistemi, ekonomi, ganimet tabloları, anlatı ve oyun içi yardım değişmez. Stüdyo oyunun kendi alanlarını (konum, `face`, `r`, ölçek, CSS `translate/scale/rotate/opacity`) canlı önizleme için değiştirir; kod değişmez.
- Kalıcı olan tek yerel etki: kullanıcının kendi kilitlediği halk seed'i/görünüşü (`localStorage km_studyo76`, yalnız o cihaz). "Kaydı temizle" hepsini geri alır.
- Kapalıyken DOM yok (köşe tetiği yalnız geliştirici kipinde, 22 px), kare başına iş yok; 5 sarmalayıcıda (`updateEnemies`, `updateProj`, `updateHaz`, `step29`, `pose29`) tek bayrak kontrolü. Açıkken kendi rAF döngüsü yalnız seçim kutusu, çarpışma halkası, pinler ve HUD çerçevesini günceller. Inter yazı tipi yalnız stüdyo açılınca yüklenir.

## iPad'de kullanım
1. Safari'de `…/K-l-Mahzeni/?dev=1` aç (geliştirici kipi açılır, oyuna girince stüdyo kendiliğinden açılır). Sonraki açılışlarda sol üst köşedeki küçük pirinç üçgene yarım saniye basılı tut.
2. **Seç** (nişangâh) açıkken sahneye dokun ya da Varlıklar listesinden seç; turkuaz kutu seçimi gösterir. **Oyna** (üçgen) seçimi kapatır, karakteri yürütürsün. **Buz** zamanı dondurur (düşman, mermi, tehlike, halk).
3. **Kalibre:** − / + ya da değeri yaz. Adım 0,1 / 0,5 / 1. Turuncu halka çarpışma yarıçapıdır. Geri al / yinele başlıkta (klavyede Ctrl+Z / Ctrl+Shift+Z).
4. **HUD kipi** (ekran simgesi): HUD ögesine dokun; konum/ölçek/dönüş/saydamlık; "Güvenli alan" çerçevesi dışına taşanları listeler. Panel HUD'u örtüyorsa ↔ ile öbür yana al, − ile küçült.
5. **Seed:** halktan birini seç → Yeni seed / Seed kilitle / değer yaz; boy, omuz, duruş, kıyafet, ten, aksesuar. **Müstakil Karakter Olarak Ayır** yanına ayrı bir kopya koyar; Karakter sekmesinde oran, duruş, renk, aksesuar; "Kayıt olarak indir" JSON verir.
6. **Pinler:** renk seç → iğne aracı → sahneye (HUD kipinde ekrana) dokun → not yaz. Ya da "seçili varlığa pin bırak".
7. **Claude'a Kopyala:** hepsi tek istem olarak panoya. Çıktı sekmesinde önizleme ve "Dosya olarak indir" var.

## Komutlar (büyük/küçük harf, "1,2" ya da "1.2" fark etmez)
| Komut | Etki |
|---|---|
| `bunu 1 sola al` · `0,5 sağa al` · `2 ileri al` · `geri al 1 birim` · `1 yukarı al` · `aşağı al` | kameraya göre taşı (birim = m; sayı yoksa 1). HUD'da 1 = 10 px, `px` yazılırsa piksel |
| `büyüklüğünü 1,2 yap` · `ölçek 0,8` · `%20 büyüt` · `büyüt` · `küçült` | ölçek |
| `45 derece çevir` · `sağa 90 derece döndür` · `çevir` | Y ekseninde dönüş (sağa = saat yönü) |
| `çarpışmayı büyüt` · `çarpışmayı %10 küçült` · `çarpışma 0,8` | çarpışma yarıçapı |
| `seed kilitle` · `kilidi aç` · `yeni seed` · `seed 42` | seçili sakinin seed'i |
| `hud ögesini yukarı al` · `saydamlık 0,6` · `hud` | HUD ögesi / HUD kipi |
| `kırmızı pin: kol gövdeye giriyor` (pirinç, turkuaz, mor) | seçili varlığa notlu pin |
| `seç garrod` · `sıfırla` · `geri al` · `yinele` · `kopyala` · `kapat` | genel |

## "Claude'a Kopyala" çıktısının yapısı
```
# Kül Mahzeni · Geliştirici Stüdyosu çıktısı
Tarih · sürüm · bölge · ekran · cihaz
## Korunacak kurallar            (mekanik/ekonomi/anlatı değişmez, 60 FPS, sarmala, koordinat ve birim tanımı)
## Sahne kalibrasyonları (n)     - Ad [tür · anahtar · bölge]: konum (x,y,z) → (x,y,z) (Δ …); dönüş; ölçek; çarpışma yarıçapı
## HUD kalibrasyonları (n)       - Öge (#id): kaydır (dx, dy px); ölçek; dönüş; saydamlık · ekran; güvenli alan payları
## Halk seed'leri ve görünüş (n) - Ad (meslek): seed eski → yeni · KİLİTLİ; görünüş: boy, omuz, duruş, kıyafet, ten, aksesuar
## Müstakil karakterler (n)      - Ad · kaynak · konum + ```json km-karakter81 kaydı```
## Pinler (n)                    ### Renk · anlam  - #no dünya (x,y,z) | HUD (px) · bölge · hedef — not
## İstek                          kalıcı hale getir, pinleri rengine göre ele al, perf.py ile ölç, kısa rapor
```
