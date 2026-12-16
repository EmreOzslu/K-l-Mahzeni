export function ashBossStage017(hp,max,two,three){
 if(!(hp>0&&max>0))return 0;
 if(!two&&hp<max*.5)return 2;
 if(!three&&hp<max*.22)return 3;
 return 0;
}
export function patchBossPhase017(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P017 boss transition anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function bossAI(e,dt,d,dx,dz,slow){",ashBossStage017.toString()+`
function ashSoloBoss017(e){return !!(e?.boss&&!e.lord&&!e.dead&&!NET.on&&!NET.cosm&&realFloor(Z)&&ashBasicEligible642(Z));}
function ashWardBoss017(e){
 return ashSoloBoss017(e)&&e.phT>0&&!e.bm?.pil?.some(p=>!p.dead);
}
function ashWardLine017(e){
 const prev=hud09BossAff(e);
 return ashWardBoss017(e)?'<b style="color:#f8d698">'+T16('Evreden geçiyor · doğrudan vuruşlar sekebilir','Phase change · direct hits may deflect')+'</b>'+(prev?' · '+prev:''):prev;
}
function bossAI(e,dt,d,dx,dz,slow){`);
 once(`if(!e.ph2&&e.hp<e.max*.5){e.ph2=1;bossPhase(e,2);}
 if(!e.ph3&&e.hp<e.max*.22){e.ph3=1;bossPhase(e,3);after(1.4,()=>{if(!e.dead)doPattern(e,'summon',d,dx,dz);});}`,`
 if(ashSoloBoss017(e)){
  const n=ashBossStage017(e.hp,e.max,e.ph2,e.ph3);
  if(n){
   if(n===2)e.ph2=1;
   else{e.ph3=1;after(1.4,()=>{if(!e.dead)doPattern(e,'summon',d,dx,dz);});}
   bossPhase(e,n);
   // Same blocking feedback as the existing phase guard, beginning on its
   // actual first frame. Keep every live effect and the existing DoT ticks.
   e.shieldT=Math.max(e.shieldT||0,.1);
   return 0;
  }
 }else{
  if(!e.ph2&&e.hp<e.max*.5){e.ph2=1;bossPhase(e,2);}
  if(!e.ph3&&e.hp<e.max*.22){e.ph3=1;bossPhase(e,3);after(1.4,()=>{if(!e.dead)doPattern(e,'summon',d,dx,dz);});}
 }`);
 once("haskAffLine016(tg));","(haskOwns557(Z,tg)?haskAffLine016(tg):ashWardLine017(tg)));");
 return s;
}
