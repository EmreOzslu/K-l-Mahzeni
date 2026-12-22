// Keep basic inputs unchanged. Each zone ranks ordinary enemies once, by
// their original roster threat (not by current life or the player's blows).
export function ashBasicEligible642(z){return !!(z&&(z.kind==='dungeon'||z.kind==='map')&&!z.prolog10&&!z.trial&&!z.wave&&!z.drill416&&!z.train&&!z.pvp);}
export function ashBasicKey642(key){
 switch(key){case 's_yarma':case 'c_kivilcim':case 'a_hizli':case 'b_atis':case 'r_kesik':case 'z_savur':case 'y_kesik':case 'm_durtus':return true;default:return false;}
}
export function ashBasicPool642(z){
 if(!ashBasicEligible642(z)||z.ashBasicPool642)return z.ashBasicPool642;
 const pool=z.enemies.filter(e=>e.rar===0&&!e.boss&&!e.summon&&!e.dummy&&!e.dummy10&&e.pvp==null&&e.t!=='pvpd');
 const threat=e=>(e.d?.hp||0)+3*(e.d?.dmg||0);
 pool.sort((a,b)=>threat(a)-threat(b)||a.x-b.x||a.z-b.z);
 return z.ashBasicPool642=new Set(pool.slice(0,Math.round(pool.length/10)));
}
export function ashBasicRes642(z,e,tier){
 if(!ashBasicEligible642(z)||!e||e.dummy||e.dummy10||e.pvp!=null||e.t==='pvpd')return 0;
 if(e.boss||e.rar===3){
  const depth=Math.max(1,z.ff||z.floor||1);
  return Math.min(.92,.8+Math.min(.09,Math.max(0,(tier||0)*.004))+.004*Math.floor((depth-1)/5));
 }
 if(e.rar>=2||e.guard)return .50;
 if(e.rar===1)return .32;
 return ashBasicPool642(z)?.has(e)?0:.24;
}
export function ashUpgrade642(key,sk){
 if(!/^[sc]_/.test(key)||ashBasicKey642(key))return;
 if(sk.cost>0){sk.lifeCost??=sk.cost;sk.cost*=2;}
 // A few tactical attacks had no cooldown; distinguish them from the basic.
 sk.cd=sk.cd>0?sk.cd*2:1.6;
 if(sk.mult>0){
  const burst=['s_ezici','c_atestopu','s_deprem','c_goktasi','s_kiyamet','c_sifir'].includes(key);
  const pulse=['whirl','wall','rain','orbit','totem'].includes(sk.a);
  sk.mult*=burst?1.42:pulse?1.24:1.32;
 }
 if(key==='s_ezici')sk.stun*=1.22;
 if(key==='c_buzhalka')sk.frz*=1.25;
 if(key==='c_zincir')sk.p.chains+=1;
}
export function patchCombatBalance642(s){
 const edit=(a,b)=>{const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('combat balance anchor '+a);s=s.slice(0,i)+b+s.slice(i+a.length);};
 const code=[ashBasicEligible642,ashBasicKey642,ashBasicPool642,ashBasicRes642,ashUpgrade642].join('\n');
 edit('const SKILLS={',code+'\nconst SKILLS={');
 edit('const CLOAKS=[null,0x1a1a1e','for(const [key,sk] of Object.entries(SKILLS))ashUpgrade642(key,sk);\nconst CLOAKS=[null,0x1a1a1e');
 edit('try{return spawnZone(zone);}finally{ashPopulating--;}','try{const r=spawnZone(zone);ashBasicPool642(zone);return r;}finally{ashPopulating--;}');
 edit(' tot=Math.max(1,Math.round(tot));e.hp-=tot;',` if(ashBasicKey642(s.key)){
  const keep=1-ashBasicRes642(Z,e,P.tier);
  if(keep<1){tot*=keep;for(const el of ELS)p[el]*=keep;}
 }
 tot=Math.max(1,Math.round(tot));e.hp-=tot;`);
 edit('const h=hud09Memo,n=t.name,b=t.rar===3;',`const h=hud09Memo,n=t.name,b=t.rar===3,res=ashBasicRes642(Z,t,P.tier),tr=SET.lang!=='en';`);
 edit("if(h.bossName!==n||h.boss!==b){h.bossName=n;h.boss=b;h.bossHTML=", "if(h.bossName!==n||h.boss!==b||h.ashRes642!==res||h.ashLang642!==tr){h.bossName=n;h.boss=b;h.ashRes642=res;h.ashLang642=tr;h.bossHTML=");
 edit("${esc(n)}</span>`;}", "${esc(n)}</span>`+(res?` <small style=\"color:#eed6a6;font-size:.75em\" title=\"${tr?'Temel saldırı direnci':'Basic attack resistance'}\">${tr?'Temel':'Basic'} %${Math.round(res*100)}</small>`:'');}");
 edit("const c=SKILLS[key].cost*ST.costMul;","const hudSk642=SKILLS[key],c=(ST.bloodMagic?(hudSk642.lifeCost??hudSk642.cost):hudSk642.cost)*ST.costMul;");
 edit("P.mp<cost*(ST.costMul||1);}catch(e){return false;}","P.mp<cost;}catch(e){return false;}");
 return s;
}
