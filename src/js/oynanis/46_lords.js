/* ================= KAT LORDLARI: her 5 katta bir (25 ve 50 hariç) · 32 lord · 8 mekanik · her biri özel bir yetenek verir · dünya kademesine göre ödül ================= */
PERSIST.push('lords');
const LD_LFL=[5,10,15,20,30,35,40,45];
const LD_LNAMES=[
 ['Tırnakçı Vesta','Zincirli Abbot Kerrick','Mum Yiyen Saro','Yağmursuz Reis','Kör Kemancı Ilvar','Islak Taşın Annesi','Son Mühürcü Dagan','Kemik Katip Orrin'],
 ['Boğulmuş Çan Tora','Su Gelini Maelis','Sessiz Kayıkçı','Taşkın Rahibe Hild','Midye Kral Ottar','Dipteki Koro','Yosun Taçlı Senna','Batık Piskopos Edvar'],
 ['Kızıl Örsçü Borr','Cüruf Ana Hekla','Pas Şövalyesi Tolvar','Erimiş Gelin Asta','Körük Devi Ymar','Çekiç Kardeşler','Dökme Melek Lilja','Ocak Bekçisi Eskil'],
 ['Kemik Korist Ruven','Çan Kulesi Hayaleti','Mezmurcu Selwyn','Haç Taşıyan Sitra','Mum Ayini Ustası','Kemik Org Çalan','Son Vaiz Hilmar','Piskoposun Gölgesi']];
const LD_ARCH={
 halka:{n:'Ateş Halkası',ic:'ring',d:'Etrafına aralıklı ateş halkaları çizer; açık bıraktığı tek boşluğu bul.'},
 cagri:{n:'Mühür Totemleri',ic:'totem',d:'Totemleri yaşadıkça dokunulmazdır; önce totemleri yık.'},
 hucum:{n:'Hücum',ic:'charge',d:'Çizgi boyunca hücum eder ve arkasında yanan iz bırakır.'},
 golge:{n:'Gölge İkizler',ic:'twin',d:'%66 ve %33 canda kendi gölgelerini çağırır.'},
 yagmur:{n:'Taş Yağmuru',ic:'rain',d:'Dama tahtası gibi düşen taşlar; kareler arasında dans et.'},
 zincir:{n:'Zincir',ic:'chain',d:'Seni zincirle çeker ve çeker çekmez yere vurur.'},
 ayna:{n:'Ayna Kalkanı',ic:'mirror',d:'Parladığında vurma: her vuruş sana geri döner.'},
 zehir:{n:'Zehir Bahçesi',ic:'poison',d:'Zehir havuzları açar ve arena daralır.'}};
const LD_AKEYS=Object.keys(LD_ARCH);
const LD_ELX=[{el:'fire',c:0xff6a20,t:'Kor'},{el:'cold',c:0x7fd8ff,t:'Ayaz'},{el:'fire',c:0xff3a10,t:'Cüruf'},{el:'light',c:0xe0d0ff,t:'Kutsal'}];
/* yetenekler: mekanik ailesi × bölüm öğesi */
const LD_PWR={
 halka:{n:'{t} Halkası',d:'6 sn\'de bir etrafında {t} halkası patlar',st:{allRes:6}},
 cagri:{n:'{t} Ruhları',d:'Öldürmelerin %10\'u en yakın düşmana uçan bir ruh salar',st:{lifeP:5}},
 hucum:{n:'{t} İzi',d:'Takla attığın yol yanar, üstündekileri yakar',st:{move:5}},
 golge:{n:'{t} Yankısı',d:'Vuruşların %12 ihtimalle ikinci kez vurur',st:{crit:3}},
 yagmur:{n:'{t} Yağmuru',d:'8 sn\'de bir yakındaki düşmanlara gökten 6 darbe iner',st:{areaP:6}},
 zincir:{n:'{t} Zinciri',d:'7 sn\'de bir yakındaki düşmanları sana çeker ve sersemletir',st:{armP:10}},
 ayna:{n:'{t} Aynası',d:'Aldığın hasarın %25\'i saldırana geri döner',st:{allRes:5}},
 zehir:{n:'{t} Çürüklüğü',d:'Öldürdüğün düşmanlar patlayıp çevresini çürütür',st:{allMore:5}}};
const LD_LORDS=[];for(let a=0;a<4;a++)LD_LFL.forEach((ff,i)=>{const k=LD_AKEYS[(i+a*3)%8];const E=LD_ELX[a];LD_LORDS.push({id:a+':'+ff,a,ff,n:LD_LNAMES[a][i],k,c:E.c,el:E.el,pw:{n:LD_PWR[k].n.replace('{t}',E.t),d:LD_PWR[k].d.replace(/\{t\}/g,E.t.toLowerCase()),st:LD_PWR[k].st,k}});});
const lordOf=(a,ff)=>LD_LORDS.find(L=>L.a===a&&L.ff===ff);
function lordRec(){X3();P.lords=P.lords||{};return P.lords;}
/* dünya kademesi → güç çarpanı: %70'e kadar ölçülü (1→1,7), sonrası bereket (→8) */
function lordMag(t){const f=clamp((t||0)/Math.max(1,TIERS.length-1),0,1);return f<=.7?1+f:1.7+(f-.7)/.3*6.3;}
/* Optimizasyon: lordActive her karede ve her vuruşta (dealHit sarmalayıcısı) çağrılıyordu; her çağrı 32 lordu süzüp yeni dizi kuruyordu.
   Aynı oyun anı, aynı oyuncu ve aynı lord kaydı için sonuç aynıdır: önbellekten döner. Lord kaydı yalnız lord ölümünde (killEnemy sarmalayıcısı) yazılır, orada sıfırlanır. */
const LDA={a:null,t:-1,p:null,r:null};
function lordActive(){if(LDA.a&&LDA.t===T&&LDA.p===P&&P&&LDA.r===P.lords)return LDA.a;const R0=lordRec();
 LDA.t=T;LDA.p=P;LDA.r=R0;return LDA.a=LD_LORDS.filter(L=>R0[L.id]).map(L=>({L,m:lordMag(R0[L.id].t)}));}
XSTAT.push(add=>{for(const{L,m}of lordActive())for(const k in L.pw.st)add(k,L.pw.st[k]*m);});
/* Kapı yazısı, yön işareti ve gerçek iniş engeli aynı durumu okur. */
function lordStopsDescent46(z){return !!(z?.lord&&!z.lord.dead);}
function lordExitBlocked46(z,it){return it?.kind==='portal'&&it.pk==='exit'&&lordStopsDescent46(z);}
function lordGateStep46(z){const n=z.lord.L.n;return T16('Mühürlü Kapı’ya git · '+n,'Go to the Sealed Door · '+n);}
function lordExitNotice46(z){
 const l=z.lord,now=performance.now();
 if(now<(l.noticeAt46||0))return;
 l.noticeAt46=now+1900;
 const text=z.lordArena?T16('Önce Kat Lordu’nu yen: ','Defeat the Floor Lord first: ')+l.L.n:lordGateStep46(z);
 msg('<b style="color:#e6b791">'+esc(text)+'</b>');sfx('ui_err');
}
function lordPillars46(e){
 if(!e||e.dead||!(e.shieldT>0)||!e.bm?.pil)return 0;
 let alive=0;for(const p of e.bm.pil)if(!p.dead)alive++;
 return alive;
}
/* --- lord doğuşu --- */
function lordSetup(z){if(!realFloor(z)||z.boss||z.mid||z.ff%5!==0||z.ff===25||z.ff===50)return;const L=lordOf(z.act,z.ff);if(!L)return;const r=z.exitRoom;const p=freeSpot(z,r.cx+.5,r.cy+.5);
 z.lord={L,x:p.x,z:p.z,started:false,dead:false};
 if(z.exitIt){
  const it=z.exitIt;let label=it.label;
  Object.defineProperty(it,'label',{enumerable:true,configurable:true,
   get(){return lordExitBlocked46(z,it)?T16('İniş mühürlü · Önce Mühürlü Kapı','Descent sealed · Use the Sealed Door first'):label==='Alt kata in'?T16(label,'Descend'):label;},
   set(v){label=v;}});
 }
 const M=propMats();const rn=new THREE.Mesh(FXG.plane,M.rune.clone());rn.material.color.setHex(L.c);rn.material.opacity=.5;rn.rotation.x=-Math.PI/2;rn.position.set(p.x,.04,p.z);rn.scale.setScalar(8);z.group.add(rn);z.anim.push({t:'rot',o:rn});
 for(let i=0;i<6;i++){const a=i/6*6.283;z.lights.push({x:p.x+Math.cos(a)*5,y:2.4,z:p.z+Math.sin(a)*5,c:L.c,i:1,r:4});}
 const R0=lordRec();z.labels.push({x:p.x,y:3.6,z:p.z,t:'Kat Lordu · '+L.n,sub:R0[L.id]?'yenildi · kademe '+(R0[L.id].t+1):LD_ARCH[L.k].n});}
{const _efl=enterFloor;enterFloor=function(f,s){const b=Z;_efl(f,s);if(Z!==b&&Z&&!guestNet())try{lordSetup(Z);}catch(e){console.warn('lord',e);}};}
{const _dl3=descend;descend=function(){if(lordStopsDescent46(Z)){lordExitNotice46(Z);return;}_dl3.apply(this,arguments);};}
const LD_LBOSS=['king','nun','kok','smith','bishop'];
function lordSpawn(z){const l=z.lord;const L=l.L;const t=LD_LBOSS[(L.a+LD_LFL.indexOf(L.ff))%LD_LBOSS.length];const e=spawnEnemy(z,t,l.x,l.z,3,{boss:1,aggro:1,mid:1});if(!e)return;
 e.lord=L;e.mid=0;e.ph2=1;e.ph3=1;e.name=L.n;e.champ=L.n;const tk=1+.12*(z.ff/5);e.max*=2.6*tk;e.hp=e.max;e.dmg*=1.05;e.aggro=true;l.e=e;
 if(e.rig){e.rig.root.scale.multiplyScalar(1.12);e.rig.root.traverse(m=>{if(m.material&&m.material.emissive&&!m.userData.own){m.material=m.material.clone();m.material.emissive.setHex(L.c);m.material.emissiveIntensity=.35;}});}
 try{cine(2.2);}catch(_){}hitstop(.35);shake(.8);sfx('roar');sfx('phase');w1Title(L.n,'Kat Lordu · '+LD_ARCH[L.k].n);msg('<b style="color:#'+L.c.toString(16).padStart(6,'0')+'">'+LD_ARCH[L.k].n+'</b>: '+LD_ARCH[L.k].d);}
/* --- mekanikler --- */
const LD_T2=(o)=>tele(Object.assign({shape:'circle',delay:1,own:'e',col:0xff4020},o));
const LD_LMECH={
 halka(e,L,dt){e.lm=(e.lm||3)-dt;if(e.lm>0)return;e.lm=e.hp/e.max<.4?3.6:5;const n=12,gap=RI(0,n-1),rr=R(3.5,5.5);for(let i=0;i<n;i++){if(i===gap||i===(gap+1)%n)continue;const a=i/n*6.283;const x=e.x+Math.cos(a)*rr,y=e.z+Math.sin(a)*rr;if(cellAt(Z,Math.floor(x),Math.floor(y))!==0)continue;LD_T2({x,z:y,r:1.25,dmg:e.dmg*1.4,el:L.el,src:e,col:L.c,onRes:()=>fireBurst(x,.3,y,.6)});}},
 cagri(e,L,dt){const f=e.hp/e.max;e.ltt=e.ltt||[.85,.55,.25];if(e.ltt.length&&f<e.ltt[0]){e.ltt.shift();e.ltot=[];banner('Mühür Totemleri','Totemleri yık — lord dokunulmaz');for(let i=0;i<3;i++){const a=i/3*6.283+R(0,1);const fp=freeSpot(Z,e.x+Math.cos(a)*6,e.z+Math.sin(a)*6);const p=spawnEnemy(Z,'kulsutun',fp.x,fp.z,1,{aggro:1});if(p){p.max=p.hp=e.max*.045;e.ltot.push(p);}}}
  if(e.ltot){const al=e.ltot.filter(p=>!p.dead).length;if(al){e.shieldT=Math.max(e.shieldT||0,.3);if(chance(dt*2))ringFx(e.x,e.z,L.c,.5,2.5,.3);}else e.ltot=null;}
  e.lm=(e.lm||6)-dt;if(e.lm<=0){e.lm=7;for(let i=0;i<2;i++){const fp=freeSpot(Z,e.x+R(-3,3),e.z+R(-3,3));const m=spawnEnemy(Z,pick(ACTS[Z.act].mobs),fp.x,fp.z,1,{aggro:1});if(m){m.summon=1;m.aggro=true;}}}},
 hucum(e,L,dt){e.lm=(e.lm||4)-dt;if(e.lm>0||e.lch)return;e.lm=e.hp/e.max<.4?3.5:5;const dx=P.x-e.x,dz=P.z-e.z,d=Math.max(1,Math.hypot(dx,dz)),ux=dx/d,uz=dz/d;const len=Math.min(12,d+3);const pts=[];for(let s=1.2;s<=len;s+=1.3){const x=e.x+ux*s,y=e.z+uz*s;if(cellAt(Z,Math.floor(x),Math.floor(y))!==0)break;pts.push([x,y]);}
  pts.forEach(([x,y])=>LD_T2({x,z:y,r:1.1,delay:.9,dmg:e.dmg*1.6,el:L.el,src:e,col:L.c}));e.lch=1;after(.95,()=>{e.lch=0;if(e.dead||!pts.length)return;const[x,y]=pts[pts.length-1];e.x=x;e.z=y;if(e.rig)e.rig.root.position.set(x,0,y);shake(.4);sfx('slam');pts.forEach(([a,b],i)=>after(i*.04,()=>fireBurst(a,.2,b,.5)));});},
 golge(e,L,dt){const f=e.hp/e.max;e.lgs=e.lgs||[.66,.33];if(e.lgs.length&&f<e.lgs[0]){e.lgs.shift();banner('Gölge İkizler','Gerçek lord parlayan olandır');for(let i=0;i<2;i++){const fp=freeSpot(Z,e.x+R(-3,3),e.z+R(-3,3));const c=spawnEnemy(Z,e.t||pick(ACTS[Z.act].mobs),fp.x,fp.z,2,{aggro:1});if(c){c.summon=1;c.max=c.hp=e.max*.12;c.dmg=e.dmg*.6;c.name='Gölge · '+L.n;c.aggro=true;if(c.rig)c.rig.root.traverse(m=>{if(m.material&&m.material.color){m.material=m.material.clone();m.material.color.setHex(0x14101a);}});}}smoke(e.x,.5,e.z,20,[.1,.05,.12],1.3,1);}
  e.lm=(e.lm||5)-dt;if(e.lm<=0){e.lm=5.5;LD_T2({x:P.x,z:P.z,r:2.4,delay:1.1,dmg:e.dmg*1.5,el:L.el,src:e,col:L.c});}},
 yagmur(e,L,dt){e.lm=(e.lm||3)-dt;if(e.lm>0)return;e.lm=e.hp/e.max<.4?2.8:4;const off=RI(0,1);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){if((i+j+off)%2)continue;const x=P.x+i*2.1,y=P.z+j*2.1;if(cellAt(Z,Math.floor(x),Math.floor(y))!==0)continue;LD_T2({x,z:y,r:1.05,delay:1.2,dmg:e.dmg*1.3,el:'phys',src:e,col:L.c,onRes:()=>smoke(x,.2,y,4,[.3,.27,.22],.8,.6)});}},
 zincir(e,L,dt){e.lm=(e.lm||4)-dt;if(e.lm>0)return;e.lm=e.hp/e.max<.4?4.5:6.5;const d=dist(P.x,P.z,e.x,e.z);if(d>2.5&&d<16){boltFx([new THREE.Vector3(e.x,1.4,e.z),new THREE.Vector3(P.x,1,P.z)],L.c,3);sfx('clang');const dx=e.x-P.x,dz=e.z-P.z;for(let k=0;k<8;k++)after(k*.03,()=>moveEnt(P,dx/d*(d-2)/8,dz/d*(d-2)/8,.35));}
  after(.45,()=>{if(!e.dead)LD_T2({x:e.x,z:e.z,r:3.2,delay:.7,dmg:e.dmg*1.8,el:L.el,src:e,col:L.c,onRes:()=>{shake(.5);sfx('slam');}});});},
 ayna(e,L,dt){e.lm=(e.lm||6)-dt;if(e.lrf>0){e.lrf-=dt;if(chance(dt*8))ringFx(e.x,e.z,0xffffff,.4,2.2,.25);if(e.lrf<=0)msg('Ayna söndü — vur!');}if(e.lm<=0){e.lm=e.hp/e.max<.4?7:9;e.lrf=3;bigMsg('AYNA · VURMA','#e8f0ff');sfx('shield');}
  e.lm2=(e.lm2||3)-dt;if(e.lm2<=0){e.lm2=4;for(let i=0;i<3;i++){const a=R(0,6.28),r=R(1,3);LD_T2({x:P.x+Math.cos(a)*r,z:P.z+Math.sin(a)*r,r:1.4,delay:1,dmg:e.dmg*1.2,el:L.el,src:e,col:L.c});}}},
 zehir(e,L,dt){e.lar=e.lar||{x:e.x,z:e.z,r:16};e.lar.r=Math.max(6,e.lar.r-dt*.2);if(chance(dt*5))ringFx(e.lar.x,e.lar.z,0x6aff4a,e.lar.r-.2,e.lar.r,.25,.05,.6);if(dist(P.x,P.z,e.lar.x,e.lar.z)>e.lar.r&&!(P.ifr>0))P.hp=Math.max(1,P.hp-ST.maxHp*.07*dt);
  e.lm=(e.lm||3)-dt;if(e.lm<=0){e.lm=e.hp/e.max<.4?3:4.2;const x=P.x+R(-1,1),y=P.z+R(-1,1);LD_T2({x,z:y,r:2,delay:1.3,dmg:e.dmg*1.1,el:'fire',src:e,col:0x6aff4a,onRes:()=>{try{hazard({kind:'pool',x,z:y,r:1.8,t:7,el:'light',own:'e',dps:e.dmg*.35,src:e});}catch(_){}}});}}};
{const _dhl=dealHit;let rt=0;dealHit=function(e,s,m,o){const r=_dhl.apply(this,arguments);try{if(e&&e.lord&&e.lrf>0&&r>0&&!(s&&s.cosm)){const n=performance.now();if(n-rt>220){rt=n;enemyHitPlayer(e,ST.maxHp*.05,'light','aoe');sparks(P.x,1,P.z,[[1,1,1]],6,3,.3,.08);}}}catch(_){}return r;};}
XTICK.push(dt=>{const l=Z&&Z.lord;if(!l||l.dead||guestNet()||!P||P.dead)return;
 if(!l.started&&dist(P.x,P.z,l.x,l.z)<11){l.started=true;lordSpawn(Z);}
 const e=l.e;if(!e)return;if(e.dead||e.hp<=0&&!e.dead){if(!e.dead)killEnemy(e);return;}
 try{LD_LMECH[l.L.k](e,l.L,dt);}catch(x){console.warn('lm',x);}
 if(e.hp/e.max<.25&&!e.lenr){e.lenr=1;e.spd=(e.spd||1)*1.25;e.dmg*=1.2;bigMsg('LORD ÇILDIRDI','#ff3a1a');}});
/* --- zafer: güç + kademe bazlı ödül --- */
{const _kl=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kl(e,s,i);if(!e||w||!e.lord||!Z||!Z.lord||Z.lord.e!==e)return;const L=e.lord;Z.lord.dead=true;
 const R0=lordRec();const t=P.tier||0;const first=!R0[L.id];const prev=R0[L.id]?R0[L.id].t:-1;R0[L.id]={t:Math.max(prev,t),n:(R0[L.id]?R0[L.id].n:0)+1};LDA.a=null;const m=lordMag(t),f=t/Math.max(1,TIERS.length-1);
 SLOW=Math.max(SLOW||0,1);hitstop(.5);shake(1);sfx('elitekill');after(.6,()=>sfx('vo_win'));
 w1Title(L.n+' düştü',(first?'Yeni yetenek: ':t>prev?'Yetenek güçlendi: ':'')+L.pw.n);
 banner(L.pw.n+' · ×'+m.toFixed(1),L.pw.d+(t>prev&&!first?' · daha yüksek kademede yenildi':''));
 const x=e.x,y=e.z,il=Z.alvl+2+Math.round(f*6);const n=2+Math.floor(m);
 for(let k=0;k<n;k++)after(.3+k*.15,()=>dropItem(makeGear(il,chance(.25+f*.5)?4:3),x+R(-1.5,1.5),y+R(-1.5,1.5)));
 const myc=f<=.7?.06+f*.2:.2+(f-.7)/.3*.8,dvc=f<=.7?.005:.03+(f-.7)/.3*.4;
 if(chance(myc))after(1,()=>dropItem(makeMythic(il),x,y+1));if(chance(dvc))after(1.3,()=>dropItem(makeDivine(il,pick(['weapon','armor','helm','ring'])),x+1,y+1));
 dropGold(Math.round(R(300,500)*(1+Z.alvl*.5)*m),x,y);for(let k=0;k<Math.round(2+m*2);k++)after(.2*k,()=>dropCur(rollCurrency(),x+R(-1.5,1.5),y+R(-1.5,1.5)));
 const ex=Z.exitIt;if(ex){ex.hidden=false;if(ex.g)ex.g.visible=true;if(Z.seal)Z.seal.visible=false;}save();};}
/* --- yetenek etkileri --- */
const LD_LP={};let LD_LPT=0;
function lpS(){const s=uS();return s?Object.assign({},s,{call:1}):null;}
XTICK.push(dt=>{if(!inDungeon()||!P||P.dead||MODE!=='play')return;LD_LPT+=dt;const A=lordActive();if(!A.length)return;
 for(const{L,m}of A){const k=L.pw.k,id=L.id;LD_LP[id]=(LD_LP[id]||0)-dt;
  if(k==='halka'&&LD_LP[id]<=0){LD_LP[id]=6;const s=lpS();if(s){ringFx(P.x,P.z,L.c,.4,4.5,.5);hitArea(P.x,P.z,4.5,s,.9*m,{kb:3});}}
  if(k==='yagmur'&&LD_LP[id]<=0){LD_LP[id]=8;const s=lpS();const T0=Z.enemies.filter(e=>!e.dead&&!e.ally&&dist(e.x,e.z,P.x,P.z)<10);if(s&&T0.length)for(let i=0;i<6;i++)after(i*.12,()=>{const e=pick(T0);if(!e||e.dead)return;boltFx([new THREE.Vector3(e.x,8,e.z),new THREE.Vector3(e.x,0,e.z)],L.c,2);hitArea(e.x,e.z,1.6,s,.8*m,{kb:2});});}
  if(k==='zincir'&&LD_LP[id]<=0){LD_LP[id]=7;const s=lpS();const T0=Z.enemies.filter(e=>!e.dead&&!e.ally&&!e.boss&&dist(e.x,e.z,P.x,P.z)<8);if(s&&T0.length){for(const e of T0.slice(0,8)){const d=Math.max(.1,dist(e.x,e.z,P.x,P.z));moveEnt(e,(P.x-e.x)/d*(d-1.5),(P.z-e.z)/d*(d-1.5),e.r||.4);if(e.ail)e.ail.stunned=Math.max(e.ail.stunned||0,1.2);boltFx([new THREE.Vector3(P.x,1,P.z),new THREE.Vector3(e.x,1,e.z)],L.c,1);dealHit(e,s,.5*m,{kb:0});}sfx('clang');}}
  if(k==='hucum'&&P.roll>0&&LD_LP[id]<=0){LD_LP[id]=.12;const s=lpS();if(s){fireBurst(P.x,.2,P.z,.4);hitArea(P.x,P.z,1.4,s,.35*m,{kb:1});}}}});
{const _kp=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kp(e,s,i);if(!e||w||!inDungeon()||e.summon&&!e.boss)return;const A=lordActive();for(const{L,m}of A){const k=L.pw.k;const st=lpS();if(!st)continue;
 if(k==='cagri'&&chance(.1)){const T0=Z.enemies.find(o=>!o.dead&&!o.ally&&dist(o.x,o.z,e.x,e.z)<10);if(T0){boltFx([new THREE.Vector3(e.x,1,e.z),new THREE.Vector3(T0.x,1,T0.z)],L.c,2);dealHit(T0,st,1.2*m,{kb:2});}}
 if(k==='zehir'){const x=e.x,y=e.z;after(.15,()=>{ringFx(x,y,0x6aff4a,.3,2.6,.4);hitArea(x,y,2.6,st,.45*m,{kb:1});});}}};}
{const _dhe=dealHit;let busy=0;dealHit=function(e,s,m,o){const r=_dhe.apply(this,arguments);if(busy||!s||s.cosm||s.call||!inDungeon())return r;for(const{L,m:mm}of lordActive())if(L.pw.k==='golge'&&e&&!e.dead&&chance(.12)){busy=1;try{_dhe(e,s,(m||1)*.6*Math.min(3,mm),Object.assign({},o||{},{kb:0}));}finally{busy=0;}sparks(e.x,1.2,e.z,[[.6,.4,1]],5,2,.3,.08);break;}return r;};}
{const _ehr=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){const r=_ehr.apply(this,arguments);try{if(src&&!src.dead&&src.hp!=null&&!src.lord){const A=lordActive().filter(x=>x.L.pw.k==='ayna');if(A.length){const s=lpS();if(s){const m=A.reduce((a,x)=>a+x.m,0);src.hp-=dmg*.25*m;src.flash=.1;if(src.hp<=0)killEnemy(src);}}}}catch(_){}return r;};}
/* --- LORDLAR DEFTERİ (H) --- */
const LD_LCREST={ring:'<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 2.2"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
 totem:'<path d="M9 21V7l3-4 3 4v14z" fill="currentColor"/><path d="M5 21h14" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="1.3" fill="#120c08"/>',
 charge:'<path d="M3 12h12M11 7l6 5-6 5" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M3 8h5M3 16h5" stroke="currentColor" stroke-width="1.4" opacity=".6"/>',
 twin:'<circle cx="9" cy="10" r="4" fill="currentColor"/><circle cx="15" cy="10" r="4" fill="currentColor" opacity=".45"/><path d="M5 20c1-4 7-4 8 0M11 20c1-4 7-4 8 0" stroke="currentColor" stroke-width="1.6" fill="none"/>',
 rain:'<path d="M6 3v6M12 3v8M18 3v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="4" y="15" width="4" height="4" fill="currentColor"/><rect x="10" y="15" width="4" height="4" fill="currentColor" opacity=".4"/><rect x="16" y="15" width="4" height="4" fill="currentColor"/>',
 chain:'<rect x="3" y="9" width="8" height="5" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="9" width="8" height="5" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 11.5h6" stroke="currentColor" stroke-width="2"/>',
 mirror:'<ellipse cx="12" cy="11" rx="6" ry="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 8l4-2M9 11l6-3" stroke="currentColor" stroke-width="1.3" opacity=".7"/><path d="M12 19v3" stroke="currentColor" stroke-width="2"/>',
 poison:'<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z" fill="currentColor"/><circle cx="10" cy="14" r="1.4" fill="#120c08"/><circle cx="14" cy="16" r="1" fill="#120c08"/>'};
function lordBook(){const R0=lordRec();const AN=ACTS.map(a=>a.n);/* lordun diyarı ACTS sırasıdır; 1135 beşinciyi doldurur */const done=LD_LORDS.filter(L=>R0[L.id]).length;
 const h=`<div class="lbk"><div class="lbh"><h3>Kat Lordları</h3><span>${done} / ${LD_LORDS.length} yenildi · Şu anki kademe: ${TIERS[P.tier||0].n}</span><button data-lx>Kapat</button></div>
 <p class="lbn">Her lord, yenildiği en yüksek dünya kademesine göre kalıcı bir yetenek verir. Kademenin %70'ine kadar ölçülü (×1–1,7), üstünde bereket (×8'e kadar).</p>
 ${AN.map((an,a)=>`<div class="lba"><h4>${an}</h4><div class="lbg">${LD_LORDS.filter(L=>L.a===a).map(L=>{const r=R0[L.id],c='#'+L.c.toString(16).padStart(6,'0');const m=r?lordMag(r.t):lordMag(P.tier||0);
  return `<div class="lbc ${r?'ok':''}" style="--c:${c}"><div class="cr"><svg viewBox="0 0 24 24">${LD_LCREST[LD_ARCH[L.k].ic]}</svg></div><div class="tx"><b>${esc(L.n)}</b><small>${L.ff}. kat · ${LD_ARCH[L.k].n}</small><em>${esc(L.pw.n)} <i>×${m.toFixed(1)}</i></em><small class="pd">${esc(L.pw.d)}</small><span class="st">${r?'Yenildi · kademe '+(r.t+1)+' · '+r.n+' kez':'Yenilmedi'}</span></div></div>`;}).join('')}</div></div>`).join('')}</div>`;
 modal(h,o=>{o.querySelector('[data-lx]').onclick=modalClose;});}
addEventListener('keydown',e=>{if(MODE==='play'&&!e.repeat&&e.code==='KeyN')lordBook();});
setTimeout(()=>{try{if(typeof CMDS!=='undefined'&&!CMDS.some(c=>c[1]==='Kat Lordları'))CMDS.push(['♛','Kat Lordları','H',()=>lordBook()]);}catch(e){}},700);
{const _xh7=xhud;xhud=function(dt){_xh7(dt);const el=$('#xhud');if(!el)return;const l=Z&&Z.lord;let ex=el.querySelector('.xl');if(!l||l.dead){if(ex)ex.remove();return;}const t='Kat Lordu bekliyor · '+l.L.n;if(!ex){el.insertAdjacentHTML('beforeend',`<span class="xc x2 xl" style="color:#ff9a5a"></span>`);ex=el.querySelector('.xl');}if(ex.textContent!==t)ex.textContent=t;};}
SYSL.push(['♛','Kat Lordları','Her bölümde 5, 10, 15, 20, 30, 35, 40, 45. katlarda bir Kat Lordu (toplam 32). 8 farklı mekanik: halka, totem, hücum, gölge ikiz, taş yağmuru, zincir, ayna, zehir bahçesi. Her biri kalıcı bir yetenek verir; yetenek ve ödül, lordu yendiğin dünya kademesiyle büyür. Defter: H.',null]);
