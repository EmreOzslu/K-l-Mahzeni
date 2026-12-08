/* ================= DI6 · uzun ömür (docs/arsiv/fikir/DI50.md) =================
   #21 zindan mühürleri (tek oyunculu; parti ortak havuzu K8 sonrası) · #22 Zorluk Tırmanışı (10 dk, haftalık sabit seed, yerel tablo)
   #24 Gizli İn: katta beliren mavi in → 3 hedef (20 düşman, in bekçisi) → mücevher + malzeme sandığı (aynı katta oda etkinliği; ayrı zindan açılmaz)
   #26 Bestiyer: türe göre öz (10'da sayfa, o türe +%1 hasar) · #42 kamera: kasabada/NPC panelinde yumuşak yakınlaşma (patron arenası 90_flow10'da mevcut)
   #45 dinamik savaş müziği: MEVCUT (66_combat3 süzgeci + 59b patron müziği) · #48 dinlenmiş kül bonusu (8 sa+ ara → 20 dk öldürme XP'si +%50/+%100)
   #50 Kodex Yolculuğu: Kodex puanıyla 40 kademe, "Hepsini Al". Kalıcı: P.seal15, P.cr15, P.bst15, P.sea15, P.rst15. Hepsi Kodex panelinden (Çanta → Kodex). */
const DI15F={seals:{elit:{n:'Çifte Elit',d:'+%8 elit şansı'},patla:{n:'Ölenler Patlar',d:'ölen düşman 0,7 sn sonra patlar'},hizli:{n:'Hızlı Bekleme',d:'beceri beklemeleri %20 kısa, düşman hızı +%10'}},sealLoot:.35,
 climb:{min:10,bonusPer:5,bonus:.01,cap:.06},lair:{p:.12,kills:20},bst:{need:10,p:.25,eliteN:2,dmg:.01},cam:{town:.93,npc:.86,k:2.2},
 rest:{gapH:8,bigH:72,min:20,xp:[.5,1]},sea:{per:25,max:40,pts:{quest:10,board:20,page:15,boss:4,climb:3,lair:8}}};
PERSIST.push('seal15','cr15','bst15','sea15','rst15');
function x15f(){if(!P)return;P.seal15=Array.isArray(P.seal15)?P.seal15:[];P.cr15=P.cr15||{best:0,runs:[]};P.bst15=P.bst15||{};P.sea15=P.sea15||{pts:0,cl:0};P.rst15=P.rst15||{left:0,mul:0};}
/* --- #50 Kodex Yolculuğu (önce: diğer bölümler puan ekler) --- */
function seaPts15(k,n){x15f();const v=(DI15F.sea.pts[k]||0)*(n||1);if(!v)return;const l0=SEA15.lv();P.sea15.pts+=v;const l1=SEA15.lv();if(l1>l0)msg(`<b style="color:#ffd070">Kodex Yolculuğu · kademe ${l1}</b> · Çanta → Kodex`);}
function seaRew15(i){return i%10===9?{lg:1}:i%5===4?{mats:{kor:2,sir:1}}:i%2?{gold:80+i*25}:{mats:{demir:4+(i>>2),ruh:2}};}
const SEA15={lv(){x15f();return Math.min(DI15F.sea.max,Math.floor(P.sea15.pts/DI15F.sea.per));},ready(){return P&&P.sea15&&SEA15.lv()>P.sea15.cl;},
 claim(){x15f();const L=SEA15.lv();let g=0,m=0,lg=0;for(let i=P.sea15.cl;i<L;i++){const r=seaRew15(i);if(r.gold){P.gold+=r.gold;g+=r.gold;}if(r.mats)for(const k in r.mats){P.mats[k]=(P.mats[k]||0)+r.mats[k];m+=r.mats[k];}if(r.lg){lg++;try{lgGive15();}catch(e){}}}
  P.sea15.cl=L;sfx('chest');banner('Kodex Yolculuğu',`+${g} altın · ${m} malzeme${lg?` · ${lg} efsanevi mücevher`:''}`);try{save();}catch(e){}}};
/* günlük görev / pano / patron puanları */
const SQ15={t:0,d:-1,b:0};XTICK.push(()=>{const now=performance.now();if(now<SQ15.t||!P||!P.qd||!P.qd.L)return;SQ15.t=now+1500;x15f();const d=P.qd.L.filter(q=>q.done).length,day=P.qd.day;
 P.sea15.qd=P.sea15.qd&&P.sea15.qd.day===day?P.sea15.qd:{day,n:0,b:0};const Q=P.sea15.qd;if(d>Q.n){seaPts15('quest',d-Q.n);Q.n=d;}if(P.qd.b15&&!Q.b){Q.b=1;seaPts15('board');}});
{const _bd=bossDefeated;bossDefeated=function(){const r=_bd.apply(this,arguments);try{if(!guestNet()){seaPts15('boss');x15f();const n=P.seal15.length;if(n&&Z&&Z.kind==='dungeon')for(let i=0;i<n;i++)if(chance(DI15F.sealLoot)){const e=arguments[0];after(.4+i*.2,()=>dropItem(makeGear(Z.alvl+1,rollRarity(1)),e.x+R(-1.2,1.2),e.z+R(-1.2,1.2)));}}}catch(e){}return r;};}
/* --- #21 mühürler --- */
function sealOn15(k){return !!(P&&Array.isArray(P.seal15)&&P.seal15.includes(k)&&Z&&Z.kind==='dungeon'&&!(NET&&NET.on));}
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){try{if(rar===0&&!(o&&o.boss)&&sealOn15('elit')&&chance(.08))arguments[4]=1;}catch(e){}const e=_se.apply(this,arguments);try{if(e&&sealOn15('hizli'))e.spd*=1.1;}catch(x){}return e;};}
{const _us=useSkill;useSkill=function(i){const k=P&&P.load&&P.load[i],c0=k?(P.cds[k]||0):0;const r=_us.apply(this,arguments);try{if(r!==false&&k&&sealOn15('hizli')&&(P.cds[k]||0)>c0){P.cds[k]*=.8;if(P.cdMax)P.cdMax[k]=P.cds[k];}}catch(e){}return r;};}
{const _ke=killEnemy;killEnemy=function(e){const r=_ke.apply(this,arguments);try{if(e&&!e.boss&&sealOn15('patla')){const x=e.x,z=e.z,zz=Z;after(.7,()=>{if(Z!==zz||!P||P.dead)return;fireBurst(x,.6,z,.9);if(dist(P.x,P.z,x,z)<1.5&&!(P.ifr>0)&&!(P.roll>0)){P.hp=Math.max(1,P.hp-ST.maxHp*.06);dmgNum(P.x,P.z,Math.round(ST.maxHp*.06),'hurt');}});}}catch(x){}return r;};}
/* --- #26 Bestiyer --- */
const BST15={done(){x15f();return Object.values(P.bst15).filter(b=>b.ok).length;}};
{const _ke=killEnemy;killEnemy=function(e){const r=_ke.apply(this,arguments);try{if(e&&e.t&&e.d&&!e.boss&&!e.summon&&!guestNet()){x15f();const b=P.bst15[e.t]=P.bst15[e.t]||{n:0,ok:0};if(!b.ok){const g=e.rar>=2?DI15F.bst.eliteN:chance(DI15F.bst.p)?1:0;
   if(g){b.n=Math.min(DI15F.bst.need,b.n+g);if(b.n>=DI15F.bst.need){b.ok=1;seaPts15('page');msg(`<b style="color:#c8a0ff">❧ Bestiyer: ${esc(e.d.n||e.t)}</b> sayfası açıldı · bu türe +%1 hasar`);try{sfx('ui_tab');}catch(x){}}}}}}catch(x){}return r;};}
{const _dh=dealHit;dealHit=function(e,s,m){try{if(e&&e.t&&typeof m==='number'&&P&&P.bst15){const b=P.bst15[e.t];if(b&&b.ok)arguments[2]=m*(1+DI15F.bst.dmg);}}catch(x){}return _dh.apply(this,arguments);};}
/* --- #22 Zorluk Tırmanışı --- */
const CR15={on:false,end:0,lv:0,f0:0,f:0,el:null,s:-1,z:null};
function crWeek15(){return Math.floor((Date.now()/864e5+3)/7);}
function crBonus15(){x15f();return Math.min(DI15F.climb.cap,Math.floor((P.cr15.best||0)/DI15F.climb.bonusPer)*DI15F.climb.bonus);}
function crStart15(){if(NET&&NET.on){msg('Tırmanış yalnız tek oyunculu');return;}x15f();const f=Math.max(1,Math.min(MAXFLOOR-12,(P.maxFloor||1)-2));CR15.on=true;CR15.lv=0;CR15.f0=f;CR15.f=f;CR15.end=performance.now()+DI15F.climb.min*60000;CR15.s=-1;
 const el=document.getElementById('kdx15');if(el)el.classList.remove('on');enterFloor(f,crWeek15()*1009+f);banner('Zorluk Tırmanışı','10 dakika · her çıkış bir kat');}
function crEnd15(why){if(!CR15.on)return;CR15.on=false;x15f();const lv=CR15.lv;const R=P.cr15;R.runs.push({lv,f:CR15.f0,d:Date.now(),cls:P.cls});R.runs.sort((a,b)=>b.lv-a.lv);R.runs=R.runs.slice(0,5);
 const nb=lv>(R.best||0);if(nb)R.best=lv;seaPts15('climb',lv);if(CR15.el)CR15.el.style.display='none';banner('Tırmanış bitti',`${lv} kat${nb?' · yeni rekor!':''} · ${why}`);try{save();}catch(e){}}
XTICK.push(()=>{if(!CR15.on||!P)return;const now=performance.now();
 if(Z&&Z.kind==='dungeon'&&Z.floor>CR15.f){CR15.lv+=Z.floor-CR15.f;CR15.f=Z.floor;}
 if(Z&&Z.kind==='town'){crEnd15('kasabaya dönüldü');return;}if(now>=CR15.end){crEnd15('süre doldu');try{goTown();}catch(e){}return;}
 const s=Math.ceil((CR15.end-now)/1000);if(s!==CR15.s){CR15.s=s;if(!CR15.el){CR15.el=document.createElement('div');CR15.el.id='cr15';document.body.appendChild(CR15.el);}CR15.el.style.display='block';CR15.el.textContent=`⧗ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} · ${CR15.lv} kat`;}});
{const _dh=dealHit;dealHit=function(e,s,m){try{const b=crBonus15();if(b&&typeof m==='number')arguments[2]=m*(1+b);}catch(x){}return _dh.apply(this,arguments);};}
/* --- #24 Gizli İn --- */
function lairPlace15(z){try{if(!realDun()||Z!==z||z.lair15||!chance(DI15F.lair.p))return;const r=pick(z.rooms.slice(2))||z.rooms[1];const p=r&&randIn(z,r);if(!p)return;z.lair15=1;
 const g=new THREE.Group();mesh(RG.box,new THREE.MeshStandardMaterial({color:0x101828,emissive:0x1850a0,emissiveIntensity:.7}),g,0,.55,0,1.3,1.1,.5);g.position.set(p.x,0,p.z);z.group.add(g);
 const it={kind:'lair15',x:p.x,z:p.z,r:1.7,label:'Gizli İn · 20 düşman + in bekçisi',g,act(){z.inter.splice(z.inter.indexOf(it),1);lairRun15(z,p,g);}};z.inter.push(it);z.labels.push({x:p.x,y:2,z:p.z,t:'Gizli İn',sub:'mavi mağara'});
 msg('<b style="color:#7fb0ff">Gizli bir in</b> bu katta açıldı');}catch(e){}}
function lairRun15(z,p,g){const k0=FST.kills;let st=0,boss=null,sp=0;banner('Gizli İn','20 düşmanı kes · bekçiyi devir');sfx('b_seal');const hud=document.createElement('div');hud.id='lr15';document.body.appendChild(hud);
 const iv=setInterval(()=>{if(Z!==z||!P){clearInterval(iv);hud.remove();return;}const n=FST.kills-k0;
  if(st===0){if(sp<DI15F.lair.kills+4&&Z.enemies.filter(e=>!e.dead).length<18){for(let i=0;i<3;i++){const q=nearFree(5,8);if(q){spawnEnemy(z,pick(mobs()),q.x,q.z,chance(.1)?1:0,{aggro:1});sp++;}}}
   hud.innerHTML=`<b>GİZLİ İN</b> 1/2 · ${Math.min(n,DI15F.lair.kills)}/${DI15F.lair.kills} düşman`;if(n>=DI15F.lair.kills){st=1;const q=nearFree(4,6)||p;boss=spawnEnemy(z,pick(mobs()),q.x,q.z,2,{aggro:1});if(boss){boss.max*=2.4;boss.hp=boss.max;boss.name='İn Bekçisi';boss.champ=boss.name;}banner('İn Bekçisi','son hedef');}}
  else if(st===1){hud.innerHTML=`<b>GİZLİ İN</b> 2/2 · İn Bekçisi`;if(!boss||boss.dead){st=2;clearInterval(iv);hud.remove();z.group.remove(g);flashFx(p.x,1,p.z,0x7fb0ff,3,.5);sfx('chest');
   try{gemGive();}catch(e){}for(const k of ['demir','ruh','kor'])P.mats[k]=(P.mats[k]||0)+RI(3,6);dropGold(Math.round(90*(1+z.alvl*.3)),p.x,p.z);dropItem(makeGear(z.alvl+1,rollRarity(1.2)),p.x+1,p.z);seaPts15('lair');banner('İn temizlendi','mücevher · malzeme · ganimet');}}},700);}
{const _vf=v5Floor;v5Floor=function(z){const r=_vf.apply(this,arguments);try{setTimeout(()=>lairPlace15(z),1600);}catch(e){}return r;};}
/* --- #42 kamera --- */
const CM15={k:1};
{const _uc=updateCamera;updateCamera=function(dt,snap){const r=_uc.apply(this,arguments);try{if(MODE!=='play'||!Z)return r;const tg=PANEL==='npc'||PANEL==='x'?DI15F.cam.npc:Z.kind==='town'?DI15F.cam.town:1;
  CM15.k+=(tg-CM15.k)*Math.min(1,(dt||0)*DI15F.cam.k);if(snap)CM15.k=tg;if(Math.abs(CM15.k-1)>.002){const k=CM15.k,tx=cam.x,tz=cam.z;camera.position.x=tx+(camera.position.x-tx)*k;camera.position.y*=k;camera.position.z=tz+(camera.position.z-tz)*k;}}catch(e){}return r;};}
/* --- #48 dinlenmiş kül bonusu --- */
const RS15={t:0,kx:0,shown:0};
{const _ls=loadSave;loadSave=function(){let t0=0;try{const d=JSON.parse(localStorage.getItem(SAVEK)||'null');t0=d&&d._t||0;}catch(e){}const p=_ls.apply(this,arguments);
 try{if(p&&t0){const h=(Date.now()-t0)/36e5;p.rst15=p.rst15||{left:0,mul:0};if(h>=DI15F.rest.gapH){p.rst15.left=DI15F.rest.min*60;p.rst15.mul=h>=DI15F.rest.bigH?DI15F.rest.xp[1]:DI15F.rest.xp[0];RS15.shown=0;}}}catch(e){}return p;};}
{const _ke=killEnemy;killEnemy=function(){RS15.kx=1;try{return _ke.apply(this,arguments);}finally{RS15.kx=0;}};}
{const _gx=gainXp;gainXp=function(n){try{if(RS15.kx&&P&&P.rst15&&P.rst15.left>0&&typeof n==='number')arguments[0]=Math.round(n*(1+P.rst15.mul));}catch(e){}return _gx.apply(this,arguments);};}
XTICK.push(()=>{const now=performance.now();if(now<RS15.t||!P||MODE!=='play')return;const dt=RS15.t?Math.min(2,(now-RS15.t+1000)/1000):1;RS15.t=now+1000;const R=P.rst15;if(!R||!(R.left>0))return;
 if(!RS15.shown){RS15.shown=1;msg(`<b style="color:#9fd8ff">Dinlenmiş Kül</b> · ${Math.round(R.left/60)} dk öldürme XP'si +%${Math.round(R.mul*100)}`);}
 if(Z&&Z.kind!=='town'){R.left=Math.max(0,R.left-dt);if(!R.left)msg('Dinlenmiş Kül bonusu bitti');}});
/* --- Kodex satırları + eylemler --- */
{const _kr=kdxRows15;kdxRows15=function(){const R=_kr.apply(this,arguments);try{x15f();
 R.splice(1,0,['Zindan mühürleri',`${P.seal15.length}/3`,Object.keys(DI15F.seals).map(k=>`<button class="btn sm${P.seal15.includes(k)?' on':''}" data-k15f="s:${k}">${DI15F.seals[k].n}</button>`).join(' ')+`<br>Her mühür patron ganimetine +%${DI15F.sealLoot*100} ek eşya şansı`,null,'']);
 R.splice(2,0,['Zorluk Tırmanışı',`rekor ${P.cr15.best} kat`,`10 dk · haftalık sabit harita · rekorla kalıcı +%${Math.round(crBonus15()*100)} hasar (her 5 katta +%1)<br>${P.cr15.runs.map((r,i)=>`${i+1}. ${r.lv} kat · ${CLASSES[r.cls]?CLASSES[r.cls].n:r.cls}`).join(' · ')||'henüz koşu yok'}`,CR15.on?null:'climb','10 dk']);
 if(P.rst15&&P.rst15.left>0)R.push(['Dinlenmiş Kül',`${Math.ceil(P.rst15.left/60)} dk`,`Öldürme XP'si +%${Math.round(P.rst15.mul*100)}`,null,'']);}catch(e){}return R;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k15f],[data-kdx15="climb"]');if(!b||!P)return;e.stopPropagation();x15f();
 if(b.dataset.kdx15==='climb'){crStart15();return;}const[a,k]=b.dataset.k15f.split(':');if(a==='s'){const i=P.seal15.indexOf(k);if(i>=0)P.seal15.splice(i,1);else P.seal15.push(k);sfx('lockK');try{save();}catch(x){}kdxOpen15();}},true);
/* --- Erken mahzen yavaşlatma: 1. bölümün Mahzen 1–3'ündeki düşmanlar %25 yavaş (yeni oyuncu rahat öğrensin) --- */
const EZ15={maxFloor:3,mul:.75};
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&!(o&&o.boss)&&!e.boss&&z&&z.kind==='dungeon'&&z.floor>=1&&z.floor<=EZ15.maxFloor&&!z.rift)e.spd*=EZ15.mul;}catch(x2){}return e;};}
/* --- Mobil: bildirimler 5 sn kalır, aynı metin tekrar gelirse sayaç yenilenir (titreme yok), en çok 2 satır; yatayda can/mana şeridi (#pst10) güncellenir --- */
{const _ll=llPush;llPush=function(h){if(!document.body.classList.contains('mob'))return _ll.apply(this,arguments);
 try{let d=null;for(const c of LLOG.children)if(c.dataset.h15===h&&!c.classList.contains('out')){d=c;break;}
  if(d){clearTimeout(d._t15);}else{d=document.createElement('div');d.className='ll';d.dataset.h15=h;d.innerHTML=h;LLOG.appendChild(d);}
  d._t15=setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),400);},5000);
  while(LLOG.children.length>2)LLOG.removeChild(LLOG.firstChild);}catch(e){}};}
const LS15={t:0,sig:''};
XTICK.push(()=>{const now=performance.now();if(now<LS15.t||!P||MODE!=='play'||typeof ST==='undefined')return;LS15.t=now+120;const b=document.body.classList;if(!(b.contains('land')&&b.contains('mob')))return;const d=document.getElementById('pst10');if(!d)return;
 const hp=clamp(P.hp/Math.max(1,ST.maxHp),0,1),es=ST.maxEs?clamp((P.es||0)/ST.maxEs,0,1):0,mp=clamp(P.mp/Math.max(1,ST.maxMp||1),0,1);const sig=[Math.round(hp*200),Math.round(es*100),Math.round(mp*200),Math.round(P.hp)].join();if(sig===LS15.sig)return;LS15.sig=sig;
 const q=s=>d.querySelector(s);if(!q('.hp i'))return;q('.hp i').style.width=(hp*100).toFixed(1)+'%';q('.hp s').style.width=(es*100).toFixed(1)+'%';q('.hp b').textContent=Math.round(P.hp)+(es>0?' +'+Math.round(P.es):'');q('.mp i').style.width=(mp*100).toFixed(1)+'%';d.classList.toggle('low',hp<.3);
 try{d.style.setProperty('--rc',(CLASSES[P.cls]&&CLASSES[P.cls].rc)||'#4a8aff');}catch(e){}});
