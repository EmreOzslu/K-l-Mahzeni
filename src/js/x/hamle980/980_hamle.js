/* 980 · Hamle: yedi yeni dövüş hamlesinin ortak çekirdeği (23 Ara 2026).
   981 silahını çağır · 982 canlı siper · 983 külü savur · 984 feneri fırlat · 985 kül ikizi · 986 ölünün yüzü · 987 ruhunla dön
   Tek düğme: dokun = seçili hamle, basılı tut ya da kaydır = çark. Klavye: 1'in solundaki tuş (Backquote) ya da farenin orta tuşu, çark açıkken 1–5. Kumanda: yön tuşu yukarı
   (yakında etkileşim yoksa), basılı tutunca sağ çubukla seç. Yarım kalan hamle (yerdeki silah, tutulan düşman, atılmış fener) düğmeyi kendine alır.
   Ortak araçlar: yem (düşmanı bir noktaya çeken yapay zekâ), kol/gövde pozu (GLB kemiğine), şerit (tek örgülü iz), ışığın yeri, süre rozeti.
   Yeni gerçek ışık yok. Ortak oyunda (NET.on) bütün hamleler kapalı: misafir düşmana hükmetmez. Kapatma: SET.hamle980=false, ?c980=0 hepsi, ?c93N=0 tek hamle. */
const HAMLE980=(()=>{
 const Q=location.search,off=/[?&]c980=0\b/.test(Q),M=[],AD={},S={btn:null,cark:null,p:null,ac:0,sec:-1,k:'',t:0,pt:0,pz:0,hiz:1,zn:null,err:{},rz:null},T3=THREE;
 PERSIST.push('hm980');
 const kapali=n=>off||new RegExp('[?&]c'+n+'=0\\b').test(Q);
 const on=()=>!off&&SET.hamle980!==false;
 /* hamle yapılabilecek yer */
 const yer=()=>on()&&MODE==='play'&&!!P&&!!P.rig&&!!Z&&Z.kind!=='town'&&!!Z.grid&&!Z.pvp&&!Z.prolog10&&!Z.train&&!Z.drill416&&!NET.on&&!(typeof IN27!=='undefined'&&IN27.on);
 const kayit=()=>{const h=P.hm980;return h&&typeof h==='object'?h:(P.hm980={s:'silah',g:{}});};
 const bir=(k,tr,en)=>{const h=kayit();h.g=h.g||{};if(h.g[k])return false;h.g[k]=1;msg(T16(tr,en));return true;};
 /* hamle kaydı: {k,no,ad,d,ikon,cd,hazir?,neden?,kullan,aktif?,sifirla?} */
 const ekle=m=>{if(kapali(m.no))return m;m.b=0;m.cb=1;M.push(m);M.sort((a,b)=>a.no-b.no);AD[m.k]=m;return m;};
 const secili=()=>AD[kayit().s]||M[0];
 const aktif=()=>{for(const m of M)if(m.aktif&&m.aktif())return m;return null;};
 const vs=()=>Object.assign({},skillInst(P.load[0]||CLASSES[P.cls].load[0]),{call:1,hm980:1});
 const RC={sovalye:0xff8a3a,cadi:0x8fd0ff,golge:0xb090ff,kan:0xff4a5a},renk=()=>RC[P.cls]||(CLASSES[P.cls]&&CLASSES[P.cls].rc)||0xff8a3a;
 const uygun=e=>e&&!e.dead&&!e.ally&&!e.gone&&!e.hidden&&!e.rise&&e.pvp==null;
 function bitti(m,s){m.b=m.cb=s==null?m.cd:s;ciz();if(S.btn&&m.b>0){const i=S.btn.querySelector('.cd');i.style.animation='none';void i.getBoundingClientRect();i.style.animation=`hm980cd ${m.b}s linear forwards`;}}
 function kullan(m){m=m||aktif()||secili();if(!m||!yer()||P.dead||PANEL||BOON_OPEN)return false;
  const a=m.aktif&&m.aktif();
  if(!a){if(P.roll>0||P.leap||P.dashS||P.whirl||P.ail.frozen>0||P.tpCast>0)return false;const x=aktif();if(x&&x!==m){x.kullan();ciz();return true;}
   if(m.b>0){titre();return false;}if(m.hazir&&!m.hazir()){titre();if(m.neden&&performance.now()-S.nt>1200){S.nt=performance.now();msg(m.neden());}return false;}if(P.riding)dismount(true);}
  let r=false;try{r=m.kullan()!==false;}catch(e){S.err[m.k]=String(e&&e.stack||e);console.warn('hamle980',m.k,e);}ciz();return r;}
 S.nt=0;
 function titre(){const b=S.btn;if(!b)return;b.classList.remove('yok');void b.offsetWidth;b.classList.add('yok');try{sfx('ui_close');}catch(e){}}

 /* ---------- düğme ve çark ---------- */
 const svg=m=>`<svg viewBox="0 0 48 48" aria-hidden="true">${m.ikon}</svg>`;
 const tus=()=>typeof LANG12!=='undefined'&&LANG12==='en'?'`':'"';
 function kur(){if(S.btn)return;const b=S.btn=document.createElement('button');b.id='hm980';b.type='button';b.innerHTML='<i class="ic"></i><svg class="hl" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29"/><circle class="cd" cx="32" cy="32" r="29"/></svg><kbd></kbd>';
  (document.getElementById('hud')||document.body).appendChild(b);
  b.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();e.stopPropagation();auInit();const r=b.getBoundingClientRect();bas({tip:'dok',id:e.pointerId,x:r.left+r.width/2,y:r.top+r.height/2});});
  b.addEventListener('contextmenu',e=>e.preventDefault());
  const c=S.cark=document.createElement('div');c.id='hmc980';c.innerHTML='<div class="orta"><b></b><small></small></div>';document.body.appendChild(c);}
 function ciz(){if(!S.btn)return;const g=yer()&&M.length>0&&!P.dead,a=g&&aktif(),m=a||(g&&secili());const k=g?m.k+(a?'!':'')+(m.b>0?'~':'')+(m.hazir&&!m.hazir()&&!a?'-':'')+(MOBILE?1:0):'';if(S.k===k)return;S.k=k;const b=S.btn;
  b.className=g?'ac'+(a?' ikinci':'')+(m.b>0&&!a?' bek':'')+(!a&&m.hazir&&!m.hazir()?' bos':''):'';if(g!==S.gv){S.gv=g;if(g)kac();}if(!g)return;b.querySelector('.ic').innerHTML=svg(a&&m.ikon2?{ikon:m.ikon2}:m);b.querySelector('kbd').textContent=MOBILE?'':tus();
  const cd=b.querySelector('.cd');cd.style.visibility=m.b>0&&!a?'':'hidden';if(m.b>0&&!a){cd.style.animation='none';void cd.getBoundingClientRect();cd.style.animation=`hm980cd ${m.cb}s linear forwards`;cd.style.animationDelay=`-${(m.cb-m.b).toFixed(2)}s`;}
  b.setAttribute('aria-label',T16(...(a&&m.ad2||m.ad)));}
 /* telefonda yer, beceri yayının dışındaki boşluktur: 2. ve 3. beceri düğmesinin arasından dışarı. Ölçü yalnız kat açılışında ve boyut değişince */
 function yerles(){const b=S.btn;if(!b)return;const f=i=>{const r=document.getElementById(i)?.getBoundingClientRect();return r&&r.width?[r.left+r.width/2,r.top+r.height/2,r.width/2]:null;};
  const a=f('s2'),c=f('s3'),o=f('s0');if(!document.body.classList.contains('hud-mob')||!a||!c||!o){b.style.left=b.style.top=b.style.bottom='';return;}
  const mx=(a[0]+c[0])/2,my=(a[1]+c[1])/2,dx=mx-o[0],dy=my-o[1],l=Math.hypot(dx,dy)||1,u=a[2]+27+9,h=Math.hypot(a[0]-c[0],a[1]-c[1])/2; let k=Math.max(20,Math.sqrt(Math.max(0,u*u-h*h)));
  while(k<150&&[a,c].some(q=>Math.hypot(mx+dx/l*k-q[0],my+dy/l*k-q[1])<q[2]+31))k+=3;/* büyük ekranda komşu düğmeye binmez */
  b.style.left=Math.round(mx+dx/l*k-26)+'px';b.style.top=Math.round(Math.max(30,my+dy/l*k-26))+'px';b.style.bottom='auto';kac();}
 /* bu düğme belirince ya da yer değiştirince etkileşim düğmesi (146) yeniden yer seçer; yoksa telefon dönünce eski yerine göre kaçmış kalıyordu */
 function kac(){try{if(typeof KUY146!=='undefined'&&KUY146.shown)placeCtx146();}catch(e){}}
 addEventListener('resize',()=>setTimeout(yerles,300));if(typeof KUY146!=='undefined'&&KUY146.obs)KUY146.obs.push('hm980');/* yakındaki sandık/kişi düğmesi bu düğmeden kaçar */
 /* çark: telefonda düğmenin çevresinde yelpaze, klavye ve kumandada ekranın ortasında tam halka */
 function acCark(){if(S.ac)return;S.ac=1;S.sec=-1;kur();const c=S.cark,f=S.p&&S.p.tip==='dok',n=M.length;c.querySelectorAll('.h').forEach(x=>x.remove());let cx=innerWidth/2,cy=innerHeight/2,R=Math.min(150,innerHeight*.30);
  if(f){cx=S.p.x;cy=S.p.y;R=104;}S.ox=cx;S.oy=cy;S.A=[];
  /* yelpaze ekranın içine bakar: düğmeden ekran ortasına giden yön ortada */
  const yon=Math.atan2(innerHeight*.42-cy,innerWidth*.40-cx);
  M.forEach((m,i)=>{const a=f?yon+(i-(n-1)/2)*.60:-Math.PI/2+i/n*6.2832;S.A.push(a);const h=document.createElement('div');h.className='h'+(m===secili()?' se':'')+(m.b>0||m.hazir&&!m.hazir()?' yo':'');h.style.left=cx+Math.cos(a)*R+'px';h.style.top=cy+Math.sin(a)*R+'px';h.innerHTML=svg(m)+`<u>${i+1}</u>`;c.appendChild(h);});
  const o=c.querySelector('.orta');if(f){o.style.left=Math.max(150,cx-R-190)+'px';o.style.top=Math.max(64,cy-R-54)+'px';}else{o.style.left=cx+'px';o.style.top=cy+'px';}
  c.className='ac'+(f?' yel':'');yazi(M.indexOf(secili()));sfx('ui_open');}
 function yazi(i){const m=M[i];if(!m||!S.cark)return;const o=S.cark.querySelector('.orta');o.querySelector('b').textContent=T16(...m.ad);o.querySelector('small').textContent=m.b>0?T16(`${Math.ceil(m.b)} sn sonra hazır`,`ready in ${Math.ceil(m.b)}s`):m.hazir&&!m.hazir()&&m.neden?m.neden():T16(...m.d);}
 function isaret(i){if(i===S.sec)return;S.sec=i;const L=S.cark.querySelectorAll('.h');L.forEach((x,j)=>x.classList.toggle('on',j===i));if(i>=0){yazi(i);try{sfx('ui_tab');}catch(e){}if(MOBILE&&navigator.vibrate)try{navigator.vibrate(8);}catch(e){}}}
 function acidan(dx,dy,esik){if(Math.hypot(dx,dy)<esik){isaret(-1);return;}const a=Math.atan2(dy,dx);let b=-1,bd=S.p&&S.p.tip==='dok'?.62:9;S.A.forEach((q,i)=>{const d=Math.abs(Math.atan2(Math.sin(a-q),Math.cos(a-q)));if(d<bd){bd=d;b=i;}});isaret(b);}
 function kapat(){S.ac=0;if(S.cark)S.cark.className='';}
 function bas(p){if(S.p||!yer()||P.dead||PANEL||BOON_OPEN)return false;S.p=Object.assign(p,{t:performance.now()});S.btn&&S.btn.classList.add('bas');return true;}
 function birak(iptal){const p=S.p;if(!p)return;S.p=null;S.btn&&S.btn.classList.remove('bas');if(S.ac){const m=M[S.sec];kapat();if(m&&!iptal){kayit().s=m.k;S.k='';ciz();kullan(m);}}else if(!iptal)kullan();}
 function secNo(i){const m=M[i];if(!m)return;S.sec=i;birak();}
 addEventListener('pointermove',e=>{const p=S.p;if(!p)return;if(p.tip==='dok'){if(e.pointerId!==p.id)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!S.ac&&Math.hypot(dx,dy)>26)acCark();if(S.ac)acidan(dx,dy,30);}else if(p.tip!=='kum'){if(p.mx==null){p.mx=e.clientX;p.my=e.clientY;}if(S.ac)acidan(e.clientX-p.mx,e.clientY-p.my,26);}},{passive:true});
 const kalk=e=>{const p=S.p;if(p&&(p.tip==='dok'&&e.pointerId===p.id||p.tip==='fare'&&e.button===1))birak(e.type==='pointercancel');};
 addEventListener('pointerup',kalk);addEventListener('pointercancel',kalk);addEventListener('blur',()=>birak(true));
 const yaziAlani=()=>{const a=document.activeElement;return a&&(/INPUT|TEXTAREA|SELECT/.test(a.tagName)||a.isContentEditable);};
 addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===1&&e.target===touchEl&&yer()){e.preventDefault();e.stopPropagation();bas({tip:'fare',mx:e.clientX,my:e.clientY});}},true);
 addEventListener('mousedown',e=>{if(e.button===1&&e.target===touchEl&&yer())e.preventDefault();},true);
 addEventListener('keydown',e=>{if(yaziAlani())return;if(S.p&&S.p.tip==='tus'&&/^Digit[1-5]$/.test(e.code)){e.preventDefault();e.stopImmediatePropagation();secNo(+e.code.slice(5)-1);return;}
  if(S.p&&e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();birak(true);return;}
  if((e.code==='Backquote'||e.code==='IntlBackslash')&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&yer()&&!PANEL){e.preventDefault();e.stopImmediatePropagation();if(bas({tip:'tus',kod:e.code})&&INP.mouse){S.p.mx=INP.cx;S.p.my=INP.cy;}}},true);
 addEventListener('keyup',e=>{if(S.p&&S.p.tip==='tus'&&e.code===S.p.kod)birak();},true);
 if(typeof KB12!=='undefined')KB12.push([T16('Hamle (basılı tut: çark)','Move (hold: wheel)'),'Backquote']);
 /* kumanda: yukarı yön tuşu. Yakında etkileşim varsa eskisi gibi etkileşir */
 {const _up=updatePad;updatePad=function(dt){try{const g=yer()&&!PANEL&&padGet(),b=g&&g.buttons[12],v=!!b&&(b.pressed||b.value>.5);if(S.p&&S.p.tip==='kum'){if(!v||!g)birak(!g);else if(S.ac)acidan(g.axes[2]||0,g.axes[3]||0,.45);}else if(v&&!S.pv&&!S.p&&!nearestInter()&&!(typeof kart131==='function'&&kart131()))bas({tip:'kum'});S.pv=v;}catch(e){}return _up.apply(this,arguments);};}

 /* ---------- süre rozeti: tek öğe, çubuğu CSS oynatır ---------- */
 function rozet(t,sn,c){let r=S.rz;if(!r){r=S.rz=document.createElement('div');r.id='hmr980';r.innerHTML='<b></b><i></i>';(document.getElementById('hud')||document.body).appendChild(r);}
  if(!t){r.className='';return;}r.firstChild.textContent=t;r.style.setProperty('--c',c||'#e0a04a');r.className='ac';const i=r.lastChild;i.style.animation='none';void i.getBoundingClientRect();i.style.animation=sn>0?`hm980r ${sn}s linear forwards`:'none';}

 /* ---------- yem: düşman oyuncuyu bırakır, bir noktaya koşar ve orayı döver; kor=1 ise kördür, sendeler, yanındakine vurur ---------- */
 function yem(e,q){if(!uygun(e)||e.boss||e.lord||e.guard&&q.kor!==1)return false;q.a=Math.random()*6.283;q.r=.75+Math.random()*.55;q.w=0;e.dc980=q;e.act=null;e.onAct=null;e.aggro=true;e.ch622=null;return true;}
 function yemAI(e,q,dt,slow){q.t-=dt;e.lodSkip621=0;if(q.t<=0||q.bit&&q.bit()){e.dc980=null;e.act=null;e.cd=.3;if(q.son)q.son(e);return null;}
  if(e.act){e.actT+=dt;if(!e.hitDone&&e.actT>e.actDur*.55){e.hitDone=1;if(q.kor){let o=null,m=2+(e.r||.4);for(const u of Z.enemies)if(u!==e&&uygun(u)){const d=dist(u.x,u.z,e.x,e.z);if(d<m){m=d;o=u;}}if(o){o.hp-=e.dmg*1.6;o.flash=.09;o.hurt=1;sparks(o.x,1,o.z,[[.7,.2,.15]],LOW?2:5,2,.3,.08);sfx('hit');if(o.hp<=0)killEnemy(o);}}else if(q.vur)q.vur(e);}if(e.actT>=e.actDur){e.act=null;e.cd=R(.5,1);}return 0;}
  if(q.kor){q.w-=dt;if(q.w<=0){q.w=R(.35,.9);q.a+=R(-1.6,1.6);q.dur=chance(.3);/* sesin geldiği yere, yani en yakın gölgeye döner */let kb=null,km=4.5;for(const u of Z.enemies)if(u!==e&&uygun(u)){const d=dist(u.x,u.z,e.x,e.z);if(d<km){km=d;kb=u;}}if(kb&&chance(.7)){q.a=Math.atan2(kb.x-e.x,kb.z-e.z)+R(-.35,.35);q.dur=false;}if(e.cd<=0&&(kb&&km<1.9+(e.r||.4)?chance(.8):chance(.25))){e.face=q.a;enemyAct(e,e.rig.kind==='beast'?'bite':e.rig.weapon?'swing':'claw',.55);return 0;}}e.face=q.a;if(q.dur)return 0;const s=e.spd*.45*slow*dt,x=e.x,z=e.z;moveEnt(e,Math.sin(q.a)*s,Math.cos(q.a)*s,e.r);if(Math.hypot(e.x-x,e.z-z)<s*.4)q.a+=2.2;return e.spd*.45;}
  const X=q.x+Math.sin(q.a)*(q.r+e.r),K=q.z+Math.cos(q.a)*(q.r+e.r),gx=X-e.x,gz=K-e.z,g=Math.hypot(gx,gz),h=Math.hypot(q.x-e.x,q.z-e.z);
  if(g>.35&&h>.55+e.r){const s=Math.min(g,e.spd*1.18*slow*dt),x=e.x,z=e.z;moveEnt(e,gx/g*s,gz/g*s,e.r);if(Math.hypot(e.x-x,e.z-z)<s*.35){q.a+=.9;const y=e.tm.lane||1;moveEnt(e,gz/g*s*y,-gx/g*s*y,e.r);if(Math.hypot(e.x-x,e.z-z)<s*.5)e.tm.lane=-y;}e.face=Math.atan2(gx,gz);return e.spd*1.1;}
  e.face=Math.atan2(q.x-e.x,q.z-e.z);if(e.cd<=0)enemyAct(e,e.rig.kind==='beast'?'bite':e.rig.weapon?'swing':'claw',.6);return 0;}
 {const _ba=basicAI;basicAI=function(e,dt,d,dx,dz,slow){const q=e&&e.dc980;if(q&&!e.boss){const r=yemAI(e,q,dt,slow);if(r!=null)return r;}return _ba.apply(this,arguments);};}
 /* fark edilmeme: her kural (e)=>true ise düşman seni göremez */
 const GIZ=[];const gizli=e=>{for(const f of GIZ)if(f(e))return true;return false;};
 {const _ag=aggro;aggro=function(e){if(e&&!e.boss&&GIZ.length&&gizli(e))return;return _ag.apply(this,arguments);};}
 ON.add('enemies',()=>{if(!GIZ.length||!Z)return;for(const e of Z.enemies)if(e.aggro&&!e.dead&&!e.boss&&!e.dc980&&gizli(e)){e.aggro=false;e.act=null;e.onAct=null;e.ch622=null;e.tm.al=.3;}},20,'hamle980g');
 ON.add('hurt',(d,src,el,kind)=>{if(src&&src.dc980&&src.dc980.kor&&kind==='attack'&&chance(.85)){dmgNum(P.x,P.z,T16('Iska','Miss'),'evade',false,2);return 0;}},40,'hamle980k');
 {const _ms=mSpeed;mSpeed=function(){return _ms.apply(this,arguments)*S.hiz;};}

 /* ---------- poz: kahramanın GLB kollarını ve belini, bütün hareket katmanlarından sonra, çizimden hemen önce çevirir ----------
    kol('R',[üst kol yönü],[ön kol yönü],ağırlık): yön kahramanın baktığı yöne göre (x sağ, y yukarı, z ileri). Her karede yeniden istenir. */
 const KL={R:{w:0,u:new T3.Vector3(),l:new T3.Vector3()},L:{w:0,u:new T3.Vector3(),l:new T3.Vector3()}},BL={y:0,x:0},v1=new T3.Vector3(),v2=new T3.Vector3(),q1=new T3.Quaternion(),q2=new T3.Quaternion(),q3=new T3.Quaternion(),UP=new T3.Vector3(0,1,0),SX=new T3.Vector3();
 const KE={R:['upperarm_l','lowerarm_l','hand_l'],L:['upperarm_r','lowerarm_r','hand_r']};
 const kol=(k,u,l,w)=>{const o=KL[k];o.w=w==null?1:w;o.u.set(...u).normalize();o.l.set(...l).normalize();};
 const bel=(y,x)=>{BL.y=y;BL.x=x||0;};
 function dondur(b,q,w){/* dünya çarpanı q'yu kemiğe yaz */b.getWorldQuaternion(q2);q3.copy(q).multiply(q2);b.parent.getWorldQuaternion(q2).invert();q3.premultiply(q2).normalize();b.quaternion.slerp(q3,w);b.updateMatrixWorld(true);}
 function cevir(b,c,d,w){v1.setFromMatrixPosition(b.matrixWorld);v2.setFromMatrixPosition(c.matrixWorld).sub(v1).normalize();q1.setFromUnitVectors(v2,d);dondur(b,q1,w);}
 function pozla(r,K){if(!(KL.R.w>0||KL.L.w>0||BL.y||BL.x))return;const by=K.b980||(K.b980=K.bones.reduce((o,e)=>(o[e.n]=e.b,o),{})),a=r.yaw.rotation.y;
  if((BL.y||BL.x)&&by.spine_02){q1.setFromAxisAngle(UP,BL.y);SX.set(Math.cos(a),0,-Math.sin(a));q2.setFromAxisAngle(SX,BL.x);q1.multiply(q2);dondur(by.spine_02,q1.clone(),1);}
  for(const k in KL){const o=KL[k];if(!(o.w>0))continue;const[u,l,h]=KE[k].map(n=>by[n]);if(!u||!l||!h)continue;const D=q=>SX.copy(q).set(-q.x,q.y,q.z).applyAxisAngle(UP,a);cevir(u,l,D(o.u),o.w);cevir(l,h,D(o.l),o.w);}}
 if(typeof applyStance180==='function'){const _s=applyStance180;applyStance180=function(r,K){const o=_s.apply(this,arguments);try{if(P&&r===P.rig&&MODE==='play'){pozla(r,K);for(const f of API.cizim)f(r,K);}}catch(e){if(!S.err.poz){S.err.poz=String(e&&e.stack||e);console.warn('hamle980 poz',e);}}return o;};}
 const elYer=(k,o)=>{const K=P.rig.kg170,b=K&&K.b980&&K.b980[KE[k][2]];if(b)return o.setFromMatrixPosition(b.matrixWorld);const h=k==='R'?P.rig.handR:P.rig.handL;if(h){h.updateWorldMatrix(true,false);return o.setFromMatrixPosition(h.matrixWorld);}return o.set(P.x,1.1,P.z);};

 /* ---------- şerit: tek örgü, sabit tampon; uçan şeyin ardında yukarı bakan iz ---------- */
 class Serit{constructor(n,ad){this.n=n;this.L=[];const g=this.g=new T3.BufferGeometry();this.p=new Float32Array(n*9);this.c=new Float32Array(n*9);g.setAttribute('position',new T3.BufferAttribute(this.p,3).setUsage(T3.DynamicDrawUsage));g.setAttribute('color',new T3.BufferAttribute(this.c,3).setUsage(T3.DynamicDrawUsage));const I=[];for(let i=0;i<n-1;i++){const a=i*3;for(const b of [a,a+1])I.push(b,b+1,b+3,b+1,b+4,b+3);}g.setIndex(I);
   this.m=new T3.Mesh(g,new T3.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,fog:false}));this.m.frustumCulled=false;this.m.renderOrder=6;this.m.name=ad||'serit980';this.m.visible=false;this.m.userData.keep12=1;this.P=Array.from({length:n},()=>({x:0,y:0,z:0,nx:0,nz:0,t:9}));this.i=0;this.r=[1,.5,.15];this.gen=.3;this.om=.25;}
  renk(h){this.r=hexArr(h);return this;}
  ekle(x,y,z){const o=this.P[this.i%this.n],b=this.P[(this.i+this.n-1)%this.n];const dx=x-b.x,dz=z-b.z,l=Math.hypot(dx,dz)||1;o.x=x;o.y=y;o.z=z;o.nx=-dz/l;o.nz=dx/l;o.t=0;this.i++;this.k=1;if(this.m.parent!==scene)scene.add(this.m);}
  sil(){for(const o of this.P)o.t=9;this.m.visible=false;this.i=0;}
  tik(dt){if(!this.i)return;let c=0,n=Math.min(this.n,this.i);for(let j=0;j<n;j++){const o=this.P[(this.i-1-j)%this.n];o.t+=dt;const k=Math.max(0,1-o.t/this.om);if(k<=0){n=j;break;}const w=this.gen*k*Math.min(1,.12+j*.3),a=j*9,p=this.p,c9=this.c;/* ortası parlak, iki kenarı sönük: düz levha gibi durmaz */p[a]=o.x+o.nx*w;p[a+1]=o.y+w*.35;p[a+2]=o.z+o.nz*w;p[a+3]=o.x;p[a+4]=o.y;p[a+5]=o.z;p[a+6]=o.x-o.nx*w;p[a+7]=o.y-w*.35;p[a+8]=o.z-o.nz*w;for(let q=0;q<3;q++){c9[a+q]=c9[a+6+q]=0;c9[a+3+q]=this.r[q]*k*k*.8;}c++;}
   this.m.visible=c>1;if(c>1){this.g.setDrawRange(0,(c-1)*12);this.g.attributes.position.needsUpdate=this.g.attributes.color.needsUpdate=true;}else if(!c)this.i=0;}}

 /* ---------- kare ---------- */
 const TIK=[];
 XTICK.push(dt=>{if(off||!P||!Z)return;
  KL.R.w=KL.L.w=0;BL.y=BL.x=0;S.hiz=1;if(!S.btn&&MODE==='play')kur();
  if(S.zn!==Z){S.zn=Z;API.isikYer=null;for(const m of M){if(m.sifirla)try{m.sifirla();}catch(e){console.warn('hamle980',m.k,e);}}GIZ.length=0;rozet('');if(S.p)birak(true);S.k='?';S.ipt=5;S.yt=.4;}
  const y=yer();if(MODE!=='play')return;
  if(y&&dt>0)for(const m of M)if(m.b>0&&(m.b-=dt)<=0){m.b=0;S.k='?';}
  for(const f of TIK){if(S.err[f.ad])continue;try{f.f(dt,y);}catch(e){S.err[f.ad]=String(e&&e.stack||e);console.warn('hamle980',f.ad,e);}}
  if(S.p){if(!y||P.dead||PANEL)birak(true);else if(!S.ac&&performance.now()-S.p.t>230)acCark();if(S.ac&&dt>0)SLOW=Math.max(SLOW,.09);}
  if((S.pt-=dt)<=0){S.pt=.15;ciz();}if(S.yt>0&&(S.yt-=dt)<=0)yerles();
  if(y&&S.ipt>0&&(S.ipt-=dt)<=0&&!Z.boss)bir('ilk',MOBILE?'<b>Yeni: hamleler.</b> Yuvarlak düğmeye dokun, hamleyi yap. Basılı tutup kaydır, başka hamle seç.':`<b>Yeni: hamleler.</b> ${tus()} tuşu hamleyi yapar. Basılı tut, beş hamleden birini seç.`,MOBILE?'<b>New: moves.</b> Tap the round button to use one. Hold and slide to pick another.':`<b>New: moves.</b> Press ${tus()} to use one. Hold it to pick from five.`);
 });
 /* ışık: fener elden çıkınca oyuncunun tek ışığı onunla gider (yeni ışık yok). 831 gölge haritası da aynı yeri okur */
 {const _uv=updatePlayerVisual;updatePlayerVisual=function(){const r=_uv.apply(this,arguments);const o=API.isikYer;if(o&&MODE==='play'){torch.position.set(o.x,o.y,o.z);torch.intensity*=o.k;}if(API.gorsel.length)for(const f of API.gorsel)try{f(arguments[0]||0);}catch(e){if(!S.err.gor){S.err.gor=String(e&&e.stack||e);console.warn('hamle980',e);}}return r;};}
 {const _sh=setHTML;setHTML=function(){const a=on();return _sh.apply(this,arguments)+`<div class="li"><span>${T16('Dövüş hamleleri','Combat moves')}<br><small style="opacity:.7">${T16('Silahını çağır, canlı siper, külü savur, feneri fırlat, kül ikizi, ölünün yüzü, ruhunla dön.','Recall your weapon, living shield, throw ash, throw the lantern, ash twin, dead face, return as a soul.')}</small></span><button class="btn sm${a?' pri':''}" data-b980="1">${a?T16('Açık','On'):T16('Kapalı','Off')}</button></div>`;};}
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-b980]')){SET.hamle980=!on();saveSet();S.zn=null;renderPanel();}});
 const API={S,M,AD,on,yer,ekle,kullan,bitti,kayit,bir,vs,renk,uygun,yem,GIZ,rozet,kol,bel,elYer,Serit,ciz,yerles,isikYer:null,cizim:[],gorsel:[],tik:(ad,f)=>TIK.push({ad,f}),aktif,secili,acCark,kapat,bas,birak,secNo,kapali};
 return API;
})();
