# Dövüş ve NPC: provadan oyuna kabul

- [Dövüş Provası](../editor/poz.html?prova=dovus): sekiz sınıfın üçer ayrı üretilmiş üst-vücut önerisi. Karşılaştırma aynı temel sınıf kaydı ve aynı kare üzerinden yapılır. Silah geometrisi, hareket yolu ve hasar bu sayfada doğrulanmış sayılmaz.
- [NPC Provası](../editor/npc-prova.html): Vardek için aynı sahnede katman kapalı/açık ve orijinal ACCAD kaydı. Bu kanıt tüm NPC'ler için geçerli sayılmaz.
- [900 kaynak kaydı](mocap-900.md): ham kaynak sayısıdır; prova veya oyuna bağlanan hareket sayısı değildir.

**Oyuna kabul sırası:** her öneri bir sınıf/ekipman/beceri veya NPC/olay ile eşlenir. Önce referans poz ve ayak teması aynı karede incelenir. Sonra normal ve düşük ayarda gerçek oyunda A/B yapılır: temas kareleri, hasar, kök konumu, geçişler ve varsa iki el desteği korunmalıdır. NPC için gezinme, çağrı, konuşma ve yakındaki oyuncuya bakış ayrıca sınanır. Kabul edilen katman doğru olay dışında devreye girmez; mevcut klip silinmez, geri dönüş yolu tutulur.

Bu paket yalnız kütüphaneyi genişletir. Canlı oyundaki daha önce doğrulanmış hareketler ve Android paketi değişmez.
