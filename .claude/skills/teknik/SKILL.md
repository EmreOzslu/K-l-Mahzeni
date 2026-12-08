---
name: teknik
description: Teknik ve Performans Uzmanı ajanını (teknik) verilen görevle çalıştırır. Kullanım: /teknik <görev>  · rapor için sonuna "sadece rapor" ekle
---

# /teknik <görev>

1. Görevi değiştirmeden `teknik` alt ajanına ver (Agent aracı, subagent_type: "teknik"). Görev boşsa Emre'ye tek satırla ne yapılacağını sor.
2. Görevde "sadece rapor", "incele" ya da "araştır" geçiyorsa ajana "kod değiştirme, yalnız rapor ver" diye ekle.
3. Ajanın 8 satırlık raporunu doğrula: kapılar gerçekten geçti mi (gerekirse kapıyı ana oturumda bir kez daha koş), değişen dosyalar alanın içinde mi.
4. Kod değiştiyse ve kapılar yeşilse `tools/ship.sh` ile gönder (AGENT_QUICK §2.5); kırmızıysa göndermeden Emre'ye söyle.
5. Emre'ye 3–6 satır: yapılan, doğrulanmayan, commit.
