# Kül Mahzeni — Gemini Görsel Malzeme Paketi (`gemini-assets`)

Bu dal (`gemini-assets`) yalnızca yeni görsel malzemeleri, [manifest.json](manifest.json) envanterini ve bu özeti içerir; **hiçbir kod dosyasına dokunulmamıştır**.

## Görsel Stil
- **Tema:** Kül, kor, paslı dövme demir ve dikenli gotik süslemeler; Diablo / Path of Exile çizgisinde el boyaması hissi veren karanlık fantastik sanat dili (kartun değil).
- **Renk Paleti:** Koyu obsidyen/kül zemin üstünde kor turuncusu (`#FF6C1C`), kan kırmızısı (`#E02A3E`), soğuk hayalet mavisi (`#4EA8FF`) ve eskitilmiş pirinç/demir tonları.
- **Nadirlik Çerçeve Kodları:**
  - `siradan` (Sıradan): Kül demiri / mat çelik (`#969088`)
  - `buyulu` (Büyülü): Soğuk safir mavisi (`#4EA8FF`)
  - `nadir` (Nadir): Kehribar / kor altını (`#F2BC3E`)
  - `efsanevi` (Efsanevi): Alevli kor turuncusu (`#FF6C1C`)
  - `benzersiz` (Benzersiz): Kan kırmızısı & koyu bronz (`#E02A3E`)

---

## Üretilenler (Toplam 97 PNG + `manifest.json`)

| Kategori | Klasör | Adet | Boyut & Biçim | Kaynak |
| :--- | :--- | ---: | :--- | :--- |
| **1. Eşya İkonları (13 eşya × 5 nadirlik)** | `assets/gemini/icons/items/` | 65 | `256×256` RGBA PNG (şeffaf dış arka plan) | 13 el boyaması eşya (`gemini-nano-banana-3`) + dikenli demir nadirlik çerçeveleri |
| **2. Tekrarlanan Dokular (8 çift: renk + normal)** | `assets/gemini/textures/` | 16 | `1024×1024` kesintisiz PNG (`_diffuse` + `_normal`) | 3 doku `gemini-nano-banana-3` (`zindan_tas_zemini`, `kemik_organik_duvar`, `toprak_yol`) + 5 kesintisiz PBR doku (`kaya_duvar`, `ahsap_tahta`, `pasli_demir`, `cimen`, `kasaba_kaldirimi`) |
| **3. Arayüz 9-Slice Parçaları** | `assets/gemini/ui/` | 6 | PNG RGBA (şeffaf dış/iç): panel `512×512` (slice `64px`), butonlar `384×128` (`36px`), sekmeler `256×96` (`24px`) | Simetrik koyu demir / dikenli UI üretimi |
| **4. Sınıf & Zorluk Amblemleri** | `assets/gemini/ui/emblems/` | 10 | `256×256` RGBA PNG (5 sınıf + 5 zorluk kademesi, şeffaf arka plan) | Dikenli demir madalyon mühürleri |

### Eşya İkonları Listesi (`icons/items/`)
`kilic`, `balta`, `topuz`, `yay`, `asa`, `kalkan`, `migfer`, `gogusluk`, `eldiven`, `cizme`, `kolye`, `yuzuk`, `iksir` — her biri `_siradan`, `_buyulu`, `_nadir`, `_efsanevi`, `_benzersiz` sürümleriyle eksiksiz.

---

## Eksik Kalanlar (Kota Yenilenince Üretilecek)

13 el boyaması eşya görseli üretildikten sonra görsel üretim modeli (`gemini-nano-banana-3`) yaklaşık **5 saatlik kota sınırına** ulaştı. Tutarlı el boyaması karanlık fantastik kaliteyi bozmamak için aşağıdaki illüstrasyon gerektiren setler kaba prosedürel çizimlerle geçiştirilmedi ve bir sonraki üretim turuna bırakıldı:

1. **Yetenek İkonları (`assets/gemini/icons/skills/`):** Şövalye, Kül Rahibesi, Zincir Bekçisi, Ayna Dansçısı ve Okçu için sınıf başına 15 ikon (toplam 75 adet `256×256` şeffaf PNG).
2. **Karakter Konsept Sayfaları (`assets/gemini/concepts/classes/`):** 5 sınıf için doğal duruşta (T-poz olmayan) önden / yandan / arkadan Blender referans sayfaları (5 adet).
3. **NPC Konseptleri (`assets/gemini/concepts/npcs/`):** Demirci, Tüccar, Rahip ve Kasaba Muhafızı konsept çizimleri (4 adet).
4. **Yükleme Ekranı ve Ana Menü Arka Planları (`assets/gemini/backgrounds/`):** 3 adet `1920×1080` karanlık fantastik arka plan.

Kota açıldığında aynı `gemini-assets` dalında eksik klasörler doldurulup `manifest.json` otomatik güncellenebilir.
