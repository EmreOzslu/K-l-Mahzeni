# P45-07 · Ağ istemcisi ve parti çerçevesi

Taban: `a5c50aeddca8cf3f1e1c171bc726585519ccce93`. Sunucu, hesap, kayıt, hasar ve ödül yetkisi değişmedi.

Native Chromium gerçek DOM/UTF-8, sahte yerel RTC ve soket I/O ile ölçüm (`KM_CHROMIUM=… node tools/tests/p45_07_network.cjs`). 19 tam paket byte-eş, 120 parti HUD görüntüsünün tüm outerHTML çıktısı birebir (4 uzak oyuncu, 3 görünür sınır; sıralama, renk, HP, rank değişimi/silinmesi, ayrılıp dönüş ve panel yeniden yaratma).

Beş ölçülmüş optimizasyon:
1. Genel MQTT paket uzunluğu kodlama 8 pakette 16→8.
2. Yayın doğrudan tek çıktı tamponuna: 11 yayında 22→11 Uint8Array, konu/payload UTF-8 ve MQTT uzunluk sınırları birebir (uzunluk kazancı ayrıca sayılmadı).
3. Parti ana DOM çerçevesi HTML yazımı 108→4 (120 örnek).
4. Rank çözücü çağrısı 648→324.
5. Değişmeyen rank etiket HTML ekleme 284→12.

Dört bağımsız güvenilirlik düzeltmesi:
- Eski bağlantının kanal mesajı/açılış bildirimi yeni kanalın durumunu değiştiremez.
- ICE bekleyen eski teklif yeni bağlantı açıldığında gönderilmez; yalnız güncel teklif gider.
- Eski teklif başarısız olduğunda yeni bağlantı silinmez; eski cevap kanalı da güncel kanalı devralmaz.
- Eski misafir odası karşılama zamanlayıcısı yeni odaya eski hello veya ayrılma göndermez (17→0 yan etki).

Fiziksel cihaz FPS, gerçek broker/RTC ve canlı sunucu denenmedi. Ölçüler işlem sayacı olup FPS sonucu değildir.

## Regresyon

Gerçek rank tablosu ve remDp18 kullanılarak ikinci native A/B aynı sayıları verdi. Tam oyun `build.py --check` ve `--verify --check` geçti (882 modül, 409 bağlantılı ses). `v10_c7_party_web.py`: iki bağımsız tarayıcı bağlamında 2/5/12. kat, yerleşim, doğuş, su, küp, çıkış, kapı, lord ve aynı oturum yeri eş; konuk kayıt/ödül/HP korunuyor; MATCHING_FAILURES []. Online-sync 18/18. V11 MQTT 11 parser/bağlantı fixtürü, tarihî sığ klon nesnesi olmadığından yalnız parser bölümü doğru mevcut taban handshake'i ile yeniden çalıştırıldı; 1.4 MB UTF-8 ve sonraki frame eş.

Party-readiness VM testi mevcut tabanın üretilmiş HTML'inde de `ReferenceError: self is not defined` veriyor (tarayıcıya dönük hata kancası için VM globali eksik). Bu işte test kapısı değiştirilmedi, gerçek C7 kapısı geçti.

## Ek RTC sahipliği doğrulaması

Gerçek geç yüklenen `97_net10.js` p2pWire sarmalayıcısı native A/B'ye katıldı. Önceki P45-04'ten kalan eski pc kapanış koruması ve 4 sn bekleme/relay fallback her iki sürümde de geçti (yeniden sayılmadı). Yeni ayrı sorun: üyelikten çıkmış fakat geç 'connected' olayını taşıyan peer yanlış panel bildirimi üretiyordu; etkin üyelik/güncel pc kontrolüyle 1→0. Temel p2pWire tanımı da aynı sahiplik korumasıyla uyumlu; gerçek aktif bağlantının kapanış ve röle dönüşü değişmedi. Toplam ölçülen 5 performans + 5 güvenilirlik.
