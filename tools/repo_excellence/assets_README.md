# Ashbelow · Varlık bütünlüğü (Repo Excellence 121–140)

Bu araçlar çevrimdışı, salt-okunur denetimdir. Kaynak, oyun varlığı, derlenmiş HTML veya çalışan sunucuya yazmaz. Yeni bağımlılığı oyun paketine eklemez. Eksik kaynak eşleşmesi varlığı kullanımdan kaldırma gerekçesi değildir; dinamik kayıt ve yükleme yolları vardır. Tam envanter JSON'u geçici QA çıktısına yazın, depoya eklemeyin.

## Çalıştır

```sh
python3 tools/repo_excellence/assets_test.py
python3 tools/repo_excellence/assets_guard.py --json /tmp/ash-assets.json
python3 tools/repo_excellence/assets_guard.py --changed-from origin/main --strict
python3 tools/repo_excellence/assets_guard.py --audio-peak --file assets/vurus1151/ates1.mp3
python3 tools/repo_excellence/assets_guard.py --package /tmp/staged-package
python3 tools/repo_excellence/assets_guard.py --compare original.glb candidate.glb
```

Khronos doğrulayıcı: geliştirme bağımlılığını ayrı geçici klasöre sabitleyin. Resmî [glTF Validator](https://github.com/KhronosGroup/glTF-Validator), [npm paket kaydı](https://www.npmjs.com/package/gltf-validator).

```sh
npm install --prefix /tmp/ash-asset-tools --ignore-scripts --no-audit --no-fund gltf-validator@2.0.0-dev.3.10
node tools/repo_excellence/assets_khronos.cjs --module /tmp/ash-asset-tools/node_modules/gltf-validator --root "$PWD" --all > /tmp/ash-khronos.json
```

Khronos hata gördüğünde çıkış 1 verir. Önceden bilinen sorunları yeşile boyamayın; mevcut hatalardan bağımsız olarak yalnız yeni/değişmiş asset'leri kapıdan geçirin. Araç yoldan dışarı çıkmaz ve ağ kaynağı istemez. JSON şema/başlık denetimi Khronos'un daha kapsamlı semantik kontrollerinin yerine geçmez.

## Geçerli ölçüm (main 0473059, 27 Aralık)

- 1.749 envanter girdisi, 209.732.816 bayt; 312 GLB, 645 çalışma zamanı görseli, 655 ses, 50 konsept.
- SHA-256 aynı dosya grubu: 0. 571 doğrudan metin referansı; 767 dinamik aday; 357 bilinmeyen. Son sayı **kullanılmıyor** demek değildir.
- Kapsamlı/yol-seviyeli kaynak eşlemesi: 1.247 ayrıntılı kayıt, 13 salt ad anımı, 395 eşleşmemiş, 40 metadata muafiyeti. Bunlar kaynak belgesindeki ifadelerin kapsamıdır, bağımsız telif hükmü değildir. 395 dosyanın lisansı bulunmadan otomatik lisans etiketi verilmez.
- 18 varlık önerilen bütçe üstünde; eski varlıklara otomatik engel yok.
- GLB kapsayıcı, tampon, accessor, düğüm/skeleton/klip bağlantısı denetimi: **312/312** yapısal olarak sağlam.
- Resmî Khronos validator: 312 dosyanın **269'u hatasız, 43'ü hata bildiriyor**, raporlanan 364 hata. Örnek: yeni Cadı 10 ve yeni Şövalye 6 birim-normal vektörü hatası; Cadı zırhı 38, Şövalye zırhı 48 ve kutsal varlıkların çoğunda accessor-format hatası. Uyarılar ayrı; desteklenmeyen uzantılar doğrulayıcının sınırı olabilir. Bunları üretimdeki render hatasının doğrudan kanıtı saymayın, modeli düzeltmeden önce aynı kamera/pozda kanıtlayın. Alınan sonuç eski scene ve model dosyalarını değiştirmedi.
- Meshopt: mevcut r147 çözücüsüyle ArmChair_01 (119.412 → 144.748 bayt, açılmış GLB) yapısal karşılaştırma 7/7 aynı; görüntü, performans veya rig poz eşdeğerliği bu testin kapsamı değildir.
- 3 gerçek ateş vuruş MP3'ü ffprobe/ffmpeg: mono 44,1 kHz, 1,227755 s; sample peak −1,1 / −0,9 / −0,9 dBFS. True-peak/loudness ayrı ölçüm.
- 50/50 mevcut Dot konsept paftası manifest SHA-256 ve bayt boyutu ile birebir doğrulandı.
- 13 bağımsız regresyon testi geçti. Bütçe ve hash denetimleri web'e yük bindirmez.

## KTX, model, rig ve animasyon kabul politikası

[glTF Transform](https://github.com/donmccurdy/glTF-Transform), [meshoptimizer](https://github.com/zeux/meshoptimizer), [KTX-Software](https://github.com/KhronosGroup/KTX-Software) ve Blender araçları yalnız ayrı aday dosya üretmelidir. Mesh ayrıştıran veya rig/klip imzasını değiştiren adaylar reddedilir. Yapısal eşlik tek başına yeterli değildir; orijinal r147 loader, aynı seed/kamera/ışık/poz, gerçek GLB bind ve render testlerinde doğrulama şart. Mevcut `tools/meshopt_ac.js`, `tools/beden.py --kapi`, `tools/hareket_kalite.py`, `tools/tests/gear_binding_web.py`, `tools/gorsel.py` kapılarını muhafaza edin.

Doku rolleri dosya son ekinden yalnız aday olarak ayrılır: renk/albedo → sRGB; normal, ORM, roughness, metalness → linear. KTX2 yoksa KTX2 runtime kullanımını varmış gibi göstermeyin. AST/loader/gerçek cihaz desteği test edildikten sonra renk dokusuna ETC1S veya yüksek kalite UASTC; normal ve veri haritasına UASTC ve uygun mip filtrelemesi pilotu. UI ve alfa ayrı test edilir. Doku atlasında komşu pikselleri/bleed, mip seviyeleri, renk uzayı, fiziksel iPad fallback kontrolü yapılmadan dağıtmayın. Bugünkü politika sadece rol/başlık (KTX2 varsa mip sayısı) ve bütçe ölçer.

Konseptler `docs/art/dot-visual-atlas50` altında, `manifest.json`, `integration.json` ve `CLAUDE-INTEGRATION.md` ile zaten ayrı. Bir aday gerçek çalışma zamanı dosyasına dönüşmeden önce kabul ölçütünün karşılanması gerekir. Önerilen öncelik alanı offline manifesttedir; mevcut oyun yükleme sırasına bağlanmadı. `--package` sahnelenmiş çıktıda BLEND/PSD/FBX/BVH/ham video ve konsept dosyalarını reddeder; MP4/WebM gibi gerçek runtime videoları yalnız yayımlama manifestine göre saklanır. Canlı staging çalıştırılmadı.

## Madde karşılığı

| Madde | Son durum |
|---|---|
| 121 | Kararlı yol tabanlı ID, NFC/case çakışma kapısı |
| 122 | Kaynak/konsept/runtime kategorisi ve mevcut kaynak kayıtları envantere ayrıldı |
| 123 | SHA-256 ve byte duplicate raporu, testli |
| 124 | Literal + dinamik aday; kullanıldığı kesin olmayan hiçbir dosya silinmedi, runtime telemetrisi eksik |
| 125 | Yeni varlık dosya/mesh/bone/material/texture bütçesi, eski aşım raporu |
| 126 | Resmî Khronos 312/312 tarandı, 43 dosya hatalı; düzeltme ayrı görev |
| 127 | Rig/klip imzası karşılaştırma kapısı; glTF Transform aday render testi eksik |
| 128 | Gerçek meshopt decode yapısal eşlik geçti; görüntü/deformasyon testi eksik |
| 129 | Renk/normal/data rol ayrımı ve pilot profil önerisi; KTX dönüşümü yapılmadı |
| 130 | r147/KTX2 gerekli uzantı uyarısı; yükleme fallback'i test edilmedi |
| 131 | Mevcut Blender headless üretim araçları korundu; yeni tekrarlanabilir export kanıtı yok |
| 132 | Kemik adları/hiyerarşi, eş joint/weight accessor ve veri bağlantıları denetlendi; sayısal ağırlık/bağlama pozları ayrı |
| 133 | Klip hedefi ve örnek sayıları denetlendi; ayak kayması/gerçek oynanış ayrı |
| 134 | Zırh GLB'leri tarandı; iki poz/profilde taşma/görünürlük görsel testi ayrı |
| 135 | Doku boyutu/rolü ve KTX2 başlığı; atlas kenar/piksel/mip görsel testi ayrı |
| 136 | FFprobe codec/süre/kanal; FFmpeg sample peak, gerçek 3 ses örneği |
| 137 | Öncelik manifesti üretildi; oyun yükleme sırası değiştirilmedi |
| 138 | Mevcut 50 konsept manifesti + Claude notları ayrı, 50/50 checksum doğrulandı |
| 139 | Staging paketindeki ham kaynak/konsept sızıntısına karşı kapı + sentetik test; gerçek paket testi eksik |
| 140 | Kaynak kaydı ve kapsamı otomatik raporlandı; 395 bilinmeyen varlığın gerçek lisans kökeni araştırılmalı |

Oyun kaynaklarına, varlık dosyalarına ve yayın ayarlarına dokunulmadı.
