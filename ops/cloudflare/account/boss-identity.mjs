export function ashStoryBoss028(z,e,expected,finalDepth,isReal){
 return !!(isReal&&z?.boss&&!z.lordArena&&z.ff===finalDepth&&expected&&e?.boss&&e===z.bossE&&e.t===expected&&
  !e.guard&&!e.lord&&!e.mid&&!e.mapBoss&&!e.practice10&&!e.heart&&!e.wboss&&!e.sea);
}
export function ashStoryRewardLabel028(first,tr){
 return first?(tr?'İLK ZAFER ÖDÜLÜ':'FIRST VICTORY REWARD'):
  (tr?'TEKRAR · SÜREYE BAĞLI':'REPEAT · PLAYTIME REQUIRED');
}
export function patchBossIdentity028(s){
 const once=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P028 boss identity anchor '+a.slice(0,92));s=s.slice(0,i)+b+s.slice(i+a.length);};
 once("function bossDefeated(e){",ashStoryBoss028.toString()+'\n'+ashStoryRewardLabel028.toString()+`
const ashGivenStoryGear028=new WeakSet();
function ashStoryReward028(z,e){
 const expected=ACTS[z?.act]?.boss;
 return ashStoryBoss028(z,e,expected,FLOORS_PER_ACT,realFloor(z))?BUNI.find(b=>b.boss===z.act):null;
}
function bossDefeated(e){`);
 once(" {const bu=BUNI.find(b=>b.boss===act),first=P.acts<act+1;\n  if(bu){",
      " {const bu=ashStoryReward028(Z,e),first=P.acts<act+1;\n  if(bu&&!ashGivenStoryGear028.has(e)){\n   ashGivenStoryGear028.add(e);");
 once(" const r=_bc.apply(this,arguments),z=Z,a=ACTS[z?.act];\n // Wardens also fill bossE for the health bar. Only the story arena passes\n // its actual enemy here; require the area boss definition, not the card text.\n if(!z?.boss||z.lordArena||!realFloor(z)||!a||!e?.boss||e!==z.bossE||e.t!==a.boss||\n    e.guard||e.lord||e.mid||e.mapBoss||e.practice10||e.heart||e.wboss||e.sea)return r;\n const bu=BUNI.find(b=>b.boss===z.act),d=$('#bossin');",
      " const r=_bc.apply(this,arguments),bu=ashStoryReward028(Z,e),d=$('#bossin');\n if(!bu){d?.querySelector('.bl8')?.remove();return r;}");
 once("T16('YALNIZCA BU BOSS DÜŞÜRÜR','ONLY THIS BOSS DROPS IT')",
      "ashStoryRewardLabel028(P.acts<Z.act+1,SET.lang!=='en')");
 return s;
}
