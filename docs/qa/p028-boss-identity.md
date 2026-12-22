# P028 · Kat Bekçisi ve bölge patronu ödülü

Kat Bekçisi, Kat Lordu ve gerçek bölüm patronunun adliğini karşılaşma nesnesi belirler; aynı can barı, model veya adı kullanmak yeterli değildir. Gerçek bölüm patronunun mevcut kartı ve evren eşyası aynı denetimi kullanır: ilgili bölümün son katı, o arenanın gerçek aktif patronu ve doğru varlık türü. Garantili ilk eşsiz yalnız gerçek varlığa verilir ve kendi yaşam döngüsünde tekrarlanmaz. Diğer ganimet, altın, parti ve ilerleme yolları değiştirilmedi.

Referans: [Blizzard'ın resmî Diablo II: Resurrected çıkış kılavuzu](https://news.blizzard.com/en-us/article/23725471/diablo-ii-resurrectedtm-launch-guide) karşılaşmayı, görevi ve oyuncuya anlatılan ödül bağlamını ayırmak için bir tür referansı; ganimet formülü oradan alınmadı.

Doğrulama: `node ops/cloudflare/account/boss-identity-checks.mjs`. Korumalı webin yerel Chromium/SwiftShader örneklerinde Hask (1), Gisli (2) ve gerçek Vorh (50). Bekçilerde Vorh vaadi yok. Vorh ilk zaferde tam bir Taç Dişi bıraktı; ikinci ölüm çağrısı ilerleme ya da aynı ödülü tekrarlamadı. İkinci sınıfta yerel sahte parti konuğunun ölüm iletisi, bağlantısının kapanıp yeniden açılması ve aynı iletinin yeniden gelmesi ana oyuncunun ödülünü çoğaltmadı. Bu, iki fiziksel cihaz veya gerçek sunucu eşzamanlılık testi değildir. APK ve kullanıcı kayıtlarına dokunulmadı.

Geri alma: `patchBossIdentity028` importu ve çağrısı kaldırılır. Save göçü veya kaydedilmiş eşyaların değiştirilmesi yok.
