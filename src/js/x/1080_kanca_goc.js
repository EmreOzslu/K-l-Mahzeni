/* KANCA1080 · V8-02 · Kanca göçü, ikinci parti: 13 killEnemy sarmalayıcısı tek 'kill' olayına taşındı. Gövdeler aynıdır.
 Tek fark (261 ile aynı kural): dinleyici yalnız düşman o çağrıda gerçekten öldüyse çalışır. Öncelik 90: 261'dekilerden sonra, yeni dinleyicilerden önce. */
/* 18_km2.js:133 */ON.add('kill',e=>{if(e.boss&&BREP.e===e)BREP.e=null;},90,'km2-cagri');
/* 18_km2.js:212 */ON.add('kill',e=>{if(e.rar>=2)fateProg('elit');if(e.boss)fateProg('patron');},90,'km2-kader');
/* 18_km2.js:232 */ON.add('kill',e=>{if(!inDungeon()||guestNet())return;if(e.rar>=2&&chance(.35)){X3();P.seeds=(P.seeds||0)+1;if(P.seeds%5===0)msg(`❦ Avlu Tohumu: ${P.seeds}`);}},90,'km2-tohum');
/* 52_sefer.js:21 */ON.add('kill',e=>{if(SFR&&Z===SFR.z&&!e.summon)SFR.kills++;},90,'sefer52');
/* 14_more.js:113 */ON.add('kill',e=>{if(inDungeon()&&!e.summon&&Z.clrK!=null)Z.clrK++;champKill(e);},90,'more14');
/* 99r_coop10.js:28 */ON.add('kill',e=>{if(e.br10)e.br10.kills++;},90,'coop10');
/* 90_flow10.js:10 */ON.add('kill',e=>{if(inDungeon()){FLW10.kill=3.5;FLW10.last=performance.now();}},90,'flow10');
/* 99zzz_content12.js:42 */ON.add('kill',e=>{if(Z&&Z.world&&!e.pvp)qgEvent10('wkill');},90,'content12');
/* 45_town3.js:110 */ON.add('kill',e=>{if(e.summon||!inDungeon())return;K3qEvent('kill',e);if(e.mid)K3qEvent('mid');else if(e.boss&&Z.boss)K3qEvent('boss');},90,'town3');
/* 84_regions2.js:21 */ON.add('kill',e=>{if(e.guard&&Z&&Z.kind==='dungeon'&&Z.floor===25)after(.8,petUnlock9);},90,'regions2');
/* 99zzz_ic12.js:69 */ON.add('kill',e=>{if(e.t&&!e.pvp){P.kills12=P.kills12||{};P.kills12[e.t]=(P.kills12[e.t]||0)+1;}},90,'ic12');
/* 99zzzzzz_r5k8.js:35 */ON.add('kill',e=>{if(!e.summon&&!e.ally&&P&&Z&&Z.kind!=='town'&&!Z.train){const q=WQ14();q.k++;if(e.boss)q.b++;wqChk14();}},90,'r5k8');
/* 99zzzzzzzzzzz_cmb25.js:71 */ON.add('kill',e=>{if(!(e.rar>=1||e.elite||e.boss)||!P.par25)return;for(const k in P.par25.g)if(P.par25.g[k])P.par25.gx[k]=(P.par25.gx[k]||0)+(e.boss?5:1);},90,'cmb25');
