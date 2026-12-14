/* Resmî dünya vikisi, Külün On Mührü: ilk beş spoiler içermeyen Artbook levhası.
   Oyunun APK'sı yalnız assets/ kopyaladığı için görsellerin aynı baytları orada da yer alır. */
{
 const plates=[
  [['Kafes Ağzı','Cage Mouth'],['Yukarıdan inen kafes burada durur. İlk inenler günlerini duvara kazırdı.','The cage stops here. The first people down scratched the passing days into the wall.']],
  [['Zincirli Manastır','Chained Monastery'],['Gri Yıllar’da burada, kimse manastırın kapısını açıp gitmesin diye keşişler zincire vurulmuş.','During the Grey Years, the monks were chained here so no one could open the monastery door and leave.']],
  [['Mum Galerisi','Candle Gallery'],['Galerinin mumları taşlarda uzun gölgeler bırakır. Eski kayıtlarda on beşinci kat, inişin son sınırı.','The gallery candles cast long shadows across the stone. In old records, the fifteenth floor was as far as anyone went.']],
  [['Kurak Sarnıç','Dry Cistern'],['Boş Köyler yağmuru çoktan unuttu. Burada hâlâ birinin göğe baktığı söylenir.','The Empty Villages forgot the rain long ago. Someone here is said to be watching the sky still.']],
  [['Mühür Avlusu','Seal Courtyard'],['Büyük Kapak’ın ilk muhafızı bu avluda anılır. Külün altında eski işaretler kalmış.','This courtyard remembers the first guardian of the Great Lid. Old marks remain beneath the ash.']]
 ];
 for(let i=0;i<plates.length;i++){
  const [credit,lore]=plates[i],art='assets/artbook/muhur-0'+(i+1)+'.webp';
  for(let f=i*5+1;f<=i*5+5;f++)LOADCARD297.register('floor-'+f,{art,lore,credit});
 }
}
