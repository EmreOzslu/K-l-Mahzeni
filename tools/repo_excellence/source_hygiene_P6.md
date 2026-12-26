# P6 · Gerçek kaynakta dar davranış eşli hijyen

P5 seçili ESLint correctness audit bulguları, P5 main a526271 üzerinde
tek tek ele alındı. Yalnız etkin scope claim bulunmayan beş kaynak.
src/js/cekirdek/10_main.js openNpc duplicate halen başka ajan kapsamı;
src/js/arayuz/11_pad.js eski kasıtlı devre dışı panel, ikisi değiştirilmedi.

- 12 overwritten literal property: ilk own-key insertion konumunda son
  literal değer tutuldu, sonraki tekrar çıkarıldı. Simgeler/regex,
  diller, perf state değerleri ve insertion order değişmedi. 75 ikon,
  171 dil anahtarı, 35 perf state, 5800 çeviri anahtarı: tam own-property
  descriptors, Reflect.ownKeys, JSON byte sırası exact; ikon regex source exact.
- Bir etkisiz local self-assignment, dogur() catch içerisinden kaldırıldı.
  7 sentetik slot senaryosunda tam okuma/yazma sırası, dönülen sayı ve
  kayıt bytes exact. Gerçek oyuncu veya canlı veri yazımı yok.
- Beş dosyada ESLint 13→0, Biome 12→0, fatal 0. Aynı kaynak SHA'ları
  source_hygiene_probe.cjs ile bağımsız tekrar üretildi: kanıt JSON birebir.
  Araç yalnız bilinen beş özgün SHA doğrulanırsa, yeni dış aday dizinine
  yazıyor; değişen kaynağa genel autofix uygulamıyor.
- ad1034, perf632, p45 icon data (2300 gerçek color/shape/silhouette
  vakası +2321 hash), pol48 256 byte-identical resolver, 65/65 kritik
  host suite geçti. Tarihî p45 baseline ilk sığ checkout'ta yoktu,
  exact GitHub blob aa0931e7a0d5d38e762dafe645cf8b9f08c77915
  kaynak SHA kontrolüyle ayrı temp'e alındı ve tekrar geçti.
- PR #104, exact tree 5d4622d39fbb4c2738d3428dcd9337ef005b5232,
  main 35c8a131cced420fc6e10984ba79270a8abe7e2a. Build verify ve
  Repo Excellence CI 52026365919/52026365861 yeşil. Yalnız 5 kaynak
  ve generated index (186 bayt net azalma). FPS kazancı iddiası yok.

Tekrar: a526271 exact kaynak checkout al; mevcut repo aracından
node tools/repo_excellence/source_hygiene_probe.cjs /path/to/base /tmp/new-candidate
çalıştır. source_hygiene_verified_a526271.json ile kanıtı karşılaştır.

#104 birleşmesi sonrası gerçek tüm seçili correctness audit yeniden:
1023 modül ESLint/Biome ayrıştırıldı, 8 data skip, fatal 0, Biome complete.
ESLint 2, Biome 2 bulgu kaldı: tek duplicate key (eşit değer; diğer
ajanın aktif claim kapsamı) ve tek unreachable (kasıtlı devre dışı blok).
Geniş autofix yok.
