/* ================= EĞLENCE PAKETİ: Hades / PoE / D4 esintili 20 özellik ================= */
PERSIST.push('kara','mir','keep','hearts','keepUn','mercXp','pets','petSel','chaos','rch');
function X2(){X1();P.mir=P.mir||{};P.hearts=P.hearts||{};P.keepUn=P.keepUn||{};P.mercXp=P.mercXp||{};P.pets=P.pets||{isik:1};P.kara=P.kara||0;}
function mir(k){X2();return P.mir[k]||0;}
function bigMsg(t,c){const el=$('#cmbfx');if(!el)return;el.innerHTML=`<b style="color:${c||'#fff2c0'}">${t}</b>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}
function modal(html,bind){let o=$('#rcO');if(!o){o=document.createElement('div');o.id='rcO';document.body.appendChild(o);}o.innerHTML=html;o.classList.remove('hide');if(bind)bind(o);return o;}
function modalClose(){const o=$('#rcO');if(o)o.classList.add('hide');}

/* ===== 1) KAPI SEÇİMİ (Hades oda ödülleri) ===== */
const DOORS={boon:{n:'Ruh Lütfu',ic:'✦',c:'#ffb060',d:'Kat temizlenince bir ruh kartı seç'},gold:{n:'Altın Hazinesi',ic:'⛃',c:'#f1c15a',d:'Büyük altın yığını'},item:{n:'Efsanevi Ganimet',ic:'⚔',c:'#ff8a24',d:'Garantili efsanevi eşya'},heal:{n:'Can Pınarı',ic:'❤',c:'#ff4a4a',d:'Tam can + bu koşu kalıcı +%5 can'},kara:{n:'Karanlık',ic:'☾',c:'#b080ff',d:'+30 Karanlık (Gece Aynası parası)'},gem:{n:'Mücevher Kesesi',ic:'◆',c:'#3ad070',d:'2 mücevher'},stone:{n:'Rün Taşı',ic:'ᚱ',c:'#7fe0ff',d:'Rastgele rün taşı'}};
let RUNHP=0;
function doorOffer(){if(!inDungeon()||guestNet()||Z.boss||Z.rift||Z.heart)return;const z=Z;setTimeout(()=>{if(Z!==z||P.dead||MODE!=="play")return;const ks=shuffle(Object.keys(DOORS)).slice(0,2);
 modal(`<div class="rcw xdoor"><small>İKİ KAPI</small><h3>Bu katın ödülünü seç</h3><span>Katın %90'ını temizleyince alırsın</span><div class="xdr">${ks.map(k=>{const D=DOORS[k];return `<button class="xdd" data-door="${k}" style="--c:${D.c}"><i>${D.ic}</i><b>${D.n}</b><small>${D.d}</small></button>`;}).join('')}</div></div>`,o=>{BOON_OPEN=true;o.querySelectorAll('[data-door]').forEach(b=>b.onclick=()=>{z.reward=b.dataset.door;BOON_OPEN=false;modalClose();sfx('door');msg(`<b style="color:${DOORS[z.reward].c}">${DOORS[z.reward].ic} ${DOORS[z.reward].n}</b> seni bekliyor`);});});},1100);}
function doorGive(){const k=Z.reward;if(!k)return;Z.reward=null;const x=P.x,z=P.z;banner(DOORS[k].ic+' '+DOORS[k].n,'Ödül alındı');sfx('vo_win');
 if(k==='boon'){P.boonF=(P.boonF||[]).filter(s=>s!==Z.act+':'+Z.floor);offerBoons();}else if(k==='gold')dropGold(Math.round(R(250,400)*(1+Z.alvl*.6)),x,z);else if(k==='item')dropItem(makeGear(Z.alvl+2,3),x,z+1);else if(k==='heal'){RUNHP+=5;calcStats();P.hp=ST.maxHp;ringFx(x,z,0xff4a4a,.3,3,.6);}else if(k==='kara'){P.kara+=30;}else if(k==='gem'){gemGive();gemGive();}else{const s=pick(Object.keys(RSTONE));P.rst[s]=(P.rst[s]||0)+1;}save();}
XSTAT.push(add=>{if(RUNHP)add('lifeP',RUNHP);});
{const _ct=clrTick;clrTick=function(){const was=Z&&Z.clrDone;_ct();if(Z&&Z.clrDone&&!was&&Z.reward)doorGive();};}

/* ===== 2) GECE AYNASI + ÖLÜME MEYDAN OKUMA ===== */
const MIRROR={dd:{n:'Ölüme Meydan Okuma',d:'Koşu başına ölümden dönme hakkı',max:3,c:[40,120,300]},dmg:{n:'Kana Susamışlık',d:'+%5 hasar / seviye',max:5,c:[30,60,100,160,240]},hp:{n:'Kalın Deri',d:'+%5 can / seviye',max:5,c:[30,60,100,160,240]},dash:{n:'Çift Takla',d:'+1 takla şarjı / seviye',max:2,c:[80,220]},luck:{n:'Kader Gözü',d:'+%10 eşya nadirliği / seviye',max:5,c:[40,80,130,200,300]},gold:{n:'Altın Dokunuş',d:'+%10 altın / seviye',max:5,c:[25,50,90,140,200]},call:{n:'Tanrı Sesi',d:'Tanrı Çağrısı %15 daha hızlı dolar / seviye',max:3,c:[60,140,260]}};
XSTAT.push(add=>{add('allMore',mir('dmg')*5);add('lifeP',mir('hp')*5);add('rares',mir('luck')*10);});
{const _dg3=dropGold;dropGold=function(n,x,z){return _dg3(n*(1+mir('gold')*.1),x,z);};}
let DDLEFT=0;
{const _pd2=playerDie;playerDie=function(){if(DDLEFT>0&&inDungeon()&&!P.dead){DDLEFT--;P.hp=ST.maxHp*.5;P.ifr=2.5;hitstop(.4);shake(.9);flashFx(P.x,1.2,P.z,0xff2040,5,.5);ringFx(P.x,P.z,0xff2040,.3,7,.8);const s=uS();if(s)hitArea(P.x,P.z,6,s,3,{kb:10});bigMsg('ÖLÜME MEYDAN OKUMA','#ff4060');sfx('myth');msg(`Kalan hak: ${DDLEFT}`);return;}_pd2();};}
{const _sz3=switchZone;switchZone=function(z,pos){const from=Z;_sz3(z,pos);if(from===TOWN&&z&&z.kind==='dungeon'){DDLEFT=mir('dd');RUNHP=0;runStart();calcStats();}if(z===TOWN&&from&&from.kind==='dungeon')runEnd();};}
{const _kK=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kK(e,s,i);if(!e||w)return;X2();if(inDungeon())P.kara+=e.boss?15:e.rar>=2?1:0;};}
{const _ef6=enterFloor;enterFloor=function(f,s){const b=Z;_ef6(f,s);if(Z!==b&&inDungeon()){P.kara=(P.kara||0)+2;doorOffer();RUN&&RUN.floors++;chaosFloor();barrels();if(chance(.12))after(2,()=>EV.charon(Z,Z.start.x+R(-3,3),Z.start.z+R(-3,3)));}};}
const KEEPS={smith:{n:'Örsten Kıvılcım',d:'+%15 zırh, +%5 hasar',st:{armP:15,allMore:5}},alch:{n:'Boş Şişe',d:'+%30 iksir etkisi, +%2 can yenileme',st:{flaskP:30,regen:20}},occ:{n:'Mühürlü Göz',d:'+%5 kritik şansı',st:{crit:5}},gam:{n:'Hileli Zar',d:'+%20 eşya nadirliği, +%15 altın',st:{rares:20}},stab:{n:'Nal Tılsımı',d:'+%12 hareket hızı',st:{move:12}}};
XSTAT.push(add=>{const k=P.keep&&KEEPS[P.keep];if(k)for(const s in k.st)add(s,k.st[s]);});
XP.mirror={t:'Gece Aynası',tabs:[['m','Ayna'],['k','Emanetler']],html(){X2();if((PTAB||'m')==='m')return `<div class="xsh"><b style="color:#b080ff">☾ Karanlık: ${P.kara}</b><small>Katlardan, elitlerden ve patronlardan kazanılır. Güçlendirmeler kalıcıdır.</small></div><div class="xmc">${Object.keys(MIRROR).map(k=>{const M2=MIRROR[k],l=mir(k),c=M2.c[l];return `<div class="xmcc"><b>${M2.n}</b><div class="xtl">${Array.from({length:M2.max},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</div><small>${M2.d}</small>${l>=M2.max?'<div class="xtm">TAMAM</div>':`<button class="btn${P.kara>=c?' pri':''}" data-mir="${k}" ${P.kara>=c?'':'disabled'}>☾ ${c}</button>`}</div>`;}).join('')}</div>`;
 return `<p class="xnote">Kasaba halkına hediye ver (her hediye ${fmtN(giftCost())} altın). 3 kalpte sana emanetini verir. Bir emanet takabilirsin.</p><div class="xmc">${Object.keys(KEEPS).map(k=>{const K=KEEPS[k],h=P.hearts[k]||0,un=h>=3;return `<div class="xmcc${P.keep===k?' on':''}"><b>${esc(NPCS[k]?NPCS[k].n:k)}</b><span style="color:#ff6a8a">${'❤'.repeat(Math.min(3,h))}${'♡'.repeat(Math.max(0,3-h))}</span><small><b style="font-size:12px;color:#e0c890">${K.n}</b> · ${K.d}</small>${un?`<button class="btn${P.keep===k?'':' pri'}" data-keep="${k}" ${P.keep===k?'disabled':''}>${P.keep===k?'Takılı':'Tak'}</button>`:`<button class="btn" data-gift2="${k}" ${P.gold>=giftCost()?'':'disabled'}>🎁 Hediye ver</button>`}</div>`;}).join('')}</div>`;},
 bind(B){B.querySelectorAll('[data-mir]').forEach(b=>b.onclick=()=>{const k=b.dataset.mir,c=MIRROR[k].c[mir(k)];if(P.kara<c)return;P.kara-=c;P.mir[k]=mir(k)+1;sfx('myth');calcStats();renderPanel();save();});
  B.querySelectorAll('[data-gift2]').forEach(b=>b.onclick=()=>{const k=b.dataset.gift2,c=giftCost();if(P.gold<c)return;P.gold-=c;P.hearts[k]=(P.hearts[k]||0)+1;sfx('coins');if(P.hearts[k]>=3)banner('Emanet kazandın',KEEPS[k].n);renderPanel();save();});
  B.querySelectorAll('[data-keep]').forEach(b=>b.onclick=()=>{P.keep=b.dataset.keep;calcStats();sfx('eq_a');renderPanel();save();});}};
function giftCost(){return Math.round(250*(1+P.lvl*.5));}
townStation('mirror',4.5,20,0xb080ff,'Gece Aynası','Kalıcı güç · emanetler',()=>openX('mirror','m'));

/* ===== 3) TANRI ÇAĞRISI (ultimate) ===== */
let CALL=0;
{const _dh3=dealHit;dealHit=function(e,s,m,o){const r=_dh3(e,s,m,o);if(e&&s&&!s.cosm&&!s.call&&inDungeon())CALL=Math.min(100,CALL+.9*(1+mir('call')*.15));return r;};}
{const _kc=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kc(e,s,i);if(!e||w)return;if(inDungeon())CALL=Math.min(100,CALL+(e.rar>=2?8:2.5)*(1+mir('call')*.15));};}
function godCall(){if(CALL<100||!inDungeon()||P.dead)return;CALL=0;const fams={};for(const b of activeBoons())fams[b.f]=(fams[b.f]||0)+1;const f=Object.keys(fams).sort((a,b)=>fams[b]-fams[a])[0];const col=f&&BFAM[f]?parseInt(BFAM[f].c.slice(1),16):parseInt(CLASSES[P.cls].rc.slice(1),16);
 hitstop(.3);P.ifr=1.5;shake(1);bigMsg((f&&BFAM[f]?BFAM[f].n:'TANRI')+' ÇAĞRISI',BFAM[f]?BFAM[f].c:'#ffd060');sfx('myth');sfx('boom');const s=uS();
 for(let i=0;i<5;i++)after(i*.12,()=>{ringFx(P.x,P.z,col,.4,3+i*2,.5);vSprite(P.x,1.5,P.z,'flare_01',col,4+i,.4);if(s){const s2=Object.assign({},s,{call:1});hitArea(P.x,P.z,3+i*1.6,s2,1.4,{kb:6});}});
 for(let i=0;i<qn(60);i++)PA.emit(P.x,1,P.z,R(-8,8),R(2,7),R(-8,8),R(.6,1.2),R(.12,.26),hexArr(col),-2,1,0);}
addEventListener('keydown',e=>{if(MODE!=='play'||e.repeat)return;const k=e.key.toLowerCase();if(k==='y')godCall();else if(k==='v')castSpear();else if(k==='b')reinforce();});
{let pv=[];XTICK.push(dt=>{try{const g=padGet();if(!g)return;const b=i=>g.buttons[i]&&g.buttons[i].pressed;if(b(4)&&b(5)&&!(pv[4]&&pv[5]))godCall();if(b(8)&&!pv[8]&&b(6))reinforce();pv=g.buttons.map(x=>x&&x.pressed);}catch(e){}});}
function actBtns(){let w=$('#xact');if(!w){w=document.createElement('div');w.id='xact';w.innerHTML=`<button id="bCall" title="Tanrı Çağrısı (Y · L1+R1)"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="tr"/><circle cx="18" cy="18" r="15" class="fl"/></svg><b>✦</b><small>Y</small></button><button id="bSpear" title="Kül Mızrağı (V · R3)"><b>➶</b><small>V</small></button><button id="bReinf" title="Takviye (B)"><b>⚑</b><small>B</small></button>`;$('#hud').appendChild(w);$('#bCall').onclick=godCall;$('#bSpear').onclick=castSpear;$('#bReinf').onclick=reinforce;}
 const fl=w.querySelector('.fl');if(fl)fl.style.strokeDashoffset=String(94.2*(1-CALL/100));w.querySelector('#bCall').classList.toggle('rdy',CALL>=100);w.querySelector('#bSpear').classList.toggle('cd',!!SPEAR.out);w.querySelector('#bReinf').classList.toggle('cd',REIN.cd>0||!P.merc);w.classList.toggle('hide',!inDungeon());}

/* ===== 4) İKİLİ RUHLAR (duo boon) ===== */
BFAM.duo={n:'İkili Ruh',c:'#ffd060'};
[['d1',['ates','buz'],'Buhar Patlaması','Ateş ve buz: tüm hasar %35 artar, donanlar yanarak patlar',{allMore:35,ign:20},'buzdiken'],['d2',['firt','kan'],'Kızıl Şimşek','Kan ve fırtına: kritik %10, can çalma %2',{crit:10,leech:2},null],['d3',['golge','demir'],'Kara Zırh','Gölge ve demir: %50 zırh, %50 kaçınma, %15 hasar',{armP:50,evaP:50,allMore:15},null],['d4',['ates','firt'],'Plazma','Ateş ve fırtına: +%60 ateş ve yıldırım hasarı',{fireP:60,lightP:60},'goktasi'],['d5',['buz','golge'],'Sessiz Kış','Buz ve gölge: %25 saldırı/büyü hızı, donma %40',{aspd:25,cspd:25,freezeP:40},null],['d6',['kan','demir'],'Demir Kan','Kan ve demir: %40 can, saniyede 40 can',{lifeP:40,regen:40},null]].forEach(([k,req,n,d,st,fx])=>BOONS.push({k,f:'duo',req,n,d,st,fx}));

/* ===== 5) GEZGİN KAYIKÇI (Charon dükkanı) ===== */
EV.charon=function(z,x,y){const fp=freeSpot(z,x,y);const rig=buildRig({rig:'hum',col:0x1a1a2a,skin:0x8a8aa0,eye:0x7fe0ff,hood:0x14142a,cloak:0x14142a,wpn:'staff'});rig.holdStaff=1;rig.root.position.set(fp.x,0,fp.z);z.group.add(rig.root);z.anim.push({t:'npc',r:rig});z.lights.push({x:fp.x,y:2,z:fp.z,c:0x7fe0ff,i:1.3,r:5});
 z.inter.push({kind:'charon',x:fp.x,z:fp.z,r:2,label:'Gezgin Kayıkçı · dükkan',act:function(){charonShop();}});z.labels.push({x:fp.x,y:2.6,z:fp.z,t:'⛵ Gezgin Kayıkçı'});msg('<b style="color:#7fe0ff">⛵ Gezgin Kayıkçı</b> bu katta tezgâh açtı');};
function charonShop(){const m=1+Z.alvl*.6;const offers=[['✦ Ruh kartı seçimi',Math.round(220*m),()=>{P.boonF=(P.boonF||[]).filter(s=>s!==Z.act+':'+Z.floor);offerBoons();}],['❤ Tam can + %20 kalkan',Math.round(80*m),()=>{P.hp=ST.maxHp;P.es=ST.maxEs;}],['⚔ Nadir+ eşya',Math.round(160*m),()=>dropItem(makeGear(Z.alvl+1,Math.max(2,rollRarity(1))),P.x,P.z+1)],['ᚱ Rün taşı',Math.round(140*m),()=>{const s=pick(Object.keys(RSTONE));P.rst[s]=(P.rst[s]||0)+1;}],['☾ 20 Karanlık',Math.round(260*m),()=>{P.kara+=20;}]];
 modal(`<div class="rcw" style="border-color:#7fe0ff88"><small>GEZGİN KAYIKÇI</small><h3>"Altın konuşur, ruh dinler."</h3><span>${P.gold} altın</span><div class="xpc">${offers.map((o,i)=>`<button class="btn" data-ch="${i}" ${P.gold>=o[1]?'':'disabled'}><b>${o[0]}</b><small>${o[1]} altın</small></button>`).join('')}</div><button class="btn sm" data-ch="x">Kapat</button></div>`,o=>o.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{if(b.dataset.ch==='x'){modalClose();return;}const of=offers[+b.dataset.ch];if(P.gold<of[1])return;P.gold-=of[1];modalClose();sfx('coins');of[2]();save();}));}

/* ===== 6) KÜL MIZRAĞI (cast) ===== */
const SPEAR={out:null};
function castSpear(){if(!inDungeon()||P.dead||SPEAR.out)return;const t=aimTarget(12);const tx=t?t.x:P.x+Math.sin(P.face)*8,tz=t?t.z:P.z+Math.cos(P.face)*8;const m=new THREE.Group();mesh(RG.oct,mkMat(0xff6a20,{e:0xff5010,ei:2,nomap:1}),m,0,0,0,.14,.45,.14);m.position.set(P.x,1.2,P.z);Z.group.add(m);
 const o={m,sx:P.x,sz:P.z,tx,tz,t:0,st:0,z:Z};SPEAR.out=o;sfx('swing');P.act='toss';P.actT=0;P.actDur=.35;}
XTICK.push(dt=>{const o=SPEAR.out;if(!o)return;if(o.z!==Z){SPEAR.out=null;return;}o.t+=dt;
 if(o.st===0){const k=Math.min(1,o.t/.28);o.m.position.set(lerp(o.sx,o.tx,k),1.2+Math.sin(k*Math.PI)*.8-k*.9,lerp(o.sz,o.tz,k));o.m.rotation.x+=dt*20;if(k>=1){o.st=1;o.t=0;const s=uS();sfx('slam');shake(.3);fireBurst(o.tx,.4,o.tz,1);if(s)hitArea(o.tx,o.tz,1.6,Object.assign({},s,{call:1}),1.6,{kb:3});}}
 else if(o.st===1){o.m.rotation.y+=dt*3;if(o.t>1){o.st=2;o.t=0;const s=uS();flashFx(o.tx,1,o.tz,0xff7a20,3,.25);sfx('boom');shake(.35);if(s)hitArea(o.tx,o.tz,3,Object.assign({},s,{call:1}),2.4,{kb:6});for(let i=0;i<qn(20);i++)PA.emit(o.tx,.6,o.tz,R(-5,5),R(2,6),R(-5,5),.8,.15,[[1,.5,.15],[1,.8,.3]],-2,1,0);}}
 else{o.m.position.y=.3+Math.sin(o.t*4)*.08;o.m.rotation.y+=dt*2;if(Math.hypot(P.x-o.tx,P.z-o.tz)<1.8||o.t>6){Z.group.remove(o.m);SPEAR.out=null;sfx('pick');}}});

/* ===== 7) TAKLA ŞARJLARI + takla darbesi ===== */
let RCH2=2,RCHT2=0;
{const _dr=doRoll;doRoll=function(){const max=2+mir('dash');if(P.roll>0||P.dead)return;if(P.rollCd>0){if(RCH2<=0)return;P.rollCd=0;}if(RCH2<=0)return;const x0=P.x,z0=P.z;_dr();if(P.roll>0){RCH2--;RCHT2=1.2;after(.3,()=>{if(!inDungeon())return;const s=uS();if(!s)return;for(const e of Z.enemies){if(e.dead)continue;const d=distSeg(e.x,e.z,x0,z0,P.x,P.z);if(d<1.1)dealHit(e,Object.assign({},s,{call:1}),.35,{kb:2});}});}};}
function distSeg(px,pz,ax,az,bx,bz){const vx=bx-ax,vz=bz-az,l=vx*vx+vz*vz||1;let t=((px-ax)*vx+(pz-az)*vz)/l;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(ax+vx*t),pz-(az+vz*t));}
XTICK.push(dt=>{const max=2+mir('dash');if(RCH2<max){RCHT2-=dt;if(RCHT2<=0){RCH2++;RCHT2=1.2;}}});

/* ===== 8) KOŞU ÖZETİ ===== */
let RUN=null;
function runStart(){RUN={t0:performance.now(),k0:P.stt.kills||0,g0:P.gold,f0:P.maxFloor,floors:0,best:null};}
{const _di3=dropItem;dropItem=function(it,x,z){if(RUN&&it&&it.kind==='gear'&&(!RUN.best||it.rar>RUN.best.rar))RUN.best=it;return _di3(it,x,z);};}
function runEnd(){if(!RUN||RUN.floors<1){RUN=null;return;}const r=RUN;RUN=null;const tm=(performance.now()-r.t0)/1000;const k=(P.stt.kills||0)-r.k0;const g=P.gold-r.g0;
 after(1.2,()=>modal(`<div class="rcw xrun2"><small>KOŞU ÖZETİ</small><h3>${r.floors} kat · ${fmtT(tm)}</h3><div class="xrg"><div><b>${k}</b><small>öldürme</small></div><div><b>${g>=0?'+':''}${fmtN(g)}</b><small>altın</small></div><div><b>${fmtN(P.dpsBest||0)}</b><small>DPS rekoru</small></div><div><b>${activeBoons().length}</b><small>ruh kartı</small></div></div>${r.best?`<div class="xrb2"><small>En iyi ganimet</small><b class="${rarCls(r.best)}">${esc(labelText(r.best))}</b></div>`:''}<button class="btn pri" data-rx="1">Devam</button></div>`,o=>o.querySelector('[data-rx]').onclick=modalClose));}

/* ===== 9) ELİT AFFIX'LERİ ===== */
const AFX={hiz:{n:'Hızlı',c:'#9fe07a'},kalkan:{n:'Kalkanlı',c:'#7fd8ff'},ates:{n:'Ateş İzli',c:'#ff6a20'},isin:{n:'Işınlanan',c:'#c070ff'},cagir:{n:'Çağırıcı',c:'#c8b090'},patla:{n:'Patlayan',c:'#ffb040'},dev:{n:'Dev',c:'#ff5a5a'}};
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se(z,t,x,y,rar,o);try{if(e&&rar>=2&&!(o&&o.boss)&&!guestNet()&&t!=='kulsutun'&&t!=='goblin'){const ks=shuffle(Object.keys(AFX)).slice(0,chance(.35)?2:1);e.afx=ks;e.name=ks.map(k=>AFX[k].n).join(' ')+' '+(e.name||e.d.n);
  if(ks.includes('hiz'))e.spd*=1.45;if(ks.includes('dev')){e.max*=1.8;e.hp=e.max;if(e.rig)e.rig.root.scale.multiplyScalar(1.25);}}}catch(x){}return e;};}
XTICK.push(dt=>{if(!inDungeon()||guestNet())return;for(const e of Z.enemies){if(!e.afx||e.dead||!e.aggro)continue;e.at=(e.at||0)-dt;if(e.at>0)continue;const k=pick(e.afx);const d=Math.hypot(e.x-P.x,e.z-P.z);
  if(k==='kalkan'){e.at=6;e.shieldT=2;ringFx(e.x,e.z,0x7fd8ff,.3,1.5,.4);}else if(k==='ates'){e.at=1.2;tele({shape:'circle',x:e.x,z:e.z,r:1.1,delay:.9,dmg:e.dmg*.7,el:'fire',own:'e',src:e,col:0xff6a20});}
  else if(k==='isin'&&d<14&&d>4){e.at=5;flashFx(e.x,1,e.z,0xc070ff,1.4,.2);const a=R(0,6.28);const fp=freeSpot(Z,P.x+Math.cos(a)*2.5,P.z+Math.sin(a)*2.5);e.x=fp.x;e.z=fp.z;if(e.rig)e.rig.root.position.set(e.x,0,e.z);flashFx(e.x,1,e.z,0xc070ff,1.4,.2);sfx('tele');}
  else if(k==='cagir'){e.at=8;for(let i=0;i<2;i++){const fp=freeSpot(Z,e.x+R(-1.5,1.5),e.z+R(-1.5,1.5));const m=spawnEnemy(Z,pick(ACTS[Z.act].mobs),fp.x,fp.z,0,{summon:1,aggro:1});if(m){m.summon=1;smoke(fp.x,.2,fp.z,4);}}}else e.at=2;}});
{const _kA=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kA(e,s,i);if(!e||w||!e.afx||!e.afx.includes('patla'))return;const x=e.x,z=e.z;tele({shape:'circle',x,z,r:2.4,delay:.9,dmg:e.dmg*1.6,el:'fire',own:'e',src:null,net:1,col:0xffb040,onRes:()=>{fireBurst(x,.5,z,1.3);sfx('boom');}});};}

/* ===== 10) LEJYON (donmuş ordu) ===== */
EV.legion=function(z,x,y){const g=new THREE.Group();g.position.set(x,0,y);mesh(new THREE.CylinderGeometry(.35,.6,2.6,6),propMats().stoneD,g,0,1.3,0);const cr=mesh(RG.oct,mkMat(0xbfe8ff,{e:0x7fd8ff,ei:1.8,nomap:1}),g,0,2.9,0,.3,.5,.3);z.anim.push({t:'spin',o:cr});z.group.add(g);
 const army=[];const n=12+RI(0,6);for(let i=0;i<n;i++){const a=i/n*6.28,d=R(3.5,7);const fp=freeSpot(z,x+Math.cos(a)*d,y+Math.sin(a)*d);const e=spawnEnemy(z,pick(ACTS[z.act].mobs),fp.x,fp.z,i%6===0?2:chance(.3)?1:0,{});if(e){e.ail.frozen=9999;e.legion=1;e.aggro=false;army.push(e);}}
 z.inter.push({kind:'legion',x,z:y,r:2,label:'Lejyon Monoliti · dokun',g,act:function(){this.used=true;cr.visible=false;banner('LEJYON','8 saniye: donmuş ordu 2 kat hasar alır!');sfx('shatter');shake(.5);z.legionT=8;}});msg('<b style="color:#bfe8ff">❄ Lejyon</b> bu katta donmuş bekliyor');};
XTICK.push(dt=>{if(!inDungeon()||!Z.legionT)return;Z.legionT-=dt;if(Z.legionT<=0){Z.legionT=0;for(const e of Z.enemies)if(e.legion&&!e.dead){e.ail.frozen=0;e.aggro=true;}banner('Lejyon uyandı','Savaş!');sfx('roar');}});
{const _dh4=dealHit;dealHit=function(e,s,m,o){if(e&&e.legion&&Z.legionT>0)m=(m||1)*2;if(e&&e.legion&&!Z.legionT&&e.ail&&e.ail.frozen>100)return 0;return _dh4(e,s,m,o);};}
{const _kL=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kL(e,s,i);if(!e||w||!e.legion||guestNet())return;if(chance(.35))dropItem(makeGear(Z.alvl,rollRarity(.8)),e.x,e.z);else if(chance(.4))dropCur(rollCurrency(),e.x,e.z);};}

/* ===== 11) KÜL FIRTINASI (Helltide) ===== */
EV.storm=function(z){z.storm=90;z.cin=0;banner('KÜL FIRTINASI','90 sn · düşmanlar kor düşürür, korlarla Işkence Sandıklarını aç');sfx('phase');for(let i=0;i<2;i++){const r=pick(z.rooms);const p=randIn(z,r,1.3);if(!p)continue;const g=chestMesh(false);g.scale.setScalar(1.4);g.position.set(p.x,0,p.z);z.group.add(g);z.lights.push({x:p.x,y:1,z:p.z,c:0xff2010,i:1.6,r:5});
  z.inter.push({kind:'tchest',x:p.x,z:p.z,r:1.8,get label(){return 'Işkence Sandığı · 15 kor ('+(Z.cin||0)+')';},g,act:function(){if((Z.cin||0)<15){msg('15 kor gerekli');return;}Z.cin-=15;this.used=true;lidOpen(this);sfx('chest');sfx('curr_x');for(let k=0;k<3;k++)after(.2*k,()=>dropItem(makeGear(Z.alvl+1,Math.max(2,rollRarity(1.4))),p.x+R(-1,1),p.z+R(.4,1.3)));}});}};
XTICK.push(dt=>{if(!inDungeon()||!Z.storm)return;Z.storm-=dt;if(chance(dt*10))PA.emit(P.x+R(-10,10),R(4,7),P.z+R(-8,8),R(-1,1),-R(2,4),R(-1,1),2,.1,[[1,.3,.1],[.4,.1,.05]],0,1,0);if(Z.storm<=0){Z.storm=0;banner('Fırtına dindi','');}});
{const _kC=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kC(e,s,i);if(!e||w||!inDungeon()||!Z.storm)return;Z.cin=(Z.cin||0)+(e.rar>=2?3:1);};}
{const _eh5=enemyHitPlayer;enemyHitPlayer=function(src,d,el,k){if(Z&&Z.storm)d*=1.3;return _eh5(src,d,el,k);};}

/* ===== 12) GOBLİN ÇEŞİTLERİ ===== */
{const _gob=EV.goblin;EV.goblin=function(z,x,y){_gob(z,x,y);const e=z.enemies[z.enemies.length-1];if(!e||!e.gob)return;const ty=pick(['altin','mucevher','run']);e.gobType=ty;if(e.rig)e.rig.root.traverse(m=>{if(m.material&&m.material.color){m.material=m.material.clone();m.material.color.setHex(ty==='altin'?0xd0a020:ty==='mucevher'?0x30c070:0x5aa0ff);}});e.name=({altin:'Altın',mucevher:'Mücevher',run:'Rün'})[ty]+' Goblini';};}
{const _xk=xOnKill;xOnKill=function(e){_xk(e);if(!e.gobType||!inDungeon())return;if(e.gobType==='mucevher')for(let i=0;i<3;i++)gemGive();if(e.gobType==='run'){for(let i=0;i<2;i++){const s=pick(Object.keys(RSTONE));P.rst[s]=(P.rst[s]||0)+1;}msg('+2 rün taşı');}if(e.gobType==='altin')for(let i=0;i<10;i++)after(.4+i*.05,()=>dropGold(Math.round(R(20,40)*(1+Z.alvl*.4)),e.x+R(-1.5,1.5),e.z+R(-1.5,1.5)));};}

/* ===== 13) PATLAYAN VARİLLER ===== */
function barrels(){if(!Z.brk)return;for(const b of Z.brk){if(b.kind!=='barrel'||b.dead||!chance(.4))continue;b.boom=1;if(b.g)b.g.traverse(m=>{if(m.material&&m.material.color){m.material=m.material.clone();m.material.color.setHex(0xa02010);}});}}
{const _bp=breakProp;breakProp=function(b){_bp(b);if(!b.boom)return;const x=b.x,z=b.z;after(.12,()=>{fireBurst(x,.5,z,1.4);flashFx(x,1,z,0xff6a20,3,.25);shake(.4);sfx('boom');const s=uS();if(s)hitArea(x,z,3,Object.assign({},s,{call:1}),2,{kb:8});if(Math.hypot(P.x-x,P.z-z)<2)P.hp=Math.max(1,P.hp-ST.maxHp*.08);for(const b2 of Z.brk)if(b2.boom&&!b2.dead&&Math.hypot(b2.x-x,b2.z-z)<3)after(.15,()=>{if(!b2.dead)breakProp(b2);});});};}

/* ===== 14-15) YOLDAŞ SEVİYELERİ + 4. YOLDAŞ + YETENEKLER ===== */
MERCS.kuzgun={n:'Kuzgun Vera',mk:'skelW',col:0x1a1a22,d:'Suikastçi — kritik vuruşlar, gölgeden gölgeye atlar.',heal:0,cost:800};
const MSK={dora:[['Kalkan Darbesi',3],['Siper',6],['Savaş Narası',10]],lem:[['Büyük Şifa',3],['Arınma',6],['Kutsama',10]],fen:[['Ok Yağmuru',3],['Zehirli Ok',6],['Keskin Göz',10]],kuzgun:[['Gölge Adımı',3],['Kan Dansı',6],['Suikast',10]]};
function mLv(k){X2();return Math.min(15,1+Math.floor(Math.sqrt((P.mercXp[k]||0)/40)));}
{const _kM=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kM(e,s,i);if(!e||w||!P.merc)return;const b=mLv(P.merc);P.mercXp[P.merc]=(P.mercXp[P.merc]||0)+(e.rar>=2?6:1);if(mLv(P.merc)>b){banner(MERCS[P.merc].n,'Seviye '+mLv(P.merc));sfx('lvl');}};}
XSTAT.push(add=>{if(!P.merc)return;const l=mLv(P.merc);if(P.merc==='dora'&&l>=6)add('allRes',10);if(P.merc==='dora'&&l>=10)add('allMore',15);if(P.merc==='lem'&&l>=10)add('allRes',8);if(P.merc==='fen'&&l>=10)add('crit',5);if(P.merc==='kuzgun'&&l>=6)add('aspd',12);});
XTICK.push(dt=>{if(!P.merc||!inDungeon())return;const a=Z.allies.find(x=>x.merc);if(!a)return;const l=mLv(P.merc);a.sk=(a.sk||4)-dt;const s=uS();if(a.sk>0||!s)return;a.sk=7;const e=nearestEnemy(a.x,a.z,9);
 if(P.merc==='dora'&&l>=3&&e){tele({shape:'circle',x:a.x,z:a.z,r:2.6,delay:.35,own:'p',s:Object.assign({},s,{call:1}),mult:.9*(1+l*.08),col:0xffb060});}
 if(P.merc==='lem'&&l>=3&&P.hp<ST.maxHp*.5){P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.3);ringFx(P.x,P.z,0x7ae07a,.3,2.5,.5);sfx('drink');if(l>=6)P.ail={chill:0,frozen:0,ign:0,ignD:0,shock:0};}
 if(P.merc==='fen'&&l>=3&&e){for(let k=0;k<6;k++)after(k*.08,()=>{const x=e.x+R(-1.5,1.5),z=e.z+R(-1.5,1.5);hitArea(x,z,1,Object.assign({},s,{call:1}),.35*(1+l*.08),{});sparks(x,.1,z,[[.8,.7,.5]],4,2,.3,.06);});sfx('arrow');}
 if(P.merc==='kuzgun'&&l>=3&&e){a.x=e.x+R(-.8,.8);a.z=e.z+R(-.8,.8);if(a.rig)a.rig.root.position.set(a.x,0,a.z);smoke(a.x,.3,a.z,4,[.1,.1,.15]);const ex=l>=10&&e.hp<e.max*.2;dealHit(e,Object.assign({},s,{call:1}),ex?20:1.2*(1+l*.08),{});if(ex)bigMsg('SUİKAST','#c070ff');}});
{const _th=XP.tav.html;XP.tav.html=function(){let h=_th();for(const k in MSK){const l=mLv(k);h=h.replace(`<b>${esc(MERCS[k].n)}</b>`,`<b>${esc(MERCS[k].n)} <span class="xml">Sv ${l}</span></b><div class="xmsk">${MSK[k].map(([n,lv])=>`<span class="${l>=lv?'on':''}">${l>=lv?'◆':'◇'} ${n} <small>${lv}</small></span>`).join('')}</div><div class="xqb"><i style="width:${(((P.mercXp[k]||0)/40)**.5%1)*100}%"></i></div>`);}return h.replace('<p class="xnote">','<p class="xnote">Yoldaşlar öldürmelerle seviye atlar ve yetenek açar. Takviye (B): yanında olmayan bir yoldaşı 12 sn çağırır. ');};}
/* takviye */
const REIN={cd:0};
function reinforce(){if(!inDungeon()||!P.merc||REIN.cd>0||guestNet())return;const others=Object.keys(MERCS).filter(k=>k!==P.merc);const k=pick(others),m=MERCS[k];REIN.cd=60;const fp=freeSpot(Z,P.x+1,P.z+1);const a=addAlly({kind:'minion',mk:m.mk,x:fp.x,z:fp.z,t:12});if(a.rig){Z.group.remove(a.rig.root);disposeRig(a.rig);}a.rig=buildRig({rig:'hum',col:m.col,skin:0xc89a78,eye:0x222222,cloak:m.col,wpn:'sword'});a.rig.root.position.set(fp.x,0,fp.z);Z.group.add(a.rig.root);a.max=a.hp=ST.maxHp*.8;
 flashFx(fp.x,1,fp.z,0xffd060,2.5,.3);ringFx(fp.x,fp.z,0xffd060,.3,3,.5);say(m.n,[pick(['Çağırdın, geldim!','Arkandayım!','Hadi bakalım!'])],'#9fe07a');sfx('vo_lvl');}
XTICK.push(dt=>{if(REIN.cd>0)REIN.cd-=dt;actBtns();});

/* ===== 16) EVCİL KOLEKSİYONU ===== */
const PETS={isik:{n:'Işık Ruhu',c:0x9fe8ff,d:'Şimşek atar'},kuzgun:{n:'Kuzgun',c:0x2a2a3a,d:'+%15 altın',st:{}},alev:{n:'Alev Ruhu',c:0xff7a20,d:'Ateş topları atar, +%10 ateş hasarı',st:{fireP:10}},kedi:{n:'Kül Kedisi',c:0xb0a080,d:'+%8 hareket, +%10 nadirlik',st:{move:8,rares:10}},kristal:{n:'Kristal Ruh',c:0xc080ff,d:'+%5 kritik',st:{crit:5}}};
XSTAT.push(add=>{if(!P.petUnl||P.pet===false)return;const p=PETS[P.petSel||'isik'];if(p&&p.st)for(const k in p.st)add(k,p.st[k]);});
{const _dg4=dropGold;dropGold=function(n,x,z){return _dg4(n*((P.petSel==='kuzgun')?1.15:1),x,z);};}
{const _kP=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kP(e,s,i);if(!e||w)return;X2();if((e.boss||e.champ)&&chance(.12)){const lk=Object.keys(PETS).filter(k=>!P.pets[k]);if(lk.length){const k=pick(lk);P.pets[k]=1;banner('Yeni evcil: '+PETS[k].n,'Gardıroptan seç');sfx('myth');}}};}
XTICK.push(dt=>{if(PET.m&&PET.m.userData.core){const c=PETS[P.petSel||'isik'].c;const mt=PET.m.userData.core.material;if(mt.color.getHex()!==c){mt.color.setHex(c);if(mt.emissive)mt.emissive.setHex(c);}}});
{const _wh2=XP.ward.html;XP.ward.html=function(){X2();return _wh2().replace('<p class="xnote">',`<div class="xw"><h4>Evcil (koleksiyon ${Object.keys(P.pets).length}/5)</h4><div class="xwr">${Object.keys(PETS).map(k=>{const ok=P.pets[k];return `<button class="xwo${(P.petSel||'isik')===k?' on':''}${ok?'':' lk'}" data-petk="${k}" ${ok?'':'disabled'} title="${esc(PETS[k].d)}"><em style="background:#${PETS[k].c.toString(16).padStart(6,'0')}"></em><span>${ok?esc(PETS[k].n):'🔒'}</span></button>`;}).join('')}</div><small class="xnote">Patron ve şampiyonlardan nadiren yeni evcil çıkar.</small></div><p class="xnote">`);};
 const _wb2=XP.ward.bind;XP.ward.bind=function(B){_wb2(B);B.querySelectorAll('[data-petk]').forEach(b=>b.onclick=()=>{P.petSel=b.dataset.petk;calcStats();renderPanel();save();});};}

/* ===== 17) TEMİZ! (son düşman yavaş çekim) ===== */
const KC=[];
{const _kT=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kT(e,s,i);if(!e||w||!inDungeon())return;const now=performance.now();KC.push(now);while(KC.length&&now-KC[0]>6000)KC.shift();
 if(KC.length>=5&&!Z.enemies.some(o=>!o.dead&&o!==e&&Math.hypot(o.x-P.x,o.z-P.z)<14)){KC.length=0;hitstop(.25);camPunch(0,0,.3);bigMsg('TEMİZ!','#ffe0a8');sfx('elitekill');}};}

/* ===== 18) KAOS KAPISI ===== */
const CURSES=[{n:'Zayıflık',d:'-%25 hasar',st:{allMore:-25}},{n:'Kırılganlık',d:'-%30 can',st:{lifeP:-30}},{n:'Ağırlık',d:'-%20 hareket',st:{move:-20}}];const BLESS=[{n:'Kaos Gücü',d:'+%40 hasar',st:{allMore:40}},{n:'Kaos Derisi',d:'+%40 can',st:{lifeP:40}},{n:'Kaos Gözü',d:'+%12 kritik, +%50 kritik çarpanı',st:{crit:12,critM:50}},{n:'Kaos Rüzgârı',d:'+%30 saldırı/büyü hızı',st:{aspd:30,cspd:30}}];
EV.chaos=function(z,x,y){const g=new THREE.Group();g.position.set(x,0,y);const rg=new THREE.Mesh(FXG.ring,fadeMat(0x9a40ff,.8));rg.rotation.x=-Math.PI/2;rg.position.y=1.3;rg.rotation.y=Math.PI/2;rg.scale.setScalar(1.1);g.add(rg);z.anim.push({t:'rot',o:rg});z.group.add(g);
 z.inter.push({kind:'chaos',x,z:y,r:1.8,label:'Kaos Kapısı · canının %20\'si',g,act:function(){const c=pick(CURSES),b=pick(BLESS);modal(`<div class="rcw" style="border-color:#9a40ffaa"><small style="color:#c080ff">KAOS KAPISI</small><h3>Canının %20'sini ver</h3><div class="xpc"><div class="btn"><b style="color:#ff6a6a">Lanet (2 kat): ${c.n}</b><small>${c.d}</small></div><div class="btn"><b style="color:#c080ff">Sonra lütuf (bölüm boyunca): ${b.n}</b><small>${b.d}</small></div></div><div class="row" style="justify-content:center;gap:8px"><button class="btn pri" data-cx="1">Kabul</button><button class="btn" data-cx="0">Vazgeç</button></div></div>`,o=>o.querySelectorAll('[data-cx]').forEach(bb=>bb.onclick=()=>{modalClose();if(bb.dataset.cx!=='1')return;this.used=true;g.visible=false;P.hp=Math.max(1,P.hp-ST.maxHp*.2);P.chaos={c,b,left:2,act:Z.act};calcStats();sfx('myth');banner('Kaos: '+c.n,'2 kat sonra '+b.n);save();}));}});};
function chaosFloor(){const C=P.chaos;if(!C)return;if(C.act!==Z.act&&C.left<=0){P.chaos=null;calcStats();return;}if(C.left>0){C.left--;if(C.left===0){banner('Kaos lütfü: '+C.b.n,C.b.d);sfx('myth');}}calcStats();}
XSTAT.push(add=>{const C=P.chaos;if(!C)return;const o=C.left>0?C.c:C.b;for(const k in o.st)add(k,o.st[k]);});

/* ===== 19) MİMİK SANDIKLAR ===== */
ENEMY.mimic=Object.assign({},ENEMY.brute||ENEMY.zombie,{n:'Mimik',col:0x6a4a20,eye:0xff3020,xp:80,sc:1.1});
{const _oc=openChest;openChest=function(it){if(inDungeon()&&!guestNet()&&chance(.14)){it.used=true;if(it.g)it.g.visible=false;const e=spawnEnemy(Z,'mimic',it.x,it.z,2,{aggro:1});if(e){e.mimic=1;e.max*=3;e.hp=e.max;e.aggro=true;e.name='Mimik';}bigMsg('MİMİK!','#ff6a3a');sfx('bgrowl');shake(.4);return;}return _oc(it);};}
{const _kMi=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kMi(e,s,i);if(!e||w||!e.mimic)return;for(let k=0;k<3;k++)after(.2*k,()=>dropItem(makeGear(Z.alvl+1,Math.max(2,rollRarity(1.2))),e.x+R(-1,1),e.z+R(-1,1)));dropGold(Math.round(R(80,140)*(1+Z.alvl*.5)),e.x,e.z);};}

/* ===== 20) üst çiplere ek: takla şarjı, kor, kaos ===== */
{const _xh=xhud;xhud=function(dt){_xh(dt);const el=$('#xhud');if(!el||!inDungeon())return;let h='';const max=2+mir('dash');h+=`<span class="xc">⟫ ${'●'.repeat(RCH2)}${'○'.repeat(Math.max(0,max-RCH2))}</span>`;if(Z.storm)h+=`<span class="xc pc">🔥 Fırtına ${Math.ceil(Z.storm)} sn · kor ${Z.cin||0}</span>`;if(Z.legionT)h+=`<span class="xc bs">❄ Lejyon ${Math.ceil(Z.legionT)}</span>`;if(P.chaos)h+=`<span class="xc" style="color:#c080ff">⧖ ${P.chaos.left>0?P.chaos.c.n+' '+P.chaos.left:P.chaos.b.n}</span>`;if(Z.reward)h+=`<span class="xc" style="color:${DOORS[Z.reward].c}">${DOORS[Z.reward].ic} ${DOORS[Z.reward].n}</span>`;if(DDLEFT)h+=`<span class="xc" style="color:#ff6a8a">♥ ×${DDLEFT}</span>`;
 if(el.dataset.h2!==h||!el.querySelector('.x2')){el.dataset.h2=h;el.querySelectorAll('.x2').forEach(n=>n.remove());el.insertAdjacentHTML('beforeend',h.replace(/class="xc/g,'class="x2 xc'));}};}
{const _sy=SYSL;_sy.push(['☾','Gece Aynası','Karanlık ile kalıcı güç, ölüme meydan okuma, emanetler.','xs_mirror'],['✦','Tanrı Çağrısı','Hasar verdikçe dolar; Y / L1+R1 / ✦ butonu.',null],['➶','Kül Mızrağı','V / R3: fırlat, patlar, git topla.',null],['⚑','Takviye','B: yanında olmayan bir yoldaşı 12 sn çağır.',null],['🚪','İki Kapı','Her katın başında ödülünü seç.',null]);}
window.__z={godCall,castSpear,reinforce,EV,doorOffer,charonShop};
