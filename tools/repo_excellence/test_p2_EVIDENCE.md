# R200 E/H ikinci paket — şema ve motor uyumluluğu

Kaynak: `148760e`. Oyun ve Worker çalışma kodu, üretim verisi ve yayın ayarları değişmedi.

## E85/E86/E88: gerçek yerel tarayıcı matrisi

Playwright Firefox 153.0 ve WebKit 26.5 ikilileri geçici ortama indirildi.
Her profil önce bağımsız boş canvas'ta WebGL/WebGL2 denetiminden geçer. Oyun
WebGL gereksinimi yüzünden kapalıysa ve canvas doğrulaması da yoksa sonuç
`blocked` olur, başarılı oyun testi sayılmaz. Çalışan motorda 8 farklı sınıf
kartına tıklama/dokunma, 2 etkin ve 6 kilitli sınıf, JS hatasız yerel UI sınanır.

| Motor | Masaüstü | Telefon yatay | Telefon dikey | iPad boyutu |
|---|---|---|---|---|
| WebKit 26.5 WPE headless | PASS | PASS | PASS | PASS |
| Firefox 153.0 headless | BLOCKED | BLOCKED | BLOCKED | BLOCKED |

WebKit'te WebGL ve WebGL2 her profilde mevcut, 8 kart ve sınıf kilitleri doğru;
varlık istekleri yerel UI deneyi için sırasıyla 403/336/345/336 kez kesildi.
Firefox'ta bağımsız WebGL ve WebGL2 her profilde yok; oyunun güvenli "WebGL
required" devre dışı düğmesi doğru çalıştı. Firefox yazılım WebGL tercihi de
sonucu değiştirmedi; geçici dummy X sunucusu socket açamadı. Bu, Firefox
oynanış uyumluluğu onayı değildir. Fiziksel iPad, Safari ve APK testi değildir.
Chromium ilk pakette 4/4; bu paketteki ek probe sonrası tekrar kanıtı ayrıca.

```sh
# Yalnız test makinesinin yerel Playwright kurulumu; gerçek cihaz değil.
python3 -m playwright install firefox webkit
python3 tools/repo_excellence/test_browser_matrix.py --engine webkit
python3 tools/repo_excellence/test_browser_matrix.py --engine firefox
```

WPE headless, GTK tabanlı headed motorun eksik kütüphane uyarısına rağmen
çalıştı. Bu provada `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` ve
`LIBGL_ALWAYS_SOFTWARE=1` yerel test ortamı değişkenleriydi;
varsayılan oyuna veya CI'ye eklenmez. Matris hem failure hem blocked için
sıfırdan farklı çıkış verir.

## H142/H155: Ajv doğrulama pilotu

`save_api_contracts.schema.json` Draft-07 şemaları, gerçek Worker zarf/GET/ACK
ve C5 pazar/haftalık HTTP istekleri için bağımsız test oracle'ıdır. Ajv 8.17.1
ve dört geçişli bağımlılığı `schema-dev/package-lock.json` içinde sabit; oyun
bağımlılığı veya canlı yetkilendirme değildir.

```sh
d="$(mktemp -d)"
trap 'rm -rf "$d"' EXIT
cp tools/repo_excellence/schema-dev/package.json tools/repo_excellence/schema-dev/package-lock.json "$d/"
npm ci --prefix "$d" --ignore-scripts --no-audit --no-fund
KM_SCHEMA_DEPS="$d" node --test tools/repo_excellence/save_api_contracts.test.mjs
```

Taze `npm ci` ile tekrar: 3/3 test, gerçek Worker/router üzerinde 810 benzersiz
JSON zarfı; 62 geçerli zarf sentetik SQL kapısına erişti, 748 ret SQL'e hiç
ulaşmadı. Haftalık skorun 13 yanlış formül sonucu da reddedildi.

| Zarf | Vaka | Geçerli | Reddedilen |
|---|---:|---:|---:|
| Kayıt | 190 | 38 | 152 |
| Pazar | 317 | 15 | 302 |
| Haftalık rezervasyon | 81 | 5 | 76 |
| Haftalık bitiş | 222 | 4 | 218 |

Ayrıca gerçek belleki SQLite ve Worker ile GET/PUT revizyonu, ACK, hata ve
tombstone yanıtları Ajv'den geçti. Eski kayıt zarfının ek uyumluluk alanları
bilerek korunur. Şema, karakter/eşya doğrulamasının ve sunucu yetkisinin
yerine geçmez. Diğer P2P mesajları (MQTT, RTC) bu pilotta kapsanmaz; gerçek
sunucu, veri değişikliği veya yük testi yoktur.

Madde ilerlemesi: E85 Firefox engelinin teşhisi ve WebKit 4/4, E86 dört
WebKit viewport, E88 gerçek WebKit sınıf kilitleri, H142 Ajv sabitlenmiş ve
gerçek HTTP Worker ile eşlenmiş, H155 748 hatalı zarf SQL'den önce reddedildi.
Tam cihaz matrisi, tüm ağ protokolü ve doğal oynanış halen ayrı kanıt ister.
