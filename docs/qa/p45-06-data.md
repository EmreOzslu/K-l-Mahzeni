# DOT P45-06 · 959 gelişim günlüğü
Taban 68351ef218465d3f5251c1ee5ff489553d7b07dc. Mevcut yerel gelişim günlüğü, eşya rollerine/hasara/kayda yeni alan eklemeden 3 ölçülmüş çalışma yükü ve 1 gerçek sahiplik pürüzü.

- Her güncel eşya için mods.filter().map().slice(0,20) yerine aynı sıradaki geçerli ilk 20 değer bir geçişle: 100 adet 5 kuşanımdan 500 filter + 500 map + 500 slice → 0 ara işlem. Seyrek/bozuk değerler, sayısal hassasiyet, 20 sınırı ve sıralama aynıdır.
- Geçerli son 30 kaydı veya yalnız son kaydı sondan bul: 100 değişmeyen callback, 30 dolu günlüğün 3.000 sıra okuması → 100. 500 seyrek/bozuk girişte son 30 listesi 499→45 mevcut sıra okuması. Public list yeni dizi, aynı satır referansları, eski kronolojik sıra ve yazma sınırı 30.
- Değişmeyen kimlik/kuşanım callback'inde atılacak yeni stat'ı hesaplama: 100 native statSnap → 0. Eski kural (stat-only değişiklik yeni giriş açmaz) aynı; gerçek seviye/kat/ağaç/kuşanım değişince o anki stat kaydedilir.
- Pürüz: aynı mikro görevden önce A→B karakter geçişi B'nin ilk kill/floor olayını eski ortak bekleme bayrağı yüzünden yutabiliyordu. Sahip başına ayrı kuyruk; eski A yazımı yok, yeni B için 0→1 doğru kayıt, aynı sahibi yinelenen olaylar tek kayıt. Başka kişiye ait gerçek sayaç/kayıt yok.

Gerçek 958 oturum/kayıt katmanı ve native statSnap kaynak fonksiyonu VM'de A/B: değişen ve değişmeyen raw JSON, eşya özellikleri ve yazma kuralları birebir; stat-only, seviye, kat, ağaç, kuşanım, seyrek ve bozuk son30 durumları; sahibi ayrı sentetik karakter. 6 alternatif sıra, 3000 değişmeyen kayıt çağrısı sıcak VM ham ms: eski [109.82,108.99,108.65,107.42,114.52,108.93], aday [50.12,50.05,49.53,50.19,83.87,147.14] (son iki aday geçişi yoğun paralel ortamda gürültülü; ham sonuçlar saklandı). Genel FPS veya cihaz garantisi değildir.

KM_DATA_BASE=<baseline checkout> node tools/tests/p45_06_data.cjs; gerçek üretilmiş oyunda Chromium için KM_DATA_NATIVE=1 KM_CHROMIUM=<path> KM_DATA_BASE=<baseline checkout> node tools/tests/p45_06_data.cjs.

Chrome for Testing 159.0.8154.112/SwiftShader tam oyunda sentetik karakter: 100 değişmeyen kayıt actual statSnap100→0, satır3000→100, ham toplam süre1.4→0.7 ms (tek yerel ölçüm). Ham günlük JSON ve gerçek oyuncu PERSIST snapshotı değişmeyen yol boyunca birebir; seviye değişiminde gerçek stat, ham günlük iki sürümde birebir. Native kayıt takibi kill microtask sahip değiştirme A0/B0→A0/B1, pageerror0. Mevcut build958.cjs A/B PASS atomik ekipman, cross-ring, rollback, sahip ayrımı, gerçek günlük ve güçlendirme hesabı.
