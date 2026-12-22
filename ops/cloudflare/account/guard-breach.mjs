/* Closed-beta combat: Knight Shield Charge beats the ordinary timed Shield affix,
 * but never a boss, floor warden or scripted immunity. No loot/save changes. */
export function patchGuardBreach(s){
 const edit=(a,b)=>{
  if(s.split(a).length!==2)throw new Error('Guard breach anchor mismatch');
  s=s.replace(a,()=>b);
 };
 const raise="t.kal=R(8,10);e.shieldT=2.5;sfx('shield');";
 const expire="}else if(e.shieldM)e.shieldM.visible=false;";
 const hit="o=o||{};if(e.shieldT>0){if(!surface265.blocked(e,s,o,FOLEY281.block(s,o)))";
 edit(raise,"t.kal=R(8,10);e.shieldT=2.5;e.ashEliteShield=true;sfx('shield');");
 edit(expire,"}else{e.ashEliteShield=false;if(e.shieldM)e.shieldM.visible=false;}");
 edit(hit,"o=o||{};if(e.shieldT>0&&e.ashEliteShield)ashGuardBreach(e,s,o);if(e.shieldT>0){if(!surface265.blocked(e,s,o,FOLEY281.block(s,o)))");
 const anchor="function dealHit(e,s,mult,o){";
 const runtime=`
const ashGuardBreach=(()=>{
 const heard=new WeakSet(), brass=[[.95,.73,.40],[1,.91,.70]];
 return (e,s,o)=>{
  const d=P?.dashS,z=Z;
  if(SET.guardBreach633===false||MODE!=='play'||P?.cls!=='sovalye'||P.dead||NET.on||NET.cosm||
     z?.kind!=='dungeon'||z.floor<1||z.floor>5||!realFloor(z)||z.boss||z.train||z.pvp||z.prolog10||
     e.boss||e.guard||e.lord||e.bm?.pil||e.ltot||e.phT>0||e.bshT>0||e.dummy||e.dummy10||e.ally||e.hidden||e.gone||e.pvp!=null||
     !e.aff?.includes('kalkan')||!d||d.back||d.s!==s||!d.hit?.has(e)||s?.key!=='s_kalkan'||s.cosm||s.call||o.kb!==4)return false;

  // Only the real charge is allowed to continue through the affix; the
  // ordinary damage/hurt/stun path runs once below this gate.
  e.ashEliteShield=false;e.shieldT=0;
  if(e.shieldM)e.shieldM.visible=false;
  if(!heard.has(d)){heard.add(d);sfx('shatter');}
  // Subtle deterministic sparks share the pool. Reduced motion still
  // has the actual shield removal, sound and native hit reaction.
  if(FX13.on&&!SET.nf12&&!KOR182.reduce.matches&&PA.alive<PA.n*.62){
   const n=LOW?3:5,y=e.shieldM?.position.y??.9;
   const x=e.x-d.dx*.19,q=e.z-d.dz*.19;
   for(let i=0;i<n;i++){
    const lane=2*i/(n-1)-1;
    PA.emit(x+d.dz*lane*.11,y+.14*(1-Math.abs(lane)),q-d.dx*lane*.11,
     d.dx*.8+d.dz*lane*3.1,.9+1.55*(1-Math.abs(lane)),d.dz*.8-d.dx*lane*3.1,
     .24,.084,brass[i%2],8,1.6,-.3,.61);
   }
  }
  return true;
 };
})();
`;
 edit(anchor,runtime+'\n'+anchor);
 return s;
}
