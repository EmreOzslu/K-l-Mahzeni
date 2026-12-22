# denge-15 · 15 denge değişikliği (2026-12-22)

Emre'nin isteği: Kül Mahzeni denge önerileri belgesindeki 15 önerinin hepsi. Simülasyon koşulmadı (Emre: "denemeden de olur").
Her değişikliğin yanında kodda `denge-15 · N` yorumu ve eski değer var.

| No | Değişiklik | Dosya |
|---|---|---|
| 1 | 1. bölgede kat 1–15 düşman can ×1,55, hasar ×1,35 (önce ×1,82/×1,82), 15–30 arası yumuşak geçiş; erken oyuncu hasarı %80 → Sv 15'te %100 (önce %60 → Sv 30) | `oynanis/67_balance.js`, `oynanis/99x_bal11.js` |
| 2 | 12–49 kat eğrisi can 1+0,5k, hasar 1+0,6k (önce 0,35k / 0,25k) | `x/729_zorluk_egrisi.js` |
| 3 | Büyü süresi 0,42 → 0,50 sn; saldırı katsayısı 1,45 → 1,6 (sayfa DPS hesapları da) | `oynanis/05_items.js`, `oynanis/07_combat.js`, `arayuz/09_ui.js`, `paket/99zzz_content12.js`, `ag/99zzzzzz_r5k8.js` |
| 4 | 25. kata kadarki ek "eşya yarı" kesintisi kaldırıldı | `oynanis/99x_bal11.js` |
| 5 | Ganimet il'i `1 + bölge·11 + round(kat·0,4)`, bölge sv'nin altına inmez (sıradan, elit, patron ve bekçi sandığı) | `oynanis/08_events.js` (`lootIl08`) |
| 6 | Durum çarpanı tavanı (`yum`) nadir düşman ve Kat Bekçisine de | `x/729_zorluk_egrisi.js` |
| 7 | Can emme saniyede en çok maks canın %6'sı | `oynanis/07_combat.js` (`LEECH07`) |
| 8 | Kaçınma paydasına +4·Sv | `oynanis/07_combat.js` |
| 9 | Kat Bekçisi can çarpanı 1,8 + 0,02·kat (önce 2,2 + 0,04·kat) | `oynanis/07_combat.js` |
| 10 | 50. kat patronu ×0,40 can, ×0,45 hasar (önce ×0,25/×0,33) | `x/729_zorluk_egrisi.js` |
| 11 | Cehennem Zinciri ve Kül Kıyameti `attack` etiketli; Kıyamet çarpanı 6 → 7 | `oynanis/02b_data.js` |
| 12 | `gold26` Sv 50'ye kadar 0,7; 1–12. katta bekçi sandığından ~2 altın | `paket/99zzzzzzzzzzzz_fix26.js`, `oynanis/08_events.js` |
| 13 | XP ritmi ×0,95 / ×1,2 (önce ×0,8 / ×1,2) | `x/76_faz1.js` |
| 14 | `20_mid`'in +%10/kat çarpanı yalnız patron katında; `99zzz_bal12` artık onu bölmüyor (sonuç aynı); HUD gerçek derinliği yazar | `oynanis/20_mid.js`, `oynanis/99zzz_bal12.js` |
| 15 | Parti can çarpanı 1 / 1,8 / 2,5 / 3,1 (önce 1,5 / 1,75 / 2) | `ag/12_net.js` |

Ölçülmedi: `tools/denge.py --sim`, `tools/oto.py`, `qa.py` (tarayıcı gerekir). Koşulan: `build.py --check`, `kanca_gocu.py --kapi`, `tools/tests/*.cjs` (main ile aynı sonuç, 180'de 168).
