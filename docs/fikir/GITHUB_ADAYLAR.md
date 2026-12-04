# GitHub'dan benzer açık kaynak adaylar (2026-12-04 taraması)

**Durum:** yalnız liste. Hiçbir kod, veri veya varlık repoya alınmadı. Almadan önce Emre'den onay alınır, lisans dosyası depoda tekrar doğrulanır (GitHub'ın SPDX alanına güvenilmez), alınan her şey `CREDITS.md`'ye yazılır (V5-13 denetler).

**Lisans kuralı:** CC0/MIT/Apache/BSD alınabilir (atıfla). GPL/AGPL/CC-BY-SA/NC koda ve varlığa karıştırılmaz, yalnız okunup fikir alınır. Lisansı olmayan depodan hiçbir şey alınmaz.

**Dürüst not:** Bizim kadar kapsamlı bir tarayıcı ARPG yok; adayların çoğu 0–50 yıldızlı küçük projeler. En değerli üçü: #1, #3, #5.

## A) Benzer oyunlar (three.js aksiyon RPG)
| # | Repo | Lisans | ★ | Neden ilginç | İlgili madde |
|---|---|---|---|---|---|
| 1 | `iamlukethedev/The-Ninth-Vigil` | MIT | 50 | Diablo sınıfı izometrik ARPG; doku, model, rig, animasyon, ses çalışma anında üretilir, harici varlık yok | V1-02/03 (prosedürel rig), V1-09 |
| 2 | `marginsystems/the-lost-storm` | MIT | 15 | İzometrik ARPG, three.js + TypeScript | genel |
| 3 | `euuuuuuan/hollowmere-public` | Apache-2.0 | 2 | Sabit adımlı deterministik simülasyon, render ayrı; savaş ve checkpoint yapısı | V5-04 |
| 4 | `Lunaneco/veilspire` | MIT | 2 | Açık dünya sihirli ARPG | V4-01 |
| 5 | `CptNope/JAT-Dungeon-Crawler` | MIT | 0 | 3D ARPG: sonsuz zindan, 4 sınıf, ev, çevrimiçi parti ve skor tablosu | V4 sosyal maddeleri |
| 6 | `gvastethecreator/dungeon-escape` | MIT | 1 | Tohumlu zindan, 11 biyom | V1-13, V5-04 |
| 7 | `hckmstrrahul/rpg-isomaptric`, `CptNope/Chess-RPG-Tactics` | MIT | 0 | Küçük izometrik diorama; yükseklik ve yön mekaniği | düşük |

## B) Eşya ve loot tasarımı
| # | Repo | Lisans | Not |
|---|---|---|---|
| 8 | `Werkstattl/quick-dungeon-crawler-rpg-od` | **AGPL-3.0** | Yalnız oku, kopyalama |
| 9 | `redpangilinan/dungeon-crawler-rpg-od` | **GPL-3.0** | Aynı kural |
| 10 | `eudespatricio/GameZero` | MIT | Godot ARPG; afiks, 21 set, forja tasarımı V2 için fikir (kod bizde çalışmaz) |

## C) Veri
| # | Repo | Lisans | Not |
|---|---|---|---|
| 11 | `erosson/pypoe-json`, `MikeEgan1/path-of-json` | MIT (araç) | İçerdiği PoE verisi Grinding Gear Games'in; doğrudan alınmaz, yalnız afiks yapısına ilham |

## D) Varlık
| # | Repo | Lisans | Not |
|---|---|---|---|
| 12 | `luriddream/retro-shipyard-kit` | CC0-1.0 | Tersane modelleri; temaya uymaz |

Asıl varlık kaynağımız `ARAC_KAYNAKLARI.md` §8 (Kenney, Quaternius, KayKit).

## Elenenler
- **GPL/AGPL:** #8, #9, `YuStellarGamesStudio/Nightreap` (AGPL).
- **Lisansız:** `amazoogle/vesper`, `wowlegend/Crafty`, `passergames/greywrought`, `CSUNX233/mineworld`.
- **Eski/alakasız:** `EndlessFarm` (Warcraft 3), `legends-seo-dungeon`.

## Sonraki adım (Emre onayı bekliyor)
#1, #3, #5 incelenir: işe yarayan dosya, lisans metni, alma yolu; sonuç bu dosyaya eklenir.

## Değerlendirme sonucu (Alfa 1.3.1, UP19)
Ölçüt: oyunun dokusunu bozmayacak, 60 FPS kapısını geçecek, bizde olmayan bir şey katacak.

| Aday | Karar | Neden |
|---|---|---|
| Kalabalık ayrışması (ARPG'lerde standart; #1/#5 türü oyunlardan fikir) | **ALINDI, kendi kodumuz** `99zzzzzz_up19.js` | Düşmanlar tek noktada üst üste biniyordu. Izgara karması, sıfır ayırma; 30 zombi testinde çakışma 82→15 |
| Travma sarsıntısı (`screen-shake` paketi fikri, ALFA13 planı "kendimiz ~30 satır") | **ALINDI, kendi kodumuz** | Rastgele titreme → pürüzsüz gürültü + roll; güç eğrisi aynı |
| tween.js | Reddedildi | `after`/`lerp`/`easeOut` zaten var; yeni bağımlılık bir şey katmıyor |
| jsfxr | Reddedildi | Oyunda örnek sesler + ElevenLabs + sentez katmanı zaten var; 8-bit tını dokuya uymaz |
| PathFinding.js | Reddedildi | `astar` (10b_click) ve düşman akış alanı `FLOW/flowDir` zaten var |
| CCDIKSolver / THREE.IK | Ertelendi | Ayak IK'si bir ihtiyaç doğmadan çizim/JS maliyeti eklemez ama değer de üretmez |
| pmndrs/postprocessing, three-mesh-bvh | Reddedildi | r147 uyumu riski; darboğaz değil |
| Ölüm özeti (G40) | Gerek yok | `deathRecap` zaten var (14_more) |
| #1, #3, #5 kod alma | Alınmadı | Mimari olarak bizimkine taşınamaz; fikir alındı, kod değil. CREDITS'e girecek bir şey yok |
