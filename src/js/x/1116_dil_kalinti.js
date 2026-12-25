/* 1116 · İngilizce ekranda kalan Türkçe metinler (tools/i18n_audit.py --kapi bunları sıfırda tutar).
   Yalnız sözlük: oyun metnine, veriye ve Türkçe ekrana dokunmaz. */
if(typeof EN12D!=='undefined'){
 const D=EN12D;
 Object.assign(D.ui,{
  'KAPALI BETA 1':'CLOSED BETA 1','Kalekâhya Maren':'Castellan Maren','Sisli':'Misty','Lejyon':'Legion',
  'Kor Ruhu':'Ember Spirit','Kış Ruhu':'Winter Spirit','Fırtına Ruhu':'Storm Spirit','Kan Ruhu':'Blood Spirit','Gölge Ruhu':'Shadow Spirit','Demir Ruhu':'Iron Spirit',
  /* kale etiketleri: tek biçim, "Ad the Meslek" */
  'Kumarbaz Ziska':'Ziska the Gambler','Seyis Halvard':'Halvard the Stablemaster','Kâhya Velkren':'Velkren the Steward','Kâhya Velkren · buildini kur':'Velkren the Steward · plan your build',
  'Kozmetik · unvan':'Cosmetics · titles','✧ Efsun Masası':'✧ Enchanting Table','♁ Taverna':'♁ Tavern','Taverna':'Tavern','⚑ Sezon Panosu':'⚑ Season Board','Sezon Panosu':'Season Board',
  '♣ Kül Ağacı':'♣ Ash Tree','♣ Avlu Ağacı':'♣ Courtyard Tree','Avlu Ağacı':'Courtyard Tree','Sezon 1 · tohum dik':'Season 1 · plant a seed','Gezgin Ozan Aric':'Aric the Wandering Bard','Sokak Ulağı Rillik':'Rillik the Street Runner',
  'Fener Bekçisi Mord':'Mord the Lantern Keeper','Emekli Muhafız Kell':'Kell the Retired Guard','Sur Komutanı Vardek':'Vardek the Wall Commander','Kör Ozan Edrun':'Edrun the Blind Bard',
  'Yaralı İzci Myrwen':'Myrwen the Wounded Scout','Kâhin Sigrun':'Sigrun the Seer','Okültist Morwen':'Morwen the Occultist',
  /* beceri paneli: ustalık ve ilah yolu */
  'Bitirici Darbe':'Finishing Blow','Takla Darbesi':'Rolling Strike','Kritik Dalga':'Critical Wave','Kutsal Hâle':'Holy Halo','Hayalet Ordu':'Phantom Army',
  /* başarımlar ve pano */
  '50 infaz':'50 executions','8 Kat Lordu':'8 Floor Lords','İlk Kat Lordu':'First Floor Lord','5 lanet kabul et':'Accept 5 curses','Hazine':'Treasure','Katliam':'Massacre','5 patron yen':'Defeat 5 bosses','patron yen':'defeat bosses','Usta':'Master',
  'Kuyunun Sesi':'Voice of the Well','Elit Avcısı':'Elite Hunter','Hazine Avcısı':'Treasure Hunter','Kale Lordu':'Keep Lord','Dipteki':'The Deep One','Üç Kilitli Kasa':'Vault of Three Locks','KIZIL AY':'BLOOD MOON','Kızıl Ay':'Blood Moon','Ayak izi':'Footprints','Kül kuyusu':'Ash well',
  '1. bölüm 25. kat ödülü':'Chapter 1 · floor 25 reward','⚿ 1. bölüm 25. kat ödülü':'⚿ Chapter 1 · floor 25 reward',
  /* paneller */
  'Rehber':'Guide','DPS rekoru':'DPS record','Bonuslar':'Bonuses','Build kodu':'Build code','Build kodu yapıştır':'Paste a build code','Hareket':'Movement','Gelişim Günlüğü':'Progress Journal',
  'Ganimet Filtresi':'Loot Filter','Efsanevi':'Legendary','Mitik':'Mythic','Güvenli Ekipman Setleri':'Safe Gear Sets','Sezon Yolu':'Season Path','Kırıntı Tüccarı':'Crumb Trader',
  'Puan: öldürme, elit, patron ve görevlerden. Sezon bitince yol sıfırlanır; kozmetikler kalır.':'Points come from kills, elites, bosses and quests. The path resets when the season ends; cosmetics stay.',
  '❦ Tohum:':'❦ Seeds:','Tohum:':'Seeds:','Ne verir:':'Grants:','Fiziksel':'Physical','En iyi katliam':'Best killing streak','Haritalar':'Maps','Meydan okumalar':'Challenges','Zincirde:':'In chain:',
  /* Kat Lordları kitabı */
  'Mum Yiyen Saro':'Saro the Candle Eater','Kemik Katip Orrin':'Orrin the Bone Scribe','Boğulmuş Çan Tora':'Tora the Drowned Bell','Su Gelini Maelis':'Maelis the Water Bride','Sessiz Kayıkçı':'The Silent Boatman',
  'Midye Kral Ottar':'Ottar the Mussel King','Dipteki Koro':'The Choir Below','Körük Devi Ymar':'Ymar the Bellows Giant','Dökme Melek Lilja':'Lilja the Cast Angel','Kemik Korist Ruven':'Ruven the Bone Chorister',
  'Çan Kulesi Hayaleti':'The Belfry Ghost','Mezmurcu Selwyn':'Selwyn the Psalmist','Son Vaiz Hilmar':'Hilmar the Last Preacher','Piskoposun Gölgesi':'The Bishop’s Shadow',
  'Mühür Totemleri':'Seal Totems','Yenilmedi':'Not defeated',
  'Etrafına aralıklı ateş halkaları çizer; açık bıraktığı tek boşluğu bul.':'Draws rings of fire around itself; find the one gap it leaves open.',
  'Totemleri yaşadıkça dokunulmazdır; önce totemleri yık.':'Untouchable while its totems stand; break the totems first.',
  'Dama tahtası gibi düşen taşlar; kareler arasında dans et.':'Stones fall like a chessboard; dance between the squares.',
  "Her lord, yenildiği en yüksek dünya kademesine göre kalıcı bir yetenek verir. Kademenin %70'ine kadar ölçülü (×1–1,7), üstünde bereket (×8'e kadar).":'Each lord grants a permanent power based on the highest world tier it was defeated at. Modest up to 70% of the tiers (×1–1.7), bountiful above that (up to ×8).',
  /* Külün On Mührü */
  'I · Renklerin Dili':'I · The Language of Colours','III · Örsün Dili':'III · The Language of the Anvil','VI · Doruk Avcısı':'VI · Peak Hunter','rehber':'guide','2. kata in ve 15 düşman öldür':'Reach floor 2 and kill 15 enemies',
  'Ve iki renk daha var, anlatması zor: Mitik ve İlahi. Mitik eşya tanrıların kullandığı bir silahtır; İlahi ise tanrının kendisinden bir parça. Ben ömrümde bir kez gördüm.':'And there are two more colours, hard to explain: Mythic and Divine. A Mythic item is a weapon the gods used; a Divine one is a piece of the god itself. I have seen it once in my life.',
  'Söküm demir verir; nadir eşyalar ruh, eşsizler kor bırakır. Bunlarla eşyalarını güçlendirirsin, yeni eşya dökersin.':'Salvage gives iron; rare items leave souls, uniques leave embers. With these you strengthen your gear and cast new pieces.',
  "Bölüm Muhafızı'nı yen. Arenada kalmaya çalış; zincir seni geri çeker.":'Defeat the Chapter Guardian. Try to stay in the arena; the chain pulls you back.',
  /* tuş atama */
  'AYARLAR':'SETTINGS','Sol':'Left','Temel saldırı':'Basic attack','Takla':'Dodge','Can iksiri':'Life potion','Mana iksiri':'Mana potion','Hepsini topla':'Pick up everything','Yön okları ve kumanda her zaman çalışır.':'Arrow keys and controllers always work.',
  /* lütuflar, hava, kat olayları */
  'Sersemlere vurmak yer yarar':'Striking stunned foes splits the ground','Plazma':'Plasma','Geri Tepen Yıldırım':'Recoiling Lightning','Geri Tepen Şimşek':'Recoiling Lightning','Elit Kalkanı':'Elite Shield','Yedinci Darbe':'Seventh Blow','Buz +%30, hareket -%10':'Cold +30%, movement -10%','Derinlik Mührü':'Seal of the Depths','Bütün düşmanlar elit · ganimet 2 kat':'All enemies are elite · double loot','Üç Kilitli Kasa · 3 anahtar':'Vault of Three Locks · 3 keys',
  ': anahtar taşıyan 3 elit var':': 3 elites carry the keys',
  'İşkence Sandığı':'Torture Chest','Dalgalara dayan':'Survive the waves','Pusu!':'Ambush!','● KIZIL AY':'● BLOOD MOON',"Kaos Kapısı · canının %20'si":'Chaos Gate · 20% of your life',"Kurban Taşı · canının %15'i":'Sacrifice Stone · 15% of your life',
  "Lanetli Kafatası · al (20 sn'de 25 öldür)":'Cursed Skull · take it (kill 25 in 20 s)',
  '2 kat in':'descend 2 floors','4 kat in':'descend 4 floors','60 düşman öldür':'kill 60 enemies','150 düşman öldür':'kill 150 enemies','1 nadir ya da üstü eşya bul':'find 1 rare or better item','5 elit öldür':'kill 5 elites','3.000 altın kazan':'earn 3,000 gold'
 });
 const cev=s=>trStr12(s)||s;
 /* elit unvanları: ceviri2'deki tablo yalnız tek başına duran unvanı biliyordu */
 const unvan=s=>{for(const t in ET161)if(s.includes(t))s=s.replace(t,ET161[t]);return s;};
 const OGE={Kor:'Ember',Ayaz:'Frost','Cüruf':'Slag',Kutsal:'Holy',kor:'ember',ayaz:'frost','cüruf':'slag',kutsal:'holy'};
 const PWR={'Halkası':'Ring','Ruhları':'Spirits','İzi':'Trail','Yankısı':'Echo','Yağmuru':'Rain','Zinciri':'Chain','Aynası':'Mirror','Çürüklüğü':'Rot'};
 /* şampiyon adı: sıfat + ad, 14_more CHN/CHS */
 const SMP={'Kanlı':'Bloody','Çürük Dişli':'Rot-Toothed','Kör':'Blind','Yedi Yaralı':'Seven-Scarred','Külyutan':'Ash Swallower','Sessiz':'Silent','Demir Çeneli':'Iron-Jawed','Uykusuz':'Sleepless','Lanetli':'Cursed','Kemik Kıran':'Bonebreaker'},
  SAD={'Hıyar Ağa':'Hiyar','Kaşan':'Kashan','Sılık':'Silik','Tırpan':'Tirpan'},
  SRE='('+CHN.join('|')+') ('+CHS.join('|')+')',smp=(a,b)=>(SAD[b]||b)+' the '+(SMP[a]||a);
 D.rx.unshift(
  [new RegExp('^'+SRE+'$'),(m,a,b)=>smp(a,b)],[new RegExp('^'+SRE+' bu katta dolaşıyor$'),(m,a,b)=>smp(a,b)+' roams this floor'],
  [/^([·◆✓]) ([IVX]+ · .+)$/,(m,i,a)=>i+' '+cev(a)],[/^⚿ (.+)$/,(m,a)=>'⚿ '+cev(a)],[/^(\d+)\. kat · (.+)$/,(m,n,a)=>'Floor '+n+' · '+cev(a)],
  [/^(\d+) \/ (\d+) yenildi · Şu anki kademe: (.+)$/,(m,a,b,k)=>a+' / '+b+' defeated · Current tier: '+cev(k)],
  [/^Yenildi · kademe (\d+) · (\d+) kez$/,'Defeated · tier $1 · $2 times'],
  [/^(Kor|Ayaz|Cüruf|Kutsal) (Halkası|Ruhları|İzi|Yankısı|Yağmuru|Zinciri|Aynası|Çürüklüğü)$/,(m,a,b)=>OGE[a]+' '+PWR[b]],
  [/^6 sn'de bir etrafında (kor|ayaz|cüruf|kutsal) halkası patlar$/,(m,a)=>{const e=OGE[a];return 'Every 6 s '+(/^[aeiou]/.test(e)?'an ':'a ')+e+' ring bursts around you';}],
  [/^%([\d.,]+) artırılmış ateş hasarı$/,'$1% increased fire damage'],[/^%([\d.,]+) artırılmış yıldırım hasarı, \+%([\d.,]+) şok$/,'$1% increased lightning damage, +$2% shock'],
  [/^%([\d.,]+) saldırı ve büyü hızı$/,'$1% attack and cast speed'],[/^\+%([\d.,]+) kritik şansı, \+%([\d.,]+) kritik çarpanı$/,'+$1% critical chance, +$2% critical multiplier'],
  [/^%([\d.,]+) artırılmış zırh, %([\d.,]+) can$/,'$1% increased armour, $2% life'],[/^Kan ve demir: %([\d.,]+) can, saniyede ([\d.,]+) can$/,'Blood and iron: $1% life, $2 life per second'],
  [/^(.+?) altınını çaldı! Yakala, 2 katını al\.$/,'stole $1 of your gold! Catch it for double.'],[/^· yakındaki (\d+) dost: \+%([\d.,]+) hasar, \+%([\d.,]+) direnç$/,'· $1 allies nearby: +$2% damage, +$3% resistance'],
  [/^İşkence Sandığı · (\d+) kor \((\d+)\)$/,'Torture Chest · $1 embers ($2)'],
  [/^Beceri (\d)$/,'Skill $1'],[/^%([\d.,]+) can emme$/,'$1% life steal'],
  [/^◎ Oturum hedefi: (.+) · (\+[\d.,]+[KMB]?) altın$/,(m,a,b)=>'◎ Session goal: '+cev(a)+' · '+b+' gold'],[/^Oturum hedefi: (.+?) · (\+.+)$/,(m,a,b)=>'Session goal: '+cev(a)+' · '+b],
  [/^hedef ~([\d.,]+) sa$/,'target ~$1 h'],[/^✓ fethedildi · ([\d.,]+) sa$/,'✓ conquered · $1 h'],
  [/^⇧ Derinlik ×([\d.,]+)$/,'⇧ Depth ×$1'],[/^☠ Muhafız bekliyor ⇧ Derinlik ×([\d.,]+)$/,'☠ Guardian awaits ⇧ Depth ×$1'],
  [/^(\d+) kristal$/,'$1 crystals'],[/^(\d+) tohum$/,'$1 seeds'],[/^Sezon (\d{4}-\d+)$/,'Season $1'],[/^Sv (\d+)$/,'Lv $1'],
  [/^Kasaba (\S+) · Bağ (\S+)$/,'Town $1 · Bond $2'],
  [/^(.+ Ruhu) seninle$/,(m,a)=>cev(a)+' is with you'],
  [/^Silah: (.+) · Zırh: (.+)$/,(m,a,b)=>'Weapon: '+cev(a)+' · Armour: '+cev(b)],
  [/^· (.+) ödüllü · (\d+) sn içinde tam ödül$/,(m,a,b)=>'· '+trEnemy12(unvan(a))+' bounty · full reward within '+b+' s']
 );
 {const en=trEnemy12;trEnemy12=function(n){return en(typeof n==='string'?unvan(n):n);};}
 /* genel çeviri 140 harften uzunu atlar; sözlükte tam karşılığı olan uzun metni yine de çevir */
 {const tr=trStr12;trStr12=function(t){const r=tr(t);if(r!=null||t.length<=140||LANG12!=='en')return r;const k=t.trim(),e=D.ui[k];return e?t.replace(k,e):null;};}
 /* hava bildirimi '❄ Kar · …' parçalı basılır: açıklama başında nokta ile gelir */
 TC12.clear();for(const w of WX)if(w.d){const e=cev(w.d);if(e!==w.d)D.ui['· '+w.d]='· '+e;}
 if(LANG12==='en')try{trNode12(document.body);}catch(e){}
}
