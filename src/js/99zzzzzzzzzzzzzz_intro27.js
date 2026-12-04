/* INTRO27 · Alfa 1.4 · Prolog yerine oyun içi giriş sinematiği
 Hikâye: karakter, Kül Kalesi'nin ortasındaki dipsiz kuyunun söylentisini duyup gemiyle gelen bir yabancı. Rehber Yaren onu limanda karşılar,
 şehre yürütür, meydandan altı binayı renk koduyla tanıtır ("bunu buradan alırsın"), sonunda kuyuyu gösterir. Sonra oyun başlar.
 - Yalnız yeni karakterde (Sv 1, tecrübe 0, çevrimdışı), bir kez (P.intro27). Eski prolog (99k_prolog10) ve açılış yazısı (w4Intro) devre dışı.
 - Her an "Geç ⏭" (ya da Esc) → doğrudan meydana, renk kodlu bina kartıyla.
 - Kamera: updateCamera sonrası odak kaydırma (yönelim aynı). Yürüyüş: oyuncunun kendi tık-yürüme yolu (astar + yürüme animasyonu).
 - Gemi kanalda kalıcı liman süsü olarak kalır: 2 birleşik ağ (ahşap + yelken), ışık eklenmez. */
PERSIST.push('intro27');
const IN27={on:false,st:0,t:0,step:0,ship:null,guide:null,fc:null,cam:null,zoom:1,done:null,cap:null,wait:0,auto:0,path:null,pi:0,gx:0,gz:0,gs:0,legend:false};
const EN27i=typeof LANG12!=='undefined'&&LANG12==='en';const ti27=(a,b)=>EN27i?b:a;
const DOCK27={sx:104,ex:56.5,z:64.6,qx:56.5,qz:62.0,plaza:[23.5,27.2]};
/* renk adları (KB21.col) */
const BCOL27={han:ti27('hardal','mustard'),demir:ti27('pas turuncusu','rust'),simya:ti27('adaçayı yeşili','sage'),muhur:ti27('mor','violet'),carsi:ti27('çivit mavisi','indigo'),talim:ti27('bordo','oxblood')};
const BTXT27={
 han:ti27('Han. İş arıyorsan önce buraya: görev panosu, sezon panosu, sandığın ve yoldaş kiraladığın taverna.','The Inn. Looking for work? Start here: quest board, season board, your stash and the tavern for companions.'),
 demir:ti27('Demirhane. Garrod silahını söker, yükseltir, eritir; efsun masası da onun köşesinde. Ganimetin burada değere döner.','The Smithy. Garrod salvages, upgrades and fuses your gear; the enchanting table is in his corner. Loot turns into worth here.'),
 simya:ti27('Simyahane. İksir dolabın ve küre takası. Wenna\'yla pazarlık etme, kaybedersin.','The Alchemist. Potions and orb trading. Don\'t haggle with Wenna, you\'ll lose.'),
 muhur:ti27('Mühürhane. Rünler, Kül haritası, gece aynası, kodeks. Morwen\'e güvenme ama sözünü dinle.','The Sealhouse. Runes, the Ash atlas, the night mirror, the codex. Don\'t trust Morwen, but listen to her.'),
 carsi:ti27('Çarşı. Kumarbaz, şans çarkı, gardırop ve kale ustası. Paran burada akar.','The Bazaar. Gambler, wheel of fortune, wardrobe and the keep master. Your money flows here.'),
 talim:ti27('Talimhane ve ahır. Kuklaya vurup hasarını ölç, binek al, kardeşlik sancağını kaldır.','Barracks and stable. Test your damage on the dummy, get a mount, raise a clan banner.')};
function hex27(c){return '#'+(c>>>0).toString(16).padStart(6,'0');}
function b27(id){return KB21.find(b=>b.id===id);}
function bc27(id){const b=b27(id);if(!b)return[23,20];return[(b.r[0]+b.r[2])/2+.5,(b.r[1]+b.r[3])/2+.5];}
function door27(id){const b=b27(id);if(!b)return[23,20];const[s,a,c]=b.door,[x0,y0,x1,y1]=b.r,m=(a+c)/2+.5;return s==='s'?[m,y1+1.2]:s==='n'?[m,y0-.2]:s==='e'?[x1+1.2,m]:[x0-.2,m];}
/* ---------- gemi (kalıcı) ---------- */
function ship27(z){if(IN27.ship&&IN27.ship.parent)return IN27.ship;const M=mats21(),g=new THREE.Group();const W=new Bag21(),S=new Bag21();
 W.box(0,.25,0,6.2,.7,2.1,0x3a2a1c);W.box(3.3,.35,0,.9,.5,1.3,0x3a2a1c,0);W.box(-3.2,.55,0,.6,1.0,1.9,0x34261a);W.box(0,.62,0,6.0,.06,1.9,0x6a5038);
 for(const s of[-1,1])W.box(0,.82,s*1.0,6.0,.12,.1,0x2a1e14);W.cyl(.4,2.4,0,.08,3.8,0x2a1e14);W.box(.4,3.6,0,.06,.06,2.4,0x2a1e14);W.box(-2.9,1.25,0,.5,.5,.5,0x5a4430);
 S.add(G21.box,.55,2.4,0,.04,2.2,2.2,0x7a6e5e);S.add(G21.box,-2.0,1.6,0,.04,1.2,1.4,0x6a5a48);
 W.build(M.wood,g);S.build(M.cloth,g);g.position.set(DOCK27.sx,0,DOCK27.z);g.userData.dyn17=1;g.userData.k21=1;z.group.add(g);IN27.ship=g;
 /* rıhtım: iskele tahtası */
 const Q=new Bag21();Q.box(DOCK27.qx,.18,DOCK27.qz+.9,1.0,.08,2.0,0x4a3826);Q.build(M.wood,z.group);return g;}
/* ---------- rehber ---------- */
function guide27(z,x,y){if(IN27.guide&&IN27.guide.root.parent)return IN27.guide;const r=buildRig({rig:'hum',col:0x3e5a5a,skin:0xc8a07a,eye:0x222222,pads:null,cloak:0x2a3a3a,hood:null,wpn:null});
 r.root.position.set(x,0,y);r.root.userData.k21=1;r.root.userData.dyn17=1;z.group.add(r.root);z.anim.push({t:'npc',r});IN27.guide=r;return r;}
function gWalk27(x,y){const r=IN27.guide;if(!r)return;IN27.trail=[[r.root.position.x,r.root.position.z]];IN27.gx=x;IN27.gz=y;const p=r.root.position;try{IN27.path=astar(p.x,p.z,x,y);}catch(_){IN27.path=null;}IN27.pi=0;if(!IN27.path||!IN27.path.length)IN27.path=[{x,z:y}];}
function gTick27(dt){const r=IN27.guide;if(!r)return;const p=r.root.position,L=IN27.path;r.root.position.y=IN27.gy||0;
 if(L&&IN27.pi<L.length&&!(IN27.on&&IN27.step===3&&Math.hypot(P.x-p.x,P.z-p.z)>4)){const w=L[IN27.pi];const dx=w.x-p.x,dz=w.z-p.z,d=Math.hypot(dx,dz);if(d<.25){IN27.pi++;}else{const sp=spd27();const st=Math.min(d,sp*dt);p.x+=dx/d*st;p.z+=dz/d*st;r.w21=sp;const T=IN27.trail;if(T){const l=T[T.length-1];if(!l||Math.hypot(l[0]-p.x,l[1]-p.z)>.25)T.push([p.x,p.z]);}r.yaw.rotation.y=lerpAng21(r.yaw.rotation.y,Math.atan2(dx,dz),Math.min(1,dt*8));}}
 else{r.w21=0;if(IN27.look){r.yaw.rotation.y=lerpAng21(r.yaw.rotation.y,Math.atan2(IN27.look[0]-p.x,IN27.look[1]-p.z),Math.min(1,dt*5));}}}
/* Yaren oyuncunun kendi yürüme hızında yürür; oyuncu onun izini 1,3 birim geriden, aynı hızda izler */
function spd27(){let v=3.2;try{v=mSpeed()*ST.move;}catch(_){}return Math.max(1.8,Math.min(6,v||3.2));}
function trailTgt27(){const T=IN27.trail,g=IN27.guide;if(!T||!T.length||!g)return null;let need=1.3,px=g.root.position.x,pz=g.root.position.z;
 for(let i=T.length-1;i>=0;i--){const d=Math.hypot(T[i][0]-px,T[i][1]-pz);if(d>=need){const k=need/d;return[px+(T[i][0]-px)*k,pz+(T[i][1]-pz)*k];}need-=d;px=T[i][0];pz=T[i][1];}return[T[0][0],T[0][1]];}
{const _cs=clickSteer;clickSteer=function(dt){if(IN27.on&&IN27.step===3&&IN27.trail){const t=trailTgt27();if(!t)return null;const dx=t[0]-P.x,dz=t[1]-P.z,d=Math.hypot(dx,dz);if(d<.12)return null;const k=Math.min(1,d/.5);return[dx/d*k,dz/d*k];}return _cs.apply(this,arguments);};}
function gIdle27(){const L=IN27.path;return!L||IN27.pi>=L.length;}
/* ---------- arayüz ---------- */
function ui27(){let d=document.getElementById('cin27');if(!d){d=document.createElement('div');d.id='cin27';d.innerHTML='<i class="t"></i><i class="b"></i><div class="cap"></div><button class="sk">'+ti27('Geç','Skip')+' ⏭</button>';document.body.appendChild(d);
 d.querySelector('.sk').onclick=e=>{e.stopPropagation();skip27();};d.addEventListener('click',e=>{if(e.target.closest('.cap'))IN27.wait=0;});}return d;}
function cap27(who,txt,col,sec){const d=ui27(),c=d.querySelector('.cap');const chip=col!=null?`<em style="background:${hex27(col)}"></em>`:'';
 c.innerHTML=`<b>${chip}${esc(who)}</b><p>${esc(txt)}</p><small>${ti27('dokun ›','tap ›')}</small>`;c.classList.remove('in');void c.offsetWidth;c.classList.add('in');IN27.wait=sec!=null?sec:Math.min(7,2.2+txt.length*.045);}
function hideHud27(on){document.body.classList.toggle('cin27',!!on);}
/* ---------- akış ---------- */
const NAR27=ti27('Anlatıcı','Narrator'),GD27=ti27('Rehber Yaren','Guide Yaren');
function intro27Start(done){const z=TOWN;if(!z||IN27.on)return false;IN27.on=true;IN27.done=done||null;IN27.step=0;IN27.t=0;IN27.wait=0;P.intro27=1;P.prolog10=1;
 try{closePanel();}catch(_){}try{DLG.q.length=0;}catch(_){}
 if(Z!==TOWN)try{switchZone(TOWN,{x:DOCK27.qx,z:DOCK27.qz});}catch(_){}
 ship27(z);IN27.ship.position.x=DOCK27.sx;guide27(z,DOCK27.sx-1.3,DOCK27.z+.2);IN27.gy=.66;IN27.path=null;
 P.x=DOCK27.sx+1;P.z=DOCK27.z;P.face=-Math.PI/2;CLK.kind=null;IN27.fc={x:DOCK27.sx-1,z:DOCK27.z-2.2};IN27.zoom=cam.zoomT||1;cam.zoomT=1.3;
 hideHud27(true);ui27();const f=fadeEl21();f.className='on';f.style.transition='';f.style.opacity='1';setTimeout(()=>{f.style.transition='opacity 1.6s';f.style.opacity='0';setTimeout(()=>{f.className='';f.style.transition='';},1700);},60);
 try{sfx('bell');}catch(_){}return true;}
/* adımlar: her biri ilk karede kurulur (s.go), bitince sıradakine geçilir */
const STEPS27=[
 {go(){cap27(NAR27,ti27('Kül Denizi\'nin öbür yakasında bir söylenti dolaşıyor: Kül Kalesi\'nin ortasında dibi olmayan bir kuyu açılmış.','Across the Ash Sea a rumour spreads: a bottomless well has opened in the heart of the Ash Keep.'),null,6);},
  tick(dt,k){IN27.ship.position.x=lerp(DOCK27.sx,DOCK27.ex,1-(1-k)*(1-k));IN27.fc={x:IN27.ship.position.x-1,z:DOCK27.z-2.2};const g=IN27.guide;if(g){g.root.position.x=IN27.ship.position.x-1.3;g.root.position.z=DOCK27.z+.2;g.yaw.rotation.y=-Math.PI/2;}IN27.ship.rotation.z=Math.sin(IN27.t*1.3)*.025;IN27.ship.position.y=Math.sin(IN27.t*1.7)*.05;},dur:10},
 {go(){cap27(NAR27,ti27('Sen de duydun. Ve geldin.','You heard it too. And you came.'),null,2.8);},tick(){},dur:2.8},
 {go(){cap27(GD27,ti27('Hoş geldin, yabancı. Ben Yaren; kuyuyu görmeye gelenleri karşılarım. Gelen çok, dönen az. Benimle yürü, şehri göstereyim.','Welcome, stranger. I\'m Yaren; I meet those who come to see the well. Many come, few return. Walk with me, I\'ll show you the town.'),0x3e5a5a);
  IN27.gy=0;const r=IN27.guide;r.root.position.set(DOCK27.qx-.6,0,DOCK27.qz+.2);IN27.look=[P.x,P.z];},tick(){},dur:0},
 {go(){/* iskeleden in, meydana yürü */P.x=DOCK27.qx;P.z=DOCK27.qz+.4;const[px,pz]=DOCK27.plaza;gWalk27(px-.9,pz-.3);IN27.look=null;cam.zoomT=1.05;
   cap27(GD27,ti27('Burası eskiden maden kasabasıydı. Kuyu açılınca her şey onun çevresine dizildi: altı bina, altı iş.','This used to be a mining town. When the well opened, everything gathered around it: six buildings, six trades.'),0x3e5a5a,6);},
  tick(dt){const r=IN27.guide;if(!r)return;const p=r.root.position;IN27.fc={x:(P.x+p.x)/2,z:(P.z+p.z)/2};},
  done(){return gIdle27()&&IN27.wait<=0;},dur:45},
 ...['han','demir','simya','muhur','carsi','talim'].map(id=>({go(){const b=b27(id);if(!b){IN27.skipStep=1;return;}{const[px,pz]=DOCK27.plaza;if(Math.hypot(P.x-px,P.z-pz)>3){P.x=px;P.z=pz;}const g=IN27.guide;if(g&&Math.hypot(g.root.position.x-px,g.root.position.z-pz)>3){g.root.position.set(px-.9,0,pz-.3);IN27.path=null;}}const[cx,cz]=bc27(id),[dx,dz]=door27(id);IN27.fc={x:cx*.5+dx*.5,z:cz*.5+dz*.5+2.2};cam.zoomT=1.5;IN27.look=[dx,dz];CLK.kind=null;
   try{ringFx(dx,dz,b.col,.4,2.6,1.6);flashFx(dx,1.2,dz,b.col,2.5,.8);}catch(_){}
   cap27(`${b.ic} ${EN27i?b.en:b.n} · ${BCOL27[id]}`,BTXT27[id],b.col);},tick(dt){IN27.pt=(IN27.pt||0)+dt;if(IN27.pt>1.1){IN27.pt=0;const[dx,dz]=door27(id),b=b27(id);try{ringFx(dx,dz,b.col,.4,2.2,1.0);}catch(_){}}},dur:0})),
 {go(){IN27.fc={x:K21.cx,z:K21.cz+1.5};cam.zoomT=1.15;IN27.look=[K21.cx,K21.cz];cap27(GD27,ti27('Ve kuyu. Kafes seni aşağı indirir; ne kadar derine inersen o kadar az kişi geri gelir. Hazır olunca kafese bin.','And the well. The cage takes you down; the deeper you go, the fewer come back. Step into the cage when you\'re ready.'),0x3e5a5a);
   try{ringFx(K21.cx,K21.cz,0xff7a30,.6,3.4,1.4);}catch(_){}},tick(){},dur:0},
 {go(){IN27.fc=null;legend27();},tick(){},done(){return!IN27.legend;},dur:600}];
function step27(dt){const S=STEPS27[IN27.step];if(!S){end27();return;}
 if(IN27.t===0){IN27.skipStep=0;try{S.go();}catch(e){console.warn('intro27',e);}if(IN27.skipStep){IN27.step++;return;}}
 IN27.t+=dt;IN27.wait-=dt;const k=S.dur?Math.min(1,IN27.t/S.dur):1;try{S.tick&&S.tick(dt,k);}catch(_){}
 const fin=S.done?S.done():(S.dur?IN27.t>=S.dur:IN27.wait<=0);if(fin||(S.dur&&IN27.t>=S.dur&&S.done)){IN27.step++;IN27.t=0;}}
/* renk kodlu bina kartı (sonda ve "Geç" ile) */
function legend27(){IN27.legend=true;const d=ui27();d.querySelector('.cap').classList.remove('in');
 const rows=KB21.map(b=>`<li><em style="background:${hex27(b.col)}"></em><b>${b.ic} ${esc(EN27i?b.en:b.n)}</b><span>${esc(EN27i?b.suben:b.sub)}</span></li>`).join('');
 const o=document.createElement('div');o.className='lg27';o.innerHTML=`<small>${ti27('KÜL KALESİ · NEYİ NEREDEN ALIRSIN','ASH KEEP · WHERE TO GET WHAT')}</small><ul>${rows}<li><em style="background:#ff7a30"></em><b>⛓ ${ti27('Kül Kuyusu','Ash Well')}</b><span>${ti27('Meydanın ortası · kafesle mahzene in','Center of the square · take the cage down')}</span></li></ul><p>${ti27('Binaların tente, kapı ve sancak rengi bu renklerdir. İçeri gir, ustalar seni karşılar.','Each building\'s awning, door and banner carry these colours. Step in; the keepers will greet you.')}</p><button class="btn pri">${ti27('Başla','Begin')}</button>`;
 d.appendChild(o);const fin=()=>{o.remove();IN27.legend=false;};o.querySelector('button').onclick=e=>{e.stopPropagation();fin();};}
function end27(){if(!IN27.on)return;IN27.on=false;IN27.fc=null;cam.zoomT=IN27.zoom||1;CLK.kind=null;hideHud27(false);const d=document.getElementById('cin27');if(d)d.remove();
 /* rehber Han'a çekilir ve kaybolur */
 const r=IN27.guide;if(r){gWalk27(23.5,12.2);IN27.leave=8;}
 P.prolog10=1;P.intro27=1;try{save();}catch(_){}try{banner(ti27('Kül Kalesi','Ash Keep'),ti27('Kuyu seni bekliyor','The well awaits'));}catch(_){}
 const cb=IN27.done;IN27.done=null;if(cb)try{cb();}catch(_){}}
function skip27(){if(!IN27.on)return;if(IN27.legend){const b=document.querySelector('.lg27 button');if(b){b.click();return;}}const z=TOWN;try{IN27.ship.position.x=DOCK27.ex;IN27.ship.rotation.z=0;IN27.ship.position.y=0;}catch(_){}IN27.trail=null;const[px,pz]=DOCK27.plaza;P.x=px;P.z=pz;CLK.kind=null;
 const r=IN27.guide;if(r){r.root.position.set(px-1.1,0,pz-.3);IN27.gy=0;IN27.path=null;}IN27.step=STEPS27.length-1;IN27.t=0;
 const c=document.querySelector('#cin27 .cap');if(c)c.classList.remove('in');}
/* ---------- kancalar ---------- */
XTICK.push(dt=>{if(IN27.leave>0&&IN27.guide){IN27.leave-=dt;gTick27(dt);if(IN27.leave<=0||gIdle27()){const r=IN27.guide;try{r.root.parent&&r.root.parent.remove(r.root);const z=TOWN;const i=z.anim.findIndex(a=>a.r===r);if(i>=0)z.anim.splice(i,1);}catch(_){}IN27.guide=null;IN27.leave=0;}}
 if(!IN27.on)return;if(Z!==TOWN){end27();return;}step27(Math.min(dt,.1));gTick27(Math.min(dt,.1));if(IN27.step<3){P.x=IN27.ship.position.x+1.4;P.z=DOCK27.z;P.face=-Math.PI/2;CLK.kind=null;}});
/* oyuncu gemideyken güverteye çıkar */
{const _rn=render;render=function(){if(IN27.on&&IN27.step<3&&P.rig)P.rig.root.position.y=.66;else if(IN27.on&&IN27.step===3&&P.rig&&P.rig.root.position.y>0)P.rig.root.position.y=0;return _rn.apply(this,arguments);};}
/* kamera odağı: oyuncu yerine sahne odağı (yönelim değişmez) */
{const _uc=updateCamera;updateCamera=function(dt,snap){const r=_uc.apply(this,arguments);if(IN27.on||IN27.cam){const f=IN27.fc||{x:P.x,z:P.z};if(!IN27.cam)IN27.cam={x:f.x,z:f.z};const k=1-Math.exp(-(dt||.016)*2.2);IN27.cam.x=lerp(IN27.cam.x,f.x,k);IN27.cam.z=lerp(IN27.cam.z,f.z,k);
  const ox=IN27.cam.x-cam.x,oz=IN27.cam.z-cam.z;camera.position.x+=ox;camera.position.z+=oz;if(!IN27.on&&Math.hypot(ox,oz)<.05)IN27.cam=null;}return r;};}
/* sinematikte dövüş/takla yok, Esc geçer */
{const _us=useSkill;useSkill=function(){if(IN27.on)return false;return _us.apply(this,arguments);};}
{const _dr=doRoll;doRoll=function(){if(IN27.on)return;return _dr.apply(this,arguments);};}
addEventListener('keydown',e=>{if(IN27.on&&e.code==='Escape'){e.stopPropagation();if(IN27.legend){const b=document.querySelector('.lg27 button');b&&b.click();}else skip27();}},true);
/* prolog kapalı: başlatıcı artık girişi açar */
proStart10=function(){if(!P)return;P.prolog10=1;if(!P.intro27&&MODE==='play'&&!(typeof NET!=='undefined'&&NET.on))intro27Start();};
/* açılış yazısı yerine giriş: yeni karakter */
{const _wi=w4Intro;w4Intro=function(done){if(P&&!P.intro27&&P.lvl<=1&&!(P.xp>0)&&!(typeof NET!=='undefined'&&NET.on)){P.prolog10=1;setTimeout(()=>{if(!intro27Start(done)&&done)done();},120);return;}return _wi.apply(this,arguments);};}
/* yeni karakterde eski "Uyandın demek…" konuşması girişle çelişir: ilk say() çağrısı yutulur */
{const _sy=say;say=function(name,lines){if(IN27.eatSay&&name==='Demirci Ozan'){IN27.eatSay=0;return;}return _sy.apply(this,arguments);};}
{const _sg=startGame;startGame=function(p,fresh){if(fresh)IN27.eatSay=1;return _sg.apply(this,arguments);};}
{const st=document.createElement('style');st.textContent=`
body.cin27>*:not(#wrap):not(canvas):not(#cin27):not(#labels):not(#k21fade):not(script):not(style):not(#rcO),body.cin27 #wrap>*:not(canvas):not(#labels):not(#k21fade){visibility:hidden!important}
#cin27{position:fixed;inset:0;z-index:55;pointer-events:none}#cin27>i{position:absolute;left:0;right:0;height:9vh;background:#000;transition:height .8s}#cin27>.t{top:0}#cin27>.b{bottom:0}
#cin27 .sk{position:absolute;width:auto;height:auto;min-width:0;right:14px;top:calc(9vh + 10px);pointer-events:auto;background:#0009;color:#d8c8a8;border:1px solid #6a5a44;border-radius:6px;padding:6px 12px;font:13px inherit;cursor:pointer}
#cin27 .cap{position:absolute;left:50%;bottom:calc(9vh + 18px);transform:translateX(-50%);width:min(92vw,620px);pointer-events:auto;cursor:pointer;background:linear-gradient(#1e1812ee,#140f0bee);border:1px solid #6a5434;border-radius:10px;padding:12px 16px;color:#e8dcc4;opacity:0;transition:opacity .4s}
#cin27 .cap.in{opacity:1}#cin27 .cap b{display:flex;align-items:center;gap:8px;color:#e0b878;font-size:14px;letter-spacing:.04em}#cin27 .cap em,.lg27 em{display:inline-block;width:14px;height:14px;border-radius:3px;border:1px solid #0008;box-shadow:0 0 0 1px #d8c09055;flex:none}
#cin27 .cap p{margin:6px 0 2px;font-size:15px;line-height:1.45;font-style:italic}#cin27 .cap small{float:right;color:#8a7a62;font-size:10px}
.lg27{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,460px);max-height:calc(100vh - 18vh - 16px);overflow-y:auto;-webkit-overflow-scrolling:touch;pointer-events:auto;background:linear-gradient(#241c14f4,#16110cf4);border:1px solid #8a6a3a;border-radius:12px;padding:14px 16px;color:#e8dcc4;box-shadow:0 10px 40px #000c;animation:g27in .4s ease-out}
.lg27>small{color:#c9a86a;font-size:11px;letter-spacing:.08em}.lg27 ul{list-style:none;margin:10px 0;padding:0;display:flex;flex-direction:column;gap:7px}.lg27 li{display:grid;grid-template-columns:18px 1fr;column-gap:8px;align-items:center}
.lg27 li b{font-size:14px}.lg27 li span{grid-column:2;font-size:12px;color:#b8aa92}.lg27 p{font-size:12px;color:#a89a82;margin:4px 0 10px}.lg27 button{width:100%;position:sticky;bottom:0}
@media (max-height:600px){.lg27{width:min(94vw,720px);padding:10px 14px}.lg27 ul{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;margin:6px 0}.lg27 li b{font-size:13px}.lg27 li span{font-size:11px}.lg27 p{margin:2px 0 6px}}`;document.head.appendChild(st);}
