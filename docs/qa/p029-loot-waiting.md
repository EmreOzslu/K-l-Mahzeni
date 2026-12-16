# P029 · Turuncu ve bronz ganimetin bekleme penceresi

**Mevcut kural:** Normal yeni efsanevi ve eşsiz ganimetler için kodda 7.200 ve 36.000 saniyelik *aktif oyun* eşikleri var. Uygun bir eşya gerçekten üretildiğinde sayaç sıfırlanıyor. Eşiğe varmak eşya garantisi değil; sonraki uygun kaynak hâlâ gerekli. Açıkça tanımlanmış tek seferlik ödüller bu hesaba karıştırılmadı. Altın, normal eşya, erken ilerleme ve mevcut eşikler değişmedi.

**Senaryo yoklaması, gerçek oyuncu ölçümü değil:** Fırsatlar, aktif oyun saatine göre bağımsız Poisson kaynakları olarak modellendi. Yavaş (2 patron, 10 elit, 60 normal/saat), orta (4/20/100) ve hızlı (8/40/160) koşular. Patron için %11 / %3 geçmiş denge hedefleri duyarlılık girdisi olarak kullanıldı; diğer örnek girdiler simülasyon dosyasında açık. Bunlar bugünkü ölçülmüş düşüş oranı ya da canlı olay sayıları değil.

| Aktif oyun senaryosu | Turuncu p50 / p90 | Bronz p50 / p90 |
|---|---:|---:|
| Yavaş | 3,53 / 7,09 saat | 17,13 / 33,69 saat |
| Orta | 2,79 / 4,62 saat | 13,61 / 21,99 saat |
| Hızlı | 2,40 / 3,34 saat | 11,83 / 16,07 saat |

Orta senaryoda tahmini kaynak payı turuncuda patron/elit/normal %50/%36/%14, bronzda %63/%31/%6. Çıkarım: 2/10 saat **taban** olarak iyi çalışabilir ama makul bir oynanış temposunda **medyan** zaten daha geç. Bu yüzden ölçmeden oranı tekrar kısmak yerine, özel testte aktif karşılaşma dakikalarını ve gerçek düşüş kaynağını ayırmak daha güvenli. Doğrudan hedefli/ilk zafer ödüllerini bu dağılıma katma.

Referans: [Last Epoch geliştiricisinin eşya kaynakları kılavuzu](https://support.lastepoch.com/hc/en-us/articles/46361868931995-What-are-Item-Factions); kaynakları ayrı anlamlandırma ilkesi. O oyundan oran, sistem veya eşya alınmadı.

Tekrar: `node tools/qa/loot-waiting-model.mjs` JSON senaryo çıktısını verir; `node tools/qa/loot-waiting-checks.mjs` eşik, p50/p90 ve kaynak toplamını doğrular. Oyun çalışırken bunlar çağrılmaz. Gerçek oyuncu süresini, canlı oranları ve oyun performansını kanıtlamaz.

Ayrı yerel oyun testi: yerleşik zaman sayacı Chromium'da hızlandırılan 36.000 aktif mantık vuruşuyla denendi. 200 boşta vuruş ilerletmedi; 7.199'da turuncu uygun değildi, 7.200'de uygundu; bronz eşik 36.000'de açıldı. Gerçek oyuncuların p50/p90 değeri değildir ve oyunun düşüş ekonomisini değiştirme gerekçesi olarak kullanılmamalıdır.
