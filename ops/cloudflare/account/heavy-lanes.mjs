export function ashHeavyConflict014(o,e,tg){
 if(!o||o.own!=='e'||!(o.dmg>0)||o.t>=o.delay||o.src===e||
  o.src?.dead&&o.cancelOnDeath)return false;
 const a=o.src?.d?.ai;
 if(!(o.src?.boss||o.src?.guard||a==='slammer'||a==='leaper'||a==='charger'||o.warnKind264==='rush'))return false;
 const dx=(o.x??o.src?.x)-tg.x,dz=(o.z??o.src?.z)-tg.z;
 // Resolve independently in distant rooms. Long hazards remain relevant
 // across their announced path even if their line origin is outside this radius.
 if(o.shape==='line'){
  const f=dx*Math.sin(o.ang)+dz*Math.cos(o.ang),perp=dx*Math.cos(o.ang)-dz*Math.sin(o.ang);
  return Math.abs(perp)<o.w*.5+2.4&&f<2.4&&f>-(o.len+2.4);
 }
 const r=2.4+(o.r||0);
 return dx*dx+dz*dz<r*r;
}
export function patchHeavyLanes014(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P014 lane anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function basicAI(e,dt,d,dx,dz,slow){",ashHeavyConflict014.toString()+`
function ashHeavyTurn014(e,tg){
 if(NET.on||tg!==P||e.boss||e.guard||e.summon||Z.floor>5||!realFloor(Z)||!ashBasicEligible642(Z))return true;
 for(const o of Z.tele)if(ashHeavyConflict014(o,e,tg))return false;
 return true;
}
function basicAI(e,dt,d,dx,dz,slow){`);
 once("d>2.8&&d<8.5&&los&&tg===P&&packTurn011(e,tg)","d>2.8&&d<8.5&&los&&tg===P&&ashHeavyTurn014(e,tg)&&packTurn011(e,tg)");
 once("d>3&&d<10&&los&&tg===P&&packTurn011(e,tg)","d>3&&d<10&&los&&tg===P&&ashHeavyTurn014(e,tg)&&packTurn011(e,tg)");
 once("else if(e.cd<=0&&packTurn011(e,tg)){\n  if(ai==='slammer')","else if(e.cd<=0&&(ai!=='slammer'||ashHeavyTurn014(e,tg))&&packTurn011(e,tg)){\n  if(ai==='slammer')");
 return s;
}
