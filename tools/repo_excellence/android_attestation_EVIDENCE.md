# P5 · Gerçek APK/AAB yayın doğrulaması

27 Aralık 2026: halka açık apk-latest tag
9cda3c3f65ec9a36bb41cbc8499cf17237c90e65, Android workflow 52022391730
başarılı. Public release metadata iki bağımsız alınışta aynı asset ID,
boyut ve SHA-256. Uzak tag de indirme öncesi ve sonrası aynı.
Canlı web version.json 4b5c78fe9ffe306b6a71cd92373797b991c50f56.
Bu iki commit arasında index, assets, Android ve iki balance kaynak
dosyası birebir aynı; web commit'in doküman/araç farkları APK'yı eskiltmez.

- KulMahzeni.apk: 192.417.915 bayt, ID 949110311, SHA-256
  6ece039aed7b05b805d1623918a638b9cded3f011aa3d961477c9738f43f2a7b.
- KulMahzeni.aab: 157.258.251 bayt, ID 949112912, SHA-256
  3bf06389b6de3b48fbb861506cf442e7904464c7702689ee80c3ae7a70fe45d6.
- İndirilen **her iki gerçek paket** GitHub digest ve boyut ile eşleşti.
  Kaynakta Android'in gerçek denge.mjs yamalı index'i üretildi ve mevcut
  android_apk_assets.verify ile **1710/1710 oyun dosyası** APK ve AAB içinde
  byte-for-byte eşleşti. Paket kurma/çalıştırma yok. Android native binary'nin kaynakla tam derleme eşliği ve cihaz oyunu ayrı; fiziksel FPS sayılmaz.
- android_attestation.py yalnız yerel public metadata ve dosyaları okur.
  Tag SHA'yı tam ister, runtime çalışma ağacı kirliyse veya tag ile
  kaynak değiştiyse durur; yanlış digest, draft, eksik/duplicate asset
  reddedilir. Dört fixture grubu başarılı. API imza anahtarına, gizli
  draft'a, canlı kullanıcı kayıtlarına erişim yok.

Tekrar: public apk-latest release JSON ve iki APK/AAB dosyasını ayrı
temp dizine indir, önce/sonra tag ve asset ID/digest'i kontrol et.
`python3 tools/repo_excellence/android_attestation.py --tag-sha TAM_SHA --release-json /tmp/release.json --apk /tmp/KulMahzeni.apk --aab /tmp/KulMahzeni.aab`

## Dijital imza (gerçek paketler)
Google Maven resmi apksig 8.7.3 JAR (URL: https://dl.google.com/dl/android/maven2/com/android/tools/build/apksig/8.7.3/apksig-8.7.3.jar), yayın SHA-1 f005788487574c7d6ba23dea63bf8cb3a4f164a6 doğrulandı; SHA-256 c070ed1394629d74641aa0906f60b2ffa1ee77e6366a1f93437f59717b1aeb89 sabitlendi. JDK 21 gerçek APK verifier: v2 signature geçerli, 0 uyarı. AAB JarFile doğrulaması: 2.044 non-signature entry imzalı, 0 imzasız, APK ve AAB aynı sertifika SHA-256 7ad506d4605cac98ed1b29e38e0b38d9db3dca2bb2f98672f164972a92315654. Her iki paketin ayrı kopyasındaki yalnız bir sıkıştırılmış index baytı değiştirilince verifier 1 çıkış koduyla reddetti; APK imza, AAB SHA-256 digest hatası. İmza anahtarı veya parola dosyası okunmadı.

İsteğe bağlı imza doğrulaması için yukarıdaki attestation komutuna --apksig-jar /tam/yol/apksig-8.7.3.jar ekle. Yanlış JAR SHA'sı çalıştırılmadan reddedilir. Aynı sertifika, yayın içeriğinin bütünlüğünü ispatlar; fiziksel kurulum, performans veya üçüncü-taraf güven zinciri iddiası değildir.

Sonraki yayın sürekliliğini doğrulamak için --expected-certificate
7ad506d4605cac98ed1b29e38e0b38d9db3dca2bb2f98672f164972a92315654
verilebilir. Aynı gerçek paketlerde doğru fingerprint kabul edildi,
64 sıfırlı farklı fingerprint reddedildi.
