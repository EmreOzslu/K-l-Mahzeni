/* 584 · Dokunmatik rahatlık: telefonda 50 küçük iyileştirme (Emre, 14 Ara: "mobil oyun deneyimini ekran açısından geliştirecek, rahatlatacak 50 öneri").
   Yalnız dokunmatik cihazda çalışır (TOUCH68 || MOBILE); masaüstünde hiçbir sınıf, dinleyici etkisi ya da stil devreye girmez.
   Tek ana anahtar: SET.mr584===false → hepsi kapalı (Ayarlar → Kontrol → Dokunmatik rahatlık). Alt ayarlar SET.m584 nesnesinde.
   Kare başına iş YOK: joystick yalnız pointermove'da (oyunun kendi işleyicisinden sonra) vektörü yeniden eşler; geri kalanı
   olay, MutationObserver ya da 1–30 sn'lik zamanlayıcıyla çalışır. Sıcak fonksiyon (renderPanel/useSkill…) sarmalanmaz. */
const MR584=(()=>{
 const DEF={wl:1,dz:1,crv:1,snap:0,fix:0,hs:1,beat:1,fade:1,txt:1,big:0,op:1,clk:1,mola:60,eye:0,jc:0,tip:0};
 const DZ=[.08,.15,.24],OPA=[1,.85,.7],HS=[.6,1,1.6],MOLA=[0,45,60,90],EYE=['','warm','dim','auto'];
 const touch=()=>{try{return !!((typeof TOUCH68!=='undefined'&&TOUCH68)||(typeof MOBILE!=='undefined'&&MOBILE));}catch(e){return false;}};
 const C=()=>{if(typeof SET==='undefined')return Object.assign({},DEF);if(!SET.m584||typeof SET.m584!=='object')SET.m584={};for(const k in DEF)if(SET.m584[k]==null)SET.m584[k]=DEF[k];return SET.m584;};
 const on=()=>typeof SET!=='undefined'&&SET.mr584!==false&&touch();
 const playing=()=>typeof MODE!=='undefined'&&MODE==='play';
 const ios=()=>{try{return /iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}catch(e){return false;}};
 const tx=(tr,en)=>typeof T16==='function'?T16(tr,en):tr;
 const note=h=>{try{if(typeof msg==='function')msg(h);}catch(e){}};
 const save=()=>{try{if(typeof saveSet==='function')saveSet();}catch(e){}};
 const S={vib:null,joy:null,edge:false,lastEnd:null,beatN:0,beatLow:false,playMs:0,lastTick:0,nightSaid:false,batSaid:false,lock:null,wasFull:false,fl:[0,0,0,0]};

 /* 16–18 · joystick vektörü: ölü bölge, yumuşak eğri, 8 yöne yapışma. Çıkış oyunun .15 eşiğinin üstünden başlar. */
 function stick(vx,vy,c){
  c=c||C();const l=Math.hypot(vx,vy);if(!(l>0))return [0,0];
  const dz=DZ[c.dz]??.15;if(l<dz)return [0,0];
  let k=Math.min(1,(l-dz)/(1-dz));if(c.crv)k=Math.pow(k,1.35);
  const m=.16+.84*k;let a=Math.atan2(vy,vx);
  if(c.snap){const q=Math.PI/4,n=Math.round(a/q)*q;if(Math.abs(a-n)<.21)a=n;}
  return [Math.cos(a)*m,Math.sin(a)*m];
 }
 /* 19–20 · joystick merkezi: sabit modda sabit nokta, serbest modda ekran kenarından içeri */
 function center(x,y,c,W,H){
  c=c||C();W=W||innerWidth;H=H||innerHeight;const pad=Math.round(Math.max(56,Math.min(W,H)*.14));
  if(c.fix)return [pad+28,H-pad-28];
  return [Math.max(pad,Math.min(W*.58-8,x)),Math.max(pad,Math.min(H-pad,y))];
 }
 /* 28 · titreşim gücü: tüm navigator.vibrate çağrılarını ölçekler */
 function scaleVib(p,c){
  const f=HS[(c||C()).hs]??1;if(f===1)return p;
  if(Array.isArray(p))return p.map((v,i)=>i%2?v:Math.max(1,Math.round(v*f)));
  return typeof p==='number'&&p>0?Math.max(1,Math.round(p*f)):p;
 }
 const buzz=p=>{try{if(typeof SET!=='undefined'&&SET.hap===false)return;navigator.vibrate&&navigator.vibrate(p);}catch(e){}};

 /* sınıflar: html.m584 (ana), body.m584f/t/b/clk (alt seçenekler). Yalnız ayar değişince ve 2 sn'de bir yeniden hesaplanır. */
 function apply(){
  try{
   const h=document.documentElement,b=document.body;if(!h||!b)return;const o=on(),c=C();
   h.classList.toggle('m584',o);h.classList.toggle('m584ios',o&&ios());
   b.classList.toggle('m584f',o&&!!c.fade&&SET.cbt67!==false);
   b.classList.toggle('m584t',o&&!!c.txt);b.classList.toggle('m584b',o&&!!c.big);b.classList.toggle('m584o',o&&(OPA[c.op]??1)<1);
   b.style.setProperty('--m584op',o?String(OPA[c.op]??1):'1');
   eye();clock();ghost();
  }catch(e){}
 }

 /* 1 · ekran açık kalsın (Wake Lock): oyun sırasında, görünürken */
 async function wake(){
  try{
   const want=on()&&C().wl&&playing()&&!document.hidden&&'wakeLock' in navigator;
   if(want&&!S.lock){S.lock=1;S.lock=await navigator.wakeLock.request('screen');S.lock.addEventListener('release',()=>{S.lock=null;});}
   else if(!want&&S.lock&&S.lock.release){const l=S.lock;S.lock=null;await l.release();}
  }catch(e){S.lock=null;}
 }

 /* 13–14 · saat ve pil */
 let batt=null;
 function clock(){
  try{
   let el=document.getElementById('clk584');const show=on()&&C().clk&&playing();
   if(!show){if(el)el.hidden=true;return;}
   if(!el){el=document.createElement('div');el.id='clk584';el.setAttribute('aria-hidden','true');document.body.appendChild(el);}
   const d=new Date(),t=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
   const p=batt?Math.round(batt.level*100):null;
   el.textContent=t+(p!=null?' · %'+p+(batt.charging?'+':''):'');el.hidden=false;
   if(batt&&!batt.charging&&p!=null&&p<=15&&!S.batSaid&&SET.fps!==30){S.batSaid=true;note(tx('Pil %'+p+'. Ayarlar → Görüntü → 30 FPS seçersen oyun daha az pil harcar.','Battery at '+p+'%. Settings → Display → 30 FPS uses less power.'));}
  }catch(e){}
 }

 /* 22 · yeni oyuncuya joystick yeri: ilk 3 kullanımda sol altta soluk halka */
 function ghost(){
  try{
   let g=document.getElementById('gh584');const c=C();
   const show=on()&&playing()&&c.jc<3&&document.body.classList.contains('hud-mob')&&!(typeof INP!=='undefined'&&INP.joy);
   if(!show){if(g)g.hidden=true;return;}
   if(!g){g=document.createElement('div');g.id='gh584';g.setAttribute('aria-hidden','true');g.innerHTML='<i></i>';document.body.appendChild(g);}
   const [x,y]=center(0,innerHeight,Object.assign({},c,{fix:1}));g.style.left=x+'px';g.style.top=y+'px';g.hidden=false;
  }catch(e){}
 }

 /* 44–46 · göz rahatlığı katmanı (tıklamayı geçirir) */
 function eye(){
  try{
   let m=EYE[C().eye]||'';if(m==='auto'){const hr=new Date().getHours();m=hr>=22||hr<7?'warm':'';}
   if(!on())m='';let el=document.getElementById('eye584');
   if(!m){if(el)el.hidden=true;return;}
   if(!el){el=document.createElement('div');el.id='eye584';el.setAttribute('aria-hidden','true');document.body.appendChild(el);}
   el.className=m;el.hidden=false;
  }catch(e){}
 }

 /* 42–43 · mola hatırlatıcısı ve gece yarısı (yalnız savaş dışında, ölüyken değil) */
 function mola(){
  const now=Date.now(),dt=S.lastTick?Math.min(60000,now-S.lastTick):0;S.lastTick=now;
  if(!on()||!playing()||document.hidden)return;S.playMs+=dt;
  const calm=!document.body.classList.contains('cbt67')&&!(typeof P!=='undefined'&&P&&P.dead);
  const lim=MOLA.includes(C().mola)?C().mola:60;
  if(lim&&S.playMs>=lim*60000&&calm){S.playMs=0;note(tx(lim+' dakikadır oynuyorsun. Kısa bir mola gözlerine ve ellerine iyi gelir.','You have played for '+lim+' minutes. A short break helps your eyes and hands.'));buzz([20,80,20]);}
  const hr=new Date().getHours();if(hr===0&&!S.nightSaid&&calm&&S.playMs>60000){S.nightSaid=true;note(tx('Gece yarısını geçti. Oyun kaydediliyor, istersen yarın kaldığın yerden devam edersin.','It is past midnight. Your game is saved, you can continue tomorrow.'));}
 }

 /* 30 · can %25 altında kalp atışı (savaşta, en çok 6 kez; can %40 üstüne çıkınca yeniden kurulur) */
 function beat(){
  try{
   if(!on()||!C().beat||!playing()||typeof P==='undefined'||!P||P.dead||typeof ST==='undefined')return;
   const r=P.hp/Math.max(1,ST.maxHp||1);
   if(r>.4){S.beatLow=false;S.beatN=0;return;}
   if(r<.25&&document.body.classList.contains('cbt67')&&S.beatN<6){S.beatLow=true;S.beatN++;buzz([22,110,30]);}
  }catch(e){}
 }

 /* 9 · tam ekrandan istemeden çıkış: 6 sn "Tam ekrana dön" */
 function fsBack(){
  try{
   const full=!!document.fullscreenElement;
   if(full){S.wasFull=true;const x=document.getElementById('fs584');if(x)x.hidden=true;return;}
   if(!S.wasFull||!on()||!playing()||document.documentElement.classList.contains('apk')||!document.fullscreenEnabled)return;
   S.wasFull=false;let b=document.getElementById('fs584');
   if(!b){b=document.createElement('button');b.id='fs584';b.className='btn sm';b.textContent=tx('Tam ekrana dön','Back to full screen');
    b.onclick=()=>{b.hidden=true;try{const p=document.documentElement.requestFullscreen({navigationUI:'hide'});p&&p.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{});}catch(e){}}).catch(()=>{});}catch(e){}};
    document.body.appendChild(b);}
   b.hidden=false;clearTimeout(S.fsT);S.fsT=setTimeout(()=>{b.hidden=true;},6000);
  }catch(e){}
 }

 /* 39–40 · panel: en üste dön düğmesi, açık sekme görünür */
 function panelSync(){
  try{
   const pb=document.getElementById('pBody'),pn=document.getElementById('panel');if(!pb||!pn)return;
   for(const bar of [document.getElementById('pTabs'),pb.querySelector('.tabs15')]){
    const a=bar&&bar.querySelector('.on');if(!a||bar.scrollWidth<=bar.clientWidth)continue;
    const l=a.offsetLeft-bar.offsetLeft,r=l+a.offsetWidth;if(l<bar.scrollLeft)bar.scrollLeft=l-8;else if(r>bar.scrollLeft+bar.clientWidth)bar.scrollLeft=r-bar.clientWidth+8;
   }
   let up=document.getElementById('top584');
   if(!up){up=document.createElement('button');up.id='top584';up.type='button';up.className='btn sm';up.textContent='▲';up.setAttribute('aria-label',tx('En üste dön','Back to top'));up.hidden=true;
    up.onclick=()=>{try{pb.scrollTo({top:0,behavior:'smooth'});}catch(e){pb.scrollTop=0;}};pn.appendChild(up);
    pb.addEventListener('scroll',()=>{up.hidden=!(on()&&pb.scrollTop>600);},{passive:true});}
   up.hidden=!(on()&&pb.scrollTop>600);
  }catch(e){}
 }

 /* ayar satırı (Ayarlar → Kontrol; 99zzzzz_set15 "Dokunmatik" sözcüğüyle sekmeye koyar) */
 function rowHTML(){
  if(!touch())return '';const c=C(),m=SET.mr584!==false;
  const b=(k,v,t,o)=>`<button class="btn sm${o?' pri':''}" data-m584="${k}:${v}">${t}</button>`;
  const yn=k=>b(k,1,tx('açık','on'),!!c[k])+b(k,0,tx('kapalı','off'),!c[k]);
  const pick=(k,a)=>a.map((t,i)=>b(k,i,t,c[k]===i)).join('');
  let h=`<div class="sub">${tx('Dokunmatik rahatlık','Touch comfort')}</div><div class="clw"><div class="row">${tx('Dokunmatik rahatlık','Touch comfort')} ${b('mr',1,tx('açık','on'),m)}${b('mr',0,tx('kapalı','off'),!m)}${b('pre',1,tx('Önerilen telefon ayarları','Recommended phone settings'),0)}</div>`;
  if(m)h+=`<div class="row">${tx('Ekran açık kalsın','Keep screen on')} ${yn('wl')}</div>
<div class="row">${tx('Joystick ölü bölgesi','Stick dead zone')} ${pick('dz',[tx('küçük','small'),tx('orta','medium'),tx('büyük','large')])}</div>
<div class="row">${tx('Joystick tepkisi','Stick response')} ${b('crv',0,tx('doğrusal','linear'),!c.crv)}${b('crv',1,tx('yumuşak','smooth'),!!c.crv)}</div>
<div class="row">${tx('8 yöne yapışma','8-way snap')} ${yn('snap')}</div>
<div class="row">${tx('Sabit joystick','Fixed stick')} ${yn('fix')}</div>
<div class="row">${tx('Titreşim gücü','Vibration strength')} ${pick('hs',[tx('hafif','light'),tx('orta','medium'),tx('güçlü','strong')])}${b('try',1,tx('Dene','Test'),0)}</div>
<div class="row">${tx('Düşük canda kalp atışı titreşimi','Low health heartbeat')} ${yn('beat')}</div>
<div class="row">${tx('Savaş dışında tuşları soluklaştır','Dim buttons out of combat')} ${yn('fade')}</div>
<div class="row">${tx('HUD yazı konturu','HUD text outline')} ${yn('txt')}</div>
<div class="row">${tx('Büyük can ve ruh sayıları','Large health numbers')} ${yn('big')}</div>
<div class="row">${tx('Bilgi alanı saydamlığı','Info area opacity')} ${pick('op',['%100','%85','%70'])}</div>
<div class="row">${tx('Saat ve pil','Clock and battery')} ${yn('clk')}</div>
<div class="row">${tx('Mola hatırlatıcısı','Break reminder')} ${MOLA.map(v=>b('mola',v,v?v+tx(' dk',' min'):tx('kapalı','off'),c.mola===v)).join('')}</div>
<div class="row">${tx('Göz rahatlığı','Eye comfort')} ${pick('eye',[tx('kapalı','off'),tx('sıcak','warm'),tx('loş','dim'),tx('gece otomatik','auto at night')])}</div>`;
  return h+'</div>';
 }
 function onSetClick(k,v){
  const c=C();v=Number(v);
  if(k==='mr'){SET.mr584=!!v;}
  else if(k==='pre'){SET.fs12=1.15;SET.tb12=1.15;SET.shkM=.5;SET.hap=true;SET.mr584=true;Object.assign(c,{wl:1,crv:1,txt:1,beat:1,fade:1});try{if(typeof a11yApply12==='function')a11yApply12();}catch(e){}note(tx('Telefon ayarları uygulandı: yazı ve tuşlar %115, sarsıntı %50, titreşim açık.','Phone settings applied: text and buttons 115%, shake 50%, vibration on.'));}
  else if(k==='try'){buzz([30,60,30]);return;}
  else if(k==='mola'){c.mola=MOLA.includes(v)?v:60;S.playMs=0;}
  else if(k in c)c[k]=v;
  save();apply();wake();try{if(typeof renderPanel==='function')renderPanel();}catch(e){}
 }

 function init(){
  if(!touch()||typeof document==='undefined'||!document.addEventListener)return;
  C();
  /* 28 · titreşim ölçeği */
  try{if(navigator.vibrate&&!S.vib){S.vib=navigator.vibrate.bind(navigator);navigator.vibrate=function(p){return S.vib(on()?scaleVib(p):p);};}}catch(e){}
  /* 2 · iPhone iki parmak sayfa yakınlaştırması */
  for(const t of ['gesturestart','gesturechange'])document.addEventListener(t,e=>{if(on())e.preventDefault();},{passive:false});
  /* 24 · klavyede Git/Enter → klavye kapanır (tek satırlık alanlar) */
  document.addEventListener('keydown',e=>{const el=e.target;if(!on()||e.key!=='Enter'||!el||el.tagName!=='INPUT'||el.type==='password')return;setTimeout(()=>{try{if(document.activeElement===el)el.blur();}catch(x){}},60);});
  /* 7 · HUD'da uzun basış menüsü */
  document.addEventListener('contextmenu',e=>{if(on()&&e.target&&e.target.closest&&!e.target.closest('input,textarea,[contenteditable]')&&e.target.closest('#hud,#slots,#joy,#joyb,#labels,#mmw,#lootlog,#msgs'))e.preventDefault();});
  /* 10–12 · yazı alanları */
  document.addEventListener('focusin',e=>{const el=e.target;if(!on()||!el||!el.matches||!el.matches('input[type=text],input:not([type]),input[type=search],textarea'))return;
   el.setAttribute('autocorrect','off');el.spellcheck=false;
   setTimeout(()=>{try{const box=el.closest('#pBody,#createO,#rcO');if(box&&document.activeElement===el)el.scrollIntoView({block:'nearest'});}catch(x){}},320);});
  document.addEventListener('focusout',()=>{if(on())setTimeout(()=>{try{if(!document.activeElement||document.activeElement===document.body)window.scrollTo(0,0);}catch(x){}},120);});
  /* 16–23 · joystick: oyunun işleyicilerinden SONRA çalışır (aynı hedef, daha geç kayıt) */
  const tz=document.getElementById('touch'),jy=document.getElementById('joy'),kn=jy&&jy.querySelector('i');
  if(tz&&jy&&typeof INP!=='undefined'){
   tz.addEventListener('pointerdown',e=>{
    const j=INP.joy;if(!on()||!j||j.id!==e.pointerId)return;const c=C();
    let [x,y]=center(e.clientX,e.clientY,c);
    const L=S.lastEnd;if(!c.fix&&L&&performance.now()-L.t<180&&Math.hypot(e.clientX-L.x,e.clientY-L.y)<64){x=L.x;y=L.y;}
    j.x=x;j.y=y;jy.style.left=x+'px';jy.style.top=y+'px';
    let dx=e.clientX-x,dy=e.clientY-y;const l=Math.hypot(dx,dy),mx=52;if(l>mx){dx*=mx/l;dy*=mx/l;}
    const v=stick(dx/mx,dy/mx,c);j.vx=v[0];j.vy=v[1];if(kn)kn.style.transform=`translate(${dx}px,${dy}px)`;
    S.joy={id:j.id,x,y};S.edge=false;
    if(c.jc<3){c.jc++;save();const g=document.getElementById('gh584');if(g)g.hidden=true;}
   });
   addEventListener('pointermove',e=>{
    const j=INP.joy;if(!on()||!j||j.id!==e.pointerId)return;const c=C();
    if(c.fix){/* sabit modda taban parmağı izlemez: oyunun kaydırdığı merkezi geri al, vektörü sabit merkezden kur */
     const [x,y]=center(0,0,c);let dx=e.clientX-x,dy=e.clientY-y;const l=Math.hypot(dx,dy),mx=52;if(l>mx){dx*=mx/l;dy*=mx/l;}
     if(j.x!==x||j.y!==y){j.x=x;j.y=y;jy.style.left=x+'px';jy.style.top=y+'px';}j.vx=dx/mx;j.vy=dy/mx;if(kn)kn.style.transform=`translate(${dx}px,${dy}px)`;}
    const r=Math.hypot(j.vx,j.vy),v=stick(j.vx,j.vy,c);j.vx=v[0];j.vy=v[1];S.joy={id:j.id,x:j.x,y:j.y};
    if(r>=.98&&!S.edge){S.edge=true;buzz(6);}else if(r<.8)S.edge=false;
   });
   const end=e=>{if(S.joy&&e.pointerId===S.joy.id){S.lastEnd={x:S.joy.x,y:S.joy.y,t:performance.now()};S.joy=null;}};
   addEventListener('pointerup',end);addEventListener('pointercancel',end);
  }
  /* 26 · iksire çift basış koruması (dokunmatikte, aynı şişe 350 ms) */
  if(typeof flask==='function'){const _f584=flask;flask=function(i){if(on()){const n=performance.now();if(n-(S.fl[i]||0)<350)return;S.fl[i]=n;}return _f584.apply(this,arguments);};}
  /* 38 · panel başlığından aşağı kaydırma → kapat */
  const ph=document.querySelector('#panel .ph');
  if(ph){let s=null;ph.addEventListener('touchstart',e=>{const t=e.touches[0];s=t&&e.touches.length===1?{x:t.clientX,y:t.clientY,t:performance.now()}:null;},{passive:true});
   ph.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(!s||!t||!on())return;const dy=t.clientY-s.y,dx=Math.abs(t.clientX-s.x);
    if(dy>70&&dx<60&&performance.now()-s.t<700&&typeof PANEL!=='undefined'&&PANEL&&typeof closePanel==='function')closePanel();s=null;},{passive:true});}
  /* 39–40 · panel içeriği değişince (renderPanel'i sarmalamadan) */
  const pb=document.getElementById('pBody');
  if(pb&&typeof MutationObserver!=='undefined')new MutationObserver(()=>{if(on())panelSync();}).observe(pb,{childList:true});
  /* 9, 13–15, 31 · sistem olayları */
  document.addEventListener('fullscreenchange',fsBack);
  addEventListener('online',()=>{if(on()&&playing())note(tx('İnternet bağlantısı geri geldi.','Internet connection is back.'));});
  addEventListener('offline',()=>{if(on()&&playing())note(tx('İnternet bağlantısı koptu. Tek oyunculu devam edebilirsin.','Internet connection lost. You can keep playing solo.'));});
  try{const so=screen.orientation;so&&so.addEventListener&&so.addEventListener('change',()=>setTimeout(()=>{try{if(on()&&typeof hudLayout==='function')hudLayout();}catch(e){}},300));}catch(e){}
  document.addEventListener('visibilitychange',()=>{wake();if(!document.hidden)S.lastTick=Date.now();});
  try{navigator.getBattery&&navigator.getBattery().then(bt=>{batt=bt;for(const ev of['levelchange','chargingchange'])bt.addEventListener(ev,clock);}).catch(()=>{});}catch(e){}
  /* ayar satırı + tıklama */
  if(typeof setHTML==='function'){const _s584=setHTML;setHTML=function(){return _s584.apply(this,arguments)+rowHTML();};}
  document.addEventListener('click',ev=>{const t=ev.target&&ev.target.closest&&ev.target.closest('[data-m584]');if(!t)return;const[k,v]=t.dataset.m584.split(':');onSetClick(k,v);});
  /* zamanlayıcılar: 2 sn (sınıf, kilit, hayalet halka), 1.4 sn kalp, 30 sn saat ve mola */
  setInterval(()=>{apply();wake();},2000);setInterval(beat,1400);setInterval(()=>{clock();mola();eye();},30000);
  /* 47 · ilk ipucu */
  setTimeout(function tip(){try{const c=C();if(c.tip||!on())return;if(!playing())return void setTimeout(tip,20000);c.tip=1;save();note(tx('Telefon için rahatlık ayarları: Ayarlar → Kontrol → Dokunmatik rahatlık.','Phone comfort options: Settings → Controls → Touch comfort.'));}catch(e){}},25000);
  setTimeout(apply,0);S.lastTick=Date.now();
 }
 /* stil: geç eklenir, böylece önceki tüm mobil CSS'in üstünde durur; hepsi html.m584 altında */
 const CSS=`
html.m584ios,html.m584ios body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;overscroll-behavior:none}
html.m584 input,html.m584 textarea,html.m584 [contenteditable]{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
html.m584ios input,html.m584ios textarea,html.m584ios select{font-size:16px!important}
html.m584,html.m584 *{-webkit-tap-highlight-color:transparent}
html.m584 :is(#hud button,#slots .hs,#hud .fk,.dia,#panel button,#rcO button,#drwb10){touch-action:manipulation}
html.m584 body.m584f.hud-mob:not(.cbt67) #slots .hs:not(:disabled):not(.empty):not(:active):not(.on){filter:opacity(.62)}
html.m584 body.m584t.hud-mob :is(#hpT,#mpT,#gold,#lvN,#info,#xqt,#lootlog,#mbH span,#mbM span,#mbH em,#mbM em,#streakN){text-shadow:0 0 2px #000,0 1px 2px #000,0 0 1px #000}
html.m584 body.m584b.hud-mob :is(#hpT,#mpT,#mbH span,#mbM span){scale:1.18;font-weight:700}
html.m584 body.m584o.hud-mob :is(#plate,#mmw,#buffs){filter:opacity(var(--m584op,1))}
html.m584 body.tch68 #pBody .btn.sm{min-height:40px}
html.m584 #pBody{scrollbar-width:thin}
html.m584 #pBody::-webkit-scrollbar{width:4px}
html.m584 #pBody::-webkit-scrollbar-thumb{background:#8C734B88;border-radius:2px}
@media (max-width:760px){html.m584 #banner,html.m584 #banner *{max-width:92vw;white-space:normal;overflow-wrap:anywhere}}
html.m584 #rcO>div{max-height:calc(100dvh - 16px);overflow-y:auto;overscroll-behavior:contain}
@media (max-height:340px){html.m584 body.hud-mob #info{display:none!important}}
#clk584{position:fixed;z-index:40;top:calc(var(--st,0px) + 2px);left:50%;transform:translateX(-50%);font:600 10px/1.2 Inter,system-ui,sans-serif;color:#D4BA8A;opacity:.72;pointer-events:none;text-shadow:0 1px 2px #000;letter-spacing:.04em}
body.cbt67 #clk584,body.pan14 #clk584,#clk584[hidden]{display:none}
#gh584{position:fixed;z-index:3;width:clamp(96px,26vmin,124px);height:clamp(96px,26vmin,124px);margin:calc(clamp(96px,26vmin,124px)/-2) 0 0 calc(clamp(96px,26vmin,124px)/-2);border-radius:50%;box-shadow:inset 0 0 0 2px #B89B6A66;pointer-events:none;animation:gh584 1.6s ease-in-out infinite alternate}
#gh584 i{position:absolute;left:50%;top:50%;width:36%;height:36%;margin:-18% 0 0 -18%;border-radius:50%;background:#B89B6A33}
#gh584[hidden],body.pan14 #gh584{display:none}
@keyframes gh584{from{opacity:.25}to{opacity:.7}}
#eye584{position:fixed;inset:0;z-index:2147483000;pointer-events:none}
#eye584.warm{background:rgba(255,138,40,.12)}#eye584.dim{background:rgba(0,0,0,.3)}#eye584[hidden]{display:none}
#fs584{position:fixed;z-index:60;top:calc(var(--st,0px) + 18px);left:50%;transform:translateX(-50%)}#fs584[hidden]{display:none}
#top584{position:absolute;right:12px;bottom:12px;z-index:5;min-width:44px;min-height:44px;opacity:.85}#top584[hidden]{display:none}`;
 try{if(touch()&&typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='st584';st.textContent=CSS;document.head.appendChild(st);}}catch(e){}
 try{init();}catch(e){try{console.warn('mr584',e);}catch(x){}}
 return {DEF,DZ,C,on,stick,center,scaleVib,apply,rowHTML,onSetClick,beat,mola,S};
})();
