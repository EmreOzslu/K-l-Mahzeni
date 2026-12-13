# Kül Mahzeni · Atölyeler
- `index.html`: mevcut Varlık Atölyesi. `python3 tools/build.py` ile üretilir; elle düzenlenmez.
- `referans.html`: bağımsız Referans Atölyesi. Başlık, kategori, mevcut ve istenen durum; iki kare, numaralı işaretler ve yön okları; yerel video karesi; indirilebilir veya paylaşılabilir görsel, içe/dışa aktarılabilir taslak.
- Referanslar tarayıcıda kalır. Bir taslak veya görsel paylaşmadan hiçbir şey yüklenmez. İçe aktarma sadece bu atölyenin `.json` taslağını kabul eder.

- `poz.html`: sekiz gerçek oyun modelini ve hareket bankasını görüntüleyen 3B prova; kamera, zaman çizgisi, eklem ayarı ve kalça yüksekliği, önce/sonra paylaşımı veya Referans Atölyesi’ne aktarım. Oynanışa/kayıt dosyasına dokunmaz. Yerel GLTFLoader, mevcut Three r147 ile aynı sürümdür (lisans: `vendor/three-r147/LICENSE`).

- `hareket-ortak.js`: 30 özgün sınıf kaydını koruyan 35 ortak prova koreografisi. 6 kategoride 65 seçim; her sınıf kendi hareket izlerini ve hafif tempo farkını korur. Yeni klipler elde yazılmış vücut vurguları ve sınıfa özgü temel kliplerden üretilir; mocap kaydı değildir ve oynanışta çalışmaz.

- Eski yapay çömelme provası, ayak anatomisi bozulduğu için kaldırıldı. Yeni çömelme oyuna eklenmeden önce gerçek kayıt ve oyun iskeleti ayrı ayrı denetlenir.
