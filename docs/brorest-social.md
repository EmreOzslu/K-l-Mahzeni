# Brorest · Sosyal panel ve bağlantı turu

Bu paket yalnız oturum açılmış web betasına girer. Online olmak partiye katılmak değildir. Dünya koordinatı ve avatar hareketi yalnız ortak kasaba için Brorest'e gönderilir; mahzen karakterleri yalnız mevcut parti bağlantısında eşitlenir. Oyuncu listesi sunucu profilinin e-postasını, konumunu veya özel mahzen kimliğini göstermez.

## Oyuncuya görünenler
1. Sosyal düğmesi mahzende ve kasabada HUD'da durur.
2. Kapalı düğmede toplam çevrimiçi oyuncu sayısı görünür.
3. Listede Kasaba, Özel Mahzen ve Menü ayrı başlıklardadır.
4. Bölge filtresinde kişi sayıları vardır.
5. İsim veya sınıf üzerinden arama yapılır.
6. Satırda sınıfın yanında karakter seviyesi gösterilir.
7. Sosyal panelde doğrudan Parti'ye giden düğme vardır.
8. Parti paneli açık oda ile gerçekten bağlı takım arkadaşını ayırır.
9. Parti kodu yazımında küçük harf/boşluk düzeltilir, eksik kodla katılma devre dışıdır.
10. Çevrimdışı, bağlanıyor, yeniden bağlanıyor ve doğrulanmış çevrimiçi durumları ayrıdır.

## Bağlantı ve tutarlılık
11. Eski kasaba avatarları bağlantı kesildiğinde temizlenir.
12. Oturum yenilemesi yeni bağlantının sunucu listesini doğrulamasını bekler.
13. Bağlantı denemesi 10 saniyede açılmazsa serbest bırakılır ve kademeli yeniden denenir.
14. İnternet döndüğünde yeniden bağlanma beklemeden denenir.
15. Kasaba ile mahzen geçişi sıradan hareket örneklerinin önünde gönderilir.
16. Özel mahzen konumu normalde yollanmaz; dolu gönderim kuyruğunda geçiş takılırsa soket yeniden kurulur.
17. Yerel katman, yanlış bölgede gelen avatar bilgisini çizime sokmaz.
18. Gelen listenin ve animasyon paketinin temel biçimi ve boyutu kontrol edilir.
19. Tekrarlanan durağan hareket paketleri yavaşlatılır; yeni pozlar ve bağlantı yaşam sinyali korunur.
20. Ağ güncellemeleri bir karede bir kez birleştirilir; değişmeyen sonuç listesi tekrar kurulmaz.

Doğrulama: sentetik WebSocket ve DOM sözleşmesiyle toplam, filtreler, parti geçişi, karşılıklı bölge ayrımı, dört bağlantı durumu, gecikmiş poz ve 100 kayıtlı liste sınırına kadar. Bu test canlı 100 oyuncu yük testi veya fiziksel cihaz denemesi değildir.
