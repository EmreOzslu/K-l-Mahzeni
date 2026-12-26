# P4 · Tam yerel web paket provası

Üretim Worker'ına, gerçek hesaba, D1'e veya APK yayın hattına bağlanmaz. Kaynak repo ve aktif workflow değişmez; araç geçici Git worktree'leri ve paket dizinleri kurup temizler. Önceki commit referansı yerelde bulunmalıdır.

```sh
python3 tools/repo_excellence/test_staged_release.py
python3 tools/repo_excellence/staged_release.py \
  --sha TAM_GUNCEL_SHA --previous TAM_ONCEKI_SHA --preflight --repro \
  --out /tmp/staged-release-report.json
```

- Gerçek demo packager ve beta assembler kullanılır. Var olan assembler'ın esbuild@0.25.0 adımı önce tam sürümle doğrulanır. Sıkıştırma atlandıysa genel sonuç kırmızıdır; okunabilir paket için alınan diğer kanıtlar korunur.
- Demo ve beta ayrı tam **statik web varlık paketleri**: kaynak izin listeleri, yalnız üreticinin beklenen ilaveleri, kopyalanan dosyaların SHA-256 eşliği, beta ayrık JS/CSS adlarının içerik hash'i, HTML sürüm işareti, version.json ve bütün dosya/dizin manifesti karşılaştırılır. Açık demo içindeki korumalı ses/model/editör/oturum yolları, beklenmeyen/gizli dosyalar veya symlink kırmızıdır.
- Yeni paket farklı temiz worktree'de yeniden üretilir; iki manifest birebir eşitse tekrarlanabilirlik geçer. Önceki SHA verilirse gerçek eski ve yeni tam paketler üzerinde önceki → yeni → önceki **geçici yerel sürüm işaretçisi** provası yapılır.
- Worker probe, gerçek paket dizinlerini yalnız yerel dosya okuyucu ASSETS ile kullanır. Anonim giriş, oturum zorunlu varlıklar, onaylı sentetik kullanıcı, yanlış/süresi geçmiş/iptal edilmiş oturum, halka açık demo ve korumalı beta ayrımı, gerçek paket byte ve cache başlıkları kontrol edilir. DB yalnız sentetik okuma yapar; ağ engellenir. Üretim hesap/kimlik bilgisi veya gerçek DB erişilmez.
- Alt işlemlere canlı token/UID/secret aktarılmaz; npm yalnız açık, doğrulanmış paket sürümünü almak için mevcut kimliksiz altyapı proxy'sini kullanabilir. Kullanıcı/parola içeren proxy URL'si reddedilir.
- Bu araç **Cloudflare Worker bundle build/deploy, canary yönlendirmesi, gerçek canlı rollback veya veritabanı restorasyonu kanıtı değildir**. APK üretmez. Bu provayı canlı yayın onayı olarak kullanma.

## Ölçüm

Taban: `a470a4e`; önceki: `814eb6b`. Sekiz yeni fixture başarılı. İlk aynı-SHA koşuda mevcut beta saves, Firebase, scope, split-page, version, package-preflight ve critical-regression kapıları 7/7 başarılı; yalnız esbuild ağ erişimi kapandığı için genel koşu kırmızıydı. İzole proxy ve exact tool prewarm ile sorun giderildi; ikinci tam koşu:

| Paket | Dosya | Bayt | Kaynakla byte eşliği |
| --- | ---: | ---: | ---: |
| Açık demo | 1.017 | 113.814.169 | 1.014 |
| Korumalı beta | 1.740 | 196.791.219 | 1.734 + 4 hash doğrulanmış split |

Mevcut ve önceki SHA'da bu sayılar aynı. Güncel iki bağımsız tüm paket manifesti birebir eşit. Her iki tam paket için yerel rollback provası başarılı. Güncel, tekrar ve önceki olmak üzere üç gerçek paket Worker probe koşusu: her biri 46 vaka, 24 varlık okuması, 12 sentetik DB okuması; sıfır DB yazımı ve sıfır dış ağ çağrısı. Güncel kaynak checkout'ındaki izlenen dosyalar değişmedi.

Diğer cihazlar/gerçek servisler, canlı Worker/D1 rollback ve APK doğrulanmadı. Kanıt JSON'larını yerelde sakla; ham paket veya kullanıcı/ortam bilgilerini GitHub'a yükleme.

### Tarayıcıdan ek yerel prova

Tam güncel açık demo paketinin salt-okur kopyası localhost'ta, gerçek headless Chromium/SwiftShader ile açıldı. 61,351 sn: HTTP 200, Yeni Oyun düğmesi görünür, canvas var, gerçek düğme tıklamasıyla karakter oluşturma ismi ve başlat düğmesi görünür hale geldi (sentetik isim girildi, oyun başlatılmadı). Sıfır sayfa hatası, konsol hatası, yerel HTTP/istek hatası ve dış sayfa isteği. İlk sistem Chromium wrapper başlatılamadı; kullanılabilir ayrı headless shell ile yeniden koşturulan prova başarılı. Oynanış, gerçek cihaz FPS, servis çalışanı ve bulut kayıt yok.

Tekrar koşmak için izole, temiz checkout'ta aynı gerçek demo packager ile yeni çıkış dizini oluşturup aşağıdaki araçla **yalnız loopback** üstünde aç:

```sh
python3 tools/repo_excellence/staged_browser_smoke.py \
  --demo /tmp/yerel-demo --sha TAM_COMMIT_SHA \
  --chromium /tam/yol/chrome-headless-shell --character
```

Playwright ve çalışır Chromium gerekir; dış sayfa istekleri route ile engellenir, servis çalışanı kapalıdır. Sistem Chrome wrapper'ının varlığı tarayıcının gerçekten açılabileceğini kanıtlamaz. Bu ek prova, üretim URL'si ve gerçek oyuncu oturumu doğrulaması değildir.
