3D modeller ve PBR dokular: Poly Haven (https://polyhaven.com), CC0.

Modüler zindan duvar kiti (assets/kk/*.glb): KayKit Dungeon Remastered (Kay Lousberg, https://kaylousberg.com), CC0; tools/kaykit.py ile sadeleştirildi (meshopt + webp).

Animasyon klipleri (assets/anim/*.json): Quaternius "adventurer" modelinin Walk/Idle/Run kliplerinden tools/retarget.py ile türetildi (CC0; npm @netforge/asset-library-files 0.2.0, NOTICE: Quaternius CC0). Kaynak GLB depoda yok.

105 ek prop (2026-11-30): Poly Haven CC0 modellerinin GitHub aynası (github.com/zuujis-cc0/polyhaven-models-*), gltf-transform ile sadeleştirildi (meshopt + webp).

Ses ve efektler (gömülü modüllerden; web derlemesinde assets/snd/ altına çıkarılır):
- Kenney (https://kenney.nl), CC0: Impact Sounds, RPG Audio, Sci-Fi Sounds, Voiceover Fighter, Particle Pack.
- Meta Open Sound, CC0.
- ElevenLabs ile üretilmiş özel efektler ve seslendirme (assets/vo/).

Yazı tipi:
- Cinzel (Natanael Gama), SIL Open Font License 1.1: assets/fonts/cinzel-latin.woff2, cinzel-latinext.woff2 (Google Fonts alt kümeleri; çevrimdışı APK için gömülü).
- Deri ayrıntı dokuları assets/tex/nc_skin_e0..e3 (renk/normal/pürüzlülük): Emre'nin sağladığı yüz atlaslarının alın bölgesinden tools/deri.py ile türetildi.

## Eşleme (tools/lisans.py)
Yalnız kaynağı yukarıda yazılı olan varlıklar. Desen bu klasöre göredir; yeni varlık eklerken buraya satır ekle.
- `*.glb` · Poly Haven, CC0
- `kk/*.glb` · KayKit Dungeon Remastered (Kay Lousberg), CC0
- `snd/*.mp3` · gömülü ses modülleri (Kenney CC0, Meta Open Sound CC0, ElevenLabs özel)
- `vo/*.mp3` · ElevenLabs ile üretilmiş seslendirme
- `fonts/cinzel-*.woff2` · Cinzel, SIL OFL 1.1
- `tex/nc_skin_e[0-3]_*.webp` · Emre'nin yüz atlaslarından tools/deri.py ile türetildi
- `anim/*.json` · Quaternius adventurer kliplerinden tools/retarget.py ile türetildi, CC0
