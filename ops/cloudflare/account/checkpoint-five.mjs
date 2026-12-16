export function earnedFive025(zone,player,chest,witness,online){
 if(online||zone?.kind!=='dungeon'||zone.floor!==5||zone.act!==0||zone.pvp||zone.train||
    player?.dead||player?.ckpt?.[0]>=5||
    !witness?.dead||!zone.enemies?.includes(witness))return false;
 if(zone.lord)return !!(zone.lordArena&&zone.lord.dead&&zone.lord.e===witness&&witness.lord===zone.lord.L);
 return !zone.boss&&zone.exitIt?.hidden===false&&!!witness.guard&&chest?.kind==='gchest'&&chest.used===true&&!!zone.inter?.includes(chest);
}
export function patchCheckpointFive025(s){
 const once=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P025 checkpoint anchor '+a.slice(0,92));s=s.slice(0,i)+b+s.slice(i+a.length);};
 once("function addGuardChest(z,x,y){","const ashGuardProof025=new WeakMap();\n"+earnedFive025.toString()+`
function ashEarnFive025(z,p,it,witness=ashGuardProof025.get(it)){
 if(!earnedFive025(z,p,it,witness,NET.on))return false;
 (p.ckpt||={})[0]=5;sfx('bell');return true;
}
function addGuardChest(z,x,y,guard025){`);
 once("if(e.guard)addGuardChest(Z,e.x,e.z);","if(e.guard)addGuardChest(Z,e.x,e.z,e);");
 once("z.inter.push({kind:'gchest',x,z:y,r:1.7,label:'Bekçi Sandığı',g,act:function(){openGuardChest(this);}});}",
      "const chest025={kind:'gchest',x,z:y,r:1.7,label:'Bekçi Sandığı',g,act:function(){openGuardChest(this);}};z.inter.push(chest025);if(z.floor===5&&guard025)ashGuardProof025.set(chest025,guard025);}");
 once(" P.keys=(P.keys||0)+1;\n if(lordStopsDescent46(Z))",
      " const earned025=ashEarnFive025(Z,P,it);\n P.keys=(P.keys||0)+1;\n if(lordStopsDescent46(Z))");
 once(" else banner('Kat Anahtarı','Alt katın mührü kırıldı · +1 Mühür Anahtarı ('+P.keys+')');",
      " else if(earned025)banner(T16('Beşinci kata dönüş açıldı','Return to floor five unlocked'),T16('Kat anahtarı alındı','Floor key obtained'));\n else banner('Kat Anahtarı','Alt katın mührü kırıldı · +1 Mühür Anahtarı ('+P.keys+')');");
 once(" if(src&&ex&&!ex.hidden)ON.emit('wardenChestOpen',Z,it);}",
      " if(earned025)try{window.__saveNow?.();}catch(_){}\n if(src&&ex&&!ex.hidden)ON.emit('wardenChestOpen',Z,it);}");
 once(" const ex=Z.exitIt;if(ex){ex.hidden=false;if(ex.g)ex.g.visible=true;if(Z.seal)Z.seal.visible=false;}save();};}",
      ` const ex=Z.exitIt;if(ex){ex.hidden=false;if(ex.g)ex.g.visible=true;if(Z.seal)Z.seal.visible=false;}
 if(ashEarnFive025(Z,P,null,e)){
  msg(T16('Beşinci kata dönüş açıldı','Return to floor five unlocked'));
  try{window.__saveNow?.();}catch(_){}
 }save();};}`);
 once("P.ckpt=P.ckpt||{};if(isCkpt(f)&&!(P.ckpt[act]>=f))","P.ckpt=P.ckpt||{};if((f!==5||NET.on)&&isCkpt(f)&&!(P.ckpt[act]>=f))");
 once("  const line=phase===1;\n  const dmg=Math.min(e.dmg*.75,ST.maxHp*.10);",
      "  const line=phase===1;\n  msg(line?tr('Ağır hamle: çizgiden yana çık.','Heavy strike: step out to the side.'):tr('Halka: önce uzaklaş, sonra açığa yüklen.','Ring: move out, then press the opening.'));\n  const dmg=Math.min(e.dmg*.75,ST.maxHp*.10);");
 return s;
}
