# Kül Mahzeni binası · canlı departman panosu

Emre'nin özel artifact'ı: **"Kül Mahzeni binası"** (adresi repoya yazılmaz; artifact listesinde bu adla bul). Yalnız sahibinin hesabındaki Claude oturumları yazabilir. Araç yoksa ya da yazma başarısızsa işi durdurma, raporda tek cümleyle söyle.

| Oyun | Görünüm | Teknik |
|---|---|---|
| `mudur-oyun` | `mudur-gorunum` | `mudur-teknik` |
| `dovus` Dövüş | `karakter` Karakter | `hiz` Hız |
| `denge` Denge | `dunya` Dünya ve ışık | `kayit` Kayıt ve online |
| `kat` Kat ve görev | `arayuz` Arayüz | `test` Test ve kalite |
| `hikaye` Hikâye ve dil | `ses` Ses ve müzik | `yayin` Yayın |

**Ne zaman yazılır:** iş başlarken, 30 dakikayı geçen işte ara ara, takılınca ve bitince. 45 dakika haber gelmeyen iş panoda "Ses yok" olur.

- İş: `isler/<oturum kimliğinin ilk 12 harfi>-<daire>` → `{daire, durum, is, oturum, t}`. `durum`: `calisiyor` · `takildi` · `bitti`. `is`: tek kısa Türkçe cümle. `oturum`: oturumun adı. `t`: `date -u +%FT%TZ`.
- Emre'den karar gerekiyorsa: `kararlar/<kısa-ad>` → `{daire, soru, durum:'bekliyor', t}`; cevap gelince `durum:'bitti'`. Pano onay yerine geçmez, cevap sohbetten alınır.
- Var olan belgeyi değiştirmeden önce oku ve sürümünü ver; başka oturumun belgesine yazma.
- Gizli bilgi, e-posta, anahtar yazılmaz.
