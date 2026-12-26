# P6 · İlk açılış gecikmesi: gerçek tarayıcı A/A profili

Aynı üretilmiş HTML (git 03736237a4aaec5cacc6630039e37503347e9dd6,
SHA256 29a72032c38504a760fd8ff9b73877fd0ac2273993882974037555a7b5350e8a).
Git sonradan a52627189157a286293404573b1640ea957df03a oldu; iki ağacın içerik farkı yok.
Chrome headless shell 151, 1000×600 DPR1, iki ayrı temiz tarayıcı/bağlam, Türkçe,
ANGLE SwiftShader yazılım çizici. Yerel GET/HEAD dışında istekler engellenir, kayıt
kurma/debug oyun eylemi/teleport yok, yalnız gerçek UI tıklamaları. Yüklü oyun
sayaçları yalnız okunur. İlk girişlerin çevrim süreleri değişken olduğundan
fiziksel telefon FPS'i, genel FPS kazanımı veya regresyon oranı çıkarılmaz.

`perf_phase_profile.py` CDP CPU profili (1000µs örnekleme), Long Tasks,
EventTiming, requestAnimationFrame ve AKICI754 doğal hazırlık sayaçlarını
fazlara ayırır. Faz sınırlarında profil yazımı/Playwright maliyeti host
süresine dahildir; örneklerin zaman farkı yerel GL beklemelerine de atfedilir,
salt işlemci hesap süresi değildir. DevTools'taki (idle)/(program) atıfları
bilinmeyen native/boş bekleme olabilir. EventTiming örnekleri benzersiz
etkileşim sayısı değildir; bir tıklama birçok pointer olayı çıkarabilir.

## İlk açıklama ve somut kaynaklar

- x698 canlı menüde `kap()` (698_canli_menu.js:59,174) ile zorunlu WebGL
  context loss, iki A/A koşulunda da ilk oyun geçişinde saniyeler sürüyor.
  Bağlamı kaybetme çağrısını atlamak mobil GPU kaynaklarını tutabilir; salt
  geciktirmek aynı yükü oynanışa taşıyabilir. Kaynak-kaybı ve iPad yaşam döngüsü
  eşdeğerliği olmadan değişiklik yapılmadı.
- x754 doğal hazırlıkta sahne ve deneme çizimleri ağır; r147
  `getProgramInfoLog/getShaderInfoLog/getProgramParameter` program edinme
  yığınları hem hazırlıkta hem ilk oynanışta örnekleniyor. Bu cihaz yazılımsal
  çizici, KHR_parallel_shader_compile yok; gerçek donanımın sürücüsü farklıdır.
- x1112 yeni kalibrasyon (`zkalite1112/1112_kalite.js`:87–88,140) aktif,
  `KAL995.olc` yeniden atanmış. Profil `readPixels < bekle < olcum < dene`
  gösteriyor. Eski `__km995()` sayaçlarının -1/0 görünmesi aktif ölçüm
  yapılmadığı anlamına gelmez. En azından yeni ölçüm aracının
  `__km1112()` değerini ayrıca raporlaması iyi bir takip adımıdır.
- x754 `dokuIs754` (:27) `initTexture` içindeki native `texSubImage2D`,
  başlangıçta `cekirdek/01_util.js:123 makeTextures` ek maliyetler. Bunlar
  gerçek native/JS yığınlarından ayrıştırıldı, DOM işlerinin toplam yükün
  ana payı olduğu iddia edilmedi.

## Tekrar çalıştırma

```bash
python3 tools/repo_excellence/perf_phase_profile_test.py
python3 tools/repo_excellence/perf_phase_profile.py . --html index.html \
  --chrome /path/to/chrome-headless-shell --out /tmp/phase-profile --runs 2
```

Ham CDP profilleri boyut sebebiyle depo dışında geçici çalışma çıktılarıdır.
Özet JSON gerekli sayısal sonuçları, yığınları ve gözlemleri taşır. Bu
sürüm oyun kaynaklarını değiştirmez.

## İki gerçek A/A sonucu (saniye, aynı HTML)

| Faz / ölçüm | A1 | A2 |
|---|---:|---:|
| İlk menü görünür (host kümülatif) | 7.479 | 5.722 |
| Karakter ekranı görünür | 10.099 | 10.822 |
| Gemi girişi görünür | 15.004 | 14.320 |
| Kale giriş kartı kapandı | 78.486 | 85.560 |
| Kale gözlem bitişi | 91.775 | 99.908 |
| x754 doğal hazırlık toplamı | 53.877 | 61.855 |
| x754 dosyalar | .153 | .098 |
| x754 NPC hazırlığı | 1.112 | 2.178 |
| x754 doku | 5.663 | 8.703 |
| x754 sahne | 11.083 | 10.249 |
| x754 deneme | 26.406 | 33.032 |
| x754 panel | 1.732 | 2.378 |
| x754 ayar | 8.477 | 7.139 |
| x698 forceContextLoss örnek atfı | 3.084 | 2.268 |
| Hazırlık r147 program/shader log+parameter örnek atfı | 16.677 | 17.639 |
| Hazırlık x1112 readPixels örnek atfı | 8.395 | 7.041 |
| Hazırlık texSubImage2D örnek atfı | 3.562 | 5.055 |
| Kart kalktıktan sonra program log+parameter+shader log atfı | 3.084 | 10.739 |
| Uzun görev sayısı / en uzun | 80 / 10.496 | 91 / 12.260 |
| EventTiming en uzun örnek | 1.632 | .824 |

Her koşuda 3 trusted click, 0 sayfa hatası ve 0 dış istek denemesi.
GPU kimliği: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)),
SwiftShader driver); parallel shader extension false. Hazırlıkta 40 yeni
programın compile çevrimi tamamlandı (3.476 ve 3.649 s); ilk kale gözleminde
program sayısı 110→113 ve 112→114, kart kalktıktan sonra da yeni program
edinimi doğrulandı. Görsel kalite veya oyun davranışını değiştiren hiçbir
aday uygulanmadı. A/A değişkenliği göz önünde; önce shader kaynak/anahtar
farklarını ve kalite kademesi kaynaklı ilk program edinimini ayrı
kontrollü testte doğrulamak, sonrasında yalnız güvenli adayları denemek gerekir.

İki atıf birim testi geçmiştir; `perf_phase_p6_evidence.json` iki gerçek
profilin özetini içerir (ham profil satırlarının yerini tutmaz).
