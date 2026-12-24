# P45-06 · Uzak kahraman görünüm aktarımı ve kaynak yaşamı

Taban `68351ef218465d3f5251c1ee5ff489553d7b07dc`. Yalnız uzak oyun istemcisi modülleri 429/99q; 170/686/689, yerel sınıf/hasar/ekipman ve sunucu/hesap kurallarına dokunulmadı. Native Chromium ve gerçek Three r147, gerçek temel netBuildRemote/dropRemote/updateRemotes, 170 callback registry/dispose ve look170 kaynakları; sentetik yerel rig ve loader fixture. Fiziksel FPS değildir.

| Yeni ölçülmüş optimizasyon | Önce → sonra | Doğrulama |
|---|---:|---|
| 429 u170 içindeki eşgüdümlü uzak rig sahibi lookup'u | 128 frame × 3 rig, NET.remote getter 2688→1536 | A/B 128 maskenin tamamı, üç rig görünürlüğü birebir. Çift rig kimliğinde ilk sahip, senkron sahip değişimi ve frame dışı taze lookup eşit |
| Yalnız bir u170 işlemi boyunca okunan sentetik ekipman view'u yeniden kullan | farklı nesne kimliği 1152→384 | 429/686/689 tüketicileri salt okur, dış çağrıda taze nesne; maskeler, görünür parça/başlangıç giysisi/üç silah görünürlüğü ve bit maskesi birebir |
| Özel charge glow aynı segmentli tek geometri, malzeme ayrı | 50 gerçek Three glow oluşturma: 50→1 geometri; 50→50 malzeme | Aktif poz, renk, alpha, blend, derinlik, ölçek, dünya konumu, vertex/index tam eşit; iki canlı rig'den biri dispose edilince diğer geometri/poz aynı, paylaşılan geometri dispose 0 |

İki ayrı uzak yaşam döngüsü güvenilirliği:
1. 170 model aboneliği artık mevcut kgWaitCancel üzerinden rig disposal tarafından iptal edilir. Loader'ın completion listesine önceden kopyalanmış callback de ret edilmiş bekleme token'ını kontrol eder. Eski durumda emekli rig'e 2 gecikmeli model takıldı, yeni 0; canlı replacement ve cached senkron yükleme her iki tarafta başarılı.
2. Sahneye ayrı eklenen şarj glow'u artık rig değiştirme/ayrılmada sahneden kaldırılır ve yalnız kendi malzemesini bırakır. 48 gerçek replacement 0→48 kaldırma, test sonunda kalan orphan mesh 50→0, malzeme dispose 0→50. Bölge veya 30 m root culling sonrası orphan glow görünmez; geri gelince aynı aktif görünüm. Paylaşılan geometri bir rig tarafından serbest bırakılmaz.

```sh
KM_THREE_R147=/path/to/vendor/three-r147/build/three.min.js KM_CHROMIUM=/.../chrome-headless-shell node tools/tests/p45_06_remote_rig.cjs
```

Gerçek GLB indirme, canlı parti, kullanıcı kaydı, fiziksel cihaz FPS veya gerçek grafik benchmark'ı yapılmadı. Sayılar source/runtime fixture çağrı ve nesne kimlikleridir.

Tam üretim kaynak derleme/syntax/verify: 882 modül, 409 bağlı ses, 11.077.031 karakter. Görsel kaynak gorsel744 10/10. Mevcut native iki bağlamlı C7: 2/5/12 kat grid/start/water/jar/exit/lord/door eşit; üç aynı koltukla geri dönüş, havuz/reaksiyon kayıt ve ödül guard'ları, `MATCHING_FAILURES []`. Birleşik Brorest+uzak rig korumalı assembly compact 10.216.121→9.153.814 karakter / 1507 özel varlık; native iPhone görünüm ve desktop sentetik doğrulanmış kapsam/karakter başlangıcı smoke geçti, sayfa hatası yok.

Ek tam oyun yerel GLB A/B (hesapsız, iki uzak rig): her iki sürümde gerçek Knight/Witch GLB hazır, 0/64/127/3 maskede gerçek görünür parça/üç silah/wh durumları birebir; 8 gerçek renderer karesinde GL hatası 0, sayfa/remote uyarısı 0. Charge renk, ölçek, vertex sayısı ve görünürlük aynı; uzak oyuncuyu bırakınca eski sahnede glow kalıyor, adayda ayrılıyor, ikinci gerçek GLB korunuyor. Bağımsız native başlangıçların poz/zamanı eşitlenmediğinden charge mutlak dünya konumu birebir çıkmadı ve bu ek ölçümde mutlak konum paritesi iddia edilmez. Yukarıdaki eş girdili native Three gerçek kaynak fixture'ında aktif dünya dönüşümü, geometri ve poz birebir doğrulanmıştır. Fiziksel cihaz/FPS iddiası yok.
