# P7 · aynı biçimde kayıpsız görsel dosya sıkıştırma
Ölçüm commit'i `0ed1ae5d7efcff079acd849c21847587ae6caa42`. Oyun varlığı değiştirilmedi. 645 görsel envanteri: 51 PNG, 594 WebP, JPEG yok. WebP'lerin tamamı VP8 (446 yalnız VP8, 148 VP8X+ALPH+VP8; VP8L yok). Kaynağı açık belgelenen 62 dosya seçildi: 30 özgün NPC portresi, 4 oyunun kendi modelinden üretilmiş gear atlası, 27 oyun içi özgün yaratık/patron ve 1 özgün kutsal ikon. 583 dosya kapsam dışı, belirsiz köken/renk profili üzerinden otomatik dönüşüm yok.

Eski 17 Aralık `atlas_lossless2245` çalışması PNG→WebP geçişini Canvas farkı nedeniyle reddetti; bu çalışma format değiştirmez. PNG yalnız IDAT deflate, orijinal açılmış scanline byte'ları bit eşit; diğer chunk'lar bit eşit. WebP yalnız ALPH, orijinal lossy VP8 renk bitstream'i ve VP8X chunk'ı bit eşit. ICC, EXIF, XMP, APNG/animasyon veya diğer özel metadata kabul edilmez. Her aday full decoded RGBA (tam şeffaf pikseller dahil) ve alpha SHA eşitliğinden geçer; hem ham hem gzip9 küçülmelidir.

| Aday grubu | Adet | Kaynak B | Aday B | gzip9 kazanım B |
|---|---:|---:|---:|---:|
| PNG IDAT |22|1329374|1325646|3746|
| WebP ALPH |12|2319254|2313418|5993|
| Toplam |34|3648628|3639064|9739|

Ham kazanım 9.564 B (%0,262 aday toplamı; 6.463.113 B kapsamlı kaynak toplamına göre %0,148). Bu küçüklük 34 dosya değişikliği + tam web/APK yayın maliyetini haklı çıkarmaz. Üretim kabulü 0; adaylar sadece geçici stage. FPS, fiziksel cihaz, GPU bellek veya yükleme süresi kazanımı ölçülmedi.

Araçlar: Pillow 13.0.0, libwebp 1.6.0, sistem `libzopfli.so.1` SHA256 `483923aa67eca6d68266bc4c4a81d0da3532a5ccee512511cc3c328548c6d510` (15 iterasyon); Python zlib9 kontrol; gerçek repo Three r147 vendor core SHA256 `8b41499f3932967697b34e89fdb7a077920380946ea2f5d410345ddb62f76550`, Chromium 151 software GL. Üçüncü taraf materyal yok; dışarıya dosya gönderilmedi. Aday dosyaları çalışmanın parçası olarak repoya eklenmemelidir.

Tekrarlama:
```sh
python3 tools/repo_excellence/assets_lossless_stage.py --root "$PWD" --out /tmp/ash-lossless-stage --workers 4
python3 tools/repo_excellence/assets_lossless_browser.py --root "$PWD" --stage /tmp/ash-lossless-stage --chrome "$CHROME" --json /tmp/ash-lossless-browser.json
python3 tools/repo_excellence/assets_lossless_report.py --manifest /tmp/ash-lossless-stage/manifest.json --browser /tmp/ash-lossless-browser.json --json /tmp/ash-lossless-report.json
python3 tools/repo_excellence/assets_lossless_test.py
```
7/7 synthetic fixtures: PNG exact scanline/CRC/metadata kontrolü, WebP renk chunk eşitliği/RIFF bozulması, rapor sürüm ve profil guard. Python/C ABI sistem Zopfli kitaplığı bu Linux ortamına özgüdür.

## Gerçek tarayıcı kapısı (nihai)
Native Chromium 151.0.7922.34 WebGL2 ve WebGL1, her bağımsız render konfigürasyonu için yeni texture nesnesi: 34×10×2 = **680 karşılaştırma**, toplam 383.906.040 RGBA kanalı, değişen kanal **0**, GL/console hatası **0**. Her profilde 136 Canvas görünümü (tam/minified, saydam ve iki farklı zemin üzerinde) ve 204 gerçek vendor r147 görünümü (sRGB/linear, nearest, mipmap oluşturma, 4×/16× küçültme, 4× repeated sampling ve blend). Native WebGL1 ilk pilotta yüklenmiş texture nesnesinin tekrar tekrar mip ayarı değiştirilmesiyle kaynak ve adayda ayrı ayrı 136 GL1282 çıktı; yeni texture başına bağımsız görünümle iki tarafta sıfırlandı. Pilot sıfır piksel farkı tek başına kabul sayılmadı. Nihai iki profil kaynak/aday eşitliği: 34/34; >=100 B ham kazanımlı 22 dosyada yalnız 9.251 B ham ve 9.398 B gzip9, yine üretim kabulü yok. Gerçek WebKit/iPad/Android/Vulkan GPU ve tam oyun sahnesi testinin yerine geçmez.
