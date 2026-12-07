/* ================= R4 ön iş · Kullanılmayan CC0 modelleri oda süslemesine bağla =================
   Hazine sandığı (süs), kazma/kürek (maden köşesi), duvar feneri, kaya kümeleri (açık alan). Hepsi LOW'da kapalı (dressRoom zaten atlar).
   Sanayi lambası (üslup dışı), avize (kamera önünü kapatır) ve kapı mandalı (çok küçük) bilerek kullanılmadı. */
try{
 DRESS.crypt.push(['treasure_chest',.55,'wall'],['picke_dirty_01',.95,'wall'],['rusted_spade_01',1,'wall'],['lantern_chandelier_01',.55,'trophy']);
 DRESS.wild.push(['rock_face_01',1.5,'wall'],['rock_moss_set_01',.55,'floor'],['namaqualand_boulder_05',.75,'floor']);
}catch(e){console.warn('r4a',e);}
