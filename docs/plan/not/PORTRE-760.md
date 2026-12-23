# PORTRE-760 · Düşman gövdeleri bestiyar portresinden

Emre'nin isteği: oyundaki düşmanlar ve patronlar bestiyardaki portrelere daha çok benzesin, daha şık, karizmatik ve korkunç olsun.

## Ne değişti
- 102 düşman kimliği (kadim sürümler dahil) ve 7 patron yeni gövde aldı. 635'in top ve kapsül gövdeleri çizilmez; dosyası duruyor.
- Her düşman tek SkinnedMesh: tek çizim çağrısı (seçkin dış hattıyla iki). Kemikler oyunun kendi eklemleri; yürüyüş, vuruş, ölüm aynı zincirden gelir.
- Doku: `assets/tex/portre760.webp`, projenin bestiyar portrelerinden kesilen 16 karo.

## Dosyalar
- `src/js/x/760_yontu.js` · çekirdek: yontu kalemleri (kumaş, kürk, kemik, zırh, yüz, el), iskeletler, malzeme, dış hat, uzuv vekilleri
- `src/js/x/761_portre_yaratik.js` · insansılar · `762_portre_hayvan.js` · dört ayaklılar ve sürüngenler · `763_portre_patron.js` · yedi patron
- `tools/tests/portre760_web.py` · gerçek oyunda dizip kare alır (`--savas`: seçkin, kopan uzuv, ölüm, üç kat)

## Kurallar
- Kapatma: `?p760=0` ya da `SET.portre760=false`. Kapalıyken 635 gövdeleri geri gelir.
- Yeni tarif: `tarif(kimlik,{sk,durus,yap(Y,v)})`. Ölçü metre, kollar sarkık, ön +z.
- `asili:[kemik]` listesi üst kemik ne yaparsa yapsın aşağı sarkar (fener, çan, zincir).
- Kopan uzuv: pivot görünmez olunca deri o kemikte sıfıra küçülür; uçan parça katman 31'deki vekilden kopyalanır.
- Ton `YONTU760.U` (tavan, eğri, doygunluk, ışıma).
