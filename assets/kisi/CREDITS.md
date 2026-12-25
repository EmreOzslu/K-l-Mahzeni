# Açılış oyuncuları, gemi ve şehir (1102)

- Gövde ve yüz: MakeHuman / MPFB veri dosyaları (makehuman-assets), CC0. Giysi, zırh, saç, sakal ve bütün kumaş/deri dokuları bu projenin kendi üretimi (`tools/blender/acilis/{insan,giysi,kisiler}.py`).
- Hareket (`hareket.json`): ACCAD / The Ohio State University Open Motion Project, CC BY 3.0 (https://accad.osu.edu/research/motion-lab/mocap-system-and-data). Kesildi, oyunun iskeletine aktarıldı ve dikişsiz döngüye çevrildi (`tools/blender/acilis/hareket.py`).
- Gemi, kasaba evleri, sur ve Konsey sarayı: bu projenin kendi üretimi, Blender (`gemi.py`, `kasaba.py`, `saray.py`, `yapi.py`). Yüzey dokuları `assets/tex` altındaki Poly Haven CC0 dokuları.
- El yazısı (`yazi/`): Marck Script, Denis Masharov ve Marck Fogel (2011), SIL Open Font License 1.1; metin `yazi/OFL.txt`. CSS'te 'KM El' adıyla yüklenir.

## Eşleme
- `*.glb` · proje üretimi; insan gövdesi MakeHuman CC0
- `hareket.json` · ACCAD Open Motion Project, CC BY 3.0
- `yazi/*` · Marck Script, SIL OFL 1.1
