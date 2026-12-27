# P12 · özgün motion bank sabit ayak hedefi anahtar koruması
Aday baseline commit 55aad962a84cbbf46520cde62f296d2ec3dd37f8, P11 ölçümü f4fbbfecbc4b98f48a76ae4f4e8078482a919cd9. Bank ve motor/runtime kaynakları SHA eşit. Yalnız proje içi özgün 997/1148 klipler. 1% toplam ek byte bütçesi (8.315 B). Eski anahtarlar kaldırılmadı/değiştirilmedi; yalnız dense kaynak kareleri korunarak ek anahtar kondu. 5 problemli sabit authored-foot-target penceresinde packed ball bone XZ mutlak dense farkı ≤2mm hedefi.

| Klip / pencere | Ek tick | Önce incremental mm | Sonra incremental mm |
|---|---|---:|---:|
| blades_5 / sol 96–123 |96|6,358|1,776|
| blades_5 / sağ 96–122 |aynı|5,157|1,027|
| wand_2 / sol 118–162 |118|6,144|1,235|
| twand_2 / sol 113–144 |130,143|8,078|1,343|
| c_buzmizrak / sağ 128–156 |128,151,152,153|9,773|1,372|

8 yeni kare, 4 klip; mevcut 4.179 anahtar byte eşit, 73/77 clip bytes aynı. Toplam 831.544 → 833.170 B, +1.626 (%0,196), 1% bütçenin %19,56'sı kullanıldı. Şövalye 465.412→465.624 B, Cadı 366.132→367.546 B. 12.641 dense 120Hz örnek yeniden ölçüldü. 81 pencerede >5mm incremental drift 5→0; hedef dışı pencerede artış yok. Bank worst Knight6,36→4,86mm, Witch9,77→3,74mm. Hedef beş pencerede mutlak packed–dense XZ farkı ≤1,796mm; global max local quaternion, pelvis, weapon quaternion/translation ve post-clamp ankle/ball farkı artmadı. En kötü tüm hareket ankle/ball farkı halen 19,478mm (tome_2), bu hedef pencere dışıdır.

Actual full-bank 997 oku() yeni directory ile 25.282 integer/half/contact sample, 2.539.134 bileşen per-clip local karşılığıyla bit eşit. 4.179 eski key record byte eşit; sampled retained key farkı yalnız 37 bileşende 2,22e-16 floating point; diğerleri tam. Metadata: clip süre/temas/cift/iki/gizle aynı, yalnız key count/offset, bank bytes/version hash değişir. Kök/weapon timeline formatı değişmez; gerçek oyun timing ve damage code değişmez.

## Deterministik yeniden üretim
Gerçek eski pisir.cjs ornek() + seyrelt() kaynak fonksiyonlarıyla her 77 orijinal clip byte dizisi yeniden üretildi ve SHA eşit. Extra key seçimi, actual oku() üzerinden dense foot-ball XZ hata iterasyonu; hedefler P11 authored contact window delili (source SHA kontrol). Kalıcı kaynak adayı tools/sovalye_vurus/pisir.cjs içine küçük TEMAS_ANAHTARLARI haritası: dört clip JSON SHA ve orijinal seyrek sıra SHA guard, 8 seçilen kaynak frame; kaynak/bake değişirse hata verip yeniden ölçüm gerektirir. Yeni normal bake aynı staged bin ve JS metadata üretir; binary-only düzeltme değildir. İzole candidate root'ta mevcut değiştirilmemiş tools/tests/vurus997.cjs ve tools/tests/cadi1148.cjs geçti (39+38 clip, hata0), her biri gerçek patched pisir --kontrol ile byte/source aynı doğruladı.

Tam beş repo yolu (candidate tree; root'ta değiştirilmedi):
- tools/sovalye_vurus/pisir.cjs
- assets/hareket/vurus997.bin — version 069a15a06a → 685c8ff6f3
- assets/hareket/cadi1148.bin — version 0d7df1433a → a4f1b3fa58
- src/js/x/997_sovalye_vurus.js — yalnız generated directory/BIN metadata
- src/js/x/1148_cadi_buyu.js — yalnız generated directory/BIN metadata
Normal build'de generated HTML/version çıktı gerekli; elle değiştirilmedi.

## Tekrarlama
Repo çıktısı dışarı; 997/1148 assets kullanıcıya ait mevcut özgün veri:
    node tools/repo_excellence/assets_motion_contact_probe.cjs "$PWD" /tmp/retention-prior.json
    node tools/repo_excellence/assets_motion_retention_stage.cjs "$PWD" /tmp/retention-prior.json /tmp/retention-stage
    node tools/repo_excellence/assets_motion_retention_verify.cjs "$PWD" /tmp/retention-stage /tmp/retention-full-bank.json
    node tools/repo_excellence/assets_motion_retention_prepare.cjs "$PWD" /tmp/retention-stage /tmp/retention-regeneration
    (cd /tmp/retention-regeneration && node tools/tests/vurus997.cjs && node tools/tests/cadi1148.cjs)
    python3 tools/repo_excellence/assets_motion_retention_visual.py --root "$PWD" --stage /tmp/retention-stage --release ac6a7edb0fbae885e27166043a54d092809686ce --chrome "$CHROME" --json /tmp/retention-visual.json
    python3 tools/repo_excellence/assets_motion_retention_report.py --manifest /tmp/retention-stage/manifest.json --full-bank /tmp/retention-full-bank.json --visual /tmp/retention-visual.json --regeneration /tmp/retention-regeneration/regeneration-manifest.json --json /tmp/retention-report.json
    node tools/repo_excellence/assets_motion_retention_test.cjs "$PWD"

5/5 yeni fixture: frame encoding, drift ayrı ölçümü, monotonic insert, bütçe/retained fail closed, whole-bank arity/nonfinite. Bu çalışma tam combat, gerçek cihaz FPS, gerçek outsole/terrain/IK ve physical slip kanıtı değildir. Üretim kararı root entegrasyon ve yayın kapısına aittir; burada runtime adoption 0.

## Nihai native A/A/B görsel
Gerçek emitted original index snapshot ac6a7edb0fbae885e27166043a54d092809686ce (motion kaynak SHA'ları stage baseline ile aynı). Repo emitted r147 core, GLTFLoader ve MeshoptDecoder, gerçek 997 yukle()/oku()/govde()/zemin(), yerel HTTP üzerinden gerçek versioned bank path; iki sınıfta original+candidate asset byte/SHA ve st=2 doğrulandı. Gerçek 686 class body GLB ve 53-bone skin, sabit yaw/tam ağırlık fixture, ortak renderer/camera. Tam oyun, 1150 dinamik blend veya silah silüeti değildir.

25 farklı state ×3 A1/A2/B=75 native frame. A/A 25/25 RGBA ve anlamlı bone matrix exact; Knight meshler toplam 5.088, Witch 5.936 finite matrix bileşeni her kare. İlk pilotta boneTexture GPU padding uzunluğu yanlış karşılaştırıldı, bu kabul edilmedi; nihai sadece gerçek 53×16 entries karşılaştırıyor. B 17/25 aynı piksel/matrix (retained endpoints ve unchanged controls dahil), 8/25 bilinçli ek anahtar farkı. Şövalye 6 draw/36.903 triangle, Cadı 7/37.206; görünür pixel min5.843/5.280, GL/console/invalid matrix 0. Sekiz değişen state toplam 51.697 RGBA kanal farkı; beklenen hareket farkı, aynı kamera/geometry. Native görsel prova mevcut avatar rig'i kanıtlar, fiziksel sahne clipping/soles/terrain veya full combat gate değildir.

Nihai proof report strict guard: kaynak/aday identity, beş regen path, bank bütçesi, 77 clip no global max regression, 81 temas pencere 5→0, whole-bank exact, native A/A+B kontrol eşitliği, versioned URL+SHA. Izole tool çıktılarında adoption 0; gerçek yayına geçiş root release testlerine bağlıdır.

## Actual integration
PR #114 merged exact e560dc23ebebdbf431b2ee3ed44f5f577c2bcf89 after source/metadata/bank/baker and generated index exact; combined current main 4193466 validation existing 997/1148 tests 77 clips zero errors, 65/65 critical host. PR build/quality green. Physical gameplay ground contact and full combat matched baseline not proven.
