# Gerçek cihaz ölçümleri

Yalnız gerçek cihazda, gerçek oyunda alınan profil raporları. Ekleme: `python3 tools/olcum.py dosya.txt "Cihaz"` (bkz. AGENT_QUICK).
✔ = ≥58 FPS ve ≤3 uzun (>33 ms) kare · ~ = ≥45 FPS · ✘ = altı.

Henüz gerçek cihaz ölçümü yok. CI'daki `tools/perf.py` (swiftshader, yazılım GPU) yalnız göreli kıyas içindir; "60 FPS" iddiası bu tabloya dayanmalı.

| Tarih | Cihaz | Sürüm | Bölge | Kalite | DPR | FPS | En kötü ms | >33ms | Çizim | XTICK ms | Not | Dosya |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
