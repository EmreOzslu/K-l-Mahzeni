/* 305 · Kül Mızrakçısı: hazırlık, bırakış sonrası yük boşaltma ve gard dönüşü.
   Oyun referansları yalnız hareket fikri; hiçbir klip veya zamanlama kopyalanmadı. */
{
 // [key, setup chest pitch/yaw/roll + head, recovery chest pitch/yaw/roll + head]
 // Stock contact key, weapon/hands, feet, root, timing and all gameplay remain intact.
 const refinements305=[
  ['m_firlat',[-.086,.124,.022,.015],[.106,-.074,-.028,-.047]], // Pantheon Q: read wind-up and unweighted return
  ['m_sicrama',[.055,.021,-.030,-.018],[.083,-.024,.026,-.014]], // landing compression then chest open
  ['m_kasirga',[-.056,.194,.015,-.021],[.053,-.164,-.082,.012]], // Xin Zhao R: chest follows after sweep, not before cue
  ['m_hucum',[.082,.033,-.012,-.037],[.039,.081,-.032,-.019]], // shoulder line quiet, braking downstroke
  ['m_yagmur',[-.083,.040,.035,.046],[.052,-.031,-.017,-.046]], // lift posture; let VFX stay behind the release
  ['m_duvar',[.018,-.068,.043,-.024],[.060,.026,.032,-.018]], // stable brace differs from the moving rush
  ['m_yer',[-.061,.032,.047,.027],[.100,-.044,-.039,-.060]], // slow heavy downstroke return
  ['m_simsek',[-.021,.022,.031,.013],[.021,-.056,-.051,.026]], // small upper-body recoil
  ['m_sancak',[-.045,.048,-.037,.016],[.035,-.019,.036,-.013]], // deliberately upright ritual, no phantom strike
  ['m_ejder',[-.053,.134,.051,.019],[.043,-.143,-.060,-.027]]  // braking after the existing broad finish
 ];
 const add305=(p,d,k=1)=>({...p,chX:(p.chX||0)+d[0]*k,chY:(p.chY||0)+d[1]*k,chZ:(p.chZ||0)+d[2]*k,hd:(p.hd||0)+d[3]*k});
 for(const [key,wind,settle] of refinements305){
  const q=SKILLPOSE279.find('rahibe',SKILLS[key]);if(!q||q.keys.length!==6)continue;
  const t=q.keys;
  // Use the existing timeline. Keep the release pose exactly at its authored position
  // and expose a recovery inside the already-present final interval, never after it.
  t[1]=[t[1][0],add305(t[1][1],wind,.42)];
  t[2]=[t[2][0],add305(t[2][1],wind)];
  t[4]=[t[4][0],add305(t[4][1],settle)];
 }
}
