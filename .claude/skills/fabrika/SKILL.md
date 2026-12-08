---
name: fabrika
description: Fordist bant. Emre "fabrikayı çalıştır" dediğinde kullan. Plan maddelerini istasyonlardan sabit sırayla geçirir (planlama → bulucu → teknik → gorsel → arayuz → testci → kalite); kalite ONAY verince main'e alıp otomatik iter. Kullanım: /fabrika · /fabrika 3 · /fabrika V1-08 · /fabrika faz 1 · /fabrika sürekli
---

# /fabrika [N | KOD… | faz N | sürekli]

Ana oturum **bant şefidir**: işi taşır, istasyonu çağırır, damgalar. Üretmez (küçük iş istisnası `ana` istasyonu), göndermez (sevkiyat yalnız `kalite`). Emre'ye ara soru sorma; bant durursa bildir.

## 0 · Hazırlık (bir kez)
Bu oturumda okunmadıysa yalnız `docs/AGENT_QUICK.md`. `tools/sync.sh`. Kuyruk:
- argüman yok → `plan.py siradaki -n 1` ilk madde · sayı N → ilk N · KOD(lar) → onlar · `faz N` → `docs/plan/README.md` 5 faz tablosundaki satır · `sürekli` → kuyruk boşalana ya da bant durana dek.
- Emre'nin cihaz onayı ya da kararı bekleyen maddeleri ("göz onayı", "Emre'ye sor") atla, raporda say.

## Bant (her madde için, sıra ASLA değişmez)
Her istasyon önceki istasyonun 8 satırlık raporunu ve iş emrini alır. İstasyon bitince: `python3 tools/fabrika.py damga KOD <istasyon> gecti "<tek satır özet>"`.

1. **planlama** (ana oturum): `plan.py bak KOD` → `plan.py al KOD`. İş emri yaz: kapsam (ne yapılır, ne yapılmaz), 2–4 ölçülebilir kabul ölçütü, rota. `python3 tools/fabrika.py ac KOD --rota <istasyonlar> --not "<iş emri>"` (rota önerisi için `--rota`suz aç, `durum` ile bak, gerekirse yeniden aç). Kural: küçük iş (tek dosya, < 20 satır) → yalnız `ana`; HUD/şehir/NPC/etkileşim değişiyorsa `testci` zorunlu. Damga.
2. **bulucu** (`subagent_type: bulucu`): iş emrindeki adlar için dosya:satır@ofset haritası. Damga.
3. **teknik** → 4. **gorsel** → 5. **arayuz** (yalnız rotadakiler, bu sırayla, **ardışık**, asla paralel: aynı ağaçta çalışırlar). Görev metni: iş emri + harita + önceki istasyon raporu + "yalnız senin alanın; başka alana kalanı Devir satırına yaz; commit yok". Raporu doğrula (`git diff --stat` beklenen dosyalara mı dokundu). Devir satırı rotada olmayan bir istasyonu gösteriyorsa rotaya ekle (`fabrika.py ac` ile yeniden aç, geçmiş damgaları tekrar bas). Damga.
6. **ana** (yalnız küçük işte): ana oturum `kx.py` ile bulup düzenler, `build.py --check`. Damga.
7. **testci** (`subagent_type: testci`, odak `hızlı` + değişen ekran): kod değiştirmez. "Yüksek" bulgu → `damga KOD testci red "<istasyon>: <bulgu>"`, bant o istasyona döner. Yoksa damga.
8. **kalite** (`subagent_type: kalite`): görev metnine iş emri, kabul ölçütleri, tüm istasyon raporları ve `KM_COAUTHOR` / `KM_SESSION` değerlerini koy (oturumun commit atıf satırlarından). Kalite kendisi damgalar; ONAY'da `ship.sh` ile main'e alıp dala + main'e iter, `plan.py bitir` ve `fabrika.py kapat` yapar.
   - RED → `fabrika.py siradaki KOD` hangi istasyonu gösteriyorsa oradan yeniden yürü (red notu görev metnine girer). En çok 2 red; 3.'de bant durur (`fabrika.py` çıkış 3): `plan.py birak KOD`, değişiklikleri `git stash push -m "fabrika KOD"` ile kenara al, Emre'ye bildir, sıradaki maddeye geç.

## Kapanış
Kuyruk bitince Emre'ye en çok 6 satır: sevk edilen maddeler (KOD · commit · main'de mi), red/duran maddeler ve nedeni, atlananlar (cihaz onayı bekleyen), doğrulanmayan ("cihazda ölçülmedi"). `python3 tools/fabrika.py durum` boş olmalı.
