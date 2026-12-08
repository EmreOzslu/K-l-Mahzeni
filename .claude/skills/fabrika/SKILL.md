---
name: fabrika
description: Fordist bant. Emre "fabrikayı çalıştır" dediğinde kullan. Önce müdür (tools/mudur.py) en ucuz ve en hızlı operasyonu kurar, iş emirlerini açar, düğmeye basar; sonra maddeler istasyonlardan sabit sırayla geçer (planlama → bulucu → teknik → gorsel → arayuz → testci → kalite); kalite ONAY verince main'e alıp otomatik iter. Her oturum ve her hesap aynı yöntemle çalıştırabilir. Kullanım: /fabrika · /fabrika 3 · /fabrika V1-08 · /fabrika faz 1 · /fabrika sürekli · ek: --butce 50 · --hat V3
---

# /fabrika [N | KOD… | faz N | sürekli] [--butce P] [--hat Vn]

Ana oturum **bant şefidir**: müdürün planını yürütür, istasyonu çağırır, damgalar. Üretmez (küçük iş istisnası `ana`), göndermez (sevkiyat yalnız `kalite`). Emre'ye ara soru sorma; bant durursa bildir.

## 0 · Müdür (baş modül, düğme)
Bu oturumda okunmadıysa yalnız `docs/AGENT_QUICK.md`. Sonra:
```
tools/sync.sh
python3 tools/mudur.py <argümanlar> --al
```
Müdür LLM harcamadan kuyruğu süzer (bitti, başka oturumda sahipli, bağımlılık bekleyen, Emre/cihaz onayı isteyen elenir), bütçeye göre madde sayısını, her maddenin rotasını, istasyon başına modelini ve partileri belirler; maddeleri sahiplenip dala iter (başka oturum/hesap aynı maddeyi almaz), iş emirlerini açar. `▶ DÜĞME` satırı geldiyse bant başlar; "alınabilecek madde yok" ise Emre'ye atlananları söyle ve bitir.
Müdürün kararı bağlayıcıdır. Bantta yalnız şu düzeltmeye izin var: bir uzmanın Devir satırı rotada olmayan istasyonu gösterirse `fabrika.py ac KOD --rota … --model … --parti …` ile yeniden aç, geçmiş damgaları tekrar bas.

## Bant (her madde için, sıra ASLA değişmez)
Model: `python3 tools/fabrika.py durum KOD` her istasyonun modelini gösterir; Agent çağrısına `model` olarak geç (müdür hep ajanın varsayılanı ya da daha ucuzunu seçer). Her istasyon iş emri + harita + önceki istasyonun 8 satırlık raporunu alır; belge okutma, tekrar keşif yok. İstasyon bitince: `python3 tools/fabrika.py damga KOD <istasyon> gecti "<tek satır özet>"`.

1. **planlama** (ana oturum): `plan.py bak KOD`; L/M maddede 2–4 ölçülebilir kabul ölçütü ve kapsam dışı satırı yaz (iş emri). Damga.
2. **bulucu** (rotadaysa): iş emrindeki adlar için dosya:satır@ofset haritası. Rotada yoksa haritayı `kx.py d/g` ile sen çıkar (en çok 3 arama). Damga.
3. **teknik** → 4. **gorsel** → 5. **arayuz** (yalnız rotadakiler, bu sırayla, **ardışık**, asla paralel: aynı ağaçta çalışırlar). Görev metni: iş emri + harita + önceki rapor + "yalnız senin alanın; kalan Devir satırına; commit yok". `git diff --stat` ile beklenen dosyalara dokunduğunu doğrula. Damga.
6. **ana** (S boy): ana oturum `kx.py` ile bulup düzenler, `build.py --check`. Damga.
7. **testci** (rotadaysa, odak `hızlı` + değişen ekran): kod değiştirmez. "Yüksek" bulgu → `damga KOD testci red "<istasyon>: <bulgu>"`. Yoksa damga.
8. **kalite**: bir **partinin** son maddesi bant sonuna gelince bir kez çağrılır (aynı partideki S maddeler tek kalite + tek ship). Görev metnine parti kodları, iş emirleri, tüm raporlar, müdürün `--perf` kararı ve bu oturumun `KM_COAUTHOR` / `KM_SESSION` değerleri (oturumun commit atıf satırlarından; yoksa boş bırak) girer. Kalite damgalar; ONAY'da `ship.sh` ile main'e alıp dala + main'e iter, `plan.py bitir`, `fabrika.py kapat`.
   - RED → `fabrika.py siradaki KOD` hangi istasyonu gösteriyorsa oradan yeniden yürü (red notu görev metnine girer). En çok 2 red; 3.'de bant durur: `plan.py birak KOD`, değişiklikleri `git stash push -m "fabrika KOD"` ile kenara al, sıradaki partiye geç.

## Çoklu oturum / çoklu hesap
Repo erişimi olan her oturum (başka hesap dahil) aynı komutla çalışır; her şey repoda (`.claude/`, `tools/`), durum dosyası oturuma özel (`qa_out/fabrika/`, git'e girmez).
- Çakışmazlık: müdür `--al` ile sahipliği dala iter; diğer oturumların müdürü `git fetch` ile görür ve o maddeyi atlar. `ship.sh` her gönderimden önce main'i alır.
- Paralel fabrikalar ayrı hat alsın: `/fabrika sürekli --hat V1` bir oturumda, `--hat V2` ötekinde (aynı dosyalara dokunma ihtimali düşer).
- Ölü oturumun sahipliği müdürde "sahipli: <dal>" görünür; bir günden eskiyse Emre'ye söyle, kendiliğinden devralma.

## Kapanış
Kuyruk bitince Emre'ye en çok 6 satır: sevk edilen maddeler (KOD · commit · main'de mi), red/duran maddeler ve nedeni, müdürün atladıkları (onay bekleyen, sahipli), tahmini harcama (müdür planındaki %), doğrulanmayan ("cihazda ölçülmedi"). `python3 tools/fabrika.py durum` boş olmalı.
