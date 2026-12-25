/* ===== x111 · N18 · İngilizce modda kalan Türkçe arayüz metinleri (tools/i18n_audit.py, 2026-12-07: 41 metin → 0) =====
   1) Çevirmen düzeltmesi: bir kez çevrilen metin düğümü kod tarafından yeniden Türkçeye yazılınca (nodeValue/characterData)
      TRD12 onu "çevrildi" sanıp atlıyordu (ör. MİTİK, görev satırı). Artık düğümün son çevrilmiş değeri tutulur; değer değişmişse yeniden çevrilir.
   2) 140 karakterden uzun metinler yalnız TAM sözlük eşleşmesiyle çevrilir (DualShock / klavye yardımı gibi).
   3) İlk tarama, sonraki sözlük dosyaları (en15, en21, bu dosya) yüklenmeden yapılıp "çevirisi yok" önbelleğe yazılıyordu:
      yükleme bitince önbellek boşaltılır ve sayfa bir kez yeniden taranır (MİTİK, efsanelerin ötesinden).
   4) Eksik sözlük + kalıp (rx) kayıtları. Yalnız LANG12==='en' iken etkilidir. */
if(typeof EN12D!=='undefined'){
Object.assign(EN12D.ui,{
 'Yüzey Kazıcısı':'Surface Digger','Mum Taşıyıcı':'Candle Bearer','Merdiven Sayıcı':'Stair Counter','Merdiven Yürüyücüsü':'Stair Walker','Mahzen Faresi':'Crypt Rat','Dehliz Avcısı':'Tunnel Hunter',
 'İlk Kül':'First Ash','Fırtına Çocuğu':'Child of the Storm','menü':'menu','Yükseliş · Pasif Ağaç':'Ascension · Passive Tree','Yükseliş':'Ascension','Özet':'Summary','Pasif Ağaç':'Passive Tree',
 'Yol & Uyanış':'Path & Awakening','Güç Kodeksi':'Power Codex','Beceri Dalları':'Skill Branches','Avlu Ağacı':'Courtyard Tree','sekme seç':'select tab','sekme':'tab','geri':'back','kapat':'close',
 'Kare hızı hedefi':'Frame rate target','Raporu göster':'Show report','FPS kara kutusu':'FPS black box',
 'Son 5 dakikanın kare hızı ve her takılmanın anı. Takılma olunca buraya gelip Kopyala → bize gönder.':'Frame rate of the last 5 minutes and the moment of every stutter. When it stutters, come here and Copy → send it to us.',
 'Yerde göster':'Show on ground','Hepsi':'All','Büyülü+':'Magic+','Nadir+':'Rare+',
 'Altındaki ekipman yere düşmez, malzemeye erir. Yükseltme olan eşya her zaman düşer.':'Gear below this does not drop; it melts into materials. Upgrades always drop.',
 'Birleşik':'Merged','Önemli':'Important','Kapalı':'Off','Açık':'On','Hasar sayıları':'Damage numbers','Savaşta ikincil arayüzü soldur':'Fade secondary HUD in combat',
 'Ana menü':'Main menu','Ana menüye dön':'Back to main menu','Akıllı iksir: açık':'Smart potion: on','Akıllı iksir: kapalı':'Smart potion: off','Akıllı iksir':'Smart potion',
 'Yüksek (güçlü ekran kartı)':'High (strong graphics card)','Orta':'Medium','Düşük':'Low','Oto':'Auto',
 'Klavye: WASD hareket · Space/fare temel beceri · 1–4 beceriler · Shift takla · Q/E iksir · F etkileşim · T portal · I çanta · K beceriler · P gelişim. Fare imleci nişan alır; dokunmatikte en yakın düşmana kendiliğinden nişan alınır.':'Keyboard: WASD move · Space/mouse basic skill · 1–4 skills · Shift dodge · Q/E potions · F interact · T portal · I bag · K skills · P progression. The mouse cursor aims; on touch the nearest enemy is targeted automatically.',
 'DualShock 4 (Diablo IV düzeni): sol çubuk hareket · sağ çubuk nişan · ✕ temel vuruş/etkileşim · □ ana beceri · △ beceri 2 · R1 beceri 3 · R2 beceri 4 · ○ takla/inme · L1 can iksiri · L2 mana iksiri · ↓ portal · → binek · ← beceriler · ↑ etkileşim · Options çanta · Share gelişim · L3 etiket filtresi · R3 yakınlaştır · menüde yön tuşları + ✕, ○ kapat.':'DualShock 4 (Diablo IV layout): left stick move · right stick aim · ✕ basic attack/interact · □ main skill · △ skill 2 · R1 skill 3 · R2 skill 4 · ○ dodge/dismount · L1 health potion · L2 mana potion · ↓ portal · → mount · ← skills · ↑ interact · Options bag · Share progression · L3 label filter · R3 zoom · in menus D-pad + ✕, ○ closes.',
 'DualShock 4 (Diablo IV düzeni): sol çubuk hareket · sağ çubuk nişan · ✕ temel vuruş/etkileşim · □ ana beceri · △ beceri 2 · R1 beceri 3 · R2 beceri 4 · ○ takla/inme · L1 can iksiri · L2 mana iksiri · ↓ portal · → binek · ← beceriler · ↑ etkileşim · Options çanta · Share menü çekmecesi · Start ayarlar · L3 etiket filtresi · R3 yakınlaştır · menüde yön tuşları + ✕, ○ kapat.':'DualShock 4 (Diablo IV layout): left stick move · right stick aim · ✕ basic attack/interact · □ main skill · △ skill 2 · R1 skill 3 · R2 skill 4 · ○ dodge/dismount · L1 health potion · L2 mana potion · ↓ portal · → mount · ← skills · ↑ interact · Options bag · Share menu drawer · Start settings · L3 label filter · R3 zoom · in menus D-pad + ✕, ○ closes.',
 'TURN rölesi':'TURN relay','(turn:host:port|kullanıcı|şifre)':'(turn:host:port|user|password)','Geliştirici':'Developer','Varlık Atölyesi (F9)':'Asset Workshop (F9)',
 'Ayrı sayfada aç ↗':'Open in new page ↗','Geliştirici Stüdyosu (F8)':'Developer Studio (F8)','Köşe tetiği (sol üst, basılı tut)':'Corner trigger (top left, hold)',
 'Etrafı keşfet (hareket et)':'Explore around (move)','Bir iksir iç':'Drink a potion',
 'Okunaklı küçük yazı':'Legible small text','Yeminler':'Oaths','Renk körü paleti':'Colour-blind palette','Sade hasar sayıları':'Simple damage numbers','Efekt yoğunluğu':'Effect density','Ekran sarsıntısı':'Screen shake'});
EN12D.rx.unshift(
 [/^([➤✓·•]\s*)?(\d+) düşman öldür$/,'$1Kill $2 enemies'],
 [/^([➤✓·•]\s*)?Etrafı keşfet \(hareket et\)$/,'$1Explore around (move)'],
 [/^([➤✓·•]\s*)?Bir iksir iç$/,'$1Drink a potion'],
 [/^(\d+)\/(\d+) · Kül Fırtınasında (\d+) düşman öldür$/,'$1/$2 · Kill $3 enemies in the Ash Storm'],
 [/^Kül Fırtınasında (\d+) düşman öldür$/,'Kill $1 enemies in the Ash Storm'],
 [/^Sezon: (.+)$/,(m,a)=>'Season: '+(EN12D.ui[a]||a)],
 [/^· (\d+) düğüm ayrıldı$/,'· $1 nodes allocated'],
 [/^(\d+) puan$/,'$1 points'],
 [/^· Kül Kalesi$/,'· Ash Keep'],
 [/^Ekran (\d+) Hz · şu an (\d+) FPS hedef · GPU: (.*)$/,'Display $1 Hz · now $2 FPS target · GPU: $3'],
 [/^Gelişmiş ayarlar \((\d+)\)$/,'Advanced settings ($1)'])
}
/* 1) değişen düğümü yeniden çevir */
const TRV111=new WeakMap()
if(typeof trNode12==='function'){const _tn=trNode12
trNode12=function(n){if(n&&n.nodeType===3&&TRD12.has(n)){if(TRV111.get(n)===n.nodeValue)return
TRD12.delete(n)
}const r=_tn.apply(this,arguments)
if(n&&n.nodeType===3&&TRD12.has(n))TRV111.set(n,n.nodeValue)
return r
}}
/* 2) uzun metin: tam sözlük eşleşmesi ya da aşağıdaki uzun kalıplar */
const LRX111=[[/^Ekran (\d+) Hz · şu an (\d+) FPS hedef · GPU: ([\s\S]*?)\. Oto = [\s\S]*$/,'Display $1 Hz · now $2 FPS target · GPU: $3. Auto = on a 90+ Hz display it tries the display rate; if it cannot hold it, or the quality level drops, it gives up speed before image and returns to 60 (at most 2 tries).']]
if(typeof trStr12==='function'){const _ts=trStr12
trStr12=function(t){const k=t&&t.trim()
if(k&&k.length>140){if(EN12D.ui[k])return t.replace(k,EN12D.ui[k])
for(const[re,to]of LRX111)if(re.test(k))return t.replace(k,k.replace(re,to))
}
return _ts.apply(this,arguments)
}}
/* 3) sözlükler tamamlandı: önbelleği boşalt, bir kez yeniden tara */
if(typeof LANG12!=='undefined'&&LANG12==='en'){const re111=()=>{try{TC12.clear()
trNode12(document.body)
}catch(e){}}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',re111)
else setTimeout(re111,0)
}

/* günlük görev adları (13_content QD şablonları; takip kutusu ve panel) */
try{Object.assign(EN12D.ui,{'beceri kullan':'use skills'})
EN12D.rx.unshift([/^(\d+) beceri kullan$/i,'Use $1 skills'],[/^(\d+) kat bekçisi sandığı aç$/i,'Open $1 floor guardian chests'],[/^(\d+) nadir\/elit düşman öldür$/i,'Kill $1 rare/elite enemies'],
 [/^(\d+) kat in$/i,'Descend $1 floors'],[/^(\d+) düşman öldür$/i,'Kill $1 enemies'],[/^(\d+) kayıp maceracı kurtar$/i,'Rescue $1 lost adventurers'])}catch(e){}
