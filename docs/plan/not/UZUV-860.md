# Kopan Uzuv (860–861), 23 Ara 2026

Emre'nin seçtiği 4 numara: patronun uzvu kopar, o uzvun saldırısı biter, uzuv silah olur. Ayar: **Kopan uzuv** (açık · kapalı). Kapatma: `?c860=0`. 760 gövdeleri kapalıysa hiçbir şey yapmaz.

- `860_kopan_uzuv.js`: `TAB` patron başına iki uzuv (king, nun, kok, smith, bishop, ash_hask, ash_gisli). Hangi hamlenin gittiği `pat` alanında. Kopmuş gövde, 760'ın üçgenlerinden uzuv kemiğine bağlı olanlar çıkarılarak bir kez kurulur (`kalan`); eldeki silah aynı üçgenlerden (`silah`). Gövde başına tek ağ kalır.
- Çatlak: parlayan Zayıf Nokta'ya vuruş +34, sersemken en çok +16, düz vuruş en çok +12; 100'de kopar. İkinci uzuv 1,25 kat ister. Kopuş patrona canının %5'i ve 1,9 sn sersemlik.
- Hamle iki yerde kapanır: `e.d.pat` kopyası ve `doPattern` kapısı (son evrenin zorunlu çağrısı havuza sormaz). Hask/Gisli için `haskChoose557`, `gisli557`, `drop557`.
- `861_uzuv_silah.js`: üstüne yürüyünce alınır, 8 isabet, 28 sn. Savuruş `ON.add('preSkill')` ile başlar; `useSkill` sarılmaz. Kuşanılan eşya değişmez, silah ağı 31. katmana alınır.
- 704 (Parça kır) ile ortak: patronda uzvun içinde kalan parça (kılıç, çekiç, asa, buhurdan, fener, kuyu ağırlığı, dal tacı) ayrıca kırılmaz, uzuvla kopar; 705 nişanı uzuv alınınca gelir. Taç, duvak, hale, lame 704'te kalır. Gövde dizini `ort`, hamle havuzu `havuz` tek yerden kurar; patron en az bir hamleyle kalır.
- 971 diz çöken patrondan uzuv kopmaz. 981 silahı yerdeyken, 982 ve 987 sürerken uzuv alınmaz; uzuv eldeyken 981 saplanmaz.
- Sonda: `tools/tests/uzuv860_web.py index.html çıktı --sahne=kural|levha|bekci|akis|hiz [--patron=] [--sinif=cadi]`.
- Ölçülmedi: gerçek telefonda FPS, sesin kulakla dengesi, iki oyunculu oyunda misafirin gördüğü.
