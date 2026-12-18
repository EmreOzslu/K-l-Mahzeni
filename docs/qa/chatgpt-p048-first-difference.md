# P048 · Oyun davranışı eşik denetimi

**Durum: kısmi; tam sürüm eşitliği için yeterli değil.** Esas aday P045 korumalı web,
SHA-256 `e84dacfb29fc52c7382ed5f5983edb878de78512fbe8cfc1e7361d04f3178678`.
Tarayıcı makinesi fiziksel cihaz sayılmaz. Gerçek oyuncu hesabı, canlı veri veya
GitHub yazması yapılmadı.

- P044→P045 derlemesinde tek +37/−0 satırlık kumanda bağlanma/boşalma eklemesi var.
  Tam tanım bölümlerinin ilk-fark denetimi: 10 hasar, kaynak, sefer ve kapı işlevi
  aynı. Yapay farkta denetim kırılıyor. Bu, oyuncu senaryolarının tamamı için
  çalışma zamanı eşitliği değil.
- P010: Önceki yerel Chromium testinde iki sınıf × üç tohum: başlangıç kaynak
  döngüsü ve seviye 15'te aynı karakterin nadir silahıyla hesaplanan ilk beceri
  paketinin başlangıç silahından güçlü olduğu ölçüldü. Tüm Lv15 yapıları,
  kesintisiz Mahzen 1→5 rotası, doğal düşen teçhizat veya kademe dengesi değil.
- P027: Eski iki log Mahzen 3'te Şövalye için eşit ızgara/ganimet gösteriyor;
  ayrı koşul loglarında aynı ilk-fark yaklaşımı üç ganimet farkı ve bir hasar
  farkı da buldu. Test sürümleri ve yapay rastgele çağrılar ayrışıyor. Bu
  nedenle “aynı tohum, bütün hasar/ganimet daima eşit” denemez.
- P018: Ayrık arena örneğinde oyuncu/düşman/totem sınırı, geç doğan varlık,
  parti bayrağı ve çıkış/ganimet üretmeyen toparlama. P022: iki sınıf, üç Mahzen 2
  tohumu ve isteğe bağlı yan oda. Ayrı testler ilk beş kat zincirinin yerini tutmaz.
- P036/38: iki izole Chromium, sahte API ve kopma süresi; asıl sunucu
  yükü veya gerçek hesap testi değil. P040/41: iki yerel Chromium ve gecikme,
  tekrar ve paket kaybı yapay koşulları; oylama ve uzaktaki animasyon hakkında
  kanıt, ortak savaşta yetkili hasar/ganimet/kayıt bütünlüğü hakkında değil.

Kalan kabul matrisi: iki sınıf, doğal başlangıç + örnek Lv15 eşya dizilimi,
en az üç sabit tohumla doğal 1→5 geçişi; adım sırasındaki ilk sayısal/olay
farkını göster. Ölçümler: gerçek çarpma/hasar, can/mana/öfke/cooldown,
sandık/ödül/anahtar ve kapı/portal geçiş nedenleri. Parti için aynı host/guest
oturumu, yeniden bağlanma ve kapı sınırında ayrışma, ödülün tek onayı, oturum
sona erince kişisel kaydın bağımsız kalması. Gerçek Android FPS ve gerçek üretim
gecikmesi bu raporun dışında.

Son okuma: bu iki tam derlemede P027'nin `ashFloorIdentity027` veya başka
`ash*027` çalışma işareti yok. Bu yüzden eski deneyin başarısı yalnız o aday
dosyaya ait. P045'ten doğrudan alınan P041 işlevlerini kullanan Node VM
paket denemesi her iki yönde geçti; 120 ms yapay aktarımda farklı sıraya,
tekrara ve düşen pakete karşı animasyon ayrımı korundu.

### Yeni P044→P045 yerel replay sonucu

Gerçek oyun işlevleriyle, kontrollü başlangıç ekipmanlı Lv15 Şövalye, Kademe
1, Mahzen 1, seed 605197. Dünya ızgarası SHA `eed887199b1e44b59e6827aa834f0e9430e81273bfd6e2445df3c6f9bd0c9fbd`,
başlangıç kapısı/portal/anahtar ve kabul edilen temel saldırı kaynak kaydı eşit.
**İlk fark: etkileşim olayları 13 / 11.** Çekirdek 9 nesne aynı; sonrasında
ocak konumu ve isteğe bağlı etkinlikler farklı. Ardından sekiz test vuruşu
`[31,20,24,27,26,27,27,31]` / `[30,21,25,25,28,28,30,46]`; ganimet
örneklerinde 8 / 4 kayıt. İlk-fark durduğu için kalan eşlenik kat/sınıflar
geçmiş sayılmaz, yalnız P044'teki iki sınıf × üç referans örneği üretildi.
Tam log `serial.log`.

Kaynakta harita üretimi `seeded` altında; fakat ocak için `randIn`, Kader
Zarı için `chance`, ve 1200 ms gecikmeli `evSpawn7` için `chance/pick`
bu kapsama girmiyor. Harita tohumu tek başına yan etkinlik, hasar ve ganimet
karşılaştırmasını sabitlemiyor. Fark kumanda yamasına atfedilmedi ve sürüm
geçişine geçer onayı sayılmamalı.
