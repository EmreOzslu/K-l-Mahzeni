/* ================= KÜL MAHZENİ 2 · "Külden Doğan" dev yaması ================= */
PERSIST.push('hc','hcDead','atlasD','atp','lf','clan','wb','seeds','ktree','fate','ending','qlt','opt','tutor');
function X3(){X2();P.atlasD=P.atlasD||{};P.atp=P.atp||{};P.lf=P.lf||{min:0,show:{},sound:1};P.ktree=P.ktree||{lv:0,fruit:{}};P.opt=P.opt||{shake:1,grain:1,outline:1};}

/* ===== 0a) 24 DÜNYA KADEMESİ ===== */
(function(){const RN=['V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV'];const NM=['Lanet','Kıyamet','Yıkım','Uçurum','Kül Gölgesi','Kanlı Ay','Ölü Yıldız','Sessiz Çan','Kemik Taht','Kızıl Sis','Kör Tanrı','Boşluk','Son Ateş','Sonsuz Kış','Çürük Taç','Yanık Dünya','Kara Güneş','Ruh Yangını','Tanrı Mezarı','İlahi Ceza'];
 let hp=3.2,dmg=2.1;for(let i=0;i<20;i++){hp*=1.33;dmg*=1.2;TIERS.push({n:RN[i]+' · '+NM[i],hp:+hp.toFixed(2),dmg:+dmg.toFixed(2),xp:+(2+.3*(i+1)).toFixed(2),drop:+(1.8+.22*(i+1)).toFixed(2),res:Math.max(-90,-40-2.5*(i+1)),rq:'Önceki kademede bir patron yen'});}})();
{const _kt=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kt(e,s,i);if(!e||w||!e.boss)return;/* AKIŞ44: V+ yalnız son mahzenin son patronuyla açılır */if(!(typeof AK44!=='undefined'&&!AK44.on())&&!(Z&&Z.floor===MAXFLOOR&&!e.mid))return;if(P.tier>=3&&P.tier===P.tiersOpen-1&&P.tiersOpen<TIERS.length){P.tiersOpen++;banner('Yeni dünya kademesi',TIERS[P.tiersOpen-1].n);sfx('myth');save();}};}

/* ===== 0b) İLAHİ EŞYALAR (100.000'de 1) ===== */
RARN[6]='İlahi';RARC[6]='#ffffff';RCOL[6]=0xff2a1a;RMET[6]=0xffffff;
const DVFX={
 weapon:{n:'Tanrı Kılıcı',d:'Her vuruş ekrandaki bütün düşmanlara %40 yankı hasarı verir. Tüm hasar 2 kat.',st:{allMore:100,critM:150},hit(e,s){if((P.dvH=(P.dvH||0)-1)>0)return;P.dvH=6;for(const o of Z.enemies)if(!o.dead&&o!==e&&Math.hypot(o.x-P.x,o.z-P.z)<16){dealHit(o,Object.assign({},s,{call:1}),.4,{});}flashFx(P.x,6,P.z,0xff2a1a,8,.2);}},
 helm:{n:'Kızıl Hale',d:'Her 2 sn gökten ilahi ateş: 8x hasar. Kritik şansı +%25.',st:{crit:25,allMore:40},tick(dt){P.dvM=(P.dvM||2)-dt;if(P.dvM<=0){P.dvM=2;const L=myNear(14);if(L.length){const e=pick(L);flashFx(e.x,9,e.z,0xff3a1a,2.5,.25);after(.25,()=>{myBlast(e.x,e.z,3.5,8);fireBurst(e.x,.5,e.z,2);sfx('boom');shake(.3);});}}}},
 armor:{n:'Ölümsüz Beden',d:'Ölümcül darbeyi 20 sn\'de bir yok sayarsın. +%150 can, tüm dirençler +%40.',st:{lifeP:150,allRes:40,armP:200},lethal(){if(P.dvL>0)return false;P.dvL=20;P.hp=ST.maxHp;flashFx(P.x,1,P.z,0xffffff,6,.4);bigMsg('İLAHİ KORUMA','#ff3a1a');return true;},tick(dt){if(P.dvL>0)P.dvL-=dt;}},
 gloves:{n:'Zamanın Elleri',d:'Saldırı ve büyü hızı +%100. Bekleme süreleri yarıya iner.',st:{aspd:100,cspd:100,cdr:50}},
 boots:{n:'Göksel Adım',d:'+%60 hareket. Takla attığın her yerde 3 sn ilahi alev kalır (2x).',st:{move:60,evaP:150},roll(){const s=uS();if(!s)return;for(let i=0;i<6;i++)after(i*.05,()=>hazard({x:P.x,z:P.z,r:1.3,t:3,s,mult:2,own:'p',kind:'fire'}));}},
 belt:{n:'Kader Kuşağı',d:'Öldürdüğün her düşman tüm becerilerin bekleme süresini 0.5 sn azaltır. +%80 can.',st:{lifeP:80,regen:200},kill(){for(const k in P.cds)P.cds[k]=Math.max(0,P.cds[k]-.5);}},
 amulet:{n:'Tanrının Kalbi',d:'Tüm hasar 2.5 kat; canın her saniye %3 yenilenir.',st:{allMore:150},tick(dt){P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.03*dt);}},
 ring:{n:'Sonsuzluk Halkası',d:'Kritik vuruşlar düşmanı anında öldürür (patronlar hariç, %8).',st:{crit:20,critM:120,rares:300},hit(e,s,t,cr){if(cr&&!e.boss&&chance(.08)){e.hp=0;killEnemy(e,s);bigMsg('YOK EDİLDİ','#ff3a1a');}}}};
function makeDivine(il,slot){slot=slot||pick(GSLOTS);const it=makeMythic(Math.max(il,70),slot);it.rar=6;it.mods.forEach(m=>{if(typeof m.v==='number')m.v=Math.round(m.v*2*10)/10;});for(let i=0;i<2;i++)addRandMod(it);it.mods.slice(-2).forEach(m=>{if(typeof m.v==='number')m.v=Math.round(m.v*5*10)/10;});it.dv=slot;it.name='İlahi · '+DVFX[slot].n;setDefs(it);return it;}
{const _mf=myFxOf;myFxOf=function(it){if(it&&it.rar===6&&DVFX[it.dv])return DVFX[it.dv];return _mf(it);};}
{const _ua2=uActive;uActive=function(){const L=_ua2();if(!L.includes(MYAURA))for(const s in P.eq)if(P.eq[s]&&P.eq[s].rar===6){L.push(MYAURA);break;}return L;};}
{const _dl3=dropLoot;dropLoot=function(x,z,rar,boss){_dl3(x,z,rar,boss);if(!guestNet()&&chance((1/100000)*(boss?10:rar===2?3:1)*(1+P.tier*.2)))dropItem(makeDivine(Z.alvl),x,z);};}
{const _di4=dropItem;dropItem=function(it,x,z){const r=_di4(it,x,z);if(it&&it.rar===6&&it.kind==='gear'){bigMsg('İLAHİ','#ffffff');msg('<span class="r6">✦ İLAHİ EŞYA DÜŞTÜ ✦</span>');sfx('mythdrop');sfx('vo_boss');shake(1.2);hitstop(.5);for(let i=0;i<8;i++)after(i*.1,()=>{ringFx(x,z,0xff2a1a,.4,2+i*1.5,.7);vSprite(x,1+i*.6,z,'flare_01',0xff3a1a,4,.6);});for(let i=0;i<qn(120);i++)PA.emit(x+R(-.6,.6),.3,z+R(-.6,.6),R(-5,5),R(6,16),R(-5,5),R(1,2),R(.12,.3),[[1,.2,.1],[1,.5,.1],[1,1,1]],-3,1,0);const el=$('#mythfx');if(el){el.innerHTML='<b style="color:#fff;text-shadow:0 0 20px #ff2a1a,0 0 60px #ff0000">İLAHİ</b><span style="color:#ffb0a0">tanrıların payından</span>';el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}}return r;};}
XTICK.push(dt=>{if(!Z||!Z.ground)return;for(const o of Z.ground)if(o.it&&o.it.rar===6&&chance(.9))PA.emit(o.x+R(-.3,.3),R(.1,.5),o.z+R(-.3,.3),R(-.2,.2),R(1.5,3.5),R(-.2,.2),R(.4,.9),R(.1,.22),[[1,.15,.05],[1,.45,.1]],-.4,1,0);
 let n=0;for(const s in P.eq)if(P.eq[s]&&P.eq[s].rar===6)n++;if(n&&P.rig&&chance(dt*(8+n*6)))PA.emit(P.x+R(-.5,.5),R(.2,2),P.z+R(-.5,.5),0,R(1,2.2),0,R(.4,.7),R(.1,.18),[[1,.2,.1],[1,.6,.2]],-.3,1,0);});
{const _el2=eqLook;eqLook=function(){const o=_el2();const E=P.eq;if(E.armor&&E.armor.rar===6){o.col=0xe8e0d8;o.pads=0xffffff;o.cloak=0x8a0a0a;}if(E.helm&&E.helm.rar===6){o.helmE=0xff2a1a;o.helmS='horn';}return o;};}

/* ===== 1) KÜL ARENASI · PvP ===== */
const ARENA={on:false,round:0,score:{},prox:{}};
ENEMY.pvpd=Object.assign({},ENEMY.zombie,{n:'Rakip',spd:0,dmg:0,xp:0,hp:100});
function arenaStart(){if(!NET.on||!NET.peers.some(p=>p.open)){msg('Arena: önce oda kur, arkadaşın katılsın');return;}if(!NET.rcGo){rcAsk('ar');return;}if(!NET.host)return;const seed=(Math.random()*1e9)|0;bcast({k:'arena',seed,r:1});arenaEnter(seed,1);}
function arenaEnter(seed,r){const z=newZone('dungeon',{act:3,alvl:P.lvl,floor:151});z.seed=seed;z.ff=1;seeded(seed,()=>genDungeon(z));seeded(seed+1,()=>decorate(z));buildTiles(z);z.netReady=1;z.pvp=1;z.name='Kül Arenası · Raunt '+r;
 if(DZ)disposeZone(DZ);DZ=z;NET.lock=1;switchZone(z,z.start);NET.lock=0;ARENA.on=true;ARENA.round=r;ARENA.prox={};ARENA.lock=3.2;ARENA.rlock=0;if(r===1){ARENA.score={};ARENA.resolved=0;}calcStats();P.hp=ST.maxHp;const fp=freeSpot(z,z.start.x+R(-5,5),z.start.z+R(-5,5));P.x=fp.x;P.z=fp.z;banner('KÜL ARENASI','Raunt '+r+' / 3 · hazırlan');sfx('bell');sfx('roar');}
XSTAT.push(add=>{if(Z&&Z.pvp){add('lifeP',200);}});
XTICK.push(dt=>{if(!Z||!Z.pvp)return;if(ARENA.lock>0){const p0=Math.ceil(ARENA.lock);ARENA.lock-=dt;const p1=Math.ceil(ARENA.lock);if(p1!==p0){if(p1>0){bigMsg(String(p1),'#ffd070');sfx('ui_tab');}else{bigMsg('SAVAŞ!','#ff5a3a');sfx('roar');shake(.4);}}}
 const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];let e=ARENA.prox[k];if(r.zk!==zk||!r.alive){if(e){e.x=-999;e.z=-999;}continue;}
  if(!e||e.dead){e=spawnEnemy(Z,'pvpd',r.x,r.z,0,{});if(!e)continue;e.pvp=+k;e.max=e.hp=1e9;e.name=r.name;if(e.rig)e.rig.root.visible=false;if(e.bar)e.bar.visible=false;ARENA.prox[k]=e;}e.x=r.x;e.z=r.z;e.hp=1e9;e.ail.frozen=0;e.aggro=false;}});
/* tok vuruş: vuran tarafta anında geri bildirim (rakip modelinde parlama, kıvılcım, sayı, kısa duraksama) */
function pvpFx9(e,d,big){try{const r=NET.remote[e.pvp];const x=r?r.x:e.x,z=r?r.z:e.z;sparks(x,1.1,z,[[1,.9,.6],[1,.5,.2]],big?14:8,big?3.2:2.2,.35,.09);flashFx(x,1.1,z,0xffd0a0,big?1.6:1.1,.12);dmgNum(x,z,d,'phys',big,big?1.35:1.1);
 hitstop(big?.07:.045);shake(big?.22:.12);rumble(.5,.35,70);try{sfx('punchH');}catch(x){}
 if(r&&r.rig){const ms=[];r.rig.root.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive&&ms.length<12)ms.push(o.material);});ms.forEach(m=>{if(m.userData.pe9==null)m.userData.pe9=m.emissiveIntensity;m.emissive.setRGB(1,.85,.7);m.emissiveIntensity=1.4;});setTimeout(()=>ms.forEach(m=>{m.emissive.setRGB(0,0,0);m.emissiveIntensity=m.userData.pe9||1;}),90);
  const dx=x-P.x,dz=z-P.z,l=Math.hypot(dx,dz)||1;r.rig.root.position.x+=dx/l*.18;r.rig.root.position.z+=dz/l*.18;}}catch(x){}}
{const _dp=dealHit;dealHit=function(e,s,m,o){if(e&&e.pvp!=null){if(ARENA.lock>0||ARENA.rlock)return 0;const h0=e.hp;const r=_dp(e,s,m,o);const d=Math.max(0,h0-e.hp);e.hp=1e9;if(d>0){const dd=Math.max(1,Math.round(d*.35));const big=dd>ST.maxHp*.08;const msg2={k:'pvph',to:e.pvp,d:dd,by:P.name,fx:P.x,fz:P.z,big:big?1:0,rd:ARENA.round};if(NET.host)toPid(e.pvp,msg2);else sendP(NET.peers[0],msg2);pvpFx9(e,dd,big);}return r;}return _dp(e,s,m,o);};}
function pvpHurt(m){if(!Z||!Z.pvp||P.dead||ARENA.lock>0||ARENA.rlock)return;if(m.rd&&m.rd!==ARENA.round)return;let d=m.d*(1-Math.min(.6,(ST.armor||0)/((ST.armor||0)+3000)));if(P.ifr>0){sparks(P.x,1,P.z,[[.7,.9,1]],5,2,.3,.08);return;}
 P.hp-=d;P.hurt=1;sfx('hurt');const big=!!m.big;try{if(m.fx!=null){const dx=P.x-m.fx,dz=P.z-m.fz,l=Math.hypot(dx,dz)||1;moveEnt(P,dx/l*(big?.7:.4),dz/l*(big?.7:.4),.35);}
  flashFx(P.x,1.1,P.z,0xff3a20,big?1.5:1,.14);sparks(P.x,1,P.z,[[1,.3,.2]],big?12:7,2.6,.35,.09);dmgNum(P.x,P.z,Math.round(d),'phys',big,big?1.3:1.05);hitstop(big?.08:.05);shake(big?.35:.2);rumble(big?1:.7,big?.8:.5,big?140:90);}catch(x){}
 if(P.hp<=0){P.hp=1;arenaLose(m.by);}}
function arenaLose(by){if(ARENA.rlock)return;ARENA.rlock=1;P.hp=Math.max(1,P.hp);if(NET.host)arenaResolve(by,P.name,ARENA.round);else sendP(NET.peers[0],{k:'arlose',by,loser:P.name,r:ARENA.round});}
/* skor tek elden (oda sahibi) yönetilir: herkes aynı skoru ve aynı raundu görür */
function arenaResolve(by,loser,round){if(round!==ARENA.round||ARENA.resolved===round)return;ARENA.resolved=round;ARENA.score[by]=(ARENA.score[by]||0)+1;const done=Object.values(ARENA.score).some(v=>v>=2)||round>=3;
 let champ=null;if(done){const E=Object.entries(ARENA.score).sort((a,b)=>b[1]-a[1]);champ=E.length?E[0][0]:by;}const m={k:'arscore',score:ARENA.score,round,by,done:done?1:0,champ};bcast(m);arenaApply(m);}
function arenaApply(m){ARENA.score=Object.assign({},m.score||{});ARENA.rlock=1;banner(esc(m.by||'?')+' raundu aldı',Object.entries(ARENA.score).map(([n,v])=>esc(n)+' '+v).join(' · '));sfx('vo_win');
 setTimeout(()=>{if(m.done){const w=m.champ||'?';banner('ARENA ŞAMPİYONU',esc(w));if(w===P.name){X3();P.stt.pvpWin=(P.stt.pvpWin||0)+1;P.gold+=Math.round(500*(1+P.lvl*.5));sfx('lvl');}ARENA.score={};ARENA.on=false;setTimeout(()=>{if(Z&&Z.pvp)goTown();},3500);}
  else if(NET.host){const seed=(Math.random()*1e9)|0;const r=(m.round||ARENA.round)+1;bcast({k:'arena',seed,r});arenaEnter(seed,r);}},3000);}
function arenaRound(winner){arenaApply({score:Object.assign({},ARENA.score,{[winner]:(ARENA.score[winner]||0)+1}),by:winner,round:ARENA.round,done:0});}
{const _rr4=rcRecv;rcRecv=function(p,m){if(m.k==='arena'){arenaEnter(m.seed,m.r);return true;}if(m.k==='pvph'){if(NET.host&&m.to!==0){toPid(m.to,m);return true;}pvpHurt(m);return true;}
 if(m.k==='arlose'){if(NET.host)arenaResolve(m.by,m.loser,m.r);return true;}if(m.k==='arscore'){if(!NET.host)arenaApply(m);return true;}if(m.k==='arwin')return true;return _rr4(p,m);};}
{const _pd3=playerDie;playerDie=function(){if(Z&&Z.pvp){P.hp=1;return;}_pd3();};}
{const _eh6=enemyHitPlayer;enemyHitPlayer=function(s,d,el,k){if(Z&&Z.pvp)return;return _eh6(s,d,el,k);};}
{const _nh=netHTML;netHTML=function(){let h=_nh();if(NET.on)h=h.replace('<div class="nnote">',`<div class="xarena"><b>⚔ Kül Arenası (PvP)</b><small>Odadaki herkes arenaya ışınlanır. 3 raunt, 2 kazanan alır. Arenada can 3 kat, rakibe verdiğin hasarın %35'i işler.</small><div class="row"><button class="btn pri" data-arena="1">⚔ Arenaya çağır</button><button class="btn" data-rctw="1">♜ Herkes kaleye</button></div><small>Kim başlatırsa başlatsın herkese bildirim gider; herkes kabul ederse birlikte geçilir.</small></div><div class="nnote">`);return h;};}
document.addEventListener('click',e=>{if(!e.target.closest)return;if(e.target.closest('[data-arena]')){closePanel();arenaStart();}else if(e.target.closest('[data-rctw]')){closePanel();if(!rcAsk('tw'))msg('Partide kimse yok');}});

/* ===== 2) KÜL DENİZİ (6. perde) ===== */
const SEA={n:'Kül Denizi',fog:0x10121a,hemi:[0x5a6a8a,0x0a0a10,.62],dir:[0xa0b8ff,.4],floor:{b:[60,62,72],m:[30,30,38]}};
function seaOpen(){return (P.stt.heart||0)>=1||P.lvl>=100||(P.ilah||0)>0;}
function enterSea(d){if(guestNet()&&!NET.lock)return;d=Math.max(1,Math.min(50,d));const seed=88800+d;const boss=d===50;const z=newZone('dungeon',{act:1,alvl:Math.min(140,95+d),floor:60+d,boss:false});z.seed=seed;z.ff=d;z.depth=Math.pow(1.03,d)*1.6;seeded(seed,()=>genDungeon(z));seeded(seed+1,()=>decorate(z));buildTiles(z);seeded(seed+2,()=>spawnZone(z));z.netReady=1;z.sea=d;z.name='Kül Denizi · '+d+'. kat';
 if(DZ)disposeZone(DZ);DZ=z;switchZone(z,z.start);P.seaMax=Math.max(P.seaMax||0,d);banner('KÜL DENİZİ',d+'. kat / 50 · Gelgit kuralı');sfx('portal');save();
 if(boss)after(2.5,()=>{const fp=freeSpot(Z,Z.start.x+6,Z.start.z);const b=spawnEnemy(Z,'nun',fp.x,fp.z,3,{boss:1,aggro:1});if(b){b.max*=4;b.hp=b.max;b.dmg*=1.8;b.champ='Batık Amiral Oskar';b.name=b.champ;b.sea=1;if(b.rig)b.rig.root.scale.multiplyScalar(1.5);say('Batık Amiral Oskar',['Gemim battı. Ama ben batmadım.'],'#7fb8ff');}});}
PERSIST.push('seaMax');
{const _ae=applyEnv;applyEnv=function(z){_ae(z);if(z&&z.sea){scene.fog.color.setHex(SEA.fog);scene.background.setHex(SEA.fog);hemi.color.setHex(SEA.hemi[0]);hemi.groundColor.setHex(SEA.hemi[1]);dirL.color.setHex(SEA.dir[0]);}};}
{const _d2=descend;descend=function(){if(Z&&Z.sea){if(Z.sea>=50){goTown();return;}enterSea(Z.sea+1);return;}_d2();};}
XTICK.push(dt=>{if(!Z||!Z.sea||P.dead)return;Z.tide=(Z.tide==null?8:Z.tide)-dt;if(Z.tide<=0){Z.tide=R(9,13);banner('Gelgit','Kül yükseliyor — halkadan çık');tele({shape:'ring',x:P.x,z:P.z,r:12,r2:3,delay:2.2,dmg:ST.maxHp*.18,el:'cold',own:'e',src:null,net:1,col:0x6a8aff});}if(chance(dt*8))PA.emit(P.x+R(-10,10),R(.1,.4),P.z+R(-8,8),R(-.5,.5),R(.2,.6),R(-.5,.5),2,.1,[[.4,.42,.5]],0,1,0);});
{const _kS2=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kS2(e,s,i);if(!e||w||!e.sea)return;banner('Amiral düştü','Kül Denizi fethedildi');for(let k=0;k<3;k++)after(.3*k,()=>dropItem(makeGear(Z.alvl,k?3:4),e.x+R(-1,1),e.z+R(-1,1)));if(chance(.5))after(1,()=>dropItem(makeMythic(Z.alvl),e.x,e.z));X3();P.stt.seaBoss=(P.stt.seaBoss||0)+1;};}
townStation('sea',42,33,0x6a8aff,'Kül Denizi Limanı','6. perde · 50 kat',()=>openX('sea'));
XP.sea={t:'Kül Denizi Limanı',html(){const op=seaOpen(),mx=P.seaMax||0;return `<div class="xk"><div class="xkh"><b style="color:#7fb8ff">Kül Denizi</b><p>Kül Kalbi kırılınca açılan batık takımada. Gelgit: belirli aralıklarla kül yükselir, halkanın dışına kaç. 50. katta Batık Amiral Oskar seni bekler.</p></div>${op?`<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn pri" data-sea="1">1. kattan başla</button>${mx>=5?`<button class="btn" data-sea="${mx-mx%5||1}">${mx-mx%5||1}. kattan devam</button>`:''}</div>`:'<div class="nerr">Kül Kalbi\'ni yen ya da 100. seviyeye ulaş.</div>'}<p class="xnote">En derin: ${mx}</p></div>`;},bind(B){B.querySelectorAll('[data-sea]').forEach(b=>b.onclick=()=>{closePanel();enterSea(+b.dataset.sea);});}};

/* ===== 3) İKİ YENİ SINIF ===== */
(function(){const clone=(src,cls,pre)=>BASES.weapon.filter(b=>b.cls===src).map(b=>Object.assign({},b,{n:pre+' '+b.n,cls}));BASES.weapon.push(...clone('rahip','rahibe','Kandil'),...clone('sovalye','bekci','Zincirli'));
 const sk=(pre,n)=>Object.keys(SKILLS).filter(k=>k.startsWith(pre)).slice(0,n);
 const rs=sk('r_',8).concat(sk('c_',7)),bs=sk('s_',9).concat(sk('b_',6));
 const sb=(c)=>BASES.weapon.find(b=>b.cls===c);
 CLASSES.rahibe={n:'Kül Rahibesi',res:'Ruh',rc:'#c8a0ff',d:'Ölülerin ruhlarını toplar; kalkan, şifa ya da patlayan hayaletlere çevirir.',look:{col:0x3a2a4a,skin:0xd8b8a0,cloak:0x2a1a3a,hood:0x3a2a4a},wpn:['staff','wand'],start:(sb('rahibe')||{}).n,base:{mana:20,es:25,life:10},tree:3,sk:rs,load:[rs[0],rs[1],null,null,null],stars:{dmg:4,def:3,spd:3,diff:3}};
 CLASSES.bekci={n:'Zincir Bekçisi',res:'Gerilim',rc:'#9aa8b8',d:'Dev zincirlerle düşmanları çeker, fırlatır ve duvarlara çarpar.',look:{col:0x3a3a40,skin:0xc89a78,cloak:0x1a1a20,pads:0x7a7a82,helm:0x5a5a62},wpn:(sb('bekci')?[sb('bekci').m]:['mace']),start:(sb('bekci')||{}).n,base:{life:30,armor:30},rage:1,tree:0,sk:bs,load:[bs[0],bs[1],null,null,null],stars:{dmg:4,def:4,spd:2,diff:2}};
 EMBLEM.rahibe='<path d="M24 6c-4 6-10 9-10 17a10 10 0 0 0 20 0c0-8-6-11-10-17zm0 14c2 3 4 4 4 7a4 4 0 0 1-8 0c0-3 2-4 4-7z" fill="currentColor"/>';
 EMBLEM.bekci='<path d="M14 8a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm10 10a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm10 10a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" fill="none" stroke="currentColor" stroke-width="3"/>';
 PATHS.rahibe={a:{n:'Ağıtçı',c:0xc8a0ff,d:'+%40 kalkan, kalkan doluyken +%25 hasar.',st:{esP:40,allMore:20}},b:{n:'Ruh Hırsızı',c:0x7a40ff,d:'+%4 can çalma, öldürmeler %10 kaynak verir.',st:{leech:4,allMore:15}}};
 PATHS.bekci={a:{n:'Zindan Muhafızı',c:0x9aa8b8,d:'+%50 zırh, +%30 can.',st:{armP:50,lifeP:30}},b:{n:'İnfazcı',c:0xff5a3a,d:'+%35 hasar, duvara çarpma 2 kat.',st:{allMore:35,stunP:40}}};
 MYGEN.rahibe="Kül Rahibesi'nin";MYGEN.bekci="Zincir Bekçisi'nin";MYWPN.rahibe='Ağıt';MYWPN.bekci='Zincirli';})();

/* ===== 4) ATLAS: Kül Haritası ===== */
const ATN=Array.from({length:30},(_,i)=>({i,x:i%6,y:Math.floor(i/6),k:i===29?'taht':[4,9,14,19,24].includes(i)?'kale':i%7===3?'hazine':'zindan'}));
function atNb(i){const n=ATN[i],L=[];for(const o of ATN)if(Math.abs(o.x-n.x)+Math.abs(o.y-n.y)===1)L.push(o.i);return L;}
function atOpen(i){X3();return i===0||atNb(i).some(j=>P.atlasD[j]);}
const ATP=[['gob','+%15 goblin şansı'],['run','Rün taşları %25 güçlü'],['champ','Şampiyonlar 2 kat ganimet'],['xp','+%10 tecrübe'],['gold','+%15 altın'],['rare','+%15 nadirlik']];
XP.atlas={t:'Kül Haritası (Atlas)',html(){X3();const pts=Object.keys(P.atlasD).length-Object.keys(P.atp).length;return `<p class="xnote">Düğümü temizle (çıkışa ulaş) → komşular açılır. Her düğüm 1 Atlas puanı. Köşe kaleler patronlu, merkezdeki ♛ Kül Tahtı en zor dövüş.</p><div class="xat">${ATN.map(n=>{const d=P.atlasD[n.i],o=atOpen(n.i);return `<button class="xan ${n.k}${d?' done':''}${o?'':' lk'}" data-at="${n.i}" ${o&&!d?'':'disabled'} style="grid-column:${n.x+1};grid-row:${n.y+1}"><i>${n.k==='taht'?'♛':n.k==='kale'?'♜':n.k==='hazine'?'✦':'◆'}</i><small>${d?'✔':n.i+1}</small></button>`;}).join('')}</div>
 <h4 class="xh4">Atlas pasifleri · ${pts} puan</h4><div class="xwr">${ATP.map(([k,n])=>`<button class="xwo${P.atp[k]?' on':''}" data-atp="${k}" ${P.atp[k]||pts<=0?'disabled':''}><span>${n}</span></button>`).join('')}</div>`;},
 bind(B){B.querySelectorAll('[data-at]').forEach(b=>b.onclick=()=>{closePanel();atEnter(+b.dataset.at);});B.querySelectorAll('[data-atp]').forEach(b=>b.onclick=()=>{P.atp[b.dataset.atp]=1;calcStats();renderPanel();save();});}};
function atEnter(i){const n=ATN[i];const d=10+i*2+(n.k==='taht'?30:0);enterKuyu(Math.min(99,d));if(Z&&Z.kuyu){Z.atlasN=i;Z.name='Atlas · '+(n.k==='taht'?'Kül Tahtı':n.k==='kale'?'Kale':'Düğüm')+' '+(i+1);if(n.k==='kale'||n.k==='taht')after(2.5,()=>{const fp=freeSpot(Z,Z.start.x+6,Z.start.z);const b=spawnEnemy(Z,ACTS[Z.act].boss,fp.x,fp.z,3,{boss:1,aggro:1});if(b&&n.k==='taht'){b.max*=5;b.hp=b.max;b.dmg*=2;b.champ='Kül Tahtının Sahibi';b.name=b.champ;}});if(n.k==='hazine')after(2,()=>{for(let k=0;k<3;k++)EV.goblin(Z,Z.start.x+R(-4,4),Z.start.z+R(-4,4));});}}
{const _d3=descend;descend=function(){if(Z&&Z.atlasN!=null){X3();P.atlasD[Z.atlasN]=1;banner('Atlas düğümü temizlendi','+1 Atlas puanı');sfx('vo_win');save();goTown();return;}_d3();};}
XSTAT.push(add=>{const a=P.atp||{};if(a.xp)add('xpP',10);if(a.rare)add('rares',15);});
{const _dg5=dropGold;dropGold=function(n,x,z){return _dg5(n*((P.atp&&P.atp.gold)?1.15:1),x,z);};}
townStation('atlas',38.5,22,0xffd060,'Kül Haritası','Atlas · 30 düğüm',()=>openX('atlas'));

/* ===== 5) GANİMET FİLTRESİ EDİTÖRÜ ===== */
const LFP={yeni:{min:0,show:{}},hizli:{min:2,show:{}},mitik:{min:4,show:{}},pvp:{min:3,show:{weapon:1,amulet:1,ring:1}}};
XP.filt={t:'Ganimet Filtresi',html(){X3();const L=P.lf;const R0=['Normal','Büyülü','Nadir','Efsanevi','Eşsiz','Mitik'];return `<p class="xnote">Kurallar yerdeki etiketleri ve otomatik toplamayı belirler. Efsanevi ve üstü her zaman görünür.</p>
 <h4 class="xh4">Hazır şablon</h4><div class="xwr">${[['yeni','Yeni Başlayan'],['hizli','Hızlı Farm'],['mitik','Sadece Büyük Avlar'],['pvp','PvP Hazırlık']].map(([k,n])=>`<button class="xwo" data-lfp="${k}"><span>${n}</span></button>`).join('')}</div>
 <h4 class="xh4">En düşük gösterilecek nadirlik</h4><div class="xwr">${R0.map((n,i)=>`<button class="xwo${L.min===i?' on':''}" data-lfm="${i}"><span class="r${i}">${n}</span></button>`).join('')}</div>
 <h4 class="xh4">Bu slotlar hep görünsün</h4><div class="xwr">${GSLOTS.map(s=>`<button class="xwo${L.show[s]?' on':''}" data-lfs="${s}"><span>${({weapon:'Silah',helm:'Miğfer',armor:'Zırh',gloves:'Eldiven',boots:'Çizme',belt:'Kemer',amulet:'Kolye',ring:'Yüzük'})[s]}</span></button>`).join('')}</div>
 <h4 class="xh4">Ses</h4><div class="xwr"><button class="xwo${L.sound?' on':''}" data-lfx="1"><span>Nadir+ düşünce ses</span></button></div><p class="xnote">Son 60 sn gizlenen: ${LFH.n}</p>`;},
 bind(B){B.querySelectorAll('[data-lfp]').forEach(b=>b.onclick=()=>{P.lf=Object.assign({sound:1},JSON.parse(JSON.stringify(LFP[b.dataset.lfp])));renderPanel();save();});B.querySelectorAll('[data-lfm]').forEach(b=>b.onclick=()=>{P.lf.min=+b.dataset.lfm;renderPanel();save();});B.querySelectorAll('[data-lfs]').forEach(b=>b.onclick=()=>{const s=b.dataset.lfs;P.lf.show[s]=!P.lf.show[s];renderPanel();save();});const x=B.querySelector('[data-lfx]');if(x)x.onclick=()=>{P.lf.sound=!P.lf.sound;renderPanel();save();};}};
const LFH={n:0};
function lfHide(it){X3();const L=P.lf;if(!it||it.kind!=='gear'||it.rar>=3)return false;if(L.show[it.slot])return false;if(!it.unid&&isUpgrade(it)>0)return false;return it.rar<L.min;}
{const _wa=wantAuto;wantAuto=function(it){if(lfHide(it))return false;return _wa(it);};}
{const _di5=dropItem;dropItem=function(it,x,z){const r=_di5(it,x,z);try{if(lfHide(it)){LFH.n++;setTimeout(()=>LFH.n=Math.max(0,LFH.n-1),60000);const o=Z.ground[Z.ground.length-1];if(o&&o.it===it&&o.el)o.lfh=1;}}catch(e){}return r;};}
XTICK.push(dt=>{if(!Z||!Z.ground)return;for(const o of Z.ground)if(o.lfh&&o.el&&o.el.style.display!=='none')o.el.style.display='none';});
townStation('filt',14,9.5,0x9fe07a,'Filtre Masası','Ganimet filtresi',()=>openX('filt'));

/* ===== 6) TEK CAN (hardcore) ===== */
{const _rc=renderCreate;renderCreate=function(){_rc();const c=$('#cCloak');if(c&&!$('#cHC')){c.insertAdjacentHTML('afterend',`<label id="cHCw" class="xhc"><input type="checkbox" id="cHC"> <b>☠ Tek Can</b> <small>Ölürsen karakter "hayalet" olur. +%30 ganimet, +%20 tecrübe, kafatası işareti.</small></label>`);}};}
{const _ng=newPlayer;newPlayer=function(c,n,k){const p=_ng(c,n,k);try{const h=$('#cHC');if(h&&h.checked&&MODE==='create')p.hc=1;}catch(e){}return p;};}
XSTAT.push(add=>{if(P.hc&&!P.hcDead)add('rares',30);});
{const _gx3=gainXp;gainXp=function(n){return _gx3(n*(P.hc&&!P.hcDead?1.2:1));};}
{const _pd4=playerDie;playerDie=function(){const was=P.dead;_pd4();if(!was&&P.dead&&P.hc&&!P.hcDead&&!(Z&&Z.pvp)){P.hcDead=1;save();after(1,()=>modal(`<div class="rcw" style="border-color:#ff3a3a"><small style="color:#ff6a6a">KÜL DEFTERİ</small><h3>☠ ${esc(P.name)} düştü</h3><span>Sv ${P.lvl} · ${P.stt.kills||0} öldürme · en derin kat ${P.maxFloor}</span><p class="xnote">Tek Can karakterin artık bir hayalet: normal karakter olarak devam eder.</p><button class="btn pri" data-hcx="1">Anlaşıldı</button></div>`,o=>o.querySelector('[data-hcx]').onclick=modalClose));}};}
{const _hd=hud;hud=function(dt){_hd(dt);const n=$('#lvN');if(n&&P&&P.hc){const want=(P.hcDead?'☽ ':'☠ ')+P.name;if(n.textContent!==want)n.textContent=want;}};}

/* ===== 7) DESTAN PATRON KARNESİ + İMZA SALDIRISI ===== */
const BREP={};
{const _se2=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se2(z,t,x,y,rar,o);if(e&&o&&o.boss){BREP.t0=performance.now();BREP.hp0=0;BREP.e=e;}return e;};}
{const _eh7=enemyHitPlayer;enemyHitPlayer=function(s,d,el,k){const h0=P.hp;const r=_eh7(s,d,el,k);if(BREP.e&&!BREP.e.dead)BREP.hp0+=Math.max(0,h0-P.hp);return r;};}
XTICK.push(dt=>{const e=BREP.e;if(!e||e.dead||guestNet()||!inDungeon())return;e.sig=(e.sig==null?7:e.sig)-dt;if(e.sig<=0&&e.aggro){e.sig=R(8,11);banner(e.name||'Patron','İMZA SALDIRISI');sfx('bgrowl');for(let i=0;i<4;i++){const an=i*Math.PI/2+R(-.2,.2);tele({shape:'line',x:e.x,z:e.z,ang:an,len:14,w:2.2,delay:1.2,dmg:e.dmg*2.2,el:e.d.el||'fire',own:'e',src:e,col:0xff2a40});}}});
{const _kB=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kB(e,s,i);if(!e||w||!e.boss||BREP.e!==e)return;const tm=(performance.now()-BREP.t0)/1000;const rk=RANKS[STY.r][0];const dmgP=Math.round(BREP.hp0/Math.max(1,ST.maxHp)*100);
 after(2,()=>modal(`<div class="rcw xrun2"><small>PATRON KARNESİ</small><h3>${esc(e.name||e.d.n)}</h3><div class="xrg"><div><b>${fmtT(tm)}</b><small>süre</small></div><div><b>%${dmgP}</b><small>alınan hasar (can)</small></div><div><b style="color:${RANKS[STY.r][1]}">${rk}</b><small>stil</small></div><div><b>${TIERS[P.tier].n.split(' · ')[0]}</b><small>kademe</small></div></div><button class="btn pri" data-bk="1">Devam</button></div>`,o=>o.querySelector('[data-bk]').onclick=modalClose));BREP.e=null;};}

/* ===== 8) YENİ DESTEK TAŞLARI ===== */
Object.assign(SUPP,{
 hayalet:{n:'Hayalet Kopyası',req:[],d:'Beceri 0.4 sn sonra %60 güçle tekrar çalışır',f:s=>{s.echo=1;s.more*=.9;}},
 zincirx:{n:'Zincirleme Çatlak',req:['projectile'],d:'+3 zincirleme, %10 daha az hasar',f:s=>{s.chains+=3;s.more*=.9;}},
 devasa:{n:'Devasa Etki',req:['area'],d:'%60 daha geniş alan',f:s=>{s.area*=1.6;}},
 vahset:{n:'Vahşet',req:['melee'],d:'%45 daha fazla yakın dövüş hasarı, %10 yavaş',f:s=>{s.more*=1.45;s.speed*=.9;}},
 kriz:{n:'Kriz Anı',req:[],d:'+%8 kritik şansı, +%40 kritik çarpanı',f:s=>{s.crit+=8;}},
 kanbedel:{n:'Kan Bedeli',req:[],d:'Kaynak yerine can harcar, %35 daha fazla hasar',f:s=>{s.cost=0;s.lifeCost=.02;s.more*=1.35;}}});

/* ===== 9) KASABA 2.0: gün-gece + antrenman avlusu ===== */
XTICK.push(dt=>{if(Z!==TOWN)return;const t=(Date.now()/1000/240)%1;const day=.5+.5*Math.cos(t*6.283);hemi.intensity=lerp(.35,.8,day);dirL.intensity=lerp(.12,.55,day);});
function enterTraining(){const z=newZone('dungeon',{act:0,alvl:P.lvl,floor:1});const seed=4242;z.seed=seed;z.ff=1;seeded(seed,()=>genDungeon(z));seeded(seed+1,()=>decorate(z));buildTiles(z);z.netReady=1;z.train=1;z.name='Antrenman Avlusu';if(DZ)disposeZone(DZ);DZ=z;switchZone(z,z.start);
 for(let i=0;i<5;i++){const a=i/5*6.28;const fp=freeSpot(z,z.start.x+Math.cos(a)*4,z.start.z+Math.sin(a)*4);const e=spawnEnemy(z,'kulsutun',fp.x,fp.z,i===0?2:0,{});if(e){e.dummy=1;e.max=e.hp=1e9;e.name='Kukla';}}TRN.t=0;TRN.d=0;banner('Antrenman Avlusu','Kuklalara vur · 10 sn test için T ile kasabaya dön');}
const TRN={t:0,d:0};
{const _dT=dealHit;dealHit=function(e,s,m,o){if(e&&e.dummy){const h0=e.hp;const r=_dT(e,s,m,o);TRN.d+=Math.max(0,h0-e.hp);e.hp=1e9;if(!TRN.t)TRN.t=performance.now();return r;}return _dT(e,s,m,o);};}
XTICK.push(dt=>{if(!Z||!Z.train||!TRN.t)return;const el=(performance.now()-TRN.t)/1000;if(el>=10){banner('Test raporu',`10 sn · ${fmtN(TRN.d)} hasar · ${fmtN(TRN.d/10)} DPS`);sfx('vo_win');TRN.t=0;TRN.d=0;}});
townStation('train',28,9.5,0xc8b090,'Antrenman Avlusu','Kukla · DPS testi',()=>enterTraining());

/* ===== 10) KARDEŞLİK (klan) ===== */
XP.clan={t:'Kül Kardeşliği',html(){X3();const c=P.clan;return c?`<div class="xsh"><b style="color:${c.c}">⚑ ${esc(c.n)}</b><small>Kurucu: ${esc(c.by)} · Kardeşlik seviyesi ${1+Math.floor((P.stt.kills||0)/2000)}</small></div><p class="xnote">Parti çerçevelerinde ve isminde sancağın görünür. Odadaki aynı kardeşlik üyeleri yakınken +%5 hasar alır.</p><button class="btn" data-clx="1">Kardeşlikten ayrıl</button>`
 :`<p class="xnote">Bir kardeşlik kur ya da arkadaşının kodunu gir.</p><div class="xen"><input id="clN" maxlength="18" placeholder="Kardeşlik adı" style="min-height:40px;padding:0 10px;background:#0c0806;color:#ffe0a8;border:1px solid #6a4a24;border-radius:8px"><div class="xwr">${['#ff6a3a','#7fd8ff','#9fe07a','#c070ff','#ffd060','#ff4060'].map(c2=>`<button class="xwo" data-clc="${c2}"><em style="background:${c2}"></em></button>`).join('')}</div><button class="btn pri" data-clk="1">Kur</button></div><div class="xen"><input id="clJ" placeholder="Kardeşlik kodu" style="min-height:40px;padding:0 10px;background:#0c0806;color:#ffe0a8;border:1px solid #6a4a24;border-radius:8px"><button class="btn" data-clj="1">Katıl</button></div>`+(P.clanCode?'':'');},
 bind(B){let col='#ff6a3a';B.querySelectorAll('[data-clc]').forEach(b=>b.onclick=()=>{col=b.dataset.clc;B.querySelectorAll('[data-clc]').forEach(x=>x.classList.toggle('on',x===b));});const k=B.querySelector('[data-clk]');if(k)k.onclick=()=>{const n=($('#clN').value||'').trim();if(n.length<2){msg('Ad gir');return;}P.clan={n,c:col,by:P.name};msg('Kardeşlik kodu: <b>'+btoa(unescape(encodeURIComponent(JSON.stringify(P.clan))))+'</b>');renderPanel();save();};
  const j=B.querySelector('[data-clj]');if(j)j.onclick=()=>{try{P.clan=JSON.parse(decodeURIComponent(escape(atob($('#clJ').value.trim()))));sfx('bell');renderPanel();save();}catch(e){msg('Kod geçersiz');}};const x=B.querySelector('[data-clx]');if(x)x.onclick=()=>{P.clan=null;renderPanel();save();};}};
{const _hd2=hud;hud=function(dt){_hd2(dt);const el=$('#lvS');if(el&&P&&P.clan){const w='⚑ '+P.clan.n;if(el.dataset.cl!==w){el.dataset.cl=w;el.style.color=P.clan.c;}}};}
townStation('clan',4.5,30,0xff6a3a,'Kardeşlik Sancağı','Klan kur / katıl',()=>openX('clan'));

/* ===== 11) BİNEKLİ SAVAŞ: hücum ===== */
{const _us3=useSkill;useSkill=function(idx){if(P.riding&&inDungeon()&&idx===0&&!(P.chargeCd>0)){P.chargeCd=2.5;const x0=P.x,z0=P.z;const dx=Math.sin(P.face),dz=Math.cos(P.face);for(let i=0;i<10;i++)after(i*.03,()=>moveEnt(P,dx*.7,dz*.7,.35));after(.32,()=>{const s=uS();if(s)for(const e of Z.enemies){if(e.dead)continue;if(distSeg(e.x,e.z,x0,z0,P.x,P.z)<1.6){dealHit(e,Object.assign({},s,{call:1}),2.2,{kb:9,fx:P.x-dx,fz:P.z-dz});}}shake(.35);smoke(P.x,.2,P.z,8);sfx('gallop');});bigMsg('HÜCUM','#ffd090');sfx('whinny');return true;}return _us3(idx);};}
XTICK.push(dt=>{if(P.chargeCd>0)P.chargeCd-=dt;});
{const _dm=dismount;dismount=function(a){const was=P.riding;_dm(a);if(was&&inDungeon()){const s=uS();if(s)hitArea(P.x,P.z,3,Object.assign({},s,{call:1}),1.4,{kb:6});ringFx(P.x,P.z,0xffd090,.3,3.2,.4);shake(.3);sfx('slam');}};}

/* ===== 12) DÜNYA PATRONU ===== */
let WB_T=900;
XTICK.push(dt=>{if(!inDungeon()||guestNet()||Z.boss||Z.pvp||Z.train)return;WB_T-=dt;if(WB_T>0)return;WB_T=R(1200,1800);const L=[['Kül Leviathanı','nun',0x6a8aff],['Çanların Efendisi','bishop',0xc070ff],['Kök Tanrıça','kok',0x9fe07a]];const w=pick(L);
 banner('⚠ DÜNYA PATRONU',w[0]+' uyandı!');sfx('vo_boss');shake(.8);const fp=freeSpot(Z,P.x+8,P.z+4);const b=spawnEnemy(Z,w[1],fp.x,fp.z,3,{boss:1,aggro:1});if(b){b.max*=6*partyMul();b.hp=b.max;b.dmg*=1.5;b.champ=w[0];b.name=w[0];b.wboss=1;if(b.rig)b.rig.root.scale.multiplyScalar(1.8);vRune(fp.x,fp.z,'magic_02',w[2],10,3,1);}});
{const _kW=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kW(e,s,i);if(!e||w||!e.wboss)return;banner('Dünya patronu düştü',e.name);for(let k=0;k<5;k++)after(.2*k,()=>dropItem(makeGear(Z.alvl+3,k<2?4:3),e.x+R(-2,2),e.z+R(-2,2)));if(chance(.3))after(1.2,()=>dropItem(makeMythic(Z.alvl),e.x,e.z));X3();P.stt.wboss=(P.stt.wboss||0)+1;};}

/* ===== 13) DÖKÜMHANE (çekiç mini oyunu) ===== */
const FRG={on:false,hits:[],slot:null};
XP.forge={t:'Dökümhane',html(){X3();if(FRG.on)return `<div class="xfg"><p>Çubuk yeşil bölgedeyken <b>Vur</b>! (3 vuruş)</p><div class="xfb"><i id="fgZ"></i><u id="fgP"></u></div><div class="xfh">${[0,1,2].map(i=>`<span>${FRG.hits[i]==null?'·':FRG.hits[i]>=.9?'★':FRG.hits[i]>=.6?'●':'○'}</span>`).join('')}</div><button class="btn pri big" data-fh="1">⚒ VUR</button></div>`;
 const c={gold:Math.round(300*(1+P.lvl*.4)),demir:5,ruh:2};return `<p class="xnote">Bir slot seç, malzemeyi koy ve çekici zamanla vur. 3 mükemmel vuruş = efsanevi, ikisi = nadir+ ve ekstra kalite. Ürettiğin eşyaya adını kazırsın.</p><div class="xwr">${GSLOTS.map(s=>`<button class="xwo${FRG.slot===s?' on':''}" data-fs="${s}"><span>${({weapon:'Silah',helm:'Miğfer',armor:'Zırh',gloves:'Eldiven',boots:'Çizme',belt:'Kemer',amulet:'Kolye',ring:'Yüzük'})[s]}</span></button>`).join('')}</div><p class="xnote">Maliyet: ${c.gold} altın · ${c.demir} demir · ${c.ruh} ruh</p><button class="btn pri" data-fst="1" ${FRG.slot&&P.gold>=c.gold&&(P.mats.demir||0)>=c.demir&&(P.mats.ruh||0)>=c.ruh?'':'disabled'}>Dökümü başlat</button>`;},
 bind(B){B.querySelectorAll('[data-fs]').forEach(b=>b.onclick=()=>{FRG.slot=b.dataset.fs;renderPanel();});const st=B.querySelector('[data-fst]');if(st)st.onclick=()=>{const c={gold:Math.round(300*(1+P.lvl*.4)),demir:5,ruh:2};P.gold-=c.gold;P.mats.demir-=c.demir;P.mats.ruh-=c.ruh;FRG.on=true;FRG.hits=[];FRG.t0=performance.now();FRG.z0=R(.15,.75);renderPanel();};
  const h=B.querySelector('[data-fh]');if(h){const tick=()=>{if(!FRG.on||PANEL!=='x'||XK!=='forge')return;const p=(Math.sin((performance.now()-FRG.t0)/1000*3.2)+1)/2;const u=$('#fgP');if(u)u.style.left=(p*100)+'%';const zz=$('#fgZ');if(zz){zz.style.left=(FRG.z0*100)+'%';}FRG.p=p;requestAnimationFrame(tick);};tick();
   h.onclick=()=>{const d=Math.abs(FRG.p-(FRG.z0+.06));const q=d<.04?1:d<.1?.7:d<.2?.4:0;FRG.hits.push(q);sfx(q>=.9?'anvil':'clang');shake(.1);FRG.z0=R(.15,.75);if(FRG.hits.length>=3){FRG.on=false;const sum=FRG.hits.reduce((a,b)=>a+b,0);const rar=sum>=2.8?3:sum>=1.8?2:sum>=1?1:0;const it=makeGear(P.lvl+(sum>=2.8?2:0),rar,FRG.slot);it.q=Math.round(sum*7);it.unid=false;it.name=(it.name||it.base)+' · '+P.name+' yaptı';P.inv.push(it);banner('Döküm tamam',['Normal','Büyülü','Nadir','Efsanevi'][rar]+' · kalite %'+it.q);sfx(rar>=3?'myth':'craft');save();}renderPanel();};}}};
townStation('forge',16,6,0xff7a20,'Dökümhane','Eşya dök · çekiç oyunu',()=>openX('forge'));

/* ===== 14) DİNAMİK HAVA ===== */
const WX=[{k:'acik',n:'Açık hava',ic:'☀'},{k:'yagmur',n:'Yağmur',ic:'☂',d:'Şimşek +%25, ateş -%20',st:{lightP:25,fireP:-20}},{k:'kar',n:'Kar',ic:'❄',d:'Buz +%30, hareket -%10',st:{coldP:30,move:-10}},{k:'sis',n:'Sis',ic:'≋',d:'Görüş dar, kritik +%5',st:{crit:5}},{k:'dolunay',n:'Dolunay',ic:'●',d:'Düşmanlar güçlü, ganimet +%25',st:{rares:25}}];
{const _ef7=enterFloor;enterFloor=function(f,s){const b=Z;_ef7(f,s);if(Z!==b&&inDungeon()){Z.wx=chance(.55)?pick(WX.slice(1)):WX[0];if(Z.wx.k==='sis'){scene.fog.near*=.55;scene.fog.far*=.6;}if(Z.wx.k==='dolunay')after(.5,()=>{for(const e of Z.enemies){e.dmg*=1.25;}});if(Z.wx.k!=='acik')after(3,()=>msg(`${Z.wx.ic} <b>${Z.wx.n}</b> · ${Z.wx.d}`));calcStats();}};}
XSTAT.push(add=>{if(inDungeon()&&Z.wx&&Z.wx.st)for(const k in Z.wx.st)add(k,Z.wx.st[k]);});
XTICK.push(dt=>{if(!inDungeon()||!Z.wx||SET.q==='low')return;const k=Z.wx.k;if(k==='yagmur')for(let i=0;i<2;i++)PA.emit(P.x+R(-12,12),R(7,10),P.z+R(-9,9),-1,-14,0,.7,.04,[[.6,.7,.85]],0,1,0);else if(k==='kar'&&chance(dt*30))PA.emit(P.x+R(-12,12),R(6,9),P.z+R(-9,9),R(-.4,.4),-R(1,2),R(-.4,.4),5,.08,[[1,1,1]],0,1,0);});
{const _xh2=xhud;xhud=function(dt){_xh2(dt);const el=$('#xhud');if(!el||!inDungeon()||!Z.wx||Z.wx.k==='acik')return;if(!el.querySelector('.xwx'))el.insertAdjacentHTML('beforeend',`<span class="xc x2 xwx" title="${esc(Z.wx.d||'')}">${Z.wx.ic} ${Z.wx.n}</span>`);};}

/* ===== 15) YOLDAŞ 2.0: 2 yeni + taktik ===== */
MERCS.tamar={n:'Simyacı Tamar',mk:'skelM',col:0x3a6a2a,d:'Zehir uzmanı — etrafa zehir bulutları atar.',heal:0,cost:900};MERCS.oz={n:'Kemik Rahip Oz',mk:'skelM',col:0x6a5a4a,d:'Ölüleri çağırır — her 10 sn iskelet asker.',heal:0,cost:1000};
MSK.tamar=[['Zehir Bulutu',3],['Asit Şişesi',6],['Veba',10]];MSK.oz=[['İskelet Çağır',3],['Kemik Kalkan',6],['Ordu',10]];
const TACT={sald:'Saldırgan',sav:'Savunmacı',kor:'Beni koru',elit:'Elitlere odaklan'};
XTICK.push(dt=>{if(!P.merc||!inDungeon())return;const a=Z.allies.find(x=>x.merc);if(!a)return;const l=mLv(P.merc);const s=uS();a.sk2=(a.sk2||5)-dt;if(a.sk2>0||!s)return;a.sk2=P.merc==='oz'?10:6;
 if(P.merc==='tamar'&&l>=3){const e=nearestEnemy(a.x,a.z,9);if(e){hazard({x:e.x,z:e.z,r:2,t:4,s:Object.assign({},s,{call:1}),mult:.3*(1+l*.08),own:'p',kind:'pool'});sfx('slime');}}
 if(P.merc==='oz'&&l>=3){const n=l>=10?3:1;for(let i=0;i<n;i++)addAlly({kind:'minion',mk:'skelW',x:a.x+R(-1,1),z:a.z+R(-1,1),t:12});sfx('summon');}});
{const _tv=XP.tav.html;XP.tav.html=function(){X3();let h=_tv();return h+`<h4 class="xh4">Taktik</h4><div class="xwr">${Object.keys(TACT).map(k=>`<button class="xwo${(P.tact||'sald')===k?' on':''}" data-tac="${k}"><span>${TACT[k]}</span></button>`).join('')}</div>`;};const _tb=XP.tav.bind;XP.tav.bind=function(B){_tb(B);B.querySelectorAll('[data-tac]').forEach(b=>b.onclick=()=>{P.tact=b.dataset.tac;renderPanel();save();});};}
PERSIST.push('tact');
XTICK.push(dt=>{if(!P.merc||!inDungeon())return;const a=Z.allies.find(x=>x.merc);if(!a)return;const t=P.tact||'sald';if(t==='kor'||t==='sav'){const d=Math.hypot(a.x-P.x,a.z-P.z);if(d>(t==='kor'?2.5:4)){const k=Math.min(1,dt*3);a.x=lerp(a.x,P.x-1,k);a.z=lerp(a.z,P.z-1,k);}}if(t==='elit'){const e=Z.enemies.find(o=>!o.dead&&o.rar>=2&&Math.hypot(o.x-a.x,o.z-a.z)<12);if(e&&Math.hypot(e.x-a.x,e.z-a.z)>1.5){const k=Math.min(1,dt*2);a.x=lerp(a.x,e.x,k);a.z=lerp(a.z,e.z,k);}}});
{const _gc=godCall;godCall=function(){const ready=CALL>=100;_gc();if(ready&&P.merc&&inDungeon()){const a=Z.allies.find(x=>x.merc);if(a){after(.3,()=>{const s=uS();if(s)hitArea(a.x,a.z,5,Object.assign({},s,{call:1}),3,{kb:6});ringFx(a.x,a.z,0x9fe07a,.3,5,.5);say(MERCS[P.merc].n,['Birlikte!'],'#9fe07a');});}}};}

/* ===== 16) BUILD KODU + HASAR KAYDI ===== */
const DLOG={};
{const _dL=dealHit;dealHit=function(e,s,m,o){const h0=e&&!e.dead?e.hp:0;const r=_dL(e,s,m,o);if(e&&s&&s.key&&!s.cosm&&!e.dummy&&!e.pvp){const d=Math.max(0,h0-Math.max(0,e.hp));if(d>0&&d<1e8)DLOG[s.call?'_özel':s.key]=(DLOG[s.call?'_özel':s.key]||0)+d;}return r;};}
{const _cx=XP.codex;_cx.tabs.push(['d','Hasar & Build']);const _ch=_cx.html;_cx.html=function(){if((PTAB||'c')!=='d')return _ch();const tot=Object.values(DLOG).reduce((a,b)=>a+b,0)||1;const L=Object.entries(DLOG).sort((a,b)=>b[1]-a[1]).slice(0,8);
 const code=btoa(unescape(encodeURIComponent(JSON.stringify({c:P.cls,l:P.load,r:P.runes,p:P.path}))));return `<h4 class="xh4">Hasar kaydı (bu oturum)</h4><div class="xdl">${L.map(([k,v])=>`<div><span>${esc(k==='_özel'?'Özel (mızrak, çağrı, varil…)':(SKILLS[k]||{}).n||k)}</span><i style="width:${v/tot*100}%"></i><u>%${Math.round(v/tot*100)}</u></div>`).join('')||'<small>Henüz kayıt yok.</small>'}</div>
 <h4 class="xh4">Build kodu</h4><textarea readonly style="width:100%;min-height:60px;background:#0c0806;color:#e0ccaa;border:1px solid #4a3520;border-radius:8px">${code}</textarea><div class="row" style="gap:6px"><input id="bcIn" placeholder="Build kodu yapıştır" style="flex:1;min-height:38px;padding:0 8px;background:#0c0806;color:#e0ccaa;border:1px solid #4a3520;border-radius:8px"><button class="btn" data-bci="1">Uygula</button></div><p class="xnote">Aynı sınıftaysan beceri dizilimi, rünler ve yol uygulanır.</p>`;};
 const _cb=_cx.bind;_cx.bind=function(B){_cb(B);const b=B.querySelector('[data-bci]');if(b)b.onclick=()=>{try{const o=JSON.parse(decodeURIComponent(escape(atob($('#bcIn').value.trim()))));if(o.c!==P.cls){msg('Farklı sınıf');return;}P.load=o.l.map(k=>k&&SKILLS[k]&&(SKILLS[k].lvl||1)<=P.lvl?k:null);P.runes=o.r||{};if(o.p&&P.lvl>=30)P.path=o.p;refreshSkillBtns();calcStats();msg('Build uygulandı');save();}catch(e){msg('Kod geçersiz');}};};}

/* ===== 17) KADER EŞYALARI ===== */
const FATEG=[['elit',300,'elit öldür'],['kat',60,'kat in'],['patron',8,'patron yen'],['kritik',2000,'kritik vuruş yap']];
{const _mg=makeGear;makeGear=function(il,rar,slot){const it=_mg(il,rar,slot);if(it&&it.rar===3&&chance(1/60)){const g=pick(FATEG);it.fate={k:g[0],n:g[1],t:g[2],p:0};it.name='☯ '+(it.name||it.base);}return it;};}
function fateProg(k,n){for(const s in P.eq){const it=P.eq[s];if(!it||!it.fate||it.fate.done||it.fate.k!==k)continue;it.fate.p+=n||1;if(it.fate.p>=it.fate.n){it.fate.done=1;for(let i=0;i<2;i++)addRandMod(it);it.mods.forEach(m=>{if(typeof m.v==='number')m.v=Math.round(m.v*1.6*10)/10;});it.name=it.name.replace('☯ ','☯ Uyanmış ');it.rar=4;calcStats();bigMsg('KADER UYANDI','#ffd060');banner('Kader eşyası uyandı',esc(it.name));sfx('myth');save();}}}
{const _kF=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kF(e,s,i);if(!e||w)return;if(e.rar>=2)fateProg('elit');if(e.boss)fateProg('patron');};}
{const _ef8=enterFloor;enterFloor=function(f,s){const b=Z;_ef8(f,s);if(Z!==b)fateProg('kat');};}
{const _dhF=dealHit;dealHit=function(e,s,m,o){const r=_dhF(e,s,m,o);if(o&&o.cr)fateProg('kritik');return r;};}
{const _tp2=tipHTML;tipHTML=function(it){let h=_tp2(it);if(it&&it.fate){const f=it.fate;h+=`<div class="ueff" style="color:#ffd060;background:rgba(120,90,10,.15)">☯ Kader: ${f.done?'UYANDI':`${f.n} ${f.t} (${f.p}/${f.n}) — takılıyken ilerler`}</div>`;}return h;};}

/* ===== 18) HİKÂYE SEÇİMİ: üç son ===== */
{const _eh2=enterHeart;enterHeart=function(){modal(`<div class="rcw" style="border-color:#ff3a3a"><small style="color:#ff8a6a">SON SEÇİM</small><h3>Kül Kalbi'nin önündesin</h3><div class="xpc"><button class="btn" data-end="save"><b>Ilsa'yı kurtar</b><small>Kalbi söküp onu özgür bırak. Kalp daha güçlü direnir.</small></button><button class="btn" data-end="kill"><b>Kalbi yok et</b><small>Ilsa'yla birlikte. Acımasız ama kesin.</small></button><button class="btn" data-end="take"><b>Kalbi sahiplen</b><small>Gücü kendine al. Bedeli ağır.</small></button></div></div>`,o=>o.querySelectorAll('[data-end]').forEach(b=>b.onclick=()=>{modalClose();P.endSel=b.dataset.end;_eh2();}));};}
PERSIST.push('endSel','ends');
{const _kE3=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kE3(e,s,i);if(!e||w||!e.heart)return;X3();P.ends=P.ends||{};const k=P.endSel||'kill';P.ends[k]=1;const T={save:['Ilsa','Abla... gökyüzü. Gerçek gökyüzü.','#9fe7ff'],kill:['Maren','Bitti. Kale yaşayacak. Ben yaşayamayacağım bununla.','#ffb060'],take:['???','Kül artık sana itaat ediyor. Ama sen kime itaat ediyorsun?','#ff3a3a']}[k];after(3,()=>say(T[0],[T[1]],T[2]));if(k==='take'){P.cos.un['t:Külün Efendisi']=1;}if(k==='save'){P.cos.un['t:Kurtarıcı']=1;}if(k==='kill'){P.cos.un['t:Kalp Kıran']=1;}msg('Yeni son açıldı: '+({save:'Kurtuluş',kill:'Kesinlik',take:'Taht'})[k]+' ('+Object.keys(P.ends).length+'/3)');save();};}

/* ===== 19) ERİŞİLEBİLİRLİK / PERFORMANS AYARLARI ===== */
{const _sh=setHTML;setHTML=function(){X3();const o=P.opt;return _sh().replace('<div class="li"><span>Karakter','<div class="li"><span>Ekran sarsıntısı</span><div class="row">'+[['0','Kapalı'],['.5','Az'],['1','Normal']].map(([v,n])=>`<button class="btn sm${String(o.shake)===v?' pri':''}" data-opt="shake:${v}">${n}</button>`).join('')+'</div></div><div class="li"><span>Film greni</span><button class="btn sm'+(o.grain?' pri':'')+'" data-opt="grain:'+(o.grain?0:1)+'">'+(o.grain?'Açık':'Kapalı')+'</button></div><div class="li"><span>Pil tasarrufu (30 FPS)</span><button class="btn sm'+(o.save?' pri':'')+'" data-opt="save:'+(o.save?0:1)+'">'+(o.save?'Açık':'Kapalı')+'</button></div><div class="li"><span>Renk körlüğü filtresi</span><button class="btn sm'+(o.cb?' pri':'')+'" data-opt="cb:'+(o.cb?0:1)+'">'+(o.cb?'Açık':'Kapalı')+'</button></div><div class="li"><span>Karakter');};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-opt]');if(!b)return;const[k,v]=b.dataset.opt.split(':');P.opt[k]=+v;optApply();renderPanel();save();});
function optApply(){X3();const g=$('#grain');if(g)g.style.display=P.opt.grain?'':'none';document.body.classList.toggle('cb',!!P.opt.cb);}
{const _sk2=shake;shake=function(a){return _sk2(a*(P&&P.opt?P.opt.shake:1));};}
setTimeout(()=>{try{optApply();}catch(e){}},1500);
{let lastF=0;const _rq=requestAnimationFrame;window.requestAnimationFrame=function(cb){if(P&&P.opt&&P.opt.save)return _rq.call(window,t=>{if(t-lastF<30){_rq.call(window,cb);return;}lastF=t;cb(t);});return _rq.call(window,cb);};}

/* ===== 20) SEZON 1: KÜL AĞACI ===== */
const FRUITS=[['ates','Ateş Meyvesi','+%20 ateş hasarı',{fireP:20}],['buz','Buz Meyvesi','+%20 soğuk hasar',{coldP:20}],['can','Can Meyvesi','+%15 can',{lifeP:15}],['hiz','Rüzgâr Meyvesi','+%10 hareket, +%8 saldırı hızı',{move:10,aspd:8}],['kri','Göz Meyvesi','+%5 kritik',{crit:5}],['alt','Altın Meyvesi','+%20 nadirlik',{rares:20}],['dir','Taş Meyvesi','+%10 tüm dirençler',{allRes:10}],['guc','Güç Meyvesi','+%10 hasar',{allMore:10}]];
{const _kSe=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kSe(e,s,i);if(!e||w||!inDungeon()||guestNet())return;if(e.rar>=2&&chance(.35)){X3();P.seeds=(P.seeds||0)+1;if(P.seeds%5===0)msg(`❦ Kül Tohumu: ${P.seeds}`);}};}
XSTAT.push(add=>{const t=P.ktree;if(!t||!t.fruit)return;for(const k in t.fruit){const F=FRUITS.find(f=>f[0]===k);if(F)for(const s in F[3])add(s,F[3][s]*t.fruit[k]);}});
XP.tree={t:'Kül Ağacı · Sezon 1',html(){X3();const t=P.ktree;const need=10+t.lv*5;return `<div class="xtree"><div class="xtr" style="--g:${Math.min(1,t.lv/20)}"><i></i><b>♣</b></div><div><b style="font:900 18px Cinzel,serif;color:#9fe07a">Seviye ${t.lv}</b><p class="xnote">Elitler Kül Tohumu düşürür. Tohumları dik, ağaç büyüsün; her seviyede bir meyve seç (kalıcı, üst üste biner).</p><p>❦ Tohum: <b>${P.seeds||0}</b> / ${need}</p><button class="btn pri" data-tg="1" ${(P.seeds||0)>=need?'':'disabled'}>Tohumları dik → Seviye ${t.lv+1}</button></div></div>
 ${t.pick?`<h4 class="xh4">Bir meyve seç</h4><div class="xmc">${t.pick.map(k=>{const F=FRUITS.find(f=>f[0]===k);return `<div class="xmcc"><b>${F[1]}</b><small>${F[2]}</small><button class="btn pri" data-fr="${k}">Seç</button></div>`;}).join('')}</div>`:''}
 <h4 class="xh4">Meyvelerin</h4><div class="xwr">${Object.keys(t.fruit).map(k=>{const F=FRUITS.find(f=>f[0]===k);return `<span class="xwo on"><span>${F[1]} ×${t.fruit[k]}</span></span>`;}).join('')||'<small>Henüz yok</small>'}</div>`;},
 bind(B){const g=B.querySelector('[data-tg]');if(g)g.onclick=()=>{const t=P.ktree,need=10+t.lv*5;if((P.seeds||0)<need)return;P.seeds-=need;t.lv++;t.pick=shuffle(FRUITS.map(f=>f[0])).slice(0,3);sfx('vo_lvl');renderPanel();save();};B.querySelectorAll('[data-fr]').forEach(b=>b.onclick=()=>{const t=P.ktree;t.fruit[b.dataset.fr]=(t.fruit[b.dataset.fr]||0)+1;t.pick=null;calcStats();sfx('myth');renderPanel();save();});}};
PERSIST.push('seeds');
townStation('tree',31,6,0x9fe07a,'Kül Ağacı','Sezon 1 · tohum dik',()=>openX('tree'));

/* ---- Kodeks sistem listesi + istasyon simgeleri ---- */
SYSL.push(['⚔','Kül Arenası (PvP)','Parti panelinden: 3 raunt düello.',null],['≈','Kül Denizi','6. perde, gelgit kuralı.','xs_sea'],['⌖','Atlas','30 düğümlük harita ve pasifler.','xs_atlas'],['⚙','Ganimet Filtresi','Gösterilecek nadirlik ve slotlar.','xs_filt'],['☠','Tek Can','Karakter yaratırken seç.',null],['⚒','Dökümhane','Çekiç oyunuyla eşya dök.','xs_forge'],['◎','Antrenman','Kukla ile 10 sn DPS testi.','xs_train'],['⚑','Kardeşlik','Klan kur, sancak taşı.','xs_clan'],['♣','Kül Ağacı','Sezon 1 tohum ve meyveler.','xs_tree'],['☯','Kader Eşyaları','Görev tamamlayınca uyanan efsaneviler.',null],['●','İlahi Eşyalar','100.000\'de bir; oyunu kıran güç.',null]);
(function(){const ic={xs_sea:'≈ ',xs_atlas:'⌖ ',xs_filt:'⚙ ',xs_forge:'⚒ ',xs_train:'◎ ',xs_clan:'⚑ ',xs_tree:'♣ '};for(const it of TOWN.inter){if(!ic[it.kind])continue;const L=TOWN.labels.find(l=>Math.abs(l.x-it.x)<.1&&Math.abs(l.z-it.z)<.1);if(L){if(L.el){L.el.remove();L.el=null;}L.t=ic[it.kind]+L.t;}}})();
window.__k2={makeDivine,enterSea,arenaStart,enterTraining,atEnter};
