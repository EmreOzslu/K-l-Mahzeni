/* 522 · İki çakar. 176'nın süreleri, atlama ve giriş akışı korunur.
   Yeni metne uymayan eski ses ve kelime zamanlarını oynatma. */
{
 const script=[
  [1,'Kül Limanı yolcuları! Uyanın. Varilleri birazdan çözecekler. Hadi, yukarı!','Ash Harbour! On your feet, travellers. They’re about to unlash the casks. Up you come!'],
  [3,'İlk seferin mi? Direğin bu yanında kal. Vinç o sandıkları kaldırınca altından geçilmez.','First crossing? Stay on this side of the mast. Once the crane lifts those crates, keep clear.'],
  [4,'Tuz, un, kandil yağı… Kalenin bir aylık erzağı. Bir de siz. Bu sabah beş kişi saydım.','Salt, flour, lamp oil… A month’s supplies for the keep. And you lot. I counted five this morning.'],
  [5,'Dönüşte de sayarım. Kül Kalesi’nin avlusunda bir kuyu var. Aşağı inenlerin hepsi bu gemiye yetişemiyor.','I count again on the way back. There’s a well in the courtyard of Ash Fortress. Some who go down never make the return crossing.'],
  [6,'Ağabeyim son seferde şu korkuluğa adını kazıdı. Dönüşte kalkanı buradaydı. Kendi yoktu.','My brother carved his name into this rail last voyage. On the way back his shield was here. He wasn’t.'],
  [7,'Dün gece aşağıdan seslenmiş. Kuyunun başındaki nöbetçi öyle diyor. Benim çocukluk adımı nereden bilsin ki?','The sentry at the well says my brother called out last night. How else would the sentry know what he used to call me?'],
  [8,'Bu arada, adım Thyra. Limandan kaleye yolcu götürürüm. İlk inişinde de sana ben yol göstereceğim.','By the way, I’m Thyra. I guide travellers from the harbour to the keep. I’ll guide you on your first descent, too.'],
  [9,'Bak… Bir. İki. Fenerci yolu açtı. Halatlar gerilene kadar burada bekle.','Look… One. Two. The keeper’s cleared us in. Wait here until the lines are taut.'],
  [10,'Hamallar çarşıya gider. Sen benimle gel. Avluda sarı oku izle, seni Kül Kuyusu’na götürür.','The porters go to market. Come with me. In the courtyard, follow the yellow arrow to the Ash Well.'],
  [11,'Kuyuya yaklaşınca giriş işaretini göreceksin. Hazır olduğunda onu seç. İlk inişte iksirini elinin altında tut.','Get close to the well and you’ll see the entrance prompt. Select it when you’re ready. Keep a potion handy on your first descent.'],
  [12,'Dönüşte de beş kişi sayayım, olur mu?','Let me count five on the way back, will you?']
 ];
 for(const [i,tr,en] of script){
  const line=SHIP_LINES176[i];
  delete line.key;
  line.tr=tr;line.en=en;
 }
 // 176'daki yerel Türkçe çağrı yalnız Türkçe altyazıyla eşleşir.
 if(lang176('tr','en')==='en')delete SHIP_LINES176[1].voice;
}
