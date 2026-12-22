# AshEngine · Ashbelow geliştirme araçları

Depo kökünde `python3 -m http.server 8080 --bind 127.0.0.1` çalıştırıp [AshEngine’i aç](http://127.0.0.1:8080/editor/ashengine.html). Sunucu açık kalmalı. Varlık Atölyesi içindeki **AshEngine** bağlantısı da aynı ekrana gider. Bu özel geliştirme aracı demo ve beta paketine dahil değildir.

![AshEngine geçiş stüdyosunda Kül Şövalyesi](../docs/ashengine/knight.png)

[Fırtına Cadısı ile prova](../docs/ashengine/witch.png) · [Telefon görünümü](../docs/ashengine/mobile.png)

### İlk geçişi hazırla

1. Kül Şövalyesi veya Fırtına Cadısı seç. **Koş → Vur** ile başla. A hareketin kaynağı, B hedefidir.
2. **Geçişe git** ile birleşme karesine gel. **+1** ve **−1** ile ilerle. **Keskin geçiş** düğmesi aynı karede yumuşatmayı kapatıp açar.
3. A klibinden çıkış yüzdesini, süreyi ve eğriyi değiştir. B klibinin süresi geçişin üst sınırıdır. Kamera için sahneyi sürükle. Hız seçicisinde ¼× ile hareketi yavaşlat.
4. **Poz** aracına geçince seçtiğin karakter ve B klibi taşınır. Diğer atölyelerde düzenlemelerini sayfa değiştirmeden önce kaydet. Telefonda araç menüsü sol üsttedir.
5. Bu tarayıcı son ayarı saklar. **JSON indir** ve **İçe aktar** yalnız geçiş tarifini taşır. Mevcut atölyelerin proje biçimleri korunur.

### Oyun bağlantısı

`src/js/x/585_ashengine.js` içinde iki ortam aynı eklem seçimi, eğri ve kuaterniyon karışımını kullanır. Stüdyoda iki kayıt karşılaştırılır. Oyunda başlangıç pozu son görüntülenen kareden alınır ve canlı hareket hedeflenir. Süre durumdan hesaplanır. Oyun, vuruşun temas anına kadar hedef poza ulaşır. Ayaklar, yer değiştirme ve oyun saati mevcut sistemde kalır. Tüm gövde seçeneği prova içindir.

Düşük kalite, azaltılmış hareket, özel hareketler ve geçersiz pozlar için geçiş katmanı devre dışı kalır. Prova ayarları oyunculara veya oyun kayıtlarına yazılmaz. Geliştirici karşılaştırması için `SET.ash585=false` kullanılabilir.

### Atölyeler

- `index.html`: mevcut Varlık Atölyesi. `python3 tools/build.py` ile üretilir; elle düzenlenmez.
- `referans.html`: bağımsız Referans Atölyesi. Başlık, kategori, mevcut ve istenen durum; iki kare, numaralı işaretler ve yön okları; yerel video karesi; indirilebilir veya paylaşılabilir görsel, içe/dışa aktarılabilir taslak.
- Referanslar tarayıcıda kalır. Bir taslak veya görsel paylaşmadan hiçbir şey yüklenmez. İçe aktarma sadece bu atölyenin `.json` taslağını kabul eder.

- `poz.html`: sekiz gerçek oyun modelini ve hareket bankasını görüntüleyen 3B prova; kamera, zaman çizgisi, eklem ayarı ve kalça yüksekliği, önce/sonra paylaşımı veya Referans Atölyesi’ne aktarım. Oynanışa/kayıt dosyasına dokunmaz. Yerel GLTFLoader, mevcut Three r147 ile aynı sürümdür (lisans: `vendor/three-r147/LICENSE`).

- `hareket-ortak.js`: 30 özgün sınıf kaydını koruyan 35 ortak prova koreografisi. 6 kategoride 65 seçim; her sınıf kendi hareket izlerini ve hafif tempo farkını korur. Yeni klipler elde yazılmış vücut vurguları ve sınıfa özgü temel kliplerden üretilir; mocap kaydı değildir ve oynanışta çalışmaz.

- Eski yapay çömelme provası, ayak anatomisi bozulduğu için kaldırıldı. Yeni çömelme oyuna eklenmeden önce gerçek kayıt ve oyun iskeleti ayrı ayrı denetlenir.

- `mocap.html`: 213 gerçek ACCAD BVH kaydından yeniden örneklenmiş kaynak iskeleti; yalnız seçili küçük veri paketi yüklenir. Ham dosyalar web sürümüne dahil değildir. Üretim: `python tools/editor_mocap347.py /yol/kul-mahzeni-213-gercek-mocap.zip`.
- `mocap-retarget347.js`: Female1_A07_Crouch kaydının Avcı modeline uyarlanmış 1,87 saniyelik iniş/bekleme provası. Yalnız Poz Atölyesi kullanır. Kaynak: Open Motion Project, ACCAD / The Ohio State University, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Önizleme uyarlandı, ham kayıt değiştirilmedi.

- `poz.html?prova=dovus`: sekiz sınıf başına üç öneri. Aynı temel klip ve zaman çizelgesi üzerinden üst gövde karşılaştırılır; ayak, kalça ve oynanış değişmez. `npc-prova.html`: Vardek’in önceki oyun pozu, doğrulanmış uyarlaması ve ham ACCAD kareleri.

## Hareket Atölyesi
- `animasyon.html`: oyun motorunu veya kayıt slotunu açmadan Şövalye/Cadı modellerine klip ve eklem bazında anahtar yaz, iki karakteri aynı karede incele. Rakip farklı bir oyun karakteriyle temsil edilen prova mankenidir; mesafe, temas, tepki, itiş ve darbe duraklaması oynanış hasarını değiştirmez.
- Yerel çalışma: depo kökünden bir HTTP sunucusu aç, `/editor/animasyon.html` adresine git. Beta yayını: mevcut sahip oturumuyla, beta girişindeki **Hareket Atölyesi’ni aç** bağlantısı; açık demo ve testçi rolleri dışarıda.
- Proje JSON’u yeniden düzenlenebilir. Dışarı alınan klip JSON’u iki iskelet için örneklenmiş yerel konum ve quaternion izleri ile ayrı temas notları içerir. PNG kare paylaşmak içindir. Bunlar otomatik oyun yaması değildir.
- Doğrulama: `KM_CHROMIUM=/path/to/chromium python tools/tests/motion_studio.py` ve `node ops/cloudflare/account/firebase-checks.mjs`.
