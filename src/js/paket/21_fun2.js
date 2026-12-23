/* ================= HATA DÜZELTME + 30 EĞLENCELİ MEKANİK ================= */
/* --- bossDefeated: sadece gerçek bölge patronu katında tam akış; diğer patronlarda hafif ödül (çökme + bölge ilerlemesi hatası düzeltildi) --- */
{const _bd=bossDefeated;bossDefeated=function(e){const real=Z&&Z.boss&&Z.arena&&typeof Z.arena==='object'&&!e.mid&&!e.wboss&&!e.sea&&!e.heart&&!Z.kuyu&&!Z.sea;if(real)return _bd(e);
 shake(1);hitstop(.25);sfx('boss');after(.9,()=>sfx('vo_win'));for(let i=0;i<4;i++)after(i*.15,()=>fireBurst(e.x+R(-1,1),1,e.z+R(-1,1),1.2));try{dropLoot(e.x,e.z,3,true);}catch(x){}for(const o of Z.enemies)if(o.summon&&!o.dead)killEnemy(o);
 if(Z.mid)Z.mid.dead=true;if(Z.exitIt){Z.exitIt.hidden=false;if(Z.exitIt.g)Z.exitIt.g.visible=true;if(Z.seal)Z.seal.visible=false;}save();};}
PERSIST.push('xf');
function F(){X3();P.xf=P.xf||{};return P.xf;}
const PU={red:{n:'Kızıl Güç',c:0xff3a2a,d:'10 sn 2 kat hasar'},blue:{n:'Mavi Hız',c:0x3a8aff,d:'10 sn +%60 hız'},green:{n:'Yeşil Yaşam',c:0x3ad070,d:'10 sn saniyede %6 can'},gold:{n:'Altın Mıknatıs',c:0xffd040,d:'10 sn 3 kat altın'}};
const BUFF={};
function buffOn(k,t){BUFF[k]=Math.max(BUFF[k]||0,t);calcStats();}
XSTAT.push(add=>{if(BUFF.red>0)add('allMore',100);if(BUFF.blue>0){add('move',60);add('aspd',30);}if(BUFF.bone)add('esP',0);if(BUFF.totem>0)add('aspd',50);if(BUFF.sac)for(const k in BUFF.sac.st)add(k,BUFF.sac.st[k]);if(BUFF.lantern>0)add('crit',15);});
XTICK.push(dt=>{let ch=false;for(const k of['red','blue','green','gold','totem','lantern','hour']){if(BUFF[k]>0){BUFF[k]-=dt;if(BUFF[k]<=0){BUFF[k]=0;ch=true;}}}if(BUFF.sac&&(BUFF.sac.t-=dt)<=0){BUFF.sac=null;ch=true;}if(ch)calcStats();if(BUFF.green>0)P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.06*dt);});
{const _dgP=dropGold;dropGold=function(n,x,z){return _dgP(n*(BUFF.gold>0?3:1),x,z);};}
{const _gxP=gainXp;gainXp=function(n){return _gxP(n*(BUFF.hour>0?2:1));};}
/* yerden alınan küre/obje sistemi */
function orb(x,z,col,size,onPick,life){const g=new THREE.Group();g.position.set(x,.5,z);mesh(RG.sph,mkMat(col,{e:col,ei:1.8,nomap:1}),g,0,0,0,size,size,size);Z.group.add(g);const o={g,x,z,t:0,life:life||15,onPick,zz:Z};ORBS.push(o);return o;}
const ORBS=[];
XTICK.push(dt=>{for(let i=ORBS.length-1;i>=0;i--){const o=ORBS[i];if(o.zz!==Z){ORBS.splice(i,1);continue;}o.t+=dt;o.g.position.y=.5+Math.sin(o.t*4)*.15;o.g.rotation.y+=dt*2;const d=Math.hypot(P.x-o.x,P.z-o.z);if(d<4){o.x=lerp(o.x,P.x,dt*4);o.z=lerp(o.z,P.z,dt*4);o.g.position.x=o.x;o.g.position.z=o.z;}
  if(d<.9){Z.group.remove(o.g);ORBS.splice(i,1);try{o.onPick();}catch(e){}sfx('pick');continue;}if(o.t>o.life){Z.group.remove(o.g);ORBS.splice(i,1);}}});
function inter(z,x,y,kind,label,col,act,mk){const g=new THREE.Group();g.position.set(x,0,y);if(mk)mk(g);else{mesh(new THREE.CylinderGeometry(.3,.45,1.4,6),propMats().stoneD,g,0,.7,0);const c=mesh(RG.oct,mkMat(col,{e:col,ei:1.6,nomap:1}),g,0,1.7,0,.25,.38,.25);z.anim.push({t:'spin',o:c});}z.group.add(g);z.lights.push({x,y:1.6,z:y,c:col,i:1.1,r:4});const it={kind,x,z:y,r:1.8,label,g,act};z.inter.push(it);return it;}
/* 533 · Explicit dungeon interaction props. Do not recolor generic markers, puzzles or loot. */
const dungeonPropMats533=Object.create(null);
let decorSeed533=0x533a0;
function legacyProp533(g,k){
 // r147 constructors consume four random words per UUID. Preserve the
 // pre-existing seed position; new mesh construction uses a private seed.
 if(k==='die'||k==='altar')propMats();
 for(let i=0,n=k==='keg'?8:16;i<n;i++)Math.random();
 return seeded(decorSeed533++,()=>dungeonProp533(g,k));
}
function dungeonProp533(g,k){
 const M=(key,col,opt)=>dungeonPropMats533[key]||(dungeonPropMats533[key]=mkMat(col,opt));
 const b=(geo,mat,x,y,z,sx,sy,sz)=>mesh(geo,mat,g,x,y,z,sx,sy,sz);
 const stone=M('stone',0x514d47,{r:.96}),rim=M('rim',0x746758,{m:.46,r:.59}),
  recess=M('recess',0x302c29,{r:.96,nomap:1}),iron=M('iron',0x423f3c,{m:.54,r:.66});
 g.userData.dungeonProp533=k;
 if(k==='pad'){
  const lichen=M('lichen',0x726b47,{r:.84,nomap:1}),cap=M('cap',0x665646,{r:.92,nomap:1});
  b(RG.cyl,stone,0,.06,0,.67,.12,.61);
  const stem=b(RG.cyl,M('stem',0x524b39,{r:.94,nomap:1}),0,.28,0,.21,.48,.18);stem.rotation.z=.09;
  const crown=b(RG.sph,cap,0,.57,0,.57,.22,.50);crown.rotation.z=-.07;
  // One offset shelf, gills and muted spore patches distinguish it from a solid rock.
  b(RG.sph,lichen,.15,.43,.01,.34,.12,.30);
  for(let j=0;j<5;j++){const a=j*Math.PI*.4,l=b(RG.box,recess,Math.cos(a)*.21,.46,Math.sin(a)*.18,.18,.018,.025);l.rotation.y=-a;}
 }else if(k==='keg'){
  const wood=M('kegwood',0x3b3028,{r:.89});
  b(RG.cyl,wood,0,.44,0,.78,.84,.78);
  for(const y of [.16,.69])b(RG.cyl,iron,0,y,0,.83,.09,.83);
  b(RG.cyl,wood,0,.875,0,.74,.04,.74);
  b(RG.box,rim,0,.47,.40,.19,.15,.026);
  b(RG.oct,M('bronze',0x93743d,{m:.63,r:.54,nomap:1}),0,.47,.43,.048,.055,.024);
 }else if(k==='die'){
  const bone=M('bone',0x9c8b70,{r:.84,nomap:1}),d=new THREE.Group();g.add(d);d.position.set(0,.73,0);d.rotation.y=.32;
  b(RG.cyl,stone,0,.24,0,.63,.48,.63);
  b(RG.box,stone,0,.493,0,.61,.065,.61);
  mesh(RG.box,bone,d,0,0,0,.33,.33,.33);
  for(const [x,y] of [[-.09,-.09],[0,0],[.09,.09],[-.09,.09],[.09,-.09]])mesh(RG.sph,recess,d,x,y,.166,.032,.032,.012);
  for(const [x,z] of [[-.077,-.077],[.077,.077]])mesh(RG.sph,recess,d,x,.166,z,.031,.010,.031);
  for(const y of [-.083,.083])mesh(RG.sph,recess,d,.166,y,0,.010,.034,.034);
 }else if(k==='altar'){
  b(RG.box,stone,0,.09,0,1.02,.18,.72);
  b(RG.box,stone,0,.43,0,.79,.57,.52);
  b(RG.box,rim,0,.75,0,.96,.10,.65);
  b(RG.box,recess,0,.81,0,.66,.044,.39);
  for(const x of [-.35,.35])b(RG.box,iron,x,.47,.29,.068,.46,.042);
  const mark=b(RG.oct,mkMat(0x7a382a,{e:0x572114,ei:.3,r:.65,nomap:1}),0,.51,.289,.11,.16,.035);
  mark.rotation.z=.11;
 }
}
function rndSpot(z){const r=pick(z.rooms.slice(1).length?z.rooms.slice(1):z.rooms);return randIn(z,r,1.4);}
/* ===== HER ZAMAN AÇIK MEKANİKLER ===== */
const KT=[];let PINT=0;
{const _kf=killEnemy;killEnemy=function(e,s,info){const w=e&&e.dead;_kf(e,s,info);if(!e||w||!inDungeon()||guestNet())return;const x=e.x,z=e.z;const f=F();
 /*1 güç küreleri*/ if(chance(.025)){const k=pick(Object.keys(PU));orb(x,z,PU[k].c,.22,()=>{buffOn(k,10);bigMsg(PU[k].n,'#'+PU[k].c.toString(16).padStart(6,'0'));},14);}
 /*2 ruh küreleri → 10'da nova*/ if(chance(.18))orb(x+R(-.4,.4),z+R(-.4,.4),0x9fe8ff,.1,()=>{f.soul=(f.soul||0)+1;if(f.soul>=10){f.soul=0;const s=uS();if(s)hitArea(P.x,P.z,5,Object.assign({},s,{call:1}),2.2,{kb:6});ringFx(P.x,P.z,0x9fe8ff,.3,5,.5);bigMsg('RUH NOVASI','#9fe8ff');}},10);
 /*3 kemik kalkanı*/ f.bk=(f.bk||0)+1;if(f.bk%5===0){P.es=Math.min((ST.maxEs||0)+ST.maxHp*.15,(P.es||0)+ST.maxHp*.03);}
 /*4 pinyata: 3 sn'de 10 öldürme*/ const now=performance.now();KT.push(now);while(KT.length&&now-KT[0]>3000)KT.shift();if(KT.length>=10&&now-PINT>8000){PINT=now;KT.length=0;bigMsg('PİNYATA!','#ffd040');sfx('coins');for(let i=0;i<12;i++)after(i*.04,()=>dropGold(Math.round(R(8,20)*(1+Z.alvl*.4)),x+R(-2,2),z+R(-2,2)));if(chance(.5))dropItem(makeGear(Z.alvl,2),x,z);}
 /*5 ceset patlaması (kritik öldürme)*/ if(info&&info.cr&&chance(.3)){after(.15,()=>{fireBurst(x,.4,z,1);const s=uS();if(s)hitArea(x,z,2.4,Object.assign({},s,{call:1}),.8,{kb:4});sfx('boom');});}
 /*6 kan gölü*/ if(chance(.12)){const L={x,z,t:6};f.pools=f.pools||[];POOLS.push(L);decal(TEX.blood?pick(TEX.blood):TEX.scorch,x,z,1.6,0x8a0a0a,.7,6);}
 /*7 kum saati (nadir)*/ if(chance(.006))orb(x,z,0xe0c080,.2,()=>{buffOn('hour',30);bigMsg('KUM SAATİ · 2x TECRÜBE','#e0c080');},15);
 /*8 fener*/ if(chance(.01))orb(x,z,0xffb060,.2,()=>{buffOn('lantern',20);bigMsg('RUH FENERİ','#ffb060');LANT.intensity=3;},15);};}
const POOLS=[];XTICK.push(dt=>{for(let i=POOLS.length-1;i>=0;i--){const p=POOLS[i];p.t-=dt;if(p.t<=0){POOLS.splice(i,1);continue;}if(Math.hypot(P.x-p.x,P.z-p.z)<1.1)P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.02*dt);}});
/*9 son nefes*/ let LBT=0;XTICK.push(dt=>{LBT-=dt;if(inDungeon()&&!P.dead&&P.hp<ST.maxHp*.15&&LBT<=0){LBT=60;hitstop(.6);P.ifr=1.5;BUFF.red=Math.max(BUFF.red||0,5);calcStats();bigMsg('SON NEFES','#ff4a4a');sfx('myth');document.body.classList.add('tstop');setTimeout(()=>document.body.classList.remove('tstop'),900);}});
/*10 tutuşan düşman ölünce ateş yayar (domino)*/ {const _kd2=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead,ign=e&&e.ail&&e.ail.ign>0;_kd2(e,s,i);if(!e||w||!ign||!inDungeon())return;for(const o of Z.enemies)if(!o.dead&&Math.hypot(o.x-e.x,o.z-e.z)<3){o.ail.ign=Math.max(o.ail.ign||0,3);o.ail.ignD=Math.max(o.ail.ignD||0,(e.max||100)*.02);}fireBurst(e.x,.4,e.z,.6);};}
/* ===== KAT OLAYLARI (her katta 1-3 tanesi) ===== */
/* 766'nın az ama dayanıklı düşmanı zaten ×2,3'e kadar can taşır: olay çarpanı onun üstüne değil, yerine geçer (ikisi çarpılınca ×11'i buluyordu) */
const kat21=(e,k)=>e.pay766>1?Math.max(1.25,k/Math.min(2.3,Math.pow(e.pay766,.8))):k;
const FEV={
 /*11*/ altinFici(z){for(let i=0;i<3;i++){const p=rndSpot(z);if(!p)continue;inter(z,p.x,p.z,'gbar','Altın Fıçı · kır',0x8f7148,function(){this.used=true;this.g.visible=false;sfx('break');for(let k=0;k<10;k++)after(k*.04,()=>dropGold(Math.round(R(15,30)*(1+z.alvl*.4)),p.x+R(-1.5,1.5),p.z+R(-1.5,1.5)));},g=>legacyProp533(g,'keg'));}},
 /*12*/ kurban(z){const p=rndSpot(z);if(p)inter(z,p.x,p.z,'sac','Kurban Taşı · canının %15\'i',0xc01030,function(){this.used=true;P.hp=Math.max(1,P.hp-ST.maxHp*.15);const B=pick([{n:'Kan Gücü',st:{allMore:60}},{n:'Kan Hızı',st:{aspd:50,cspd:50,move:25}},{n:'Kan Derisi',st:{lifeP:50,allRes:20}}]);BUFF.sac={t:45,st:B.st};calcStats();bigMsg(B.n+' · 45 sn','#ff3a5a');sfx('myth');});},
 /*13*/ zar(z){const p=rndSpot(z);if(p)inter(z,p.x,p.z,'dice','Kader Zarı · at',0x877963,function(){this.used=true;const r=RI(1,6);bigMsg('ZAR: '+r,'#fff');sfx('craft');after(.6,()=>{if(r===1){for(let k=0;k<5;k++){const fp=freeSpot(Z,P.x+R(-4,4),P.z+R(-4,4));spawnEnemy(Z,pick(ACTS[Z.act].mobs),fp.x,fp.z,1,{aggro:1});}banner('1 · Pusu!','');}else if(r===2){P.hp=Math.max(1,P.hp*.5);banner('2 · Lanet','Canın yarıya indi');}else if(r===3){dropGold(Math.round(300*(1+Z.alvl*.5)),P.x,P.z+1);banner('3 · Kese','');}else if(r===4){buffOn('red',20);banner('4 · Kızıl güç','20 sn');}else if(r===5){dropItem(makeGear(Z.alvl+1,3),P.x,P.z+1);banner('5 · Efsanevi şansı','');}else{for(let k=0;k<3;k++)dropItem(makeGear(Z.alvl+2,k?3:4),P.x+R(-1,1),P.z+1);banner('6 · JACKPOT!','');sfx('mythdrop');}});},g=>legacyProp533(g,'die'));},
 /*14*/ ayna(z){after(3,()=>{if(Z!==z)return;const p=rndSpot(z);if(!p)return;const e=spawnEnemy(z,'brute',p.x,p.z,2,{});if(!e)return;e.max*=4;e.hp=e.max;e.dmg*=1.3;e.name='Ayna Yansıman · '+P.name;e.mirror=1;if(e.rig){Z.group.remove(e.rig.root);disposeRig(e.rig);e.rig=buildRig(eqLook());e.rig.root.position.set(p.x,0,p.z);Z.group.add(e.rig.root);e.rig.root.traverse(m=>{if(m.material&&m.material.color&&!m.material.isMeshBasicMaterial){m.material=m.material.clone();m.material.color.multiplyScalar(.35);}});}msg('<b style="color:#c0c0ff">Ayna yansıman</b> bu katta seni bekliyor');});},
 /*15*/ kosanSandik(z){const p=rndSpot(z);if(!p)return;const e=spawnEnemy(z,'goblin',p.x,p.z,2,{});if(!e)return;e.gob=25;e.max*=4;e.hp=e.max;e.name='Koşan Sandık';e.chestRun=1;if(e.rig){const g=chestMesh(false);g.scale.setScalar(1.3);g.position.set(0,1.1,-.35);e.rig.root.add(g);}msg('<b style="color:#ffd040">Koşan Sandık</b> görüldü!');},
 /*16*/ totem(z){const p=rndSpot(z);if(!p)return;const it=inter(z,p.x,p.z,'totem','Öfke Totemi · yakınında kal',0xff6a20,function(){});it.totem=1;},
 /*17*/ dikenTuzak(z){for(let i=0;i<4;i++){const p=rndSpot(z);if(!p)continue;const g=new THREE.Group();g.position.set(p.x,0,p.z);for(let k=0;k<6;k++){const a=k/6*6.28;mesh(RG.cone,propMats().metal,g,Math.cos(a)*.4,.15,Math.sin(a)*.4,.08,.3,.08);}z.group.add(g);TRAPS.push({x:p.x,z:p.z,t:0,zz:z,g});}},
 /*18*/ kizilAy(z){after(1,()=>{if(Z!==z)return;for(const e of z.enemies)if(!e.dead&&!e.boss&&e.rar<2){e.rar=2;e.max*=kat21(e,2.5);e.hp=e.max;}z.redMoon=1;banner('● KIZIL AY','Bütün düşmanlar elit · ganimet 2 kat');document.body.classList.add('redmoon');});},
 /*19*/ uclu(z){z.keys3=0;for(let i=0;i<3;i++)after(2,()=>{const L=z.enemies.filter(e=>!e.dead&&!e.boss&&e.rar<2);if(!L.length)return;const e=pick(L);e.rar=2;e.max*=kat21(e,3);e.hp=e.max;e.keyHolder=1;e.name='Anahtar Taşıyıcı';});const p=rndSpot(z);if(p){const it=inter(z,p.x,p.z,'vault3','Üç Kilitli Kasa · 3 anahtar',0x7fe0ff,function(){if((z.keys3||0)<3){msg('Anahtar: '+(z.keys3||0)+'/3');return;}this.used=true;lidOpen&&lidOpen(this);sfx('chest');for(let k=0;k<4;k++)after(.2*k,()=>dropItem(makeGear(z.alvl+2,k?3:4),p.x+R(-1,1),p.z+R(.5,1.5)));if(chance(.1))after(1,()=>dropItem(makeMythic(z.alvl),p.x,p.z+1));},g=>{const c=chestMesh(false);c.scale.setScalar(1.6);g.add(c);});}msg('<b style="color:#7fe0ff">Üç Kilitli Kasa</b>: anahtar taşıyan 3 elit var');},
 /*20*/ lanetliKafatasi(z){const p=rndSpot(z);if(p)inter(z,p.x,p.z,'skull','Lanetli Kafatası · al (20 sn\'de 25 öldür)',0x9aff40,function(){this.used=true;this.g.visible=false;z.skull={t:20,k:0};bigMsg('LANET BAŞLADI','#9aff40');sfx('phase');});},
 /*21*/ ozan(z){const p=rndSpot(z);if(!p)return;const rig=buildRig({rig:'skel',col:0xd8ccb0,eye:0x9aff40});rig.root.position.set(p.x,0,p.z);z.group.add(rig.root);z.anim.push({t:'npc',r:rig});inter(z,p.x,p.z,'bard','İskelet Ozan · şarkı iste',0x9aff40,function(){this.used=true;say('İskelet Ozan',[pick(['♪ Kül yağar, kemik dans eder...','♪ Bir kahraman geçti buradan, kimse hatırlamaz...','♪ Ölüm geçici, şan kalıcı!'])],'#9aff40');buffOn('totem',60);bigMsg('OZAN ŞARKISI · 60 sn','#9aff40');},g=>{});},
 /*22*/ ejderha(z){after(R(8,20),()=>{if(Z!==z||P.dead)return;banner('♆ Ejderha geçiyor!','Ateş hattından kaç');sfx('roar');const a=R(0,6.28);const x0=P.x-Math.cos(a)*14,z0=P.z-Math.sin(a)*14;for(let k=0;k<10;k++)after(.6+k*.1,()=>{const t=k/9;const x=lerp(x0,P.x+Math.cos(a)*14,t),zz=lerp(z0,P.z+Math.sin(a)*14,t);tele({shape:'circle',x,z:zz,r:1.8,delay:.6,dmg:ST.maxHp*.2,el:'fire',own:'e',src:null,net:1,col:0xff5a1a,onRes:()=>{fireBurst(x,.5,zz,1.2);const s=uS();if(s)for(const e of Z.enemies)if(!e.dead&&Math.hypot(e.x-x,e.z-zz)<1.8)dealHit(e,Object.assign({},s,{call:1}),2,{});}});});});},
 /*23*/ kristal(z){const ps=[0,1,2].map(()=>rndSpot(z)).filter(Boolean);if(ps.length<3)return;const order=shuffle([0,1,2]);z.cr={i:0,order};const cols=[0xff3a3a,0x3aff6a,0x3a8aff];ps.forEach((p,i)=>inter(z,p.x,p.z,'cry','Kristal · sırayla dokun ('+['Kırmızı','Yeşil','Mavi'][i]+')',cols[i],function(){if(z.cr.done)return;if(z.cr.order[z.cr.i]===i){z.cr.i++;sfx('ui_tab');ringFx(p.x,p.z,cols[i],.3,1.6,.4);if(z.cr.i>=3){z.cr.done=1;bigMsg('BULMACA ÇÖZÜLDÜ','#fff');for(let k=0;k<3;k++)dropItem(makeGear(z.alvl+1,3),P.x+R(-1,1),P.z+1);gemGive();}}else{z.cr.i=0;sfx('ui_err');msg('Yanlış sıra! İpucu: '+z.cr.order.map(o=>['K','Y','M'][o]).join('').slice(0,1)+'...');}}));msg('<b>Kristal bulmacası</b>: 3 kristale doğru sırayla dokun');},
 /*24*/ gokkusagi(z){if(!chance(.25))return;after(2,()=>{if(Z!==z)return;EV.goblin(z,z.start.x+R(-4,4),z.start.z+R(-4,4));const e=z.enemies[z.enemies.length-1];if(e&&e.gob){e.rainbow=1;e.name='Gökkuşağı Goblini';e.max*=2;e.hp=e.max;}});},
 /*25*/ duello(z){after(4,()=>{if(Z!==z)return;const L=z.enemies.filter(e=>!e.dead&&e.champ);const e=L[0]||pick(z.enemies.filter(e=>!e.dead&&!e.boss));if(!e)return;e.duel=1;if(!e.champ){e.max*=kat21(e,5);e.hp=e.max;e.name='Meydan Okuyan '+(e.d.n);}msg(`<b style="color:#ff8a3a">⚔ ${esc(e.name)}</b> seni düelloya çağırıyor: yenersen 3 kat ganimet`);});},
 /*26*/ hirsiz(z){after(5,()=>{if(Z!==z)return;const p=rndSpot(z);if(!p)return;const e=spawnEnemy(z,'goblin',p.x,p.z,2,{});if(!e)return;e.gob=30;e.thief=1;e.name='Cüzdan Hırsızı';const st=Math.min(P.gold,Math.round(P.gold*.05));P.gold-=st;e.stolen=st;msg(`<b style="color:#ff6a6a">Cüzdan Hırsızı</b> ${st} altınını çaldı! Yakala, 2 katını al.`);sfx('coins');});},
 /*27*/ mantar(z){for(let i=0;i<3;i++){const p=rndSpot(z);if(!p)continue;const g=new THREE.Group();g.position.set(p.x,0,p.z);legacyProp533(g,'pad');z.group.add(g);PADS.push({x:p.x,z:p.z,zz:z,cd:0,g});}},
 /*28*/ bombaBocek(z){after(1.5,()=>{if(Z!==z)return;for(let i=0;i<6;i++){const p=rndSpot(z);if(!p)continue;const e=spawnEnemy(z,ENEMY.bomber?'bomber':pick(ACTS[z.act].mobs),p.x,p.z,0,{});if(e){e.bug=1;e.name='Kül Böceği';e.max=Math.max(1,e.max*.3);e.hp=e.max;}}});}};
const TRAPS=[],PADS=[];
XTICK.push(dt=>{if(!inDungeon())return;
 for(const t of TRAPS){if(t.zz!==Z)continue;t.t-=dt;if(t.t<=0){t.t=2.2;t.g.position.y=.25;setTimeout(()=>{t.g.position.y=0;},250);if(Math.hypot(P.x-t.x,P.z-t.z)<.9&&!(P.ifr>0))P.hp=Math.max(1,P.hp-ST.maxHp*.08);const s=uS();if(s)for(const e of Z.enemies)if(!e.dead&&Math.hypot(e.x-t.x,e.z-t.z)<.9)dealHit(e,Object.assign({},s,{call:1}),1.5,{kb:3});}}
 for(const p of PADS){if(p.zz!==Z)continue;p.cd-=dt;if(p.cd<=0&&Math.hypot(P.x-p.x,P.z-p.z)<.8){p.cd=1.5;sfx('leap');const dx=Math.sin(P.face),dz=Math.cos(P.face);for(let k=0;k<12;k++)after(k*.03,()=>{moveEnt(P,dx*.5,dz*.5,.35);if(P.rig)P.rig.root.position.y=Math.sin(k/12*Math.PI)*2.5;});after(.4,()=>{if(P.rig)P.rig.root.position.y=0;const s=uS();if(s)hitArea(P.x,P.z,3.2,Object.assign({},s,{call:1}),2.5,{kb:7});ringFx(P.x,P.z,0xd03050,.3,3.2,.4);shake(.4);sfx('slam');});}}
 for(const it of Z.inter){if(it.totem&&!it.used&&Math.hypot(P.x-it.x,P.z-it.z)<4){if(!(BUFF.totem>0))bigMsg('ÖFKE TOTEMİ','#ff6a20');buffOn('totem',.5);}}
 if(Z.skull){Z.skull.t-=dt;if(Z.skull.k>=25){bigMsg('LANET KIRILDI','#9aff40');for(let k=0;k<3;k++)dropItem(makeGear(Z.alvl+2,k?3:4),P.x+R(-1,1),P.z+1);Z.skull=null;}else if(Z.skull.t<=0){fireBurst(P.x,.5,P.z,2);P.hp=Math.max(1,P.hp-ST.maxHp*.4);bigMsg('LANET PATLADI','#ff3a3a');shake(.6);Z.skull=null;}}
 for(const e of Z.enemies){if(e.rainbow&&!e.dead&&chance(dt*15))PA.emit(e.x,1,e.z,R(-1,1),R(1,2),R(-1,1),.6,.15,[[1,.2,.2],[1,.8,.2],[.2,1,.3],[.2,.6,1],[.8,.3,1]],0,1,0);}});
{const _kx=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kx(e,s,i);if(!e||w||!inDungeon())return;const x=e.x,z=e.z;
 if(Z.skull)Z.skull.k++;if(e.keyHolder){Z.keys3=(Z.keys3||0)+1;msg(`⚷ Anahtar ${Z.keys3}/3`);sfx('bell');}
 if(Z.redMoon&&chance(.5))dropLoot(x,z,1,false);
 if(e.mirror){bigMsg('KENDİNİ YENDİN','#c0c0ff');dropItem(makeGear(Z.alvl+2,4),x,z);}
 if(e.chestRun){for(let k=0;k<4;k++)after(.15*k,()=>dropItem(makeGear(Z.alvl+1,Math.max(2,rollRarity(1.3))),x+R(-1,1),z+R(-1,1)));}
 if(e.rainbow){bigMsg('GÖKKUŞAĞI!','#fff');for(let k=0;k<6;k++)after(.1*k,()=>dropItem(makeGear(Z.alvl+2,k<2?4:3),x+R(-1.5,1.5),z+R(-1.5,1.5)));gemGive();gemGive();for(const r of Object.keys(RSTONE).slice(0,2))P.rst[r]=(P.rst[r]||0)+1;if(chance(.15))after(1,()=>dropItem(makeMythic(Z.alvl),x,z));}
 if(e.duel){bigMsg('DÜELLO KAZANILDI','#ff8a3a');for(let k=0;k<3;k++)dropLoot(x,z,2,false);}
 if(e.thief){P.gold+=(e.stolen||0)*2;msg(`+${(e.stolen||0)*2} altın geri alındı`);}
 if(e.bug){after(.1,()=>{fireBurst(x,.4,z,1.2);const s=uS();if(s)hitArea(x,z,2.8,Object.assign({},s,{call:1}),1.5,{kb:5});sfx('boom');for(const o of Z.enemies)if(o.bug&&!o.dead&&Math.hypot(o.x-x,o.z-z)<3)after(.15,()=>{if(!o.dead){o.hp=0;killEnemy(o);}});});}};}
function fevRoll(){if(!inDungeon()||guestNet()||Z.boss||Z.pvp||Z.train)return;F();const z=Z;document.body.classList.remove('redmoon');const keys=shuffle(Object.keys(FEV));const n=1+(chance(.5)?1:0)+(chance(.2)?1:0);for(const k of keys.slice(0,n))try{FEV[k](z);}catch(e){console.error(e);}}
{const _efF=enterFloor;enterFloor=function(f,s){const b=Z;_efF(f,s);if(Z!==b)fevRoll();};}
{const _ekF=enterKuyu;enterKuyu=function(d){const b=Z;_ekF(d);if(Z!==b)fevRoll();};}
{const _szF=switchZone;switchZone=function(z,p){_szF(z,p);if(!z||z.kind!=='dungeon')document.body.classList.remove('redmoon');};}
/* üst çip */
{const _xh4=xhud;xhud=function(dt){_xh4(dt);const el=$('#xhud');if(!el)return;let h='';for(const k of['red','blue','green','gold','hour','lantern'])if(BUFF[k]>0)h+=`<span class="xc x2" style="color:#${(PU[k]||{c:k==='hour'?0xe0c080:0xffb060}).c.toString(16).padStart(6,'0')}">${(PU[k]||{n:k==='hour'?'Kum Saati':'Fener'}).n} ${Math.ceil(BUFF[k])}</span>`;if(BUFF.sac)h+=`<span class="xc x2" style="color:#ff3a5a">Kan ${Math.ceil(BUFF.sac.t)}</span>`;if(Z&&Z.skull)h+=`<span class="xc x2" style="color:#9aff40">☠ ${Z.skull.k}/25 · ${Math.ceil(Z.skull.t)} sn</span>`;if(Z&&Z.keys3!=null)h+=`<span class="xc x2" style="color:#7fe0ff">⚷ ${Z.keys3}/3</span>`;const f=P.xf||{};if(f.soul)h+=`<span class="xc x2" style="color:#9fe8ff">◈ ${f.soul}/10</span>`;
 let s=el.querySelector('.xfn');if(!h){if(s)s.remove();return;}if(!s){el.insertAdjacentHTML('beforeend','<span class="xfn"></span>');s=el.querySelector('.xfn');}if(s.dataset.h!==h){s.dataset.h=h;s.innerHTML=h;}};}
SYSL.push(['⚄','Yeni kat olayları','Altın fıçı, kurban taşı, kader zarı, ayna yansıman, koşan sandık, öfke totemi, diken tuzakları, kızıl ay, üç kilitli kasa, lanetli kafatası, iskelet ozan, ejderha, kristal bulmaca, gökkuşağı goblini, düello, cüzdan hırsızı, zıplatan mantar, kül böcekleri.',null],['✪','Sürekli bonuslar','Güç küreleri, ruh novası, kemik kalkanı, pinyata, ceset patlaması, kan gölü, kum saati, ruh feneri, son nefes, ateş dominosu.',null]);
/* muhafız güvenliği: başlamış ama ölmüş/kaybolmuşsa kilidi aç */
XTICK.push(()=>{const m=Z&&Z.mid;if(m&&m.dead&&Z.exitIt&&Z.exitIt.hidden){Z.exitIt.hidden=false;if(Z.exitIt.g)Z.exitIt.g.visible=true;if(Z.seal)Z.seal.visible=false;}if(m&&m.e&&!m.e.dead&&m.e.hp<=0)killEnemy(m.e);if(m&&m.e&&!m.e.dead&&m.e.bm&&m.e.bm.pil&&m.e.shieldT>0){m.e.mshT=(m.e.mshT||0)+1/60;if(m.e.mshT>25){m.e.bm.pil.forEach(q=>{if(!q.dead){q.hp=0;killEnemy(q);}});m.e.shieldT=0;m.e.mshT=0;}}else if(m&&m.e)m.e.mshT=0;if(!m||m.dead||!m.started)return;if(!m.e||m.e.dead||m.e.hp<=0||Z.enemies.indexOf(m.e)<0){m.dead=true;const ex=Z.exitIt;if(ex){ex.hidden=false;if(ex.g)ex.g.visible=true;if(Z.seal)Z.seal.visible=false;ringFx(ex.x,ex.z,0x3fe0cc,.3,3,.8);}msg('<b style="color:#3fe0cc">Muhafız düştü · iniş açıldı</b>');}});
{const _dm3=descend;descend=function(){const m=Z&&Z.mid;if(m&&!m.dead&&m.started&&(!m.e||m.e.dead))m.dead=true;_dm3();};}
window.__f2={kill:e=>killEnemy(e),descend:()=>descend(),Z:()=>Z,BUFF,FEV,fev:k=>FEV[k](Z)};
