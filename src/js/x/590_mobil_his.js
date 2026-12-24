/* 590 · Mobil his: titreşim, tuş geri bildirimi ve HUD rahatlığı (40 madde, yalnız dokunmatik).
   584'ün (Dokunmatik rahatlık) üstüne kurulur, onu tekrar etmez. 584'ün ana anahtarı kapalıysa hiçbir şey yapmaz.
   Tek titreşim kapısı: navigator.vibrate ve rumble buradan geçer; kısa, net desenler; önem sırası; saniye sınırı.
   APK'da Android'in yerleşik "tık" titreşimleri (KMAndroid.haptic), tarayıcıda Vibration API; desteklenmiyorsa sessizce düşer.
   Kaynaklar: docs/fikir/MOBIL_HIS590.md. Fonksiyonlar sarmalanır, üzerine yazılmaz; kare başına DOM yazımı yok. */
const HIS590=(()=>{
 const DEF={lv:4,cbt:1,tus:1,menu:1,alrt:1,odul:1,ring:1,name:1,cdn:1,port:1,op:0,nm:null};
 const LV=[0,.25,.5,.75,1,1.25],OP=[1,.85,.7,.55],BASE={t:9,c:15,h:26};
 /* desen: p = önem, s = adımlar [tür, güç, sonraki adıma kadar ms]. Toplam en çok ~260 ms (madde 2, 3) */
 const PAT={
  cast607:{p:1,s:[['t',.72]]},ability607:{p:1,s:[['c',.86]]},
  tik:{p:0,s:[['t',.45]]},menu:{p:0,s:[['t',.3]]},tus:{p:1,s:[['c',.5]]},onay:{p:1,s:[['c',.55,70],['t',.35]]},
  ret:{p:1,s:[['t',.5,60],['t',.5]]},hafif:{p:1,s:[['c',.45]]},orta:{p:2,s:[['c',.8]]},agir:{p:3,s:[['h',.9]]},
  agir2:{p:3,s:[['h',1,90],['c',.6,80],['t',.35]]},uyari:{p:4,s:[['h',.85,110],['h',.85]]},kalp:{p:3,s:[['c',.7,120],['t',.45]]},
  kacis:{p:3,s:[['t',.6,40],['c',.9]]},odul:{p:2,s:[['c',.5,70],['c',.7]]},basari:{p:3,s:[['c',.55,80],['c',.75,80],['h',.9]]},
  olum:{p:5,s:[['h',1,140],['c',.6,160],['t',.35]]},nisan:{p:1,s:[['t',.55]]}};
 const CAT={tik:'tus',menu:'menu',tus:'tus',onay:'tus',ret:'tus',nisan:'tus',hafif:'cbt',orta:'cbt',agir:'cbt',agir2:'cbt',kacis:'cbt',uyari:'alrt',kalp:'alrt',olum:'alrt',odul:'odul',basari:'odul'};
 const S={raw:null,prev:null,sup:0,supT:0,inHit:false,hitT:0,ptrT:0,busyT:0,busyP:-1,sec:0,secN:0,hitPlayT:-1e9,critT:-1e9,bat:null,aimP:false,aimC:false,port:null,tel:-1e9,hurtT:-1e9,cdv:[-1,-1,-1,-1,-1],cde:[],plays:0,pulse:0,slot607:[null,null,null,null,null],last:'',caps:null};
 const touch=()=>{try{return !!((typeof TOUCH68!=='undefined'&&TOUCH68)||(typeof MOBILE!=='undefined'&&MOBILE));}catch(e){return false;}};
 const on=()=>{try{return typeof MR584!=='undefined'?MR584.on():(typeof SET!=='undefined'&&SET.mr584!==false&&touch());}catch(e){return false;}};
 const C=()=>{if(typeof SET==='undefined')return Object.assign({},DEF,{nm:{}});let c=SET.m590;if(!c||typeof c!=='object'){c=SET.m590={};/* 584'ün eski 3 kademesini taşı */const h=SET.m584&&SET.m584.hs;if(h===0)c.lv=2;else if(h===2)c.lv=5;}
  for(const k in DEF)if(c[k]==null)c[k]=k==='nm'?{}:DEF[k];return c;};
 const tx=(tr,en)=>typeof T16==='function'?T16(tr,en):tr;
 const save=()=>{try{if(typeof saveSet==='function')saveSet();}catch(e){}};
 const now=()=>performance.now();
 const body=()=>document.body;
 const cbt=()=>{const b=body();return !!(b&&b.classList&&b.classList.contains('cbt67'));};
 const playing=()=>typeof MODE!=='undefined'&&MODE==='play';
 const native=()=>{try{return typeof KMAndroid!=='undefined'&&KMAndroid&&typeof KMAndroid.haptic==='function';}catch(e){return false;}};
 const nativeOld=()=>{try{return typeof KMAndroid!=='undefined'&&KMAndroid&&typeof KMAndroid.vibrate==='function';}catch(e){return false;}};
 const can=()=>{if(native()){if(S.caps==null)try{S.caps=typeof KMAndroid.hapticCaps==='function'?String(KMAndroid.hapticCaps()):'x';}catch(e){S.caps='x';}return S.caps!=='';}return nativeOld()||!!S.raw;};
 const pad=()=>{try{return typeof padGet==='function'&&!!padGet();}catch(e){return false;}};
 const panel=()=>{try{return typeof PANEL!=='undefined'&&!!PANEL;}catch(e){return false;}};

 /* 9–13, 40 · güç: kapalı, arka plan, panel, kumanda, pil */
 function gain(cat){
  if(!on()||typeof SET==='undefined'||SET.hap===false)return 0;const c=C();
  if(document.hidden||typeof wake10!=='undefined'&&(wake10.page||wake10.native)||pad())return 0;
  if(cat&&c[cat]===0)return 0;
  if(cat==='cbt'&&panel())return 0;
  let g=LV[c.lv]??1;if(S.bat&&S.bat.level<=.15&&!S.bat.charging)g*=.5;
  return g;
 }
 /* 1, 2, 16 · çal: APK'da yerleşik tık, tarayıcıda tek dizi */
 function cancelPulse(){S.pulse++;}
 function emit(steps,g,cat){
  S.plays++;const token=++S.pulse;
  if(native()){let t=0;for(const[k,a,gap]of steps){const s=Math.min(1,a*g);if(t===0){try{KMAndroid.haptic(k,s);}catch(e){}}else setTimeout(()=>{const next=token===S.pulse?gain(cat):0;if(next)try{KMAndroid.haptic(k,Math.min(1,a*next));}catch(e){}},t);t+=(gap||0)+BASE[k];}return;}
  const arr=[];for(const[k,a,gap]of steps){arr.push(Math.max(4,Math.min(45,Math.round(BASE[k]*(.45+.55*a)*g))));if(gap)arr.push(gap);}
  if(nativeOld()){try{KMAndroid.vibrate(arr[0]);}catch(e){}return;}
  if(S.raw)try{S.raw(arr.length===1?arr[0]:arr);}catch(e){}
 }
 /* 5–8 · birleştirme, saniye sınırı, öncelik */
 function play(kind,cat){
  const P0=PAT[kind];if(!P0)return false;cat=cat||CAT[kind];
  if(cat==='alrt')flash(kind);
  const g=gain(cat);if(!g||!can())return false;
  const t=now();
  if(t<S.busyT&&P0.p<=S.busyP)return false;
  if(P0.p<=1){if(t-S.sec>=1000){S.sec=t;S.secN=0;}if(++S.secN>6)return false;}
  let dur=0;for(const[k,,gap]of P0.s)dur+=BASE[k]+(gap||0);
  S.busyT=t+dur;S.busyP=P0.p;S.last=kind;emit(P0.s,g,cat);return true;
 }
 /* 15 · görsel eş: uyarılar ekran kenarında da görünür */
 let edge=null;
 function flash(kind){
  try{if(!on()||C().alrt===0)return;if(!edge){edge=document.getElementById('ed590');}if(!edge||!edge.animate)return;
   edge.animate([{opacity:0},{opacity:kind==='olum'?.7:.45},{opacity:0}],{duration:kind==='kalp'?420:300,easing:'ease-out'});}catch(e){}
 }
 /* 1, 37 · eski navigator.vibrate çağrılarını sınıflandır */
 function classify(p){
  const t=now();
  if(S.sup>0||t<S.supT)return null;
  if(S.inHit&&t-S.hitT<60)return null;
  const arr=Array.isArray(p)&&p.length>1;let ms=0;
  if(Array.isArray(p)){for(let i=0;i<p.length;i+=2)ms+=+p[i]||0;}else ms=+p||0;
  if(!(ms>0))return null;
  if(arr)return ms>=100?['uyari','alrt']:['kalp','alrt'];
  const tap=t-S.ptrT<60,c=cbt();
  if(ms<=12&&!tap&&!c)return null;
  const kind=ms<=12?'tik':ms<=20?'hafif':ms<=40?'orta':'agir';
  return [kind,tap?'tus':c?'cbt':'odul'];
 }
 function onVibrate(p){
  if(p===0||(Array.isArray(p)&&!p.length)){cancelPulse();try{S.raw&&S.raw(0);}catch(e){}return true;}
  const r=classify(p);if(r)play(r[0],r[1]);return true;
 }
 /* 3, 17 · rumble: kumanda yoksa uzun vızıltı yerine kısa desen, telefon iki kez titremez */
 function fromRumble(s,w,ms){
  const m=Math.max(s||0,w||0);if(m<=.35)return;
  if(S.sup>0||(S.inHit&&now()-S.hitT<60))return;
  const cat=cbt()?'cbt':'odul';
  if((ms||0)<=120)play(m<.55?'hafif':m<.8?'orta':'agir',cat);else play('agir2',cat);
 }

 /* 19–21, 27, 30 · tuş geri bildirimi */
 let ring=null,nameEl=null;
 function pressRing(x,y){
  try{if(!C().ring)return;if(!ring)ring=document.getElementById('pr590');if(!ring||!ring.animate)return;
   const a=`translate(${x}px,${y}px) scale(.35)`,b=`translate(${x}px,${y}px) scale(1.2)`;
   ring.animate([{transform:a,opacity:.6},{transform:b,opacity:0}],{duration:260,easing:'ease-out'});}catch(e){}
 }
 function wiggle(el){try{el&&el.animate&&el.animate([{rotate:'0deg'},{rotate:'-7deg'},{rotate:'6deg'},{rotate:'-3deg'},{rotate:'0deg'}],{duration:240,easing:'ease-out'});}catch(e){}}
 function blink(id){try{const el=document.getElementById(id);el&&el.animate&&el.animate([{opacity:1},{opacity:.3},{opacity:1},{opacity:.3},{opacity:1}],{duration:420});}catch(e){}}
 function bump(id){try{const el=document.getElementById(id);el&&el.animate&&el.animate([{scale:'1'},{scale:'1.12'},{scale:'.97'},{scale:'1'}],{duration:220,easing:'ease-out'});}catch(e){}}
 function showName(b,k){
  try{const c=C();if(!c.name||!k||typeof SKILLS==='undefined'||!SKILLS[k])return;const n=c.nm[k]||0;if(n>=3)return;c.nm[k]=n+1;save();
   if(!nameEl)nameEl=document.getElementById('nm590');if(!nameEl||!nameEl.animate)return;
   const r=b.getBoundingClientRect();nameEl.textContent=SKILLS[k].n||'';
   const x=Math.round(r.left+r.width/2),y=Math.round(r.top-6);
   nameEl.animate([{transform:`translate(${x}px,${y}px) translate(-50%,-100%)`,opacity:0},{transform:`translate(${x}px,${y-4}px) translate(-50%,-100%)`,opacity:1,offset:.2},{transform:`translate(${x}px,${y-8}px) translate(-50%,-100%)`,opacity:0}],{duration:1300,easing:'ease-out'});}catch(e){}
 }
 function manaShort(k){
  try{if(typeof skillInst!=='function'||typeof P==='undefined'||typeof ST==='undefined')return false;const s=skillInst(k);const cost=(s&&s.cost)||0;
   return cost>0&&!ST.bloodMagic&&!ST.rage&&P.mp<cost*(ST.costMul||1);}catch(e){return false;}
 }
 function onDown(ev){
  if(!on())return;S.ptrT=now();
  const t=ev.target;if(!t||!t.closest)return;
  const b=t.closest('#slots .hs,#sR,#sT,#ctx,.fk,#oH,#oM,#f0,#f1,#f2,#f3');
  if(b){
   S.supT=now()+40;pressRing(ev.clientX,ev.clientY);
   const id=b.id||'';
   if(/^s[0-4]$/.test(id)&&typeof P!=='undefined'&&P&&P.load){
    const i=+id[1],k=P.load[i];if(!k)return;
    const cd=(P.cds&&P.cds[k])||0;
    if(i>0&&cd>0){wiggle(b);play('ret','tus');return;}
    if(manaShort(k)||b.classList.contains('nomana')){wiggle(b);blink('mbM');blink('oM');play('ret','tus');return;}
    showName(b,k);if(ev.pointerType==='touch'||ev.pointerType==='pen')S.slot607[i]={id:ev.pointerId,until:Infinity};return;
   }
   if(id==='sR'){if(typeof P!=='undefined'&&P&&(P.rollCd>0||P.roll>0)){wiggle(b);play('ret','tus');}return;}
   if(id==='sT'){
    if(C().port&&cbt()&&typeof townPortal==='function'){ev.stopPropagation();ev.preventDefault();S.port={id:ev.pointerId,b};b.classList.add('hold590');play('tik','tus');}
    else play('tus','tus');return;}
   if(id==='ctx'){play('onay','tus');return;}
   return;/* iksirler flask sarmalayıcısında */
  }
  const m=t.closest('button,.btn,.sq,[data-sa],[data-ch],.tab,[data-m584],[data-m590]');
  if(m){S.supT=now()+40;play('menu','menu');}
 }
 /* 30 · portal: savaşta bırakınca açılır, tuşun dışına kaydırınca iptal */
 function onUp(ev){
  for(const s of S.slot607)if(s&&s.id===ev.pointerId)s.until=ev.type==='pointercancel'?0:now()+220;
  if(S.port&&ev.pointerId===S.port.id){const b=S.port.b;S.port=null;b.classList.remove('hold590');
   let over=false;try{const e=document.elementFromPoint(ev.clientX,ev.clientY);over=!!(e&&e.closest&&e.closest('#sT'));}catch(x){}
   if(over&&ev.type==='pointerup'){try{townPortal();}catch(x){}play('onay','tus');}else play('ret','tus');}
  /* 29 · nişan iptal bölgesinde bırakma */
  try{if(typeof AIMO!=='undefined'&&AIMO.grab&&AIMO.grab.cancel&&ev.type==='pointerup')play('ret','tus');}catch(x){}
  S.aimP=false;S.aimC=false;
 }
 /* 28–29 · nişan moduna geçiş ve iptal bölgesine giriş */
 function onMove(){
  try{if(typeof AIMO==='undefined'||!AIMO.grab)return;const q=AIMO.grab,p=!!q.preview,c=!!q.cancel;
   if(p&&!S.aimP)play('nisan','tus');if(c!==S.aimC&&p)play('tik','tus');S.aimP=p;S.aimC=c;}catch(e){}
 }

 /* 31–35 · HUD: saydamlık, bekleme sayısı, düşük can, can sarsılması, etkileşim tuşu */
 function apply(){
  try{const h=document.documentElement,b=body();if(!h||!b)return;const o=on(),c=C();
   h.classList.toggle('m590',o);b.style.setProperty('--o590',OP[c.op]??1);
   h.classList.toggle('cdn590',o&&!!c.cdn);}catch(e){}
 }
 function cdTick(){
  try{if(!on()||!C().cdn||typeof P==='undefined'||!P||!P.load)return;
   for(let i=0;i<5;i++){const k=P.load[i];const c=k?(P.cds&&P.cds[k])||0:0;const v=c>=3?Math.ceil(c):0;if(v===S.cdv[i])continue;S.cdv[i]=v;
    let e=S.cde[i];if(!e||!e.isConnected){const b=document.getElementById('s'+i);if(!b)continue;e=S.cde[i]=document.createElement('em');e.className='cd590';b.appendChild(e);}
    e.textContent=v?String(v):'';}}catch(e){}
 }
 function hpTick(){
  try{const b=body();if(!b)return;let low=false;
   if(on()&&playing()&&typeof P!=='undefined'&&P&&!P.dead&&typeof ST!=='undefined'){const r=P.hp/Math.max(1,ST.maxHp||1);low=r<.35&&P.fl&&P.fl[0]>=1;}
   if(b.classList.contains('pot590')!==low)b.classList.toggle('pot590',low);}catch(e){}
 }
 /* 39 · ağır saldırı uyarısı: 7 m içindeki düşman ağır vuruşa kalkınca */
 function telTick(){
  try{if(!on()||!cbt()||typeof Z==='undefined'||!Z||!Z.enemies||typeof P==='undefined'||!P||P.dead)return;const t=now();if(t-S.tel<1200)return;
   for(const e of Z.enemies){if(!e||e.dead||e.ally||e.act!=='e40_heavy')continue;const dx=e.x-P.x,dz=e.z-P.z;if(dx*dx+dz*dz<49){S.tel=t;play('uyari','alrt');return;}}}catch(e){}
 }
 function ctxWatch(){
  try{const c=document.getElementById('ctx');if(!c||typeof MutationObserver==='undefined')return;let vis=c.style.display!=='none'&&c.style.display!=='';
   new MutationObserver(()=>{const v=c.style.display!=='none'&&c.style.display!=='';if(v&&!vis&&on()&&c.animate)c.animate([{scale:'.82',opacity:.2},{scale:'1.06',opacity:1},{scale:'1'}],{duration:220,easing:'ease-out'});vis=v;}).observe(c,{attributes:true,attributeFilter:['style']});}catch(e){}
 }

 /* 9–11, 14, 32 · ayarlar (Kontrol sekmesi) */
 function rowHTML(){
  if(!touch()||!on())return '';const c=C();
  const b=(k,v,t,o)=>`<button class="btn sm${o?' pri':''}" data-m590="${k}:${v}">${t}</button>`;
  const yn=k=>b(k,1,tx('açık','on'),!!c[k])+b(k,0,tx('kapalı','off'),!c[k]);
  const lv=[tx('kapalı','off'),'%25','%50','%75','%100','%125'].map((t,i)=>b('lv',i,t,c.lv===i)).join('');
  const tr=k=>b('try',k,tx('Dene','Test'),0);
  let h=`<div class="sub">${tx('Titreşim ve tuş hissi','Vibration and button feel')}</div><div class="clw">`;
  if(!can())h+=`<div class="row">${tx('Titreşim: bu cihaz titreşimi desteklemiyor; tuş ve ekran işaretleri yine çalışır.','Vibration: this device does not support vibration; button and screen cues still work.')}</div>`;
  else{h+=`<div class="row">${tx('Titreşim gücü','Vibration strength')} ${lv}${tr('tus')}</div>
<div class="row">${tx('Titreşim: savaş','Vibration: combat')} ${yn('cbt')}${tr('orta')}</div>
<div class="row">${tx('Titreşim: oyun tuşları','Vibration: game buttons')} ${yn('tus')}${tr('ret')}</div>
<div class="row">${tx('Titreşim: menü tuşları','Vibration: menu buttons')} ${yn('menu')}${tr('menu')}</div>
<div class="row">${tx('Titreşim: tehlike uyarıları','Vibration: danger alerts')} ${yn('alrt')}${tr('uyari')}</div>
<div class="row">${tx('Titreşim: ödül ve seviye','Vibration: rewards and level')} ${yn('odul')}${tr('basari')}</div>`;}
  h+=`<div class="row">${tx('Tuş basınca halka','Button press ring')} ${yn('ring')}</div>
<div class="row">${tx('Tuş adı ilk 3 basışta','Button name on first 3 presses')} ${yn('name')}</div>
<div class="row">${tx('Tuş bekleme saniyesi','Button cooldown seconds')} ${yn('cdn')}</div>
<div class="row">${tx('Tuş: savaşta portal bırakınca açılır','Button: portal opens on release in combat')} ${yn('port')}</div>
<div class="row">${tx('Tuş saydamlığı','Button opacity')} ${['%100','%85','%70','%55'].map((t,i)=>b('op',i,t,c.op===i)).join('')}</div>
<div class="row">${tx('Dokunmatik düzen','Touch layout')} ${b('pre','def',tx('Varsayılan','Default'),0)}${b('pre','big',tx('Büyük tuşlar','Big buttons'),0)}${b('pre','sade',tx('Sade','Clean'),0)}</div>`;
  return h+'</div>';
 }
 function onSetClick(k,v){
  const c=C();
  if(k==='try'){if(PAT[v]){S.busyT=0;play(v);}return;}
  if(k==='pre'){
   if(v==='big'){SET.tb12=1.25;SET.fs12=Math.max(SET.fs12||1,1.15);c.op=0;}
   else if(v==='sade'){c.op=2;if(SET.m584){SET.m584.fade=1;SET.m584.op=2;}}
   else{SET.tb12=1;c.op=0;if(SET.m584)SET.m584.op=1;}
   try{if(typeof a11yApply12==='function')a11yApply12();}catch(e){}
   try{if(typeof MR584!=='undefined')MR584.apply();}catch(e){}
  }else{const n=Number(v);if(k==='lv')c.lv=LV[n]!=null?n:4;else if(k==='op')c.op=OP[n]!=null?n:0;else if(k in DEF&&k!=='nm')c[k]=n?1:0;}
  cancelPulse();save();apply();try{if(typeof renderPanel==='function')renderPanel();}catch(e){}
  if(k==='lv')play('tus','tus');
 }

 function css(){
  if(document.getElementById('st590'))return;const st=document.createElement('style');st.id='st590';st.textContent=`
#pr590,#nm590{position:fixed;left:0;top:0;pointer-events:none;z-index:60;opacity:0;will-change:transform,opacity}
#pr590{width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:2px solid rgba(255,214,150,.85);box-shadow:0 0 10px rgba(255,180,90,.45)}
#nm590{padding:2px 7px;border-radius:6px;background:rgba(12,10,8,.82);color:#f3e2c0;font-size:12px;white-space:nowrap}
#ed590{position:fixed;inset:0;pointer-events:none;z-index:59;opacity:0;box-shadow:inset 0 0 70px 10px rgba(200,30,20,.75)}
html.m590 body.hud-mob #hud :is(#slots .hs,#sR,#sT,#f0,#f1,#f2,#f3,#ctx){filter:opacity(var(--o590,1))}
html.m590 body.hud-mob #hud :is(#slots .hs,#sR,#sT,#f0,#f1,#f2,#f3,#ctx):active{filter:none}
html.m590.cdn590 #slots .hs .cd590:not(:empty){position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font:700 15px/1 sans-serif;color:#fff;text-shadow:0 0 3px #000,0 0 6px #000;pointer-events:none;font-style:normal}
html:not(.cdn590) #slots .hs .cd590{display:none}
html.m590 body.pot590 #f0:not(:disabled){animation:pot590 1.2s ease-in-out infinite}
@keyframes pot590{0%,100%{scale:1}50%{scale:1.1}}
html.m590 #sT.hold590{scale:.9;filter:brightness(1.4)}
@media (prefers-reduced-motion:reduce){html.m590 body.pot590 #f0{animation:none}}`;
  document.head.appendChild(st);
  for(const id of ['pr590','nm590','ed590']){if(!document.getElementById(id)){const d=document.createElement('div');d.id=id;d.setAttribute('aria-hidden','true');body().appendChild(d);}}
 }

 function init(){
  if(!touch()||typeof document==='undefined'||!document.addEventListener)return;
  C();
  /* 1 · tek kapı: 584'ün sarmalayıcısının dışından */
  try{if(navigator.vibrate){S.prev=navigator.vibrate;S.raw=(typeof MR584!=='undefined'&&MR584.S&&MR584.S.vib)||navigator.vibrate.bind(navigator);
   navigator.vibrate=function(p){return on()?onVibrate(p):S.prev.call(navigator,p);};}}catch(e){}
  /* 3, 17, 40 · rumble */
  try{if(typeof rumble==='function'){const _r=rumble;rumble=function(s,w,ms){
   if(!on()||pad())return _r.apply(this,arguments);
   const had=Object.prototype.hasOwnProperty.call(SET,'rumble'),was=SET.rumble;if(was===false)return _r.apply(this,arguments);
   SET.rumble=false;S.sup++;try{_r.apply(this,arguments);}finally{S.sup--;if(had)SET.rumble=was;else delete SET.rumble;}
   fromRumble(s,w,ms);};}}catch(e){}
  /* 24 · iksir içildi / boş */
  try{if(typeof flask==='function'){const _f=flask;flask=function(i){const a=(typeof P!=='undefined'&&P&&P.fl)?P.fl[i]:null;S.sup++;let r;try{r=_f.apply(this,arguments);}finally{S.sup--;}
   if(on()&&a!=null){if(P.fl[i]<a)play('onay','tus');else if(now()-S.ptrT<400){play('ret','tus');wiggle(document.getElementById('f'+i));}}return r;};}}catch(e){}
  /* 36 · seviye atlama, 26 · kusursuz kaçış */
  try{if(typeof levelUpFx==='function'){const _l=levelUpFx;levelUpFx=function(q){S.sup++;let r;try{r=_l.apply(this,arguments);}finally{S.sup--;}if(on()&&!q)play('basari','odul');return r;};}}catch(e){}
  try{if(typeof perfect62==='function'){const _p=perfect62;perfect62=function(){S.sup++;let r;try{r=_p.apply(this,arguments);}finally{S.sup--;}if(on())play('kacis','cbt');return r;};}}catch(e){}
  /* olay yolu: vuruş bağlamı, takla, ağır hasar, ölüm */
  try{if(typeof ON!=='undefined'){
   ON.add('preHit',()=>{S.inHit=true;S.hitT=now();},-50,'his590a');
   ON.add('hit',(e,s,dmg,crit)=>{S.inHit=false;if(!on())return;const t=now();
    if(crit){if(t-S.critT>250){S.critT=t;play('orta','cbt');}return;}
    /* 8 · sürekli saldırıda seyrelme */
    let held=t-S.ptrT<1500;try{if(!held&&typeof INP!=='undefined'&&INP.hold)for(const h of INP.hold)if(h){held=true;break;}}catch(x){}
    if(held&&t-S.hitPlayT>350){S.hitPlayT=t;play('hafif','cbt');}},-50,'his590b');
   ON.add('roll',()=>{if(on())play('hafif','cbt');},-50,'his590c');
   ON.add('skill',i=>{
    const touch=S.slot607[i];if(touch&&touch.until>=now()&&playing()&&!panel())play(i===0?'cast607':'ability607','tus');
   },-50,'his607');
   addEventListener('blur',()=>S.slot607.fill(null));
   ON.add('hurt',(v)=>{try{if(on()&&typeof ST!=='undefined'&&v>=.12*(ST.maxHp||1e9)){const t=now();if(t-S.hurtT>300){S.hurtT=t;bump('mbH');bump('oH');}}}catch(e){}return undefined;},-200,'his590d');
   ON.add('die',()=>{setTimeout(()=>{try{if(on()&&P&&P.dead)play('olum','alrt');}catch(e){}},60);return undefined;},-200,'his590e');
  }}catch(e){}
  try{navigator.getBattery&&navigator.getBattery().then(b=>{S.bat=b;}).catch(()=>{});}catch(e){}
  // Native multi-pulse timers must never run after a hidden/blurred tab or a new pattern.
  addEventListener('pagehide',cancelPulse);addEventListener('blur',cancelPulse);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelPulse();});
  addEventListener('pointerdown',onDown,{capture:true,passive:false});
  addEventListener('pointerup',onUp,{capture:true,passive:true});
  addEventListener('pointercancel',onUp,{capture:true,passive:true});
  addEventListener('pointermove',onMove,{capture:true,passive:true});
  /* 9 · 584'ün tek satırlık titreşim gücünü bu bloğa taşı */
  if(typeof setHTML==='function'){const _s=setHTML;setHTML=function(){let h=_s.apply(this,arguments);if(on()&&typeof h==='string')h=h.replace(/<div class="row">(?:Titreşim gücü|Vibration strength)[\s\S]*?<\/div>/,'');return h+rowHTML();};}
  document.addEventListener('click',ev=>{const t=ev.target&&ev.target.closest&&ev.target.closest('[data-m590]');if(!t)return;const i=t.dataset.m590.indexOf(':');onSetClick(t.dataset.m590.slice(0,i),t.dataset.m590.slice(i+1));});
  const go=()=>{css();apply();ctxWatch();};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  setInterval(cdTick,250);setInterval(()=>{hpTick();apply();},500);setInterval(telTick,120);
 }
 init();
 return {DEF,LV,OP,PAT,CAT,C,on,gain,play,classify,fromRumble,rowHTML,onSetClick,cdTick,hpTick,telTick,S};
})();
