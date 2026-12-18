/* Ayrı hazırlık ve toparlanma siluetleri. Gard, temas anahtarı ve süre sabit. */
{
 function accents(keys,cue,rows){
  if(!keys||keys.length<6)return;
  const i=keys.findIndex(([t])=>Math.abs(t-cue)<1e-6);
  if(i<2||i>=keys.length-2)return;
  for(const [j,d] of [[i-1,rows[0]],[i+1,rows[1]],[keys.length-2,rows[2]]]){
   const pose=keys[j][1];
   for(const k of Object.keys(d))pose[k]=(pose[k]||0)+d[k];
  }
 }
 // İki elle yüklen, gövdenin ağırlığını darbeden sonra kısa süre önde taşı.
 accents(ANIMS.scene353_ezici_darbe,.42,[
  {chX:-.09,chY:.12,lg:.08,fw:-.045,aR:-.13,aL:-.17},
  {chX:.10,chY:-.07,lg:.09,fw:.045},
  {chX:.045,lg:.055,fw:.018}
 ]);
 // Öndeki el odağı toplarken arka omuz kapanır; atışın ardından eller ayrı zamanda döner.
 const q=SKILLPOSE279.find('cadi',SKILLS.c_atestopu);
 if(q?.mode==='pose'&&ANIMS[q.id]===q.keys)accents(q.keys,q.cue,[
  {aR:.22,aL:-.25,aRz:-.12,aLz:.14,chY:.16,chZ:-.065,lg:.052},
  {aR:-.18,aL:.28,aRz:-.13,aLz:.15,chX:.082,chY:-.14,lg:.065},
  {aR:.10,aL:-.13,aLz:.08,chY:-.05}
 ]);
}
