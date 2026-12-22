# Düşman yapay zekası: 20 gelişim (621–625)

Hepsi `src/js/x/621`–`625` içinde; çekirdek dosyalara dokunulmadı, sıcak fonksiyonlara sarmalayıcı eklenmedi.
Çevrimiçi misafirde çalışmaz (düşmanı ev sahibi yönetir). Test: `node tools/tests/yz621.cjs` (23 senaryo).

| Dosya | Gelişimler | Kapatma |
|---|---|---|
| 621_yz_temel | 19 mobil bütçe (14 m ötesi 0,2 sn, 24 m ötesi 0,33 sn'de bir karar), 1 Grup Beyni (manga, rol, meşguliyet, jeton), 18 tehdit tablosu (eşli oyunda hedef seçimi, Kalkan ile meydan okuma) | `SET.yz621=false` (hepsi), `SET.yzLod621=false` (yalnız bütçe) |
| 622_yz_taktik | 2 kıskaç, 3 okçu hattı ve koruma, 14 arazi (dar geçitte kalkan duvarı), 16 destek (iyileştirme, kalkan), 4 çavuş, 5 moral, 6 haberci | `SET.yz622=false` |
| 623_yz_algi | 7 algı konisi, gürültü, sinsi vuruş, iz kaybı ve arama; 8 gömülü pusu; 13 fıçı vuran okçu, siper | `SET.yz623=false` |
| 624_yz_uyum | 9 yuvarlanma yönü tahmini, kaçana sık sıçrama; 10 sahte hamle, kızıl kırılmaz vuruş; 20 önden kalkan ve kalkan kırılması, mermiden sekme; 15 öfke ve leş yeme | `SET.yz624=false` |
| 625_yz_patron | 11 öğrenen patron (P.yz625 hafıza, rafa kaldırma, zincir), 12 faz tehlikesi, 17 zekâ bütçesi (Denge canı ×3,2 → ~×2, I 0–1) | `SET.yz625=false` |

Kat eşikleri (en erken): kıskaç 3, haberci 2, destek 6, çavuş 8, pusu 4, fıçı 2, siper 3, savunma 6, sinerji 5, tahmin 10, sahte hamle 12 (seçkinlerde her kat).
Ayrıca her özellik bir yoğunluk eşiği ister (`YZ625.NEED`): oyuncu zorlanırsa (ölüm, uzun süre düşük can) yoğunluk düşer ve özellikler kapanır.

Yapılamayan: 13'teki "kapıyı kapatma". Oyunda açılıp kapanan kapı yok.
Cihazda ölçülmedi: FPS (perf.py tarayıcı ister). Mobil bütçe kare yükünü azaltmak için yazıldı ama ölçülmedi.
