/* Resmî dünya vikisi, Külün On Mührü: ilk dokuz spoiler içermeyen Artbook levhası.
   Oyunun APK'sı yalnız assets/ kopyaladığı için görsellerin aynı baytları orada da yer alır. */
{
 const plates=[
  [['Kafes Ağzı','Cage Mouth'],['Yukarıdan inen kafes burada durur. İlk inenler günlerini duvara kazırdı.','The cage stops here. The first people down scratched the passing days into the wall.']],
  [['Zincirli Manastır','Chained Monastery'],['Gri Yıllar’da burada, kimse manastırın kapısını açıp gitmesin diye keşişler zincire vurulmuş.','During the Grey Years, the monks were chained here so no one could open the monastery door and leave.']],
  [['Mum Galerisi','Candle Gallery'],['Galerinin mumları taşlarda uzun gölgeler bırakır. Eski kayıtlarda on beşinci kat, inişin son sınırı.','The gallery candles cast long shadows across the stone. In old records, the fifteenth floor was as far as anyone went.']],
  [['Kurak Sarnıç','Dry Cistern'],['Boş Köyler yağmuru çoktan unuttu. Burada hâlâ birinin göğe baktığı söylenir.','The Empty Villages forgot the rain long ago. Someone here is said to be watching the sky still.']],
  [['Mühür Avlusu','Seal Courtyard'],['Büyük Kapak’ın ilk muhafızı bu avluda anılır. Külün altında eski işaretler kalmış.','This courtyard remembers the first guardian of the Great Lid. Old marks remain beneath the ash.']],
  [['Akordu Bozuk Salonlar','Out-of-Tune Halls'],['Kör Kemancı’nın teli mührün titreşimini tutar. Tel koparsa duvarlar aynı notayı söyler.','The Blind Fiddler’s string holds the seal’s vibration. If it breaks, the walls sing the same note.']],
  [['Islak Taş','Wet Stone'],['Katakomb suyu ilk kez burada taşların arasından sızar. Bu yüzden taşların ağladığı söylenir.','Water from the catacombs first seeps through the stone here. They say the walls weep.']],
  [['Üç Çizgi Bir Halka','Three Lines and a Ring'],['Sigvald, otuz yedinci katta kırk gün kaldı. Burası Antlaşma’nın son mühürcüsünün diyarı.','Sigvald spent forty days on the thirty-seventh floor. This is the realm of the Covenant’s last sealkeeper.']],
  [['Kâtipler Mezarı','Scribes’ Tomb'],['Antlaşma’ya tanıklık edenlerin adları kemiğe yazılı. Kayıp metinden geriye bir parça kaldığı söylenir.','The Covenant’s witnesses had their names carved into bone. One fragment of the lost text is said to remain.']]
 ];
 for(let i=0;i<plates.length;i++){
  const [credit,lore]=plates[i],art='assets/artbook/muhur-0'+(i+1)+'.webp';
  for(let f=i*5+1;f<=i*5+5;f++)LOADCARD297.register('floor-'+f,{art,lore,credit});
 }
 // Revisit the surface's two ashes here, not the unrevealed guardian or ending.
 const last={art:'assets/artbook/g-03.webp',
  credit:['İki Kül','The Two Ashes'],
  lore:['Kuyudan çıkan kül sıcaktır; gökten inen soğuk. Kül Kalesi’nde ikisi aynı avuçta birikir.',
   'Ash from the well is warm; ash from the sky is cold. In Ash Keep, both settle in the same palm.']};
 for(let f=46;f<=50;f++)LOADCARD297.register('floor-'+f,last);
}
