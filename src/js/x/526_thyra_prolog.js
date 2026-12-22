/* 526 · İki çakar. 176'nın süreleri, atlama ve giriş akışı korunur.
   Yeni metne uymayan eski ses ve kelime zamanlarını oynatma. */
{
 const script=[
  [1,'Kalkın bakalım! Hamallar birazdan şu varilleri yuvarlayacak. Paranızı almadan ezilmeyin.','Up you get! The porters are about to roll those barrels out. Don’t get flattened before payday.'],
  [3,'İkiniz borç kapatmaya gelmişsiniz. Biri dükkân açacakmış. Sen? … Dur, tahmin edeyim. Bir seferlik altın yeter, öyle mi?','Two of you have debts. One wants a shop. And you? … Let me guess. One good haul and you’re done?'],
  [4,'Bu sabah beş yolcu, kırk fıçı yağ saydım. Dönüşte fıçılar boş gider. Ambarı sizin çıkardığınız mallarla doldururuz.','Five passengers, forty casks of oil this morning. The casks go back empty. We fill the hold with what you bring up.'],
  [5,'Çarşıda tüccar ganimete altın verir. Demirciyse eski bir zırhı söker, parçalarıyla üstündekini güçlendirirsin.','The merchants pay gold for loot. The smith can break down old armour. Use the parts to improve what you wear.'],
  [6,'Ağabeyim ilk kazancıyla anneme bir ev aldı. İkinci inişinden sonra bana bir tek kalkanını getirdiler.','My brother bought our mother a house with his first haul. After his second descent, all they brought me was his shield.'],
  [7,'O yüzden sana da aynı şeyi söyleyeceğim. Çantan dolduysa dön. Bir sandık daha açacağım diye elindekinden olma.','So I’ll tell you what I told him. When your pack is full, come back. Don’t risk what you have for one more chest.'],
  [8,'Bu arada, adım Thyra. Sizi ben getirdim, çıkış yolunu da ben göstereceğim. Şu sarı işaretler benim.','By the way, I’m Thyra. I brought you here and I’ll show you the way out. Those yellow markers are mine.'],
  [9,'Bir… iki. Fenerci bizi gördü. Şimdi küpeşteden çekilin. İlk halat hep buraya düşer.','One… two. The keeper’s spotted us. Step away from the rail now. The first line always lands right here.'],
  [10,'İskelede her birinize basit bir silah verilecek. Avluya çıkınca sarı oku izle. Gerisi sana kalmış.','You’ll each get a basic weapon on the quay. Follow the yellow arrow in the courtyard. The rest is up to you.'],
  [11,'İlk bulduğun silahı hemen satma. Önce elindekiyle kıyasla. Daha iyiyse kuşan, eskisini dönüşte satarsın.','Don’t sell the first weapon you find. Compare it with yours. If it’s better, equip it and sell the old one on your return.'],
  [12,'Hadi, kazancınız bol olsun. Dönüşte de beşinizi birden saymak istiyorum.','Go make your fortune. I want to count all five of you on the way home.']
 ];
 for(const [i,tr,en] of script){
  const line=SHIP_LINES176[i];
  delete line.key;
  line.tr=tr;line.en=en;
 }
 // 176'daki yerel Türkçe çağrı yalnız Türkçe altyazıyla eşleşir.
 if(lang176('tr','en')==='en')delete SHIP_LINES176[1].voice;
}
