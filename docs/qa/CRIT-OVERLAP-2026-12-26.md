# İç içe vuruşların kritik bayrağı birbirini ezmesin

Taban `e0a7562a2a15fecab35aab3b84e000568ed47f53`. 538 statik ON olay kimliği kontrolünde aynı olay/kimlik çifti tekrarı yok. Sarmalayıcı haritası incelenirken tek global `ON.cf` bayrağında gerçek iç içe çağrı hatası görüldü: dealHit önce kendi hasar sayısını yazıyor, sonra luckyHit/zincir, killNova ve diğer iç içe vuruşlar aynı bayrağı sıfırlayıp değiştiriyor. Dış vuruşun kritik bilgisi iç vuruşunkiyle karışarak kritik tetikleyicilerini, ses ve istatistiği yanlış besliyor.

Çözüm: her vuruş kendi kritik bayrağını işlerken üst çağrının bayrağını saklar; bütün hit dinleyicileri tamamlandıktan sonra, hata durumunda da finally ile geri yükler. Vuruş ve dinleyici sırası, çarpanlar/hasar hesapları, RNG çağrıları değişmedi.

## Kanıt

Gerçek yerel tarayıcı katı, iki gerçek düşman, gerçek dealHit çağrıları. Test luckyHit içindeki zincir benzeri ikinci vuruşu kontrollü çağırır; asıl hasar yolu kullanılır. Dört farklı dış/iç kritik kombinasyonu, eski ve yeni kaynak:

| Dış/iç gerçek kritik | Eski dış event | Yeni dış event |
|---|---|---|
| hayır/hayır | hayır | hayır |
| hayır/evet | yanlış evet | hayır |
| evet/hayır | yanlış hayır | evet |
| evet/evet | evet | evet |

Eski kaynak 2/4 dış olay yanlış, yeni 0/4. 8 gerçek vuruşun ham hasar numaraları, HP kaybı, çağrı dönüşleri ve yığın derinliği birebir aynı; sırasıyla [5,7], [5,8], [12,5], [12,12]. JS hata yok. 8 host iç içe kombinasyon (alt vuruş dinleyicisinde ham kritik sayı dahil), hata sonrası yığın/bayrak temizliği geçti.

Kritik test listesindeki iki özdeş tekrar (character1056, generation_guard1057) kaldırıldı; yeni kritik vuruş testi eklendi. Toplam 61 benzersiz test; kapsam azalmadı. Tekrar eklenirse test listesi açık hata verir.

`node tools/tests/crit_nested_on.cjs`
`KM_CHROMIUM=/path/to/chrome python3 tools/tests/crit_nested_on_web.py [isteğe bağlı kaynak klasörü]`

Kullanıcı kaydı/canlı veri kullanılmadı. Bu düzeltme FPS artışı iddiası değil; gerçek mekanik çakışmasının giderilmesidir.
