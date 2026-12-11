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

## Üretilenler (Toplam 154 PNG + `manifest.json`)

| Kategori | Klasör | Adet | Boyut & Biçim | Durum |
| :--- | :--- | ---: | :--- | :--- |
| **1. Eşya İkonları (13 eşya × 5 nadirlik)** | `assets/gemini/icons/items/` | 65 | `256×256` RGBA PNG (şeffaf dış arka plan) | Tamamlandı |
| **2. Yetenek İkonları (3/5 sınıf × 15)** | `assets/gemini/icons/skills/` | 45 | `256×256` RGBA PNG (sınıf temalı dikenli çerçeve, şeffaf dış kenar) | `sovalye`, `kul_rahibesi`, `zincir_bekcisi` tamamlandı |
| **3. Tekrarlanan Dokular (8 çift: renk + normal)** | `assets/gemini/textures/` | 16 | `1024×1024` kesintisiz PNG (`_diffuse` + `_normal`) | Tamamlandı |
| **4. Karakter Konsept Sayfaları (5 sınıf)** | `assets/gemini/concepts/classes/` | 5 | `1920×1080` PNG (önden / yandan / arkadan doğal duruş, T-poz değil) | Tamamlandı |
| **5. NPC Konseptleri (4 NPC)** | `assets/gemini/concepts/npcs/` | 4 | Tam boy PNG (`demirci`, `tuccar`, `rahip`, `kasaba_muhafizi`) | Tamamlandı |
| **6. Arayüz 9-Slice & Amblemler** | `assets/gemini/ui/` | 16 | 6 adet 9-slice RGBA PNG + 5 sınıf + 5 zorluk amblemi (`256×256`) | Tamamlandı |
| **7. Menü & Yükleme Arka Planları** | `assets/gemini/backgrounds/` | 3 | `1920×1080` PNG (`main_menu_bg`, `loading_screen_crypt`, `loading_screen_forge`) | Tamamlandı |

### 9-Slice Kenar Payları
- `panel_frame_9slice.png` (`512×512`): `64 px`
- `btn_normal_9slice.png`, `btn_pressed_9slice.png`, `btn_disabled_9slice.png` (`384×128`): `36 px`
- `tab_normal_9slice.png`, `tab_active_9slice.png` (`256×96`): `24 px`

---

## Eksik Kalanlar (Yalnızca 2 Yetenek Sayfası — Kota Sonrası)

Son 2 sınıfın yetenek ikonu sayfasında `gemini-nano-banana-3` ~5 saatlik kota sınırına ulaştı. Kalite tutarlılığını korumak için kalan **30 yetenek ikonu** bir sonraki kota penceresinde eklenecektir:
- `assets/gemini/icons/skills/ayna_danscisi/` — Ayna Dansçısı (15 ikon, soğuk ayna mavisi & gümüş tema)
- `assets/gemini/icons/skills/okcu/` — Okçu (15 ikon, ay ışığı mavisi & kül yeşili tema)
