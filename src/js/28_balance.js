/* ================= DENGE: oyun %30 daha zor · kademe arttıkça ganimet üstel artar ================= */
{const _zm9=zoneMul;zoneMul=function(z){const m=_zm9(z);if(m&&typeof m==='object'&&!(z&&(z.train||z.pvp))){m.hp*=1.3;m.dmg*=1.3;}return m;};}
function tierLoot(){const t=(P&&P.tier)||0;return{rar:.15*t+.012*t*t,up:Math.min(.45,.018*t),qty:Math.min(.7,.035*t),myth:t*.35+t*t*.02,div:t*t*.05};}
{const _rr9=rollRarity;rollRarity=function(b){const L=tierLoot();let r=_rr9((b||0)+L.rar);if(r>=1&&r<4&&chance(L.up))r++;return r;};}
{const _dl9=dropLoot;dropLoot=function(x,z,rar,boss){_dl9(x,z,rar,boss);if(guestNet())return;const L=tierLoot();
 if(chance(L.qty))_dl9(x+R(-.6,.6),z+R(-.6,.6),rar,false);
 if(L.myth>0&&chance(MY_ODDS*L.myth*(boss?5:rar===2?2:1)))dropItem(makeMythic(Z.alvl),x,z);
 if(L.div>0&&chance((1/100000)*L.div*(boss?10:rar===2?3:1)))dropItem(makeDivine(Z.alvl),x,z);};}
