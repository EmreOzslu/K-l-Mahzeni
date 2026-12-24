# P45-06 · Brorest uzak oyuncu görünümü ve paket yolu

Taban `68351ef218465d3f5251c1ee5ff489553d7b07dc`. Özel beta istemcisi; P45-03'teki tekil partyHas dizi optimizasyonu ve roster/erken gönderim optimizasyonları korunur. Sunucu, hesap/kayıt/erişim, parti yetkisi veya görsel tasarım değişmez. Native Chromium, gerçek Brorest istemcisi ve gerçek temel `netPS` alıcısı; yerel sentetik WebSocket, DOM ve rig fixture.

| Yeni ölçülmüş müdahale | Önce → sonra | Doğrulama |
|---|---:|---|
| Paint ve yerel FX tick geçici liste dizileri yerine güvenli anahtar dolaşımı | 120 tick: Object.values 240→0, avatar Object.keys 120→0 | 18 aday, 3 parti üyesi, aynı roster/FX 120 çağrı |
| Paint başına tek Brorest kimlik indeksi; anlık zaman/rig doğrulaması, çift kimlik fallback | BrorestId okuma 7200→1200 | Aynı silme/koruma sonucu; çift ID, 1999/2000 ms sınırı, roster değişimi birebir; temizlenen scratch referans tutmaz |
| Aynı duplicate-hide durumunda gereksiz rig ve DOM display yazımını önleme | görünürlük yazımı 120→1 ve native CSS setter 120→1 | Önce/sonra final aynı; fixture gerçek DOM'a forward eder |
| Yeni avatar cap ölçümünde ilk yakınlık mesafesinin tekrar kullanılması | 2 cap girişinde Math.hypot 40→38 | Aynı en uzak avatar çıkar, uzak aday reddedilir, cap 18 |
| Sıradan town-dışı paket imzası zaten JSON wire, ikinci stringify yok | 12 native socket gönderimi: JSON.stringify 24→12 | Tam byte-exact instance/menu wire; town hareket damgası eski yol; sıra dışı stateful toJSON fallback birebir |

İki ayrı sağlamlık düzeltmesi:
1. Temel alıcının reddettiği geri/eşit sıra numaralı (ve yerel oyuncu) pose, artık son doğrulanmış Brorest görüntü kimliğini değiştirmez. Kabul edilen yeni sıra, eski oturumu sıfırlama ve damgasız istemci birebir. Bu kimlik yalnız görüntü tekrarı bastırmak içindir; yeni yetki veya kimlik doğrulama iddiası değildir.
2. Sahne root'u henüz mevcut değilse duplicate-hide döngüsü hata atıp sonraki geçerli oyuncuyu işlemeyi bırakmaz. Eski fixture hata + sonraki etiket açık; yeni hata yok, sonraki etiket görünmez. Eksik avatar yeniden oluşturulmaz.

```sh
KM_CHROMIUM=/.../chrome-headless-shell node tools/tests/p45_06_brorest.cjs
```

Sayaçlar gerçek JS çağrı/atanan özellik olayları, GC/cihaz FPS ölçümü değil. Gerçek socket/hesap/oyuncu verisi kullanılmadı.

Boş ve tek-avatar yolunda gereksiz indeks kurulmaz: 30 tick'te BrorestId okuma boş 180→180, tek 270→270; görünüm aynı. İsteğe bağlı sayaçsız gerçek Chromium A/B mini paint+FX fixture (`P45_BENCH=1`): 10.000 ısınma, 12 ters sıra ×20.000 işlem, medyan ms boş 8,05→6,00; tek avatar/tek peer 16,25→14,10; küçük 3/1 23,10→18,90; normal 8/2 44,95→27,05; tam 18/3 99,55→40,05. Fiziksel çizim/FPS yok, testin hızlandırılmış senkron kaynak yürütmesi.

Önceki native P45-03 web ve hareket wire, Brorest 15, compact, recovery, pol45 oturum/loader kapıları tekrar geçti. `social-ui-checks.mjs` base ve adayın ikisinde de eski fake Node'da eksik `getAttribute` nedeniyle başlatılamıyordu; fixture'a gerçek DOM davranışı (eksik attribute null) eklendi, mevcut tüm kontrol geçti. Bu fixture onarımı optimizasyon sayısına dahil değildir.

Son ayrı korumalı paket assembly: compact 10.213.937→9.152.383 JS karakter, 1507 korumalı varlık. Native iPhone görünüm + desktop giriş smoke ikisi de doğrulanmış kullanıcı kapsamı, karakter açma arayüzü, 16 kanonik GET, 0 yazma ve 0 sayfa hatası; sadece sentetik kullanıcı, yayın veya gerçek hesap yok.
