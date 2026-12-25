/* INTRO27 · Alfa 1.4 → yönetmen kurgusu · oyun içi giriş sinematiği
 Hikâye: karakter, Kül Kalesi'nin ortasındaki dipsiz kuyunun söylentisini duyup gemiyle gelen bir yabancı. Rehber Thyra onu limanda karşılar,
 şehre yürütür, meydandaki altı binayı renk koduyla tanıtır, sonunda kuyuyu gösterir. Sonra oyun başlar.
 - Yalnız yeni karakterde (Sv 1, tecrübe 0, çevrimdışı), bir kez (P.intro27). Eski prolog (99k_prolog10) ve açılış yazısı (w4Intro) devre dışı.
 - Her an "Geç »" (ya da Esc) → kuyunun başı, renk kodlu bina kartı.
 - Kurgu: çekimler (BEATS27). Her çekim kamerayı serbest kurar (yörünge: azimut/yükseklik/uzaklık + odak uzaklığı): açık deniz, kanal ekseninden takip,
   vinç, teleobjektif kahraman çekimi, karşı çekimler, yandan yürüyüş takibi, bina kapısına dolly, kuyuya tepeden bakış. Kasaba sıkışık olduğundan kamera
   ≥ ~22° yüksekte kalır; her kesmede (kare başına değil) 3 ışınla görüş engeli denetlenir, takip çekimlerinde 0,35 sn'de bir tek ışın. Oyun kamerası
   updateCamera'nın en son sarmalayıcısında ezilir; bitişte siyah geçişle anında geri gelir (etiketler ilk karede doğru yerde).
 - Seslendirilen 6 replik: liman (2), yürüyüş, Han, Demirhane, Çarşı; kuyudaki cevap ve kapanış aynı kayıtların kesitleri. Diğer üç bina tabela kesmesiyle geçer.
 - Ses: Thyra'nın repliklerini ElevenLabs ile seslendirdik (x/41_thyra.js: TVO41 mp3, TVW41 kelime zamanları). Altyazı kelime kelime sesin saatine bağlı açılır.
   Ses yoksa (ses kapalı, İngilizce, yüklenemedi) aynı zamanlama oyun saatiyle akar. Anlatıcı ve yabancı seslendirilmez (yazı).
 - Kare maliyeti: yalnız kamera matematiği + değişen kelimede bir sınıf yazımı; ışık/nesne eklenmez. Gemi kanalda kalıcı süs (2 birleşik ağ). */
PERSIST.push('intro27');
const IN27={on:false,b:0,bt:0,bgo:0,ship:null,guide:null,zoom:1,done:null,legend:false,path:null,pi:0,gx:0,gz:0,trail:null,look:null,gy:0,leave:0,
 onShip:false,follow:false,sail:0,shot:null,st:0,sd:1,dt:.016,line:null,src:null,vo:{},eatSay:0,tp:null,tl:null};
const EN27i=typeof LANG12!=='undefined'&&LANG12==='en';const ti27=(a,b)=>EN27i?b:a;
const DOCK27={sx:132,ex:74.5,z:84.6,qx:74.5,qz:81.8,plaza:[30,34.5]};
/* renk adları (KB21.col) */
const BCOL27={han:ti27('hardal','mustard'),demir:ti27('pas turuncusu','rust'),simya:ti27('adaçayı yeşili','sage'),muhur:ti27('mor','violet'),carsi:ti27('çivit mavisi','indigo'),talim:ti27('bordo','oxblood')};
const BTXT27={
 han:ti27('Han. İş arıyorsan önce buraya: görev panosu, sezon panosu, sandığın ve yoldaş kiraladığın taverna.','The Inn. Looking for work? Start here: quest board, season board, your stash and the tavern for companions.'),
 demir:ti27('Demirhane. Garrod silahını söker, yükseltir, eritir; efsun masası da onun köşesinde. Ganimetin burada değere döner.','The Smithy. Garrod salvages, upgrades and fuses your gear; the enchanting table is in his corner. Loot turns into worth here.'),
 simya:ti27('Simyahane. İksirlerin ve kürelerin evi. Wenna her şişeyi kendi eliyle doldurur… onunla pazarlık etme, kaybedersin.','The Alchemist. House of potions and orbs. Wenna fills every flask by her own hand… don\'t haggle with her, you\'ll lose.'),
 muhur:ti27('Mühürhane. Rünlerin, Kül haritasının ve gece aynasının yeri. Morwen\'e güvenme… ama sözünü dinle.','The Sealhouse. Home of runes, the Ash atlas and the night mirror. Don\'t trust Morwen… but listen to her.'),
 carsi:ti27('Çarşı. Kumarbaz, şans çarkı, gardırop ve kale ustası. Paran burada akar.','The Bazaar. Gambler, wheel of fortune, wardrobe and the keep master. Your money flows here.'),
 talim:ti27('Talimhane ve ahır. Kuklaya vurup gücünü ölç, kendine bir binek seç. Kardeşliğinin sancağı da burada kalkar.','Barracks and stable. Strike the dummy to measure your strength, pick yourself a mount. Your brotherhood\'s banner is raised here too.')};
function hex27(c){return '#'+(c>>>0).toString(16).padStart(6,'0');}
function b27(id){return KB21.find(b=>b.id===id);}
function bc27(id){const b=b27(id);if(!b)return[30,26];return[(b.r[0]+b.r[2])/2+.5,(b.r[1]+b.r[3])/2+.5];}
function door27(id){const b=b27(id);if(!b)return[30,26];const K=typeof cor21==='function'?cor21(b):null;if(K)return[K.mx+K.nx*1.2,K.mz+K.nz*1.2];const[s,a,c]=b.door,[x0,y0,x1,y1]=b.r,m=(a+c)/2+.5;return s==='s'?[m,y1+1.2]:s==='n'?[m,y0-.2]:s==='e'?[x1+1.2,m]:[x0-.2,m];}
/* ---------- gemi (kalıcı) ---------- */
function ship27(z){if(IN27.ship&&IN27.ship.parent)return IN27.ship;const M=mats21(),g=new THREE.Group();const W=new Bag21(),S=new Bag21();
 W.box(0,.25,0,6.2,.7,2.1,0x3a2a1c);W.box(3.3,.35,0,.9,.5,1.3,0x3a2a1c,0);W.box(-3.2,.55,0,.6,1.0,1.9,0x34261a);W.box(0,.62,0,6.0,.06,1.9,0x6a5038);
 for(const s of[-1,1])W.box(0,.82,s*1.0,6.0,.12,.1,0x2a1e14);W.cyl(.4,2.4,0,.08,3.8,0x2a1e14);W.box(.4,3.6,0,.06,.06,2.4,0x2a1e14);W.box(-2.9,1.25,0,.5,.5,.5,0x5a4430);
 S.add(G21.box,.55,2.4,0,.04,2.2,2.2,0x7a6e5e);S.add(G21.box,-2.0,1.6,0,.04,1.2,1.4,0x6a5a48);
 W.build(M.wood,g);const n0=g.children.length;S.build(M.cloth,g);IN27.sailM=g.children.slice(n0);g.position.set(DOCK27.sx,0,DOCK27.z);g.userData.dyn17=1;g.userData.k21=1;z.group.add(g);IN27.ship=g;
 /* rıhtım: iskele tahtası */
 const Q=new Bag21();Q.box(DOCK27.qx,.18,DOCK27.qz+.9,1.0,.08,2.0,0x4a3826);Q.build(M.wood,z.group);return g;}
/* ---------- rehber ---------- */
/* Thyra'nın görünümü: liman rehberi bir kadın. Genel 'hum' iskeletinin üstüne giydirme (yalnız sinematikte var; ~40 küçük parça, ışık yok):
 kızıl-kahve saç + sırtta örgü, kakül, kulakta pirinç küpe; ince yüz çizgisi (burun, dudak); yüksek yakalı açık önlü yağmurluk (arka etek + iki ön kanat),
 deri korse ve bağcık, krem gömlek yakası; hardal-pas atkı; uzun etek; yüksek çizme; sol elinde pirinç fener (sıcak cam, ışık değil), sağ kalçada çanta ve göğüs kayışı. */
const TG27={};
function look27(r){const C=(c,o)=>{const m=mkMat(c,o);r.mats.push(m);return m;},B=c=>new THREE.MeshBasicMaterial({color:c});
 if(!TG27.skirt){TG27.skirt=new THREE.CylinderGeometry(.21,.34,1,14,1,true);TG27.coat=new THREE.CylinderGeometry(.23,.38,1,14,1,true,Math.PI*.14,Math.PI*1.72);}
 const coat=C(0x1b2a30),coatD=C(0x121c20),leather=C(0x3a2418),shirt=C(0xd8ccb0),shawl=C(0x7a3a20),hair=C(0x3a1810),skin=r.mats[1]||C(0xc8a07a),lip=C(0x8e4c44),
  brass=C(0xb08a40,{m:.8,r:.35}),bag=C(0x5a3a22),boot=C(0x1e1510),skirtM=C(0x2e2224,{ds:1}),coatS=C(0x1b2a30,{ds:1});
 const ch=r.chest,hd=r.head,hp=r.hips;
 ch.scale.x=.9;ch.scale.z=.92;
 /* baş: saç, kakül, yan tutamlar, örgü, küpe, burun, dudak */
 mesh(RG.sph,hair,hd,0,.045,-.03,.19,.19,.2);mesh(RG.box,hair,hd,0,.14,.11,.24,.07,.1).rotation.x=.35;
 [-1,1].forEach(sd=>{mesh(RG.box,hair,hd,sd*.155,-.06,.0,.05,.2,.12);mesh(RG.sph,brass,hd,sd*.175,-.08,.04,.022);});
 mesh(RG.box,skin,hd,0,-.025,.175,.04,.06,.05);mesh(RG.box,lip,hd,0,-.1,.165,.07,.022,.03);
 [[.62,-.2,.075],[.5,-.22,.07],[.38,-.22,.065],[.27,-.21,.06],[.17,-.2,.05]].forEach(([y,z,q])=>mesh(RG.sph,hair,ch,0,y,z,q,q*1.15,q));
 mesh(RG.box,shawl,ch,0,.11,-.2,.07,.05,.03);/* örgü ucu kurdele */
 /* boyun, gömlek yakası, atkı */
 mesh(RG.cyl,skin,ch,0,.66,0,.065,.12,.065);mesh(RG.box,shirt,ch,0,.6,.1,.2,.08,.08);
 mesh(RG.cyl,shawl,ch,0,.63,0,.16,.08,.14);const tl=mesh(RG.box,shawl,ch,-.1,.42,.16,.08,.3,.03);tl.rotation.z=.12;
 /* korse, bağcık, büst */
 mesh(RG.box,leather,ch,0,.24,.135,.34,.36,.05);mesh(RG.box,shirt,ch,0,.26,.163,.018,.3,.012);
 [-1,1].forEach(sd=>mesh(RG.sph,leather,ch,sd*.075,.4,.11,.085,.075,.07));
 /* yağmurluk: yüksek yaka, omuzlar, arka etek ve ön kanatlar */
 [-1,1].forEach(sd=>{const c=mesh(RG.box,coat,ch,sd*.12,.66,-.02,.06,.16,.2);c.rotation.z=sd*.25;mesh(RG.sph,coat,ch,sd*.3,.54,0,.12,.08,.12);
  const f=mesh(RG.box,coat,ch,sd*.16,.3,.15,.1,.56,.03);f.rotation.z=-sd*.05;});
 const ct=mesh(TG27.coat,coatS,hp,0,-.3,-.01,1,.78,1);ct.rotation.y=0;
 /* kollar: yağmurluk kolu ve manşet */
 [r.armL,r.armR].forEach(a=>{if(!a)return;mesh(RG.box,coat,a,0,-.42,0,.12,.32,.12);mesh(RG.box,coatD,a,0,-.56,0,.135,.06,.135);});
 /* etek ve çizme */
 mesh(TG27.skirt,skirtM,hp,0,-.3,0,1,.62,1);
 [r.legL,r.legR].forEach(l=>{if(!l)return;mesh(RG.box,boot,l,0,-.44,0,.15,.34,.15);mesh(RG.box,boot,l,0,-.6,.04,.15,.07,.24);});
 /* bel kemeri, çanta ve göğüs kayışı */
 mesh(RG.box,leather,hp,0,.04,0,.44,.07,.3);const sb=mesh(RG.box,bag,hp,.24,-.12,.06,.09,.16,.18);sb.rotation.y=.2;mesh(RG.box,brass,hp,.29,-.08,.12,.02,.03,.03);
 const st=mesh(RG.box,leather,ch,0,.3,.165,.04,.78,.012);st.rotation.z=.72;
 /* fener: sol elde, sıcak cam (ışık eklenmez) */
 const ln=new THREE.Group();ln.position.set(-.08,-.03,.04);r.handL.add(ln);mesh(RG.cyl,brass,ln,0,-.02,0,.012,.08,.012);
 mesh(RG.box,brass,ln,0,-.12,0,.1,.025,.1);mesh(RG.box,B(0xffc068),ln,0,-.2,0,.075,.13,.075);mesh(RG.box,brass,ln,0,-.28,0,.11,.03,.11);
 mesh(RG.cone,brass,ln,0,-.085,0,.07,.06,.07);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>mesh(RG.box,brass,ln,a*.042,-.2,b*.042,.012,.14,.012));
 r.body.scale.multiplyScalar(.97);return r;}
function guide27(z,x,y){if(IN27.guide&&IN27.guide.root.parent)return IN27.guide;const r=look27(buildRig({rig:'hum',col:0x1b2a30,skin:0xc8a07a,eye:0x1a1210,pads:null,cloak:null,hood:null,wpn:null,boots:0x1e1510}));
 r.root.position.set(x,0,y);r.root.userData.k21=1;r.root.userData.dyn17=1;z.group.add(r.root);z.anim.push({t:'npc',r});IN27.guide=r;return r;}
function gWalk27(x,y){const r=IN27.guide;if(!r)return;IN27.trail=[[r.root.position.x,r.root.position.z]];IN27.gx=x;IN27.gz=y;const p=r.root.position;try{IN27.path=astar(p.x,p.z,x,y);}catch(_){IN27.path=null;}IN27.pi=0;if(!IN27.path||!IN27.path.length)IN27.path=[{x,z:y}];}
function gTick27(dt){const r=IN27.guide;if(!r)return;const p=r.root.position,L=IN27.path;r.root.position.y=IN27.gy||0;
 if(L&&IN27.pi<L.length&&!(IN27.on&&IN27.follow&&Math.hypot(P.x-p.x,P.z-p.z)>4)){const w=L[IN27.pi];const dx=w.x-p.x,dz=w.z-p.z,d=Math.hypot(dx,dz);if(d<.25){IN27.pi++;}else{const sp=spd27();const st=Math.min(d,sp*dt);p.x+=dx/d*st;p.z+=dz/d*st;r.w21=sp;const T=IN27.trail;if(T){const l=T[T.length-1];if(!l||Math.hypot(l[0]-p.x,l[1]-p.z)>.25)T.push([p.x,p.z]);}r.yaw.rotation.y=lerpAng21(r.yaw.rotation.y,Math.atan2(dx,dz),Math.min(1,dt*8));}}
 else{r.w21=0;if(IN27.look){r.yaw.rotation.y=lerpAng21(r.yaw.rotation.y,Math.atan2(IN27.look[0]-p.x,IN27.look[1]-p.z),Math.min(1,dt*5));}}}
/* Thyra oyuncunun kendi yürüme hızında yürür; oyuncu onun izini 1,3 birim geriden, aynı hızda izler */
function spd27(){let v=3.2;try{v=mSpeed()*ST.move;}catch(_){}return Math.max(1.8,Math.min(6,v||3.2));}
function trailTgt27(){const T=IN27.trail,g=IN27.guide;if(!T||!T.length||!g)return null;let need=1.3,px=g.root.position.x,pz=g.root.position.z;
 for(let i=T.length-1;i>=0;i--){const d=Math.hypot(T[i][0]-px,T[i][1]-pz);if(d>=need){const k=need/d;return[px+(T[i][0]-px)*k,pz+(T[i][1]-pz)*k];}need-=d;px=T[i][0];pz=T[i][1];}return[T[0][0],T[0][1]];}
{const _cs=clickSteer;clickSteer=function(dt){if(IN27.on&&IN27.follow&&IN27.trail){const t=trailTgt27();if(!t)return null;const dx=t[0]-P.x,dz=t[1]-P.z,d=Math.hypot(dx,dz);if(d<.12)return null;const k=Math.min(1,d/.5);return[dx/d*k,dz/d*k];}return _cs.apply(this,arguments);};}
function gIdle27(){const L=IN27.path;return!L||IN27.pi>=L.length;}
/* açık deniz: kasaba 80 birim genişlikte, kanal x 45–75; doğudaki düz zemin yerine sinematik boyunca tek karanlık su düzlemi (1 çizim, ışık yok; bitişte silinir) */
function sea27(on){const z=TOWN;if(on){if(IN27.sea||!z)return;const m=new THREE.Mesh(new THREE.PlaneGeometry(160,140),new THREE.MeshLambertMaterial({color:0x0a1d22}));
  m.rotation.x=-Math.PI/2;m.position.set(104.4+80,-.01,78);m.userData.k21=1;m.userData.dyn17=1;z.group.add(m);IN27.sea=m;}
 else if(IN27.sea){const m=IN27.sea;IN27.sea=null;try{m.parent&&m.parent.remove(m);m.geometry.dispose();m.material.dispose();}catch(_){}}}
/* görüş mesafesi: serbest kamera bütün kasabayı görür (çizim 190→850); sinematikte uzak düzlem 36 birim, sis 16–34 ile kesik görünmez */
function clip27(on){try{if(on){if(IN27.clip)return;const f=scene.fog;IN27.clip={far:camera.far,fn:f&&f.near,ff:f&&f.far};camera.far=36;camera.updateProjectionMatrix();}
 else if(IN27.clip){const c=IN27.clip;IN27.clip=null;camera.far=c.far;camera.updateProjectionMatrix();if(scene.fog&&c.fn!=null){scene.fog.near=c.fn;scene.fog.far=c.ff;}}}catch(_){}}
function furl27(){if(IN27.sailM)for(const m of IN27.sailM)m.visible=false;}
/* ---------- seslendirme (Thyra) ---------- */
function voLoad27(){if(!AU.ctx||typeof TVO41==='undefined'||typeof sndBytes10!=='function')return;
 for(const k in TVO41){if(IN27.vo[k]!=null)continue;IN27.vo[k]=0;
  sndBytes10(TVO41[k]).then(ab=>new Promise((res,rej)=>{try{const p=AU.ctx.decodeAudioData(ab,res,rej);if(p&&p.catch)p.catch(rej);}catch(e){rej(e);}})).then(b=>{IN27.vo[k]=b;}).catch(()=>{IN27.vo[k]=0;});}}
function voOk27(){return !EN27i&&!!SET.sound&&!!AU.ctx&&AU.ctx.state==='running';}
function duck27(on){try{if(typeof BGMG!=='undefined'&&BGMG&&AU.ctx){if(on)BGMG.gain.setTargetAtTime(SET.sound?.1:0,AU.ctx.currentTime,.6);else setBgmVol();}}catch(_){}}
/* ---------- arayüz ---------- */
function ui27(){let d=document.getElementById('cin27');if(!d){d=document.createElement('div');d.id='cin27';
  d.innerHTML='<div class="vg"></div><i class="t"></i><i class="b"></i><div class="ttl"></div><div class="pl"></div><div class="cap"></div><button class="sk">'+ti27('Geç','Skip')+' »</button>';document.body.appendChild(d);
  d.querySelector('.sk').onclick=e=>{e.stopPropagation();skip27();};d.addEventListener('click',e=>{if(e.target.closest('.cap'))lineSkip27();});requestAnimationFrame(()=>d.classList.add('on'));}return d;}
function hideHud27(on){document.body.classList.toggle('cin27',!!on);}
/* replik: {who,col,tr,en} yazı ya da {vo,a,b} ses kesiti. Kelimeler zamanında açılır; ses varsa saat sesin saati */
function say27(L){stopLine27();const d=ui27(),c=d.querySelector('.cap');const vo=L.vo&&typeof TVW41!=='undefined'&&TVW41[L.vo];let words=null,dur=0,ctx=0;
 if(vo&&!EN27i){const a=L.a||0,b=L.b||99;words=vo.filter(w=>w[1]>=a-.05&&w[1]<b).map(w=>[w[0],w[1]-a]);const buf=voOk27()&&IN27.vo[L.vo];
  if(buf&&buf.duration){dur=Math.min(b,buf.duration)-a;try{const s=AU.ctx.createBufferSource(),g=AU.ctx.createGain();s.buffer=buf;g.gain.value=1;s.connect(g);g.connect(AU.m);s.start(0,a,dur);IN27.src=s;IN27.lt0=AU.ctx.currentTime;ctx=1;}catch(_){ctx=0;}}
  if(!ctx){const w=words[words.length-1];dur=w?w[1]+.25+w[0].length*.06:1;}}
 else{const txt=EN27i?(L.en||L.tr):L.tr;words=[];let t=0;for(const w of txt.split(/\s+/)){if(!w)continue;words.push([w,t]);t+=.12+w.length*.05+(/[.…!?]["”]?$/.test(w)?.42:/[,;:—]$/.test(w)?.16:0);}dur=t+.2;}
 const chip=L.col!=null?`<em style="background:${hex27(L.col)}"></em>`:'';
 c.className='cap'+(L.who?'':' nar');c.innerHTML=(L.who?`<b>${chip}${esc(L.who)}</b>`:'')+'<p>'+words.map(w=>'<span>'+esc(w[0])+'</span>').join(' ')+'</p>';
 void c.offsetWidth;c.classList.add('in');
 IN27.line={words,dur,t:0,wi:0,ctx,hold:L.hold!=null?L.hold:.8,sp:c.querySelectorAll('p span'),fin:false};}
function lineTick27(dt){const L=IN27.line;if(!L||L.fin)return;L.g=(L.g||0)+dt;
 /* saat: ses varsa sesin saati (altyazı sesle kilitli); oyun saatinden en çok 0,25 sn ileri / 0,5 sn geri sapabilir (askıya alınan ya da hızlı koşan ses bağlamına karşı) */
 L.t=L.ctx&&AU.ctx?Math.max(L.g-.5,Math.min(L.g+.25,AU.ctx.currentTime-IN27.lt0)):L.g;
 while(L.wi<L.words.length&&L.words[L.wi][1]<=L.t+.03){L.sp[L.wi].className='on';L.wi++;}
 if(L.t>=L.dur+L.hold)L.fin=true;}
function lineDone27(){return !IN27.line||IN27.line.fin;}
function lineSkip27(){const L=IN27.line;if(!L||L.fin)return;try{IN27.src&&IN27.src.stop();}catch(_){}IN27.src=null;L.ctx=0;for(const s of L.sp)s.className='on';L.wi=L.words.length;L.g=Math.max(L.g||0,L.dur+L.hold-.35);}
function stopLine27(fade){try{IN27.src&&IN27.src.stop();}catch(_){}IN27.src=null;IN27.line=null;const c=document.querySelector('#cin27 .cap');if(c&&fade)c.classList.remove('in');}
function title27(big,small){const t=ui27().querySelector('.ttl');t.innerHTML=big?`<small>${esc(small||'')}</small><h1>${[...big].map((c,j)=>`<span style="animation-delay:${(.15+j*.07).toFixed(2)}s">${c===' '?'&nbsp;':esc(c)}</span>`).join('')}</h1><s></s>`:'';t.className='ttl';void t.offsetWidth;if(big)t.className='ttl in';}
function plate27(b,id){const p=ui27().querySelector('.pl');if(!b){p.className='pl';return;}
 p.innerHTML=`<em style="background:${hex27(b.col)}"></em><div><h2>${b.ic} ${esc(EN27i?b.en:b.n)}</h2><small>${esc(EN27i?b.suben:b.sub)} · ${esc(BCOL27[id]||'')}</small></div>`;p.className='pl';void p.offsetWidth;p.className='pl in';}
function fade27(to,sec){const f=fadeEl21();f.className='on';f.style.transition='opacity '+(sec||.5)+'s';f.style.opacity=String(to);if(!to)setTimeout(()=>{if(!IN27.on||f.style.opacity==='0'){f.className='';f.style.transition='';}},(sec||.5)*1000+80);}
/* ---------- kamera: çekimler ---------- */
const CP27=new THREE.Vector3(),CL27=new THREE.Vector3();
function cut27(fn,dur,dyn){if(typeof K21!=='undefined')K21.cinIn=null;IN27.dyn=dyn?1:0;IN27.liftT=0;IN27.shot=fn;IN27.st=0;IN27.sd=dur||6;IN27.tp=null;IN27.lift=0;occl27();}
/* yörünge: hedef etrafında az (0 = güney/+z, derece), el yükselme (derece), d uzaklık. Kasaba sıkışık: el ≥ ~22° tutulur, dar açı (teleobjektif) */
function orbP27(tx,ty,tz,az,el,d){const a=az*Math.PI/180,e=el*Math.PI/180;CP27.set(tx+Math.sin(a)*Math.cos(e)*d,ty+Math.sin(e)*d,tz+Math.cos(a)*Math.cos(e)*d);CL27.set(tx,ty,tz);}
function orb27(T,a,b){return k=>{const q=ez27(k),t=typeof T==='function'?T():T;orbP27(t[0],t[1],t[2],lerp(a[0],b[0],q),lerp(a[1],b[1],q),lerp(a[2],b[2],q));return lerp(a[3],b[3],q);};}
function azTo27(fx,fz,tx,tz){return Math.atan2(tx-fx,tz-fz)*180/Math.PI;}
/* görüş engeli: kesme anında (kare başına değil) çekimin 3 pozunda hedef→kamera ışını; çarparsa kamera yükseltilir */
const RC27=new THREE.Raycaster(),RD27=new THREE.Vector3();
function occList27(){const L=[];try{TOWN.group.traverse(o=>{if(o.userData&&o.userData.dyn17)return;if((o.isMesh||o.isInstancedMesh)&&o.geometry&&o.visible){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere&&g.boundingSphere.radius*(o.scale?o.scale.x:1)>.7)L.push(o);}});}catch(_){}return L;}
function occl27(){const f=IN27.shot;if(!f||!TOWN)return;if(!IN27.occ)IN27.occ=occList27();const t0=performance.now();
 for(let i=0;i<6;i++){let bad=false;for(const k of[0,.5,1]){try{f(k);}catch(_){}CP27.y+=IN27.lift;RD27.subVectors(CP27,CL27);const d=RD27.length();if(d<1)continue;RD27.multiplyScalar(1/d);RC27.set(CL27,RD27);RC27.near=.8;RC27.far=d-.2;
   if(RC27.intersectObjects(IN27.occ,false).length){bad=true;break;}}IN27.tp=null;if(!bad)break;IN27.lift+=1.7;}IN27.occT=performance.now()-t0;}
function ez27(k){return k*k*(3-2*k);}
/* ---------- hareket tasarımı (motion) ----------
   eğriler: eo27 = hızlı girip yavaşlayan itiş; ramp27 = hız rampası (hızlı-yavaş-hızlı); eio27 = uzun, ağır in-out.
   swl27: denizde kameraya dalga salınımı (kümülatif değil, her karede yeniden hesaplanır). Hepsi CSS transform/opacity — yeni ışık, malzeme ya da derleme yok. */
function eo27(k){return 1-Math.pow(1-k,3);}
function eio27(k){return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;}
function ramp27(k){return k+.55*Math.sin(2*Math.PI*k)/(2*Math.PI);}
function orbE27(T,a,b,ef){return k=>{const q=ef(k),t=typeof T==='function'?T():T;orbP27(t[0],t[1],t[2],lerp(a[0],b[0],q),lerp(a[1],b[1],q),lerp(a[2],b[2],q));return lerp(a[3],b[3],q);};}
function swl27(fn,amp){return k=>{const r=fn(k),t=performance.now()*.001;CP27.y+=Math.sin(t*1.05)*amp;CP27.x+=Math.sin(t*.63+1.3)*amp*.6;CL27.y+=Math.sin(t*1.05-.5)*amp*.45;return r;};}
function moEl27(c,h){const d=ui27();let e=d.querySelector('.'+c);if(!e){e=document.createElement('div');e.className=c;if(h)e.innerHTML=h;d.insertBefore(e,d.querySelector('.ttl'));}return e;}
/* sahne modu: deniz → anamorfik bant + iki katman kül (paralaks) */
function mo27(m){const d=ui27();d.classList.toggle('sea',m==='sea');moEl27('ash','<b></b><b></b>');}
/* sinema silmesi: ışık bandı ekranı süpürür, kesme bandın arkasında olur */
function wipe27(rev){const e=moEl27('wp');e.className='wp';void e.offsetWidth;e.className='wp go'+(rev?' rv':'');}
/* iris: kuyunun ağzında daire kapanır; sonraki çekim açılan daireyle başlar (eşleşen kesme) */
function iris27(){const e=moEl27('ir','<b></b>');e.className='ir';void e.offsetWidth;e.className='ir go';}
/* bölüm künyesi: rakam + çizgi + başlık, harf harf */
function chap27(n,t,sub){const e=moEl27('ch');if(!n){e.className='ch';return;}const R=['','I','II','III','IV'];
 e.innerHTML=`<i>${R[n]}</i><s></s><div><h3>${[...t.toUpperCase()].map((c,j)=>`<span style="animation-delay:${(.35+j*.045).toFixed(3)}s">${c===' '?'&nbsp;':esc(c)}</span>`).join('')}</h3><small>${esc(sub||'')}</small></div>`;
 e.className='ch';void e.offsetWidth;e.className='ch in';clearTimeout(IN27.cht);IN27.cht=setTimeout(()=>{if(e.className==='ch in')e.className='ch out';},5200);}
/* rota haritası: liman → kale; kesik çizgi geminin yol aldığı kadar çizilir */
function route27(on){const e=moEl27('rt',`<svg viewBox="0 0 200 92"><path class="sea" d="M6 70 C 40 20, 90 84, 130 44 S 180 26, 194 30"/><path class="go" pathLength="1" d="M6 70 C 40 20, 90 84, 130 44 S 180 26, 194 30"/><circle class="sh" r="3.2"/><g class="cp" transform="translate(178 74)"><circle r="9"/><path d="M0-12 L2.4 0 L0 12 L-2.4 0Z"/></g></svg><small><b>${ti27('Liman','Port')}</b><span>${ti27('Kül Kalesi','Ash Keep')}</span></small>`);
 if(!on){e.classList.remove('in');IN27.rt=0;return;}IN27.rt=1;e.classList.add('in');if(on===2)e.classList.add('near');}
function moTick27(){if(!IN27.rt)return;const tn=performance.now();if(tn-(IN27.rtT||0)<110)return;IN27.rtT=tn;/* 9 Hz yeter: DOM/SVG her karede yazılmaz */const e=document.querySelector('#cin27 .rt');if(!e)return;const k=Math.min(1,(IN27.sail||0)/SAIL27),q=1-Math.pow(1-k,2.4);
 if(!IN27.rp){IN27.rp=e.querySelector('path.go');IN27.rs=e.querySelector('circle.sh');IN27.rc=e.querySelector('g.cp');}
 if(Math.abs(q-(IN27.rq||-1))<.002)return;IN27.rq=q;IN27.rp.style.strokeDashoffset=String(1-q);
 try{const P2=IN27.rp.getPointAtLength(q*IN27.rp.getTotalLength());IN27.rs.setAttribute('cx',P2.x.toFixed(1));IN27.rs.setAttribute('cy',P2.y.toFixed(1));}catch(_){}
 IN27.rc.setAttribute('transform',`translate(178 74) rotate(${(-20+q*35).toFixed(1)})`);}
/* iki sabit poz arası dolly: a/b = [px,py,pz, lx,ly,lz]; fov sabit ya da [f0,f1] */
function dolly27(a,b,fov,e){return k=>{const q=e===0?k:e===1?eio27(k):ez27(k);CP27.set(lerp(a[0],b[0],q),lerp(a[1],b[1],q),lerp(a[2],b[2],q));CL27.set(lerp(a[3],b[3],q),lerp(a[4],b[4],q),lerp(a[5],b[5],q));return Array.isArray(fov)?lerp(fov[0],fov[1],q):fov;};}
/* yumuşak takip: hedef poz her kare hesaplanır, kamera ona sönümlü yaklaşır */
function track27(px,py,pz,lx,ly,lz,rate){const k=1-Math.exp(-IN27.dt*(rate||2.4));if(!IN27.tp){IN27.tp=[px,py,pz,lx,ly,lz];}const T=IN27.tp;
 T[0]=lerp(T[0],px,k);T[1]=lerp(T[1],py,k);T[2]=lerp(T[2],pz,k);T[3]=lerp(T[3],lx,k);T[4]=lerp(T[4],ly,k);T[5]=lerp(T[5],lz,k);CP27.set(T[0],T[1],T[2]);CL27.set(T[3],T[4],T[5]);}
function gp27(){const g=IN27.guide;return g?g.root.position:{x:P.x-1,z:P.z};}
/* omuz üstü: göz (ax,az) arkasından, hedef (bx,bz) yüzüne; side ±1 omuz */
/* ---------- akış ---------- */
const NAR27=null,GD27='Thyra';
function face27(){/* ikisi birbirine baksın */const g=IN27.guide;if(!g)return;const p=g.root.position;IN27.look=[P.x,P.z];P.face=Math.atan2(p.x-P.x,p.z-P.z);}
function place27(gx,gz,px,pz){const g=IN27.guide;if(g){g.root.position.set(gx,0,gz);IN27.path=null;IN27.gy=0;}P.x=px;P.z=pz;CLK.kind=null;IN27.trail=null;face27();if(g)g.yaw.rotation.y=Math.atan2(P.x-gx,P.z-gz);}
function intro27Start(done){const z=TOWN;if(!z||IN27.on)return false;IN27.on=true;IN27.done=done||null;IN27.b=0;IN27.bt=0;IN27.bgo=0;P.intro27=1;P.prolog10=1;
 try{closePanel();}catch(_){}try{DLG.q.length=0;}catch(_){}
 if(Z!==TOWN)try{switchZone(TOWN,{x:DOCK27.qx,z:DOCK27.qz});}catch(_){}
 ship27(z);IN27.ship.position.x=DOCK27.sx;guide27(z,DOCK27.qx-1.3,DOCK27.qz-.1);IN27.gy=0;IN27.path=null;IN27.onShip=true;IN27.follow=false;IN27.sail=0;IN27.look=null;
 P.x=DOCK27.sx+1.4;P.z=DOCK27.z;P.face=-Math.PI/2;CLK.kind=null;IN27.zoom=cam.zoomT||1;
 hideHud27(true);ui27();const f=fadeEl21();f.className='on';f.style.transition='';f.style.opacity='1';
 voLoad27();duck27(true);sea27(true);clip27(true);return true;}
const SAIL27=19;
function shipX27(){return IN27.ship?IN27.ship.position.x:DOCK27.ex;}
const STR27=()=>P&&P.name?P.name:ti27('Yabancı','Stranger');
const BEATS27=[
 /* 0 · siyah: başlık kartı */
 {go(){mo27('sea');cut27(swl27(orbE27(()=>[shipX27()-1,1.2,DOCK27.z],[56,6,17,38],[66,10,13,33],eo27),.16),4.2);title27(ti27('KÜL DENİZİ','THE ASH SEA'),ti27('bir söylenti · bir gemi · bir kuyu','a rumour · a ship · a well'));
   setTimeout(()=>{if(IN27.on)fade27(0,2.2);},1600);},dur:4.2},
 /* 1 · açık deniz, geminin arkasından alçak, kasabaya doğru */
 {go(){title27(null);wipe27();chap27(1,ti27('Deniz','The Sea'),ti27('üçüncü gün · lodos','third day · south wind'));route27(1);cut27(swl27(orbE27(()=>[shipX27()-1,1.3,DOCK27.z],[70,11,15,33],[88,15,11.5,28],ramp27),.2),8,1);
   say27({vo:'s1',en:'Across the Ash Sea a rumour drifts… from port to port, from tavern to tavern.'});},until(){return lineDone27()&&IN27.bt>3.5;},max:12},
 /* 2 · vinç takibi: sur ve çatıların üstünden güverteye, hız rampasıyla */
 {go(){wipe27(1);cut27(swl27(orbE27(()=>[shipX27()+1.4,1.9,DOCK27.z],[14,48,11,34],[34,34,9,28],ramp27),.12),9,1);
   say27({vo:'s2',en:'They say a bottomless well has opened in the heart of the Ash Keep. Those who go down come back rich… or never come back.'});},until(){return lineDone27()&&IN27.bt>3;},max:13},
 /* 3 · vinç: gemi rıhtıma yanaşır */
 {go(){cut27(k=>{const x=shipX27();CP27.set(x-1.5,15-6*k,DOCK27.z+8.5-2.5*k);CL27.set(x-4.5,0,DOCK27.z-2.6);return 40;},6);
   wipe27();route27(2);say27({vo:'s3',en:'You heard it too. And you came as well.',hold:1.2});},until(){return IN27.sail>=SAIL27&&lineDone27();},max:16},
 /* 4 · rıhtım: Thyra, alçak açı kahraman çekimi */
 {go(){mo27(null);route27(0);chap27(2,ti27('Liman','The Harbour'),ti27('Kül Kalesi · iskele','Ash Keep · the pier'));IN27.onShip=false;IN27.sail=SAIL27;furl27();try{sfx('bell');}catch(_){}const tx=DOCK27.qx-1.4,tz=DOCK27.qz-.15;place27(tx,tz,DOCK27.qx+.35,DOCK27.qz+.35);
   cut27(orb27([tx,1.25,tz],[36,24,11,19],[28,22,10,16]),10);say27({who:GD27,col:0x3e5a5a,vo:'v1',en:'Another stranger… Those who come from the sea all carry the same light in their eyes. I\'m Thyra. I meet those who come to see the well.'});},until(){return lineDone27();},max:16},
 /* 5 · omuz üstü: yabancı */
 {go(){const g=gp27();cut27(orb27([P.x,1.25,P.z],[-40,26,11,21],[-35,24,10,19]),4);say27({who:STR27(),col:0xc9a86a,tr:'Kuyu… gerçek mi?',en:'The well… is it real?',hold:.6});},until(){return lineDone27();},max:8},
 /* 6 · karşı çekim: Thyra */
 {go(){const g=gp27();cut27(orb27([g.x,1.25,g.z],[50,27,11.5,22],[42,25,10.5,19]),8);say27({who:GD27,col:0x3e5a5a,vo:'v2',en:'It\'s real. Many come… few return. Come, walk with me. I\'ll show you the town before dark falls.'});},until(){return lineDone27();},max:14},
 /* 7 · yürüyüş: yandan alçak takip */
 {go(){IN27.follow=true;const[px,pz]=DOCK27.plaza;gWalk27(px-.9,pz-.3);IN27.look=null;IN27.d0=Math.hypot(gp27().x-px,gp27().z-pz)||1;
   cut27(()=>{const g=gp27(),mx=(g.x+P.x)/2,mz=(g.z+P.z)/2,[px,pz]=DOCK27.plaza,wa=azTo27(mx,mz,px,pz);let az=wa+90;if(Math.abs(((az+540)%360)-180)<90)az=wa-90;/* yandan, güneye yakın taraf */
    orbP27(mx,1.2,mz,az,36,13);track27(CP27.x,CP27.y,CP27.z,CL27.x,CL27.y,CL27.z,1.8);return 30;},99,1);
   say27({who:GD27,col:0x3e5a5a,vo:'v3',a:0,b:8.8,hold:.4,en:'This used to be a mining town. When the well opened, everything gathered around it… six buildings, six trades.'});},
  until(){const[px,pz]=DOCK27.plaza,g=gp27();return lineDone27()&&Math.hypot(g.x-px,g.z-pz)<IN27.d0*.5;},max:30},
 /* 8 · vinç: meydana giriş, yükselerek açılır */
 {go(){chap27(3,ti27('Kale','The Keep'),ti27('altı bina · altı zanaat','six buildings · six trades'));cut27(k=>{const g=gp27(),mx=(g.x+P.x)/2,mz=(g.z+P.z)/2,[px,pz]=DOCK27.plaza;let dx=px-mx,dz=pz-mz;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d;const q=ez27(k);
    orbP27(mx+dx*4,.8,mz+dz*4,azTo27(px,pz,mx,mz)+20,lerp(38,62,q),lerp(12,21,q));track27(CP27.x,CP27.y,CP27.z,CL27.x,CL27.y,CL27.z,1.6);return lerp(32,40,q);},9,1);},until(){return gIdle27()&&IN27.bt>2.5;},max:30},
 /* 9…14 · binalar: seslendirilenlerde Thyra konuşur, diğerlerinde tabela kesmesi */
 ...[['han',1],['simya',1],['demir',1],['muhur',1],['carsi',1],['talim',1]].map(([id,v],i)=>({go(){const b=b27(id);if(!b){IN27.skipB=1;return;}
   {const[px,pz]=DOCK27.plaza;if(Math.hypot(P.x-px,P.z-pz)>3||Math.hypot(gp27().x-px,gp27().z-pz)>3)place27(px-.9,pz-.3,px+.4,pz+.3);IN27.follow=false;}
   chap27(0);const[cx,cz]=bc27(id),[dx,dz]=door27(id);let nx=dx-cx,nz=dz-cz;const nd=Math.hypot(nx,nz)||1;nx/=nd;nz/=nd;const s=i%2?1:-1,lx=-nz*s,lz=nx*s;IN27.look=[dx,dz];CLK.kind=null;
   const az=azTo27(cx,cz,dx,dz);
   /* önce çatısıyla bütün bina, meydan tarafından geniş açı (2 sn); sonra çatı solar, kapı yönünden dik açıyla içeri süzülür (4 sn) */
   const ext=orb27([cx,2.6,cz],[az+s*24,30,v?21:19,36],[az+s*12,27,v?18:16.5,33]),TE=2,TI=4,inn=orb27([cx,.4,cz],[az+s*8,66,14,42],[az+s*2,58,11,40]);
   cut27(k=>{const t=k*(TE+TI);if(t<TE){K21.cinIn=null;return ext(t/TE);}K21.cinIn=b.id;return inn((t-TE)/TI);},TE+TI);
   try{ringFx(dx,dz,0xffd45a,.65,2.5,1.35,.12,.75);}catch(_){}plate27(b,id);
   if(v){if(EN27i)say27({who:GD27,col:0x3e5a5a,tr:BTXT27[id],en:BTXT27[id]});else say27({who:GD27,col:0x3e5a5a,vo:id,hold:.5});}else stopLine27(1);},
  tick(){IN27.pt=(IN27.pt||0)+IN27.dt;if(IN27.pt>1.1){IN27.pt=0;const[dx,dz]=door27(id),b=b27(id);try{b&&ringFx(dx,dz,0xffd45a,.65,2.3,1.0,.12,.75);}catch(_){}}},
  until(){return v?lineDone27()&&IN27.bt>=6:IN27.bt>=6;},max:v?16:6.4})),
 /* 15 · kuyu: tepeden içine bakış */
 {go(){plate27(null);stopLine27(1);const cx=K21.cx,cz=K21.cz;place27(cx-1.6,cz+3.9,cx+1.4,cz+4.6);IN27.look=[cx,cz];
   chap27(4,ti27('Kuyu','The Well'),ti27('meydanın ortası','heart of the square'));cut27(dolly27([cx+.25,13,cz+1.8,cx,-4,cz],[cx+.12,4.8,cz+.8,cx,-4,cz],[46,32],1),8.2);title27(ti27('KÜL KUYUSU','THE ASH WELL'),ti27('dibini gören olmadı','no one has seen the bottom'));
   try{ringFx(cx,cz,0xffd45a,.6,3.4,1.4);}catch(_){}IN27.kq=0;},
  tick(){if(!IN27.kq&&IN27.bt>1.6){IN27.kq=1;title27(null);say27({who:GD27,col:0x3e5a5a,vo:'kuyu',hold:.4,en:'This is the Ash Well. The cage takes you a little deeper every time… No one has seen the bottom.'});}
   if(IN27.kq&&!IN27.iq&&lineDone27()){IN27.iq=1;IN27.it=IN27.bt;iris27();}},
  /* kesme irisin tam kapandığı anda (2,4 sn'lik animasyonun ~%50'si) */
  until(){return IN27.iq&&IN27.bt-IN27.it>=1.2;},max:16},
 /* 16 · omuz üstü: yabancının sorusu */
 {go(){IN27.iq=0;title27(null);face27();const g=gp27();const ap=azTo27(P.x,P.z,g.x,g.z);cut27(orb27([P.x,1.25,P.z],[ap+28,30,11,22],[ap+22,28,10,20]),4);
   say27({who:STR27(),col:0xc9a86a,tr:'Dönen oldu mu hiç?',en:'Has anyone ever come back?',hold:.5});},until(){return lineDone27();},max:8},
 /* 17 · yakın, alçak: Thyra'nın cevabı (limandaki sözünün yankısı) */
 {go(){const g=gp27();let ux=P.x-g.x,uz=P.z-g.z;const d=Math.hypot(ux,uz)||1;ux/=d;uz/=d;
   const ag=azTo27(g.x,g.z,P.x,P.z);cut27(orb27([g.x,1.3,g.z],[ag-26,26,11.5,19],[ag-20,23,10.5,15]),6);
   say27({who:GD27,col:0x3e5a5a,vo:'geri',hold:1.3,en:'Some have… but none came back the way they left.'});},until(){return lineDone27();},max:9},
 /* 18 · vinç geri çekilir: bütün meydan; renk kartı */
 {go(){const cx=K21.cx,cz=K21.cz;cut27(dolly27([cx+1,4,cz+5,cx,1,cz],[cx+.5,19,cz+15,cx,0,cz+1.5],[36,42]),7);ui27().classList.add('wide');IN27.lgs=0;},
  tick(){if(!IN27.lgs&&IN27.bt>2.2){IN27.lgs=1;legend27();say27({who:GD27,col:0x3e5a5a,vo:'v3',a:8.85,b:13.05,hold:2,en:'Remember their colours. At night they all look alike.'});}},
  until(){return IN27.lgs&&!IN27.legend;},max:900}];
function step27(dt){const B=(IN27.list||BEATS27)[IN27.b];if(!B){end27();return;}
 if(!IN27.bgo){IN27.bgo=1;IN27.bt=0;IN27.skipB=0;try{B.go&&B.go();}catch(e){console.warn('intro27',e);}if(IN27.skipB){IN27.b++;IN27.bgo=0;return;}}
 IN27.bt+=dt;IN27.st+=dt;lineTick27(dt);moTick27();const k=B.dur?Math.min(1,IN27.bt/B.dur):0;try{B.tick&&B.tick(dt,k);}catch(_){}
 const fin=B.until?B.until():IN27.bt>=B.dur;if(fin||(B.max&&IN27.bt>=B.max)){IN27.b++;IN27.bgo=0;}}
/* renk kodlu bina kartı (sonda ve "Geç" ile) */
function legend27(){if(IN27.legend)return;IN27.legend=true;const d=ui27();
 const rows=KB21.map(b=>`<li><em style="background:${hex27(b.col)}"></em><b>${b.ic} ${esc(EN27i?b.en:b.n)}</b><span>${esc(EN27i?b.suben:b.sub)}</span></li>`).join('');
 const o=document.createElement('div');o.className='lg27';o.innerHTML=`<small>${ti27('KÜL KALESİ · NEYİ NEREDEN ALIRSIN','ASH KEEP · WHERE TO GET WHAT')}</small><ul>${rows}<li><em style="background:#ff7a30"></em><b>⛓ ${ti27('Kül Kuyusu','Ash Well')}</b><span>${ti27('Meydanın ortası · kafesle mahzene in','Center of the square · take the cage down')}</span></li></ul><p>${ti27('Binaların tente, kapı ve sancak rengi bu renklerdir. İçeri gir, ustalar seni karşılar.','Each building\'s awning, door and banner carry these colours. Step in; the keepers will greet you.')}</p><button class="btn pri">${ti27('Başla','Begin')}</button>`;
 d.appendChild(o);const fin=()=>{o.remove();IN27.legend=false;};o.querySelector('button').onclick=e=>{e.stopPropagation();fin();};}
function end27(){if(!IN27.on)return;IN27.on=false;if(IN27.list){const b=IN27.bitti;IN27.list=null;IN27.alt=null;IN27.bitti=null;if(b)try{b();}catch(_){}}if(typeof K21!=='undefined')K21.cinIn=null;unlit27();IN27.follow=false;IN27.onShip=false;IN27.shot=null;IN27.trail=null;stopLine27();duck27(false);sea27(false);clip27(false);
 cam.zoomT=IN27.zoom||1;CLK.kind=null;
 /* oyun kamerasına temiz kesme: odak, kayıp ofset, matris — etiketler ilk karede doğru yerde */
 if(camera.fov!==40){camera.fov=40;camera.updateProjectionMatrix();}cam.x=P.x;cam.z=P.z;cam.px=0;cam.pz=0;try{updateCamera(0,true);camera.updateMatrixWorld();}catch(_){}
 hideHud27(false);const d=document.getElementById('cin27');if(d)d.remove();const f=fadeEl21();f.className='on';f.style.transition='';f.style.opacity='1';setTimeout(()=>fade27(0,.9),30);
 /* rehber Han'a çekilir ve kaybolur */
 const r=IN27.guide;if(r){gWalk27(30,15.5);IN27.leave=8;}
 P.prolog10=1;P.intro27=1;try{save();}catch(_){}try{banner(ti27('Kül Kalesi','Ash Keep'),ti27('Kuyu seni bekliyor','The well awaits'));}catch(_){}
 const cb=IN27.done;IN27.done=null;if(cb)try{cb();}catch(_){}}
function skip27(){if(!IN27.on)return;if(IN27.list){end27();return;}if(IN27.legend){const b=document.querySelector('.lg27 button');if(b){b.click();return;}}
 stopLine27(1);title27(null);plate27(null);try{mo27(null);route27(0);chap27(0);}catch(_){}try{IN27.ship.position.x=DOCK27.ex;IN27.ship.rotation.z=0;IN27.ship.position.y=0;}catch(_){}IN27.sail=SAIL27;IN27.onShip=false;IN27.follow=false;furl27();
 const cx=K21.cx,cz=K21.cz;place27(cx-2.2,cz+6.4,cx+1.8,cz+6.8);fade27(1,.01);setTimeout(()=>fade27(0,.6),60);IN27.b=18;IN27.bgo=0;}
/* ---------- kancalar ---------- */
XTICK.push(dt=>{if(IN27.leave>0&&IN27.guide){IN27.leave-=dt;gTick27(dt);if(IN27.leave<=0||gIdle27()){const r=IN27.guide;try{r.root.parent&&r.root.parent.remove(r.root);const z=TOWN;const i=z.anim.findIndex(a=>a.r===r);if(i>=0)z.anim.splice(i,1);}catch(_){}IN27.guide=null;IN27.leave=0;}}
 if(!IN27.on)return;if(Z!==TOWN){end27();return;}const d=Math.min(dt,.1);IN27.dt=d;
 if(IN27.onShip&&IN27.ship){IN27.sail=Math.min(SAIL27,IN27.sail+d);const k=IN27.sail/SAIL27,S=IN27.ship;S.position.x=lerp(DOCK27.sx,DOCK27.ex,1-Math.pow(1-k,2.4));S.rotation.z=Math.sin(performance.now()*.0013)*.025*(1-k*.7);S.position.y=Math.sin(performance.now()*.0017)*.05;
  P.x=S.position.x+1.4;P.z=DOCK27.z;P.face=-Math.PI/2;CLK.kind=null;const g=IN27.guide;if(g)g.root.position.set(DOCK27.qx-1.4,0,DOCK27.qz-.15);}
 step27(d);gTick27(d);
 /* takip çekimi: 0,35 sn'de bir tek ışın; engel varsa kamera yumuşakça yükselir, açılınca iner */
 if(IN27.dyn&&IN27.shot&&IN27.occ){IN27.oc=(IN27.oc||0)-d;if(IN27.oc<=0){IN27.oc=.35;RD27.subVectors(camera.position,CL27);const dd=RD27.length();if(dd>1){RD27.multiplyScalar(1/dd);RC27.set(CL27,RD27);RC27.near=.8;RC27.far=dd-.2;
   if(RC27.intersectObjects(IN27.occ,false).length)IN27.liftT=Math.min(9,(IN27.liftT||0)+1.6);else IN27.liftT=Math.max(0,(IN27.liftT||0)-.4);}}
  IN27.lift=lerp(IN27.lift||0,IN27.liftT||0,1-Math.exp(-d*2.5));}if(!IN27.follow&&IN27.look&&!IN27.onShip){const g=IN27.guide;if(g){P.face=Math.atan2(g.root.position.x-P.x,g.root.position.z-P.z);}}});
/* oyuncu gemideyken güverteye çıkar */
{const _rn=render;render=function(){if(IN27.on&&IN27.onShip&&P.rig)P.rig.root.position.y=.66+(IN27.ship?IN27.ship.position.y:0);else if(IN27.on&&P.rig&&P.rig.root.position.y>0)P.rig.root.position.y=0;return _rn.apply(this,arguments);};}
/* yönetmen kamerası: en son sarmalayıcı olarak oyun kamerasını ezer; matris hemen güncellenir (etiket/izdüşüm aynı karede doğru) */
{const _uc=updateCamera;updateCamera=function(dt,snap){const r=_uc.apply(this,arguments);if(IN27.on&&IN27.shot){let fov=40;try{fov=IN27.shot(Math.min(1,IN27.st/IN27.sd))||40;}catch(_){}
  if(innerWidth<innerHeight)fov=Math.min(70,fov*1.45);CP27.y+=IN27.lift||0;camera.position.copy(CP27);camera.lookAt(CL27);if(scene.fog&&scene.fog.far>34){scene.fog.far=34;scene.fog.near=Math.min(scene.fog.near,16);}if(Math.abs(camera.fov-fov)>.01){camera.fov=fov;camera.updateProjectionMatrix();}
  cam.x=CL27.x;cam.z=CL27.z;if(IN27.alt)dirL.position.set(CL27.x+IN27.alt[0],IN27.alt[1],CL27.z+IN27.alt[2]);else dirL.position.set(CL27.x-6,12,CL27.z+3);dirL.target.position.set(CL27.x,0,CL27.z);camera.updateMatrixWorld();lit27(dt);}return r;};}
/* iç çekimde gece ışığını yumuşakça aç (yeni ışık yok: shader derlemesi olmaz), bitince geri */
function lit27(dt){const ci=typeof K21!=='undefined'&&K21.cinIn;if(ci&&!IN27.lit)IN27.lit=[hemi.intensity,dirL.intensity];if(!IN27.lit)return;IN27.lk=(IN27.lk||0)+((ci?1:0)-(IN27.lk||0))*Math.min(1,(dt||.016)*4);
 if(!ci&&IN27.lk<.01){unlit27();return;}hemi.intensity=IN27.lit[0]*(1+IN27.lk*1.3);dirL.intensity=IN27.lit[1]*(1+IN27.lk*1.8);}
function unlit27(){if(!IN27.lit)return;hemi.intensity=IN27.lit[0];dirL.intensity=IN27.lit[1];IN27.lit=null;IN27.lk=0;}
/* sinematikte dövüş/takla yok, Esc geçer */
{const _us=useSkill;useSkill=function(){if(IN27.on)return false;return _us.apply(this,arguments);};}
{const _dr=doRoll;doRoll=function(){if(IN27.on)return;return _dr.apply(this,arguments);};}
addEventListener('keydown',e=>{if(IN27.on&&e.code==='Escape'){e.stopPropagation();if(IN27.legend){const b=document.querySelector('.lg27 button');b&&b.click();}else skip27();}},true);
/* prolog kapalı: başlatıcı artık girişi açar (hooks:kasıtlı) */
proStart10=function(){if(!P)return;P.prolog10=1;if(!P.intro27&&MODE==='play'&&!(typeof NET!=='undefined'&&NET.on))intro27Start();};
/* açılış yazısı yerine giriş: yeni karakter */
{const _wi=w4Intro;w4Intro=function(done){if(P&&!P.intro27&&P.lvl<=1&&!(P.xp>0)&&!(typeof NET!=='undefined'&&NET.on)){P.prolog10=1;setTimeout(()=>{if(!intro27Start(done)&&done)done();},120);return;}return _wi.apply(this,arguments);};}
/* yeni karakterde eski "Uyandın demek…" konuşması girişle çelişir: ilk say() çağrısı yutulur */
{const _sy=say;say=function(name,lines){if(IN27.eatSay&&name==='Demirci Aldrek'){IN27.eatSay=0;return;}return _sy.apply(this,arguments);};}
{const _sg=startGame;startGame=function(p,fresh){if(fresh)IN27.eatSay=1;return _sg.apply(this,arguments);};}
{const st=document.createElement('style');st.textContent=`
body.cin27>*:not(#wrap):not(canvas):not(#cin27):not(#k21fade):not(script):not(style):not(#rcO),body.cin27 #wrap>*:not(canvas):not(#k21fade){visibility:hidden!important}
#cin27{position:fixed;inset:0;z-index:55;pointer-events:none;--bar:11vh}#cin27.wide{--bar:7vh}
#cin27>.vg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 46%,transparent 52%,#0007 100%)}
#cin27>i{position:absolute;left:0;right:0;height:0;background:#000;transition:height 1.1s cubic-bezier(.6,0,.2,1)}#cin27.on>i{height:var(--bar)}#cin27>.t{top:0}#cin27>.b{bottom:0}
#cin27 .sk{position:absolute;width:auto;height:auto;min-width:0;right:14px;top:calc(var(--bar) + 10px);pointer-events:auto;background:#0008;color:#d8c8a8;border:1px solid #6a5a4488;border-radius:6px;padding:6px 12px;font:13px inherit;cursor:pointer;opacity:.75}
#cin27 .ttl{position:absolute;left:0;right:0;top:40%;transform:translateY(-50%);text-align:center;color:#f0dcb0;opacity:0;transition:opacity 1.2s;text-shadow:0 2px 18px #000}
#cin27 .ttl.in{opacity:1}#cin27 .ttl h1{margin:6px 0 0;font:700 clamp(30px,6.2vw,64px) Cinzel,serif;letter-spacing:.32em;padding-left:.32em;animation:t27sp 6s ease-out both}
#cin27 .ttl small{font:italic 15px inherit;color:#bfa77c;letter-spacing:.18em;display:inline-block;animation:m27up 1.4s .9s cubic-bezier(.2,.8,.2,1) both}
#cin27 .ttl h1 span{display:inline-block;animation:m27ch 1.5s cubic-bezier(.16,.84,.24,1) both}
#cin27 .ttl s{display:block;width:min(46vw,420px);height:1px;margin:12px auto 0;background:linear-gradient(90deg,transparent,#d8b878,transparent);transform:scaleX(0);animation:m27ln 2.2s .5s cubic-bezier(.7,0,.2,1) forwards}
@keyframes m27ch{from{opacity:0;transform:translateY(.55em) scale(1.08);filter:blur(6px)}60%{filter:blur(0)}to{opacity:1;transform:none;filter:none}}
@keyframes m27up{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}@keyframes m27ln{to{transform:scaleX(1)}}
#cin27.sea{--bar:13.5vh}
#cin27 .ash{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity 1.6s}#cin27.sea .ash{opacity:1}
#cin27 .ash b{position:absolute;left:-50%;top:-50%;width:200%;height:200%;will-change:transform;background:radial-gradient(1.6px 1.6px at 20% 30%,#e8d6b8aa,transparent),radial-gradient(1.2px 1.2px at 70% 60%,#d8c8a888,transparent),radial-gradient(2px 2px at 45% 80%,#f0e0c0aa,transparent),radial-gradient(1px 1px at 85% 15%,#c8b89877,transparent);background-size:260px 220px;animation:m27dr 26s linear infinite}
#cin27 .ash b+b{background-size:420px 360px;opacity:.55;filter:blur(1.2px);animation-duration:15s}
@keyframes m27dr{from{transform:translate3d(0,0,0)}to{transform:translate3d(-260px,220px,0)}}
#cin27 .wp{position:absolute;inset:-10% -60%;pointer-events:none;opacity:0;background:linear-gradient(100deg,transparent 30%,#0a1416ee 42%,#000 50%,#0a1416ee 58%,transparent 70%);transform:translateX(-80%)}
#cin27 .wp.go{animation:m27wp .9s cubic-bezier(.7,0,.3,1) forwards}#cin27 .wp.go.rv{animation-name:m27wr}
@keyframes m27wp{0%{opacity:1;transform:translateX(-80%)}100%{opacity:1;transform:translateX(80%)}}@keyframes m27wr{0%{opacity:1;transform:translateX(80%)}100%{opacity:1;transform:translateX(-80%)}}
#cin27 .ir{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0}#cin27 .ir b{position:absolute;left:50%;top:50%;width:150vmax;height:150vmax;border-radius:50%;box-shadow:0 0 0 150vmax #000;transform:translate(-50%,-50%)}
#cin27 .ir.go{opacity:1}#cin27 .ir.go b{animation:m27ir 2.4s cubic-bezier(.65,0,.35,1) forwards}
@keyframes m27ir{0%{width:150vmax;height:150vmax}42%{width:0;height:0}58%{width:0;height:0}100%{width:150vmax;height:150vmax}}
#cin27 .ch{position:absolute;left:clamp(14px,4vw,48px);top:calc(var(--bar) + 18px);display:flex;align-items:center;gap:12px;color:#f0dcb0;text-shadow:0 2px 10px #000;opacity:0;transition:opacity .8s}
#cin27 .ch.in{opacity:1}#cin27 .ch.out{opacity:0;transition:opacity 1.2s}
#cin27 .ch i{font:700 clamp(22px,3.2vw,34px) Cinzel,serif;font-style:normal;color:#d8b878;animation:m27up .9s cubic-bezier(.2,.8,.2,1) both}
#cin27 .ch s{width:1px;height:40px;background:#d8b878aa;transform:scaleY(0);transform-origin:top}#cin27 .ch.in s{animation:m27ly .7s .15s cubic-bezier(.7,0,.2,1) forwards}@keyframes m27ly{to{transform:scaleY(1)}}
#cin27 .ch h3{margin:0;font:700 clamp(15px,2vw,20px) Cinzel,serif;letter-spacing:.24em}#cin27 .ch h3 span{display:inline-block;animation:m27ch 1s cubic-bezier(.16,.84,.24,1) both}
#cin27 .ch small{display:block;font-size:12px;color:#bfa77c;font-style:italic;letter-spacing:.08em;animation:m27up 1s .9s both}
#cin27 .rt{position:absolute;right:clamp(14px,4vw,48px);bottom:calc(var(--bar) + 16px);width:clamp(150px,20vw,230px);opacity:0;transform:translateY(10px);transition:opacity 1s,transform 1.2s cubic-bezier(.2,.8,.2,1);filter:drop-shadow(0 2px 6px #000)}
#cin27 .rt.in{opacity:.92;transform:none}#cin27 .rt svg{display:block;width:100%;overflow:visible}
#cin27 .rt path.sea{fill:none;stroke:#d8c8a840;stroke-width:1.2;stroke-dasharray:3 4}#cin27 .rt path.go{fill:none;stroke:#e8c27a;stroke-width:1.6;stroke-dasharray:1;stroke-dashoffset:1}
#cin27 .rt circle.sh{fill:#ffe2a8;filter:drop-shadow(0 0 4px #ffb84a)}#cin27 .rt .cp circle{fill:none;stroke:#d8c8a855}#cin27 .rt .cp path{fill:#d8b87899}
#cin27 .rt small{display:flex;justify-content:space-between;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#bfa77c;margin-top:2px}#cin27 .rt.near small span{color:#ffd690}
@media (max-width:700px){#cin27 .rt{display:none}}
@media (prefers-reduced-motion:reduce){#cin27 .ash,#cin27 .wp{display:none}#cin27 .ttl h1 span,#cin27 .ch h3 span{animation-duration:.01s}}@keyframes t27sp{from{letter-spacing:.12em;padding-left:.12em}to{letter-spacing:.34em;padding-left:.34em}}
#cin27 .pl{position:absolute;left:clamp(14px,4vw,48px);top:calc(var(--bar) + 18px);display:flex;gap:12px;align-items:center;opacity:0;transform:translateX(-14px);transition:opacity .5s,transform .7s cubic-bezier(.2,.8,.2,1);text-shadow:0 2px 10px #000}
#cin27 .pl.in{opacity:1;transform:none}#cin27 .pl em{width:6px;height:44px;border-radius:2px;box-shadow:0 0 14px currentColor}#cin27 .pl h2{margin:0;font:700 clamp(18px,2.6vw,26px) Cinzel,serif;color:#f0dcb0;letter-spacing:.08em}#cin27 .pl small{color:#c9b48e;font-size:12px}
#cin27 .cap{position:absolute;left:50%;bottom:calc(var(--bar) + 14px);transform:translateX(-50%);width:min(92vw,760px);pointer-events:auto;cursor:pointer;text-align:center;color:#efe4cc;opacity:0;transition:opacity .35s;text-shadow:0 1px 3px #000,0 0 16px #000c}
#cin27 .cap.in{opacity:1}#cin27 .cap b{display:inline-flex;align-items:center;gap:7px;color:#e0b878;font:600 12px Cinzel,serif;letter-spacing:.16em;text-transform:uppercase}#cin27 .cap em,.lg27 em{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid #0008;box-shadow:0 0 0 1px #d8c09055;flex:none}
#cin27 .cap p{margin:4px 0 0;font-size:clamp(15px,2.1vw,19px);line-height:1.45}#cin27 .cap.nar p{font-style:italic;color:#d9ccb2;font-size:clamp(15px,2vw,18px)}
#cin27 .cap p span{opacity:.0;transition:opacity .22s}#cin27 .cap p span.on{opacity:1}
.lg27{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,460px);max-height:calc(100vh - 2*var(--bar) - 70px);overflow-y:auto;-webkit-overflow-scrolling:touch;pointer-events:auto;background:linear-gradient(#241c14f4,#16110cf4);border:1px solid #8a6a3a;border-radius:12px;padding:14px 16px;color:#e8dcc4;box-shadow:0 10px 40px #000c;animation:g27in .4s ease-out}
.lg27>small{color:#c9a86a;font-size:11px;letter-spacing:.08em}.lg27 ul{list-style:none;margin:10px 0;padding:0;display:flex;flex-direction:column;gap:7px}.lg27 li{display:grid;grid-template-columns:18px 1fr;column-gap:8px;align-items:center}
.lg27 li b{font-size:14px}.lg27 li span{grid-column:2;font-size:12px;color:#b8aa92}.lg27 p{font-size:12px;color:#a89a82;margin:4px 0 10px}.lg27 button{width:100%;position:sticky;bottom:0}
#cin27.wide .cap{bottom:calc(var(--bar) + 8px)}
@media (max-height:600px){#cin27{--bar:8vh}.lg27{width:min(94vw,720px);padding:10px 14px}.lg27 ul{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;margin:6px 0}.lg27 li b{font-size:13px}.lg27 li span{font-size:11px}.lg27 p{margin:2px 0 6px}#cin27 .ttl{top:42%}}`;document.head.appendChild(st);}
