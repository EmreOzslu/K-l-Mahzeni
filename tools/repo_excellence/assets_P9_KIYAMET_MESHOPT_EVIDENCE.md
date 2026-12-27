# P9 · Kıyamet meshopt kayıpsız aday
Ölçüm commit'i ef7e73f7a003470794dd224babdb40f209f2e3c6. Yalnız mevcut Kıyamet zırh+miğfer dosyası; Şövalye/Cadı gövdelerine P3'te reddedilen adaylar uygulanmadı. Kıyamet proje içi Blender üretimi, tools/blender/kiyamet.py. Kaynak SHA256 be5391e1bfad1f0ac91d762e0173ad8730a48fdff92d432b4783bd72e01fd7f2; aday c614ad9035751677bd1b2c2d26d786e1f21a409d87bd8961759b7f050349d472. Ayrı geçici dosya; upstream değişmedi.

| | Kaynak | Aday |
|---|---:|---:|
| Ham bytes |197896|140568|
| gzip9 bytes |107958|89542|

Ham -57.328 B (%28,97), gzip9 -18.416 B (%17,06). meshoptimizer 0.25.0, daha önceki assets_meshopt_exact.cjs ile 13/13 bufferView toplam 181.904 B birebir decode, 12 compressed +1 raw, sahne grafiği codec metadata dışında aynı. 2 indeksli skinned mesh, 19.236 indeks, 53 bone, 1 skin, texture/animation klibi yok. Resmi Khronos gltf-validator 2.0.0-dev.3.10: iki dosya 0 error/0 warning.

## Gerçek kaynak entegrasyonu / poz
Yerel build index.html SHA256 2c1b93ed52485989e2989b6c4716d73fb3bbcb8b4c71bf00702abc53aad3caba. Gerçek emit edilmiş, yamalı r147 core ve aynı index içindeki GLTFLoader/meshopt_decoder script'leri kullanıldı. glbLoader() ve src/js/x/183_kiyamet.js birebir index içinde bulunup doğrudan yürütüldü. Yalnız GORSEL744 taşıma/zamanlama kuyruk fikstürü ve önceki eq170 başka ekipman kancası stub; tam oyun çalıştırma değildir. Aynı gerçek Kıyamet URL'si local HTTP orijinal/aday için kullanıldı. 183 gerçek giysi seçimi, kur183 53 kemik adı+inverseBind doğrulaması, iki geometry swap'ı ve eq170 restore gerçek orijinal repo Şövalye modelinin iskeletine uygulandı. Eşya verisi değişmedi, iskelet referansı korundu. Adayda decodeGltfBufferAsync 12 gerçek çağrı. Decoder yoksa required compressed GLB açık hata veriyor, orijinal uncompressed GLB yüklüyor.

İlk ayrı-context denemede A/B 9/9 piksel hash aynı olsa da A/A 0/9; bu ölçüm kabul edilmedi. Nihai aynı renderer/context, yeniden oluşturulmuş gerçek 183 closure ve fresh loader, üç sentetik sabit poz × üç açı, 320² RGBA: A/A 9/9, A/B 9/9 tam eşit (her karşılaştırma 3.686.400 kanal), aynı bone matrix SHA, native indeks/attribute array SHA, görünür geometri, draw/triangle sayıları, GL0. Örnek: 9 draw, 29.133 üçgen; 8.638 arka plan dışı piksel. Sentetik poz fiziksel oyun animasyonu değildir; modelde hazır klip yoktur.

## Host parse zamanlaması
Decoder ısınmış, aynı önceden alınmış byte buffer; her ölçüm fresh ArrayBuffer, gerçek glbLoader().parse. İki bağımsız sayfa, forward/reverse sırası, her grup 12 tekrar; A1/A2 aynı kaynak, B aday (72 toplam). Ölçüm ms medyan:
| | A1 | A2 | B |
|---|---:|---:|---:|
| Forward |0,85|0,85|0,80|
| Reverse |1,10|0,90|1,05|
A/A değişkenliğine göre kararlı bir parse kazanımı veya regresyon kanıtı yok; B forward A1'e 5/12, A2'ye 4/12; reverse 6/12 ve 4/12 hızlı. Host-only; 18KB ağ kazancı gerçek CDN/4G yükleme süresi veya fiziksel FPS ölçümü değildir.

## Üretim kararı
Offline geometri/codec/validator/piksel kapıları geçti, ağ küçülme adayı doğrulandı. **Üretim kabulü 0**, gerçek asset/runtime dosyası değiştirilmedi. Mevcut tools/tests/kiyamet.py raw Asset reader orijinali kabul ediyor, gerçek staged codec adayını AssertionError ile reddediyor (BIN padding/raw accessor varsayımı). Mevcut orijinal test paketi geçti; codec-aware test gereklidir. 183 URL git-blob cache suffix'i 915ed2db → 52769edf olmalı; aksi takdirde uzun cache eski asset kullanabilir. Orijinal Blender --replay testi de raw kaynak çıktısını yine aynı şekilde doğrulamalı. Tam oyun, cihaz WebKit/Android ve yayın kapısına geçmeden aday kurulmaz.

Tekrarlama (ayrı klasör oluştur; KIT resmi meshoptimizer 0.25.0 ve validator 2.0.0-dev.3.10):
    node tools/repo_excellence/assets_meshopt_exact.cjs --root "$PWD" --kit "$KIT" --out /tmp/kiyamet-stage assets/hero/kiyamet.glb > /tmp/kiyamet-encode.json
    node tools/repo_excellence/assets_khronos_diagnostic.cjs --root "$PWD" --kit "$KIT" assets/hero/kiyamet.glb > /tmp/kiyamet-original-validator.json
    node tools/repo_excellence/assets_khronos_diagnostic.cjs --root /tmp/kiyamet-stage --kit "$KIT" kiyamet-exact.glb > /tmp/kiyamet-candidate-validator.json
    python3 tools/repo_excellence/assets_kiyamet_meshopt_probe.py --root "$PWD" --candidate /tmp/kiyamet-stage/kiyamet-exact.glb --chrome "$CHROME" --json /tmp/kiyamet-browser.json
    python3 tools/repo_excellence/assets_kiyamet_meshopt_report.py --encode /tmp/kiyamet-encode.json --validator-source /tmp/kiyamet-original-validator.json --validator-candidate /tmp/kiyamet-candidate-validator.json --browser /tmp/kiyamet-browser.json --json /tmp/kiyamet-summary.json
    python3 tools/repo_excellence/assets_kiyamet_meshopt_test.py

6/6 fail-closed report fixtures. Üretim varlığı değildir, staged aday dosyası repoya kendiliğinden eklenmez.
