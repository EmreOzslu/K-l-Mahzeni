export function ashTierTactics026(t){
 if(!Number.isInteger(t)||t<4||t>23)return 0;
 return t>=12?2:1;
}
export function patchTierTactics026(s){
 const once=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P026 tier tactics anchor '+a.slice(0,92));s=s.slice(0,i)+b+s.slice(i+a.length);};
 once("function basicAI(e,dt,d,dx,dz,slow){",ashTierTactics026.toString()+`
function ashEnemyTactics026(z,e,tg){
 if(NET.on||NET.cosm||NET.tg||tg!==P||e.rar!==0||e.guard||e.boss||e.summon||e.puppet||
    e.dummy||e.dummy10||z?.kind!=='dungeon'||z.pvp||z.train||z.kuyu||z.lordArena||!realFloor(z))return 0;
 return ashTierTactics026(z.tactics026);
}
function basicAI(e,dt,d,dx,dz,slow){`);
 once("z.seed=seed;z.ff=ff;z.depth=Math.pow(1.022,ff-1);","z.seed=seed;z.ff=ff;z.tactics026=P.tier;z.depth=Math.pow(1.022,ff-1);");
 // Existing blocked probe and stamina windows stay authoritative. Only change the
 // heading of a basic archer's retreat, never its attacks or movement speed.
 once("   if(!blocked(e.x-ux*.65,e.z-uz*.65,e.r))mvAway(e,tx,tz,td||1,s);",
      `   const tactical026=ai==='ranged'&&e.d.bow?ashEnemyTactics026(Z,e,tg):0;
   const side026=e.tm.lane||(Math.floor(e.x+e.z)%2===0?1:-1);
   const dx026=(-ux*.8+uz*side026*.6),dz026=(-uz*.8-ux*side026*.6);
   if(tactical026===2&&td>1.2&&!blocked(e.x+dx026*.65,e.z+dz026*.65,e.r)){
    e.tm.lane=side026;moveEnt(e,dx026*s,dz026*s,e.r);
   }else if(!blocked(e.x-ux*.65,e.z-uz*.65,e.r))mvAway(e,tx,tz,td||1,s);`);
 once("  const a=(e.tm.lane||1)*.86*clamp((gd-reach)/2,0,1),sn=Math.sin(a),cs=Math.cos(a);",
      "  const cap026=ashEnemyTactics026(Z,e,tg)?1.03:.86;\n  const a=(e.tm.lane||1)*cap026*clamp((gd-reach)/2,0,1),sn=Math.sin(a),cs=Math.cos(a);");
 once(" function tierBlock(){\n  const i=good(P.tier,0,TIERS.length-1)?P.tier:0;",
      ` function tierBlock(){
  const i=good(P.tier,0,TIERS.length-1)?P.tier:0;
  const tactical026=ashTierTactics026(i),solo026=!NET.on&&!NET.cosm&&!NET.tg;
  const risk026=solo026&&tactical026?'<div class="w626sub">'+(tactical026===2?T('Mahzende: geniş çevirme; yakın mesafede okçular çapraz geri çekilir.','In dungeons: wider flanks; nearby archers retreat diagonally.'):T('Mahzende: bazı düşmanlar daha geniş açıyla çevirir.','In dungeons: some enemies flank at wider angles.'))+'</div>':'';`);
 once("+'</span></div>'+stats(TIERS[i])+","+'</span></div>'+stats(TIERS[i])+risk026+");
 return s;
}
