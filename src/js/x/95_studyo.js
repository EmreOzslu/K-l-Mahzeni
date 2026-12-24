/* ================= DV95 · Geliştirici Stüdyosu (iPad için sade, oyunun içinde, edilgen katman) =================
 Açma: ?dev=1 (geliştirici kipini açar ve stüdyoyu başlatır; ?dev=0 kapatır) · geliştirici kipinde sol üst köşeye ~0,5 sn basılı tut
       (tek hareket; kazara açılmaz) · F8 · Ayarlar › Geliştirici › Geliştirici Stüdyosu.
 Ne yapar: sahnedeki varlıkları listeler ve seçileni vurgular · konum/dönüş/ölçek/çarpışma kalibrasyonu (geri al/yinele) · HUD kipi
       (konum, ölçek, dönüş, saydamlık, güvenli alan) · halkın seed'i (göster, yenile, kilitle; boy/omuz/duruş/kıyafet/aksesuar) ·
       müstakil karakter (oran, duruş, aksesuar, renk; kayıt olarak dışa aktar) · kısa Türkçe komut · 4 renkli pin + not ·
       "Claude'a Kopyala": tüm değişiklikler, seed'ler, karakterler, kalibrasyonlar ve pinler tek temiz istem olarak panoya.
 Kural: oyun mekaniği, fizik/çarpışma kodu, beceri, ekonomi, ganimet, anlatı ve oyun içi yardım DEĞİŞMEZ. Kalibrasyonlar canlı önizlemedir;
       kalıcı olması için çıktı Claude'a verilir. Tek kalıcı yerel etki: kullanıcının kendisinin kilitlediği halk seed'i/görünüşü (yalnız bu cihaz).
 FPS: kapalıyken DOM yok, kare başına iş yok (yalnız 3 sarmalayıcıda tek bayrak kontrolü). Açıkken kendi rAF döngüsü yalnız seçim kutusu,
       çarpışma halkası ve pinleri günceller; 3B nesne ve ışık eklemez (seçim kutusu ve halka tek çizgi/ağ). ================= */
const DV95={open:false,dev:false,ui:null,cap:null,tab:'liste',tool:'sec',frz:true,hud:false,sel:null,items:[],byObj:null,undo:[],redo:[],
 touched:new Map(),step:.5,q:'',pinC:'k',box:null,ring:null,raf:0,v:null,safe:{t:0,r:0,b:0,l:0},showSafe:false,showCol:true,chSel:-1,cat:{},cmdLog:[]};
const DVK95='km_studyo95';
const DVS95=(()=>{try{const j=JSON.parse(localStorage.getItem(DVK95)||'{}');return Object.assign({pins:[],chars:[],lock:{},ov:{},cal:{},hud:{},safe:null},j);}catch(e){return{pins:[],chars:[],lock:{},ov:{},cal:{},hud:{},safe:null};}})();
let DVT95=0;function save95(){clearTimeout(DVT95);DVT95=setTimeout(()=>{try{localStorage.setItem(DVK95,JSON.stringify(DVS95));}catch(e){}},250);}
const PIN95={k:['Kırmızı','Düzelt · hata · içine geçme · oran','#d8503a'],p:['Pirinç','Yer · yön · boyut · düzen','#c8a050'],t:['Turkuaz','Yeni ekleme · mekanik · nesne · NPC','#3fc0b0'],m:['Mor','Görsel · doku · renk · yapay görünüm temizliği','#9a6ad0']};
const ACC95=[['yok','Aksesuarsız'],['hood','Kukuleta'],['cloak','Pelerin'],['helm','Miğfer'],['pads','Omuzluk']];
/* ---- SVG simgeler (emoji yok) ---- */
const IC95=(p,w)=>`<svg viewBox="0 0 24 24" width="${w||18}" height="${w||18}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I95={
 liste:'<path d="M4 6h16M4 12h16M4 18h10"/>',sec:'<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
 pin:'<path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',oyna:'<path d="M7 5l12 7-12 7z"/>',
 hud:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15h4M15 9h2"/>',geri:'<path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12"/>',
 ileri:'<path d="M15 7l5 5-5 5"/><path d="M20 12H10a6 6 0 0 0 0 12"/>',kopya:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 kapat:'<path d="M6 6l12 12M18 6L6 18"/>',kilit:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 zar:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/>',
 kisi:'<circle cx="12" cy="7" r="3.2"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',buz:'<path d="M12 2v20M4 6l16 12M20 6L4 18"/>',ayar:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
 yan:'<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>',mini:'<path d="M5 12h14"/>',
 cikti:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>',sil:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',arti:'<path d="M12 5v14M5 12h14"/>'};
/* ---- açma ---- */
function devOn95(){try{return localStorage.getItem('km_dev95')==='1';}catch(e){return false;}}
function devSet95(on){try{localStorage.setItem('km_dev95',on?'1':'0');}catch(e){}DV95.dev=on;corner95();}
function corner95(){let c=document.getElementById('dv76k');if(!DV95.dev){if(c){c._stop95?.();c.remove();}return;}if(c)return;
 c=document.createElement('div');c.id='dv76k';c.title='Geliştirici Stüdyosu (basılı tut)';c.innerHTML='<i></i>';document.body.appendChild(c);
 let t=0,pointer=null;const on=e=>{e.preventDefault();e.stopPropagation();if(pointer!==null)return;pointer=e.pointerId;c.classList.add('hold');t=setTimeout(()=>{t=0;c.classList.remove('hold');if(c.isConnected&&DV95.dev&&!document.hidden)toggle95();},480);};
 const stop=()=>{if(t){clearTimeout(t);t=0;}pointer=null;c.classList.remove('hold');};
 const off=e=>{if(e.pointerId===pointer)stop();};c._stop95=stop;
 c.addEventListener('pointerdown',on);c.addEventListener('pointerup',off);c.addEventListener('pointercancel',off);c.addEventListener('pointerleave',off);}
function stopCorner95(){document.getElementById('dv76k')?._stop95?.();}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCorner95();});
addEventListener('pagehide',stopCorner95);addEventListener('blur',stopCorner95);
function toggle95(){DV95.open?close95():open95();}
function font95(){if(document.getElementById('dv76f'))return;const l=document.createElement('link');l.id='dv76f';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';document.head.appendChild(l);}
function open95(){if(DV95.open)return;if(typeof MODE!=='undefined'&&MODE!=='play'){msg95('Stüdyo oyun içinde açılır (karakterle oyuna gir).');return;}
 if(typeof AT73!=='undefined'&&AT73.open)return;font95();init95();DV95.open=true;DV95.ui.classList.add('on');document.body.classList.add('dv76on');
 if(DVS95.safe)DV95.safe=DVS95.safe;scan95();tool95(DV95.tool);render95();if(!DV95.raf)DV95.raf=requestAnimationFrame(tick95);}
function close95(){if(!DV95.open)return;DV95.open=false;DV95.ui.classList.remove('on');document.body.classList.remove('dv76on');
 cancelAnimationFrame(DV95.raf);DV95.raf=0;helpers95(null);const L=document.getElementById('dv76pins');if(L){L.innerHTML='';L._h='';}const cap=document.getElementById('dv76c');if(cap)cap.style.display='none';const o=document.getElementById('dv76hl');if(o)o.style.display='none';
 const sf=document.getElementById('dv76sf');if(sf)sf.style.display='none';}
function msg95(t){const s=DV95.ui&&DV95.ui.querySelector('.dv-st');if(s){s.textContent=t;s.classList.add('on');clearTimeout(s._t);s._t=setTimeout(()=>s.classList.remove('on'),2600);}}
/* ---- arayüz iskeleti ---- */
function init95(){if(DV95.ui)return;DV95.v=new THREE.Vector3();
 const u=document.createElement('div');u.id='dv95';u.innerHTML=`
 <div class="dv-hd"><b>Stüdyo</b><span class="sp"></span><button data-dv="side" title="Paneli öbür yana al">${IC95(I95.yan)}</button><button data-dv="mini" title="Küçült / aç">${IC95(I95.mini)}</button><button data-dv="close" title="Kapat (F8)">${IC95(I95.kapat)}</button></div>
 <div class="dv-hd dv-tl"><button data-dv="tool:sec" title="Dokunarak seç">${IC95(I95.sec)}</button><button data-dv="tool:pin" title="Pin bırak">${IC95(I95.pin)}</button><button data-dv="tool:oyna" title="Serbest oyna (seçim kapalı)">${IC95(I95.oyna)}</button>
  <button data-dv="hud" title="HUD kipi">${IC95(I95.hud)}</button><button data-dv="frz" title="Zamanı dondur">${IC95(I95.buz)}</button><span class="sp"></span><button data-dv="undo" title="Geri al">${IC95(I95.geri)}</button><button data-dv="redo" title="Yinele">${IC95(I95.ileri)}</button></div>
 <div class="dv-sel"></div>
 <div class="dv-tabs">${[['liste','Varlıklar'],['ayar','Kalibre'],['seed','Seed'],['kar','Karakter'],['pin','Pinler'],['cikti','Çıktı']].map(t=>`<button data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>
 <div class="dv-bd"></div>
 <form class="dv-cmd"><input name="c" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Komut: bunu 1 sola al · 45 derece çevir · seed kilitle"><button type="submit">Uygula</button></form>
 <button class="dv-copy" data-dv="copy">${IC95(I95.kopya,16)} Claude'a Kopyala</button>
 <div class="dv-st" role="status"></div>`;
 document.body.appendChild(u);DV95.ui=u;
 const cap=document.createElement('div');cap.id='dv76c';document.body.appendChild(cap);
 const pins=document.createElement('div');pins.id='dv76pins';document.body.appendChild(pins);
 const hl=document.createElement('div');hl.id='dv76hl';document.body.appendChild(hl);
 const sf=document.createElement('div');sf.id='dv76sf';document.body.appendChild(sf);
 u.addEventListener('click',click95);u.addEventListener('input',input95);u.addEventListener('change',input95);
 u.querySelector('.dv-cmd').addEventListener('submit',e=>{e.preventDefault();const i=e.target.c;const r=cmd95(i.value);if(r)msg95(r);i.value='';});
 cap.addEventListener('pointerdown',tap95);
 ['pointerdown','touchstart','wheel','keydown'].forEach(ev=>u.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));}
function tool95(t){DV95.tool=t;const c=document.getElementById('dv76c');if(c)c.style.display=DV95.open&&t!=='oyna'?'block':'none';hdr95();}
function hdr95(){const u=DV95.ui;if(!u)return;u.querySelectorAll('[data-dv^="tool:"]').forEach(b=>b.classList.toggle('on',b.dataset.dv==='tool:'+DV95.tool));
 u.querySelector('[data-dv="hud"]').classList.toggle('on',DV95.hud);u.querySelector('[data-dv="frz"]').classList.toggle('on',DV95.frz);
 u.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===DV95.tab));
 u.querySelector('[data-dv="undo"]').disabled=!DV95.undo.length;u.querySelector('[data-dv="redo"]').disabled=!DV95.redo.length;}
/* ---- varlık taraması (yalnız açılışta ve "Yenile"de) ---- */
function nm95(s){return String(s||'').replace(/<[^>]*>/g,'').trim();}
function zoneTag95(){if(!Z)return'?';return Z.kind==='town'?'kasaba':Z.world?'açık dünya':(Z.kind||'zindan')+' · perde '+((Z.act|0)+1)+' · kat '+(Z.floor|0);}
function scan95(){const L=[],by=new Map(),add=(it)=>{L.push(it);if(it.obj)by.set(it.obj,it);return it;};
 /* kahraman */
 if(P&&P.rig&&P.rig.root){const C=(typeof CLASSES!=='undefined'&&CLASSES[P.cls])||{n:P.cls};const y=P.yol18||{};
  add({key:'hero',cat:'Kahraman',name:'Kahraman · '+C.n,sub:'yol '+((y.a>=0)?(y.a+1):'—')+' · uyanış/ilah '+((y.g>=0)?(y.g+1):'—')+' · Sv '+P.lvl,obj:P.rig.root,d:P,kind:'3d'});}
 /* düşman, patron */
 (Z.enemies||[]).forEach((e,i)=>{if(!e||e.dead||!e.rig)return;const D=(typeof ENEMY!=='undefined'&&ENEMY[e.t])||{};const n=e.name||D.n||e.t;
  add({key:'en:'+i+':'+e.t,cat:e.boss?'Patronlar':'Düşmanlar',name:nm95(n),sub:(e.t||'')+' · can '+Math.round(e.hp||0),obj:e.rig.root,d:e,kind:'3d'});});
 /* halk (prosedürel, seed'li) ve adlı karakterler */
 const NAMED=/konsey|kapakçı|başı|vali|komutan|sig|kral|lord|reis/i;
 if(typeof HK29!=='undefined'&&Z===TOWN)HK29.list.forEach(o=>{if(!o.root)return;const named=NAMED.test(o.title||'')||/^(konsey|sig|vaiz)$/.test(o.job||'');
  add({key:'h29:'+o.n,cat:named?'Adlı karakterler':'Halk (prosedürel)',name:o.n+' · '+(o.title||''),sub:'seed '+(o.seed95!=null?o.seed95:o.k)+(DVS95.lock[o.n]!=null?' · kilitli':'')+' · '+o.job,obj:o.root,d:o,kind:'3d',h29:o});});
 if(typeof TL10!=='undefined'&&Z===TOWN)TL10.act.forEach(o=>{if(o.h29)return;const ob=o.g||(o.rig&&o.rig.root);if(!ob)return;
  add({key:'tl:'+o.i,cat:'Halk (prosedürel)',name:({guard:'Muhafız',dog:'Köpek',horse:'At',rat:'Sıçan',raven:'Kuzgun',work:'İşçi'}[o.kind]||o.kind)+' #'+o.i,sub:'seed '+o.i,obj:ob,d:o,kind:'3d'});});
 /* etkileşim noktaları: dükkân NPC'leri, kapılar, sandıklar, kaos kapısı… */
 (Z.inter||[]).forEach((it,i)=>{if(it.h29||(it.kind==='npc3'&&it.g&&by.has(it.g)))return;const lab=nm95(it.label)||it.kind;
  const cat=/^npc/.test(it.kind)?'Adlı karakterler':Z.kind==='town'?'Kale noktaları':'Mahzen: kapı · sandık · sunak · geçit';
  const nm=it.kind==='portal'?(/kaos/i.test(lab)?'Kaos Kapısı':'Geçit')+' · '+lab:lab;
  add({key:'in:'+i+':'+it.kind,cat,name:nm,sub:it.kind+' · r '+(+it.r||0).toFixed(2),obj:it.g||null,d:it,kind:'3d'});});
 (Z.labels||[]).forEach((l,i)=>{if(!l||!l.t)return;add({key:'lb:'+i,cat:'Adlı karakterler',name:nm95(l.t),sub:'etiket · '+(l.sub?nm95(l.sub):''),obj:null,d:l,kind:'3d',lab:1});});
 /* binalar ve odalar (veri; nesneye en yakın sahne grubu eşlenir) */
 (Z.houses||[]).forEach((h,i)=>add({key:'ev:'+i,cat:'Kale yapıları',name:'Ev '+(i+1)+(h.n3?' · '+nm95(h.n3):''),sub:'ızgara '+h.x+','+h.y+' · '+h.w+'×'+h.h,obj:null,d:null,kind:'box',bx:{x:h.x,z:h.y,w:h.w,h:h.h}}));
 if(Z.kind!=='town')(Z.rooms||[]).forEach((r,i)=>add({key:'oda:'+i,cat:'Mahzen odaları',name:'Oda '+(i+1),sub:r.w+'×'+r.h+' · merkez '+r.cx+','+r.cy,obj:null,d:null,kind:'box',bx:{x:r.x,z:r.y,w:r.w,h:r.h}}));
 /* sahne nesneleri: GLB dekor ve yapılar (adlı üst düzey gruplar) */
 if(Z.group){const seen=new Set();Z.group.children.forEach((c,i)=>{if(by.has(c)||!c.visible)return;let n=c.name||'';if(!n)c.traverse(x=>{if(!n&&x.userData&&x.userData.name)n=String(x.userData.name);});
  if(!n)return;const k=n.replace(/_(lid|base|LOD\d|[a-d])$/,'');if(seen.has(k+i))return;seen.add(k+i);
  add({key:'ob:'+i+':'+k,cat:/house|wall|tower|gate|roof|bridge|kale|ev_|bld/i.test(k)?'Kale yapıları':'Dekor (GLB)',name:k,sub:'sahne nesnesi',obj:c,d:null,kind:'3d'});});}
 /* HUD */
 const hs=new Set();document.querySelectorAll('#hud [id], #touch [id], #mmw, #lootlog, #banner').forEach(el=>{if(hs.has(el.id)||!el.offsetParent&&getComputedStyle(el).position!=='fixed')return;
  const r=el.getBoundingClientRect();if(r.width<8||r.height<8)return;hs.add(el.id);add({key:'hud:'+el.id,cat:'HUD ögeleri',name:'#'+el.id,sub:hudName95(el),obj:null,el,kind:'hud'});});
 DV95.items=L;DV95.byObj=by;if(DV95.sel&&!L.includes(DV95.sel)){const s=L.find(x=>x.key===DV95.sel.key);DV95.sel=s||null;}}
function hudName95(el){const t=(el.getAttribute('title')||el.getAttribute('aria-label')||'').trim();return t||({plate:'oyuncu çerçevesi',mmw:'mini harita',slots:'beceri yuvaları',xpb:'tecrübe çubuğu',buffs:'etkiler',gold:'altın',bInv:'çanta tuşu',bSet:'ayarlar tuşu',lootlog:'ganimet günlüğü',banner:'afiş'}[el.id]||'arayüz');}
/* ---- durum: oku / yaz (delta ile; oyunun kendi alanlarına dokunur, kodu değiştirmez) ---- */
function get95(it){if(it.kind==='hud'){const h=it.h||{dx:0,dy:0,s:1,rot:0,op:1};return Object.assign({},h);}
 if(it.kind==='box')return{x:it.bx.x,y:0,z:it.bx.z,ry:0,s:1,r:null,w:it.bx.w,h:it.bx.h};
 const d=it.d,o=it.obj;const s={x:d&&typeof d.x==='number'?d.x:o?o.position.x:0,y:o?o.position.y:(d&&d.y)||0,z:d&&typeof d.z==='number'?d.z:o?o.position.z:0,
  ry:d&&typeof d.face==='number'?d.face:o?o.rotation.y:0,s:it.sc||1,r:d&&typeof d.r==='number'&&!it.lab?d.r:null};return s;}
function set95(it,s){if(it.kind==='hud'){it.h=s;const e=it.el;e.style.translate=(s.dx||s.dy)?s.dx+'px '+s.dy+'px':'';e.style.scale=s.s!==1?String(s.s):'';e.style.rotate=s.rot?s.rot+'deg':'';e.style.opacity=s.op!==1?String(s.op):'';return;}
 if(it.kind==='box'){it.bx.x=s.x;it.bx.z=s.z;if(s.w)it.bx.w=s.w;if(s.h)it.bx.h=s.h;return;}
 const c=get95(it),d=it.d,o=it.obj,dx=s.x-c.x,dz=s.z-c.z,dy=s.y-c.y;
 if(d&&typeof d.x==='number'){d.x+=dx;d.z+=dz;}if(o){o.position.x+=dx;o.position.z+=dz;o.position.y+=dy;}else if(d&&typeof d.y==='number')d.y+=dy;
 if(d&&typeof d.face==='number')d.face=s.ry;if(o&&!(d&&typeof d.face==='number'))o.rotation.y=s.ry;
 if(o&&s.s!==it.sc){if(!it.s0)it.s0=o.scale.clone();o.scale.copy(it.s0).multiplyScalar(s.s);}it.sc=s.s;
 if(s.r!=null&&d&&typeof d.r==='number')d.r=Math.max(.05,s.r);
 o&&o.updateMatrixWorld&&o.updateMatrixWorld(true);}
function edit95(it,fn,noUndo){if(!it)return;const b=get95(it);if(!DV95.touched.has(it.key)){it.o0=b;it.zone=zoneTag95();DV95.touched.set(it.key,it);}
 const a=Object.assign({},b);fn(a);set95(it,a);if(!noUndo){DV95.undo.push({it,b,a});if(DV95.undo.length>200)DV95.undo.shift();DV95.redo.length=0;}
 rec95(it);hdr95();selInfo95();}
function rec95(it){const a=get95(it),b=it.o0;if(!b)return;const S=it.kind==='hud'?DVS95.hud:DVS95.cal;S[it.key]={ad:it.name,tur:it.cat,bolge:it.zone,once:rnd95(b),sonra:rnd95(a)};save95();}
function rnd95(s){const o={};for(const k in s){const v=s[k];o[k]=typeof v==='number'?Math.round(v*1000)/1000:v;}return o;}
function undo95(){const u=DV95.undo.pop();if(!u)return msg95('Geri alınacak bir şey yok.');set95(u.it,u.b);DV95.redo.push(u);rec95(u.it);hdr95();selInfo95();msg95('Geri alındı: '+u.it.name);}
function redo95(){const u=DV95.redo.pop();if(!u)return msg95('Yinelenecek bir şey yok.');set95(u.it,u.a);DV95.undo.push(u);rec95(u.it);hdr95();selInfo95();msg95('Yinelendi: '+u.it.name);}
/* ---- seçim ve vurgu ---- */
function select95(it){DV95.sel=it;if(it&&it.kind==='hud'&&!DV95.hud){DV95.hud=true;}selInfo95();render95();}
function helpers95(it){if(DV95.box){DV95.box.parent&&DV95.box.parent.remove(DV95.box);}if(DV95.ring){DV95.ring.parent&&DV95.ring.parent.remove(DV95.ring);}
 if(!it||it.kind==='hud')return;
 if(!DV95.box){DV95.box=new THREE.Box3Helper(new THREE.Box3(),new THREE.Color(0x3fc0b0));DV95.box.material.depthTest=false;DV95.box.material.transparent=true;DV95.box.renderOrder=999;DV95.box.userData.dv95=1;}
 if(!DV95.ring){DV95.ring=new THREE.Mesh(new THREE.RingGeometry(.94,1,48),new THREE.MeshBasicMaterial({color:0xe2603a,transparent:true,opacity:.85,depthTest:false,side:THREE.DoubleSide}));DV95.ring.rotation.x=-Math.PI/2;DV95.ring.renderOrder=999;DV95.ring.userData.dv95=1;}
 scene.add(DV95.box);scene.add(DV95.ring);}
const BX95={b:null};
function style95(el,k,v){if(el.style[k]!==v)el.style[k]=v;}
function tick95(){DV95.raf=requestAnimationFrame(tick95);if(!DV95.open)return;const it=DV95.sel;
 try{if(it&&it.kind!=='hud'){if(!DV95.box||!DV95.box.parent)helpers95(it);const B=DV95.box.box;
   if(it.kind==='box'){B.min.set(it.bx.x,0,it.bx.z);B.max.set(it.bx.x+it.bx.w,3,it.bx.z+it.bx.h);}
   else if(it.obj&&it.obj.parent){B.setFromObject(it.obj);if(B.isEmpty()){const p=it.obj.getWorldPosition(DV95.v);B.min.set(p.x-.5,p.y,p.z-.5);B.max.set(p.x+.5,p.y+2,p.z+.5);}}
   else if(it.d){const x=it.d.x||0,z=it.d.z||0,y=it.lab?(it.d.y||0)-1.6:0;B.min.set(x-.5,y,z-.5);B.max.set(x+.5,y+2,z+.5);}
   const s=get95(it);DV95.ring.visible=DV95.showCol&&s.r!=null;if(DV95.ring.visible){DV95.ring.position.set(s.x,.06,s.z);DV95.ring.scale.setScalar(s.r);}}
  else if(DV95.box&&DV95.box.parent)helpers95(null);
  const hl=document.getElementById('dv76hl');if(it&&it.kind==='hud'&&it.el.isConnected){const r=it.el.getBoundingClientRect();style95(hl,'display','block');style95(hl,'left',r.left+'px');style95(hl,'top',r.top+'px');style95(hl,'width',r.width+'px');style95(hl,'height',r.height+'px');}else style95(hl,'display','none');
  pins95();safe95();}catch(e){console.warn('dv95',e);}}
function safe95(){const sf=document.getElementById('dv76sf');if(!sf)return;const on=DV95.hud&&DV95.showSafe;style95(sf,'display',on?'block':'none');if(!on)return;const s=DV95.safe;
 style95(sf,'top',`calc(env(safe-area-inset-top) + ${s.t}px)`);style95(sf,'right',`calc(env(safe-area-inset-right) + ${s.r}px)`);style95(sf,'bottom',`calc(env(safe-area-inset-bottom) + ${s.b}px)`);style95(sf,'left',`calc(env(safe-area-inset-left) + ${s.l}px)`);}
function safeBad95(){const sf=document.getElementById('dv76sf');if(!sf||sf.style.display==='none')return[];const R=sf.getBoundingClientRect(),bad=[];
 DV95.items.forEach(it=>{if(it.kind!=='hud'||!it.el.isConnected)return;const r=it.el.getBoundingClientRect();if(r.left<R.left-1||r.top<R.top-1||r.right>R.right+1||r.bottom>R.bottom+1)bad.push(it.name);});return bad;}
/* ---- dokunarak seç / pin bırak ---- */
const RC95={r:null,m:null};
function tap95(e){e.preventDefault();e.stopPropagation();const x=e.clientX,y=e.clientY;
 if(DV95.hud){const els=document.elementsFromPoint(x,y);let hit=null;for(const el of els){if(el.closest('#dv95,#dv76c,#dv76pins,#dv76hl'))continue;const it=DV95.items.find(i=>i.kind==='hud'&&(i.el===el||i.el.contains(el)));if(it){hit=it;break;}}
  if(DV95.tool==='pin'){addPin95({sx:x/innerWidth,sy:y/innerHeight,hud:1,hedef:hit?hit.name:''});return;}
  if(hit){select95(hit);msg95('Seçildi: '+hit.name);}else msg95('Burada HUD ögesi yok.');return;}
 if(!RC95.r){RC95.r=new THREE.Raycaster();RC95.m=new THREE.Vector2();}
 RC95.m.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);RC95.r.setFromCamera(RC95.m,camera);
 const objs=[];DV95.items.forEach(i=>{if(i.obj&&i.obj.visible&&i.obj.parent)objs.push(i.obj);});
 let hits=[];try{hits=RC95.r.intersectObjects(objs,true).filter(h=>h.object.visible&&!h.object.userData.dv95);}catch(err){}
 let it=null,pt=null;if(hits.length){pt=hits[0].point;let o=hits[0].object;while(o&&!DV95.byObj.has(o))o=o.parent;if(o)it=DV95.byObj.get(o);}
 if(!pt){const t=-RC95.r.ray.origin.y/RC95.r.ray.direction.y;if(t>0)pt=RC95.r.ray.origin.clone().addScaledVector(RC95.r.ray.direction,t);}
 if(!it&&pt){let best=null,bd=1.6;DV95.items.forEach(i=>{if(i.kind!=='3d'||!i.d||typeof i.d.x!=='number')return;const d=Math.hypot(i.d.x-pt.x,i.d.z-pt.z);if(d<bd){bd=d;best=i;}});
  if(!best)DV95.items.forEach(i=>{if(i.kind==='box'&&pt.x>=i.bx.x&&pt.x<=i.bx.x+i.bx.w&&pt.z>=i.bx.z&&pt.z<=i.bx.z+i.bx.h)best=best||i;});it=best;}
 if(DV95.tool==='pin'){if(pt)addPin95({x:pt.x,y:pt.y,z:pt.z,hedef:it?it.name:''});return;}
 if(it){select95(it);msg95('Seçildi: '+it.name);}else msg95('Seçilecek nesne yok; listeden seç.');}
/* ---- pinler ---- */
function addPin95(p){const pin=Object.assign({c:DV95.pinC,not:'',bolge:zoneTag95(),t:Date.now()},p);if(pin.x!=null){pin.x=+pin.x.toFixed(2);pin.y=+pin.y.toFixed(2);pin.z=+pin.z.toFixed(2);}
 if(pin.sx!=null){pin.sx=+pin.sx.toFixed(3);pin.sy=+pin.sy.toFixed(3);pin.px=[Math.round(pin.sx*innerWidth),Math.round(pin.sy*innerHeight)];pin.ekran=innerWidth+'×'+innerHeight;}
 DVS95.pins.push(pin);save95();DV95.tab='pin';render95();msg95(PIN95[pin.c][0]+' pin bırakıldı'+(pin.hedef?' · '+pin.hedef:'')+'. Notunu yaz.');
 setTimeout(()=>{const i=DVS95.pins.indexOf(pin);const t=DV95.open&&i>=0&&DV95.ui.querySelector('[data-pn="'+i+'"]');if(t)t.focus();},60);}
function pins95(){const L=document.getElementById('dv76pins');if(!L)return;const zt=zoneTag95();let h='';
 DVS95.pins.forEach((p,i)=>{let x,y;if(p.sx!=null){x=p.sx*innerWidth;y=p.sy*innerHeight;}else{if(p.bolge!==zt)return;DV95.v.set(p.x,p.y+.2,p.z).project(camera);if(DV95.v.z>1)return;x=(DV95.v.x+1)/2*innerWidth;y=(1-DV95.v.y)/2*innerHeight;}
  h+=`<i class="dvp dvp-${p.c}" style="left:${x|0}px;top:${y|0}px"><b>${i+1}</b></i>`;});
 if(L._h!==h){L._h=h;L.innerHTML=h;}}
/* ---- seed ve görünüş (halk: HK29) ---- */
{const _br=buildRig;buildRig=function(o){if(DV95.cap){const V=DV95.cap.ov;if(V){if(V.col)o.col=parseInt(V.col.slice(1),16);if(V.skin)o.skin=parseInt(V.skin.slice(1),16);
   if(V.acc){const ac=parseInt((V.accCol||'#4a3a30').slice(1),16);delete o.hood;delete o.cloak;delete o.helm;delete o.pads;if(V.acc!=='yok')o[V.acc]=ac;}}DV95.cap.spec=Object.assign({},o);}
  return _br.apply(this,arguments);};}
if(typeof rig29==='function'){const _r=rig29;rig29=function(o){if(o.rig)return _r.apply(this,arguments);const L=DVS95.lock[o.n],V=DVS95.ov[o.n],k0=o.k;
  DV95.cap={ov:V||null,spec:null};if(L!=null)o.k=L;let r;try{r=_r.apply(this,arguments);}finally{o.seed95=o.k;o.k=k0;o.spec95=DV95.cap.spec;DV95.cap=null;}
  if(V&&o.rig){if(V.h&&V.h!==1)o.rig.root.scale.y*=V.h;if(V.sh&&V.sh!==1&&o.rig.chest)o.rig.chest.scale.x*=V.sh;o.pos95=V.pos||0;}else o.pos95=0;return r;};}
if(typeof pose29==='function'){const _p=pose29;pose29=function(o){const r=_p.apply(this,arguments);if(o.pos95&&o.rig&&o.vis&&o.rig.chest){const c=o.rig.chest;if(c.rotation.x!==c._p95)c.rotation.x+=o.pos95;else c.rotation.x=o.pos95;c._p95=c.rotation.x;}return r;};}
function rebuild29_95(o){if(!o||!o.root)return;try{if(o.rig){o.root.remove(o.rig.root);o.rig.root.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.userData&&m.geometry.userData.m29)m.geometry.dispose();});}
  if(o.inter){const i=TOWN.inter.indexOf(o.inter);if(i>=0)TOWN.inter.splice(i,1);o.inter=null;}o.rig=null;o.root.children.slice().forEach(c=>{if(c.material===HK29.shM)o.root.remove(c);});rig29(o);
  if(DV95.sel&&DV95.sel.h29===o){DV95.sel.obj=o.root;}}catch(e){console.warn('dv95 seed',e);}}
function seedSet95(o,k,lock){const was=DVS95.lock[o.n];if(lock||was!=null)DVS95.lock[o.n]=k;const k0=o.k;if(!lock&&was==null){DVS95.lock[o.n]=k;rebuild29_95(o);delete DVS95.lock[o.n];o.seed95=k;}else rebuild29_95(o);
 DVS95.seeds=DVS95.seeds||{};DVS95.seeds[o.n]={ad:o.n+' · '+(o.title||''),meslek:o.job,ilk:k0,seed:k,kilitli:DVS95.lock[o.n]!=null};save95();}
function ovSet95(o,patch){const V=DVS95.ov[o.n]=Object.assign(DVS95.ov[o.n]||{},patch);for(const k in V)if(V[k]==null||V[k]==='')delete V[k];if(!Object.keys(V).length)delete DVS95.ov[o.n];
 const k=o.seed95!=null?o.seed95:o.k,had=DVS95.lock[o.n]!=null;if(!had)DVS95.lock[o.n]=k;rebuild29_95(o);if(!had)delete DVS95.lock[o.n];save95();}
/* ---- müstakil karakter ---- */
const CH95={list:[]};
function chDef95(src){const sp=src&&src.spec95?src.spec95:{rig:'hum',col:0x6a5a4a,skin:0xc89a78,eye:0x222222};const hx=v=>v==null?null:'#'+(v>>>0).toString(16).padStart(6,'0').slice(-6);
 let acc='yok';for(const a of ['helm','hood','cloak','pads'])if(sp[a]!=null){acc=a;break;}
 return{ad:src?src.n+' (müstakil)':'Yeni karakter',kaynak:src?src.n+' · '+(src.title||'')+' · seed '+(src.seed95!=null?src.seed95:src.k):'boş şablon',
  renk:{govde:hx(sp.col)||'#6a5a4a',ten:hx(sp.skin)||'#c89a78',aksesuar:hx(sp[acc])||'#4a3a30'},aksesuar:acc,
  oran:{boy:1,bas:1,govde:1,omuz:1,kol:1,bacak:1},durus:{gogus:0,bas:0,kol:0}};}
function chBuild95(c,i){const old=CH95.list[i];if(old&&old.parent)old.parent.remove(old);const n=h=>parseInt(String(h).slice(1),16);
 const spec={rig:'hum',col:n(c.renk.govde),skin:n(c.renk.ten),eye:0x222222};if(c.aksesuar!=='yok')spec[c.aksesuar]=n(c.renk.aksesuar);
 const r=buildRig(spec),O=c.oran,D=c.durus;r.root.scale.set(O.boy,O.boy,O.boy);
 if(r.head){r.head.scale.setScalar(O.bas);r.head.rotation.x=D.bas;}if(r.chest){r.chest.scale.set(O.govde*O.omuz,O.govde,O.govde);r.chest.rotation.x=D.gogus;}
 for(const a of [r.armL,r.armR])if(a){a.scale.y=O.kol;}if(r.armL)r.armL.rotation.z=D.kol;if(r.armR)r.armR.rotation.z=-D.kol;for(const l of [r.legL,r.legR])if(l)l.scale.y=O.bacak;
 if(c.x==null){c.x=+(P.x+1.6).toFixed(2);c.z=+(P.z).toFixed(2);c.bolge=zoneTag95();}r.root.position.set(c.x,0,c.z);r.root.userData.ch95=1;r.root.userData.r95=r;/* V6-13 beden denetimi (104_anatomi) canlı bedeni ölçer */
 (Z.group||scene).add(r.root);CH95.list[i]=r.root;return r.root;}
function chNew95(src){const c=chDef95(src);DVS95.chars.push(c);const i=DVS95.chars.length-1;chBuild95(c,i);DV95.chSel=i;DV95.tab='kar';save95();render95();msg95('Müstakil karakter ayrıldı: '+c.ad);}
function chDl95(c){const b=new Blob([JSON.stringify(Object.assign({tur:'km-karakter95',surum:1},c),null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);
 a.download='km-karakter-'+c.ad.toLowerCase().replace(/[^a-z0-9ğüşıöç]+/g,'-').replace(/^-|-$/g,'')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
/* ---- paneller ---- */
function esc95(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function fmt95(v,d){return(+v).toFixed(d==null?2:d);}
function selInfo95(){const e=DV95.ui&&DV95.ui.querySelector('.dv-sel');if(!e)return;const it=DV95.sel;if(!it){e.innerHTML='<span class="mut">Seçim yok · listeden ya da sahneye dokunarak seç</span>';return;}
 const s=get95(it);const pos=it.kind==='hud'?`Δ ${fmt95(s.dx,0)}, ${fmt95(s.dy,0)} px · ×${fmt95(s.s)} · ${fmt95(s.rot,0)}° · %${Math.round(s.op*100)}`:`${fmt95(s.x)}, ${fmt95(s.y)}, ${fmt95(s.z)} · ${fmt95(s.ry*180/Math.PI,0)}° · ×${fmt95(s.s)}${s.r!=null?' · r '+fmt95(s.r):''}`;
 e.innerHTML=`<b>${esc95(it.name)}</b><small>${esc95(it.cat)} · ${esc95(it.sub||'')}</small><span class="num">${pos}</span>`;}
function render95(){const u=DV95.ui;if(!u||!DV95.open)return;hdr95();selInfo95();const B=u.querySelector('.dv-bd'),it=DV95.sel;let h='';
 if(DV95.tab==='liste'){const q=DV95.q.toLowerCase(),cats={};DV95.items.forEach(i=>{if(q&&!(i.name+' '+i.sub+' '+i.cat).toLowerCase().includes(q))return;(cats[i.cat]=cats[i.cat]||[]).push(i);});
  const ord=['Kahraman','Adlı karakterler','Patronlar','Halk (prosedürel)','Düşmanlar','Kale yapıları','Kale noktaları','Mahzen odaları','Mahzen: kapı · sandık · sunak · geçit','Dekor (GLB)','HUD ögeleri'];
  h=`<div class="row"><input class="dv-q" value="${esc95(DV95.q)}" placeholder="Ara (ad, tür, seed)"><button data-dv="scan" title="Yenile">Yenile</button></div><p class="mut">${esc95(zoneTag95())} · ${DV95.items.length} varlık. Zindan, düşman ve kale yapıları bulunduğun bölgeden okunur.</p>`;
  Object.keys(cats).sort((a,b)=>(ord.indexOf(a)+99)%99-(ord.indexOf(b)+99)%99).forEach(c=>{const L=cats[c],open=q||DV95.cat[c];h+=`<div class="cat"><button class="cath${open?' on':''}" data-cat="${esc95(c)}">${esc95(c)}<span class="num">${L.length}</span></button>`;
   if(open)h+='<div class="its">'+L.slice(0,160).map(i=>`<button class="it${i===it?' on':''}" data-it="${esc95(i.key)}"><b>${esc95(i.name)}</b><small>${esc95(i.sub||'')}</small></button>`).join('')+(L.length>160?`<p class="mut">+${L.length-160} daha · aramayla daralt</p>`:'')+'</div>';h+='</div>';});}
 else if(DV95.tab==='ayar'){if(!it)h='<p class="mut">Önce bir varlık seç.</p>';else if(it.kind==='hud'){const s=get95(it);
   h=`<p class="mut">HUD kipi: değerler canlıdır, oyunun CSS'ine yazılmaz; kalıcı olması için çıktıyı Claude'a ver.</p>${stp95('dx','Yatay (px)',s.dx,1,0)}${stp95('dy','Dikey (px)',s.dy,1,0)}${stp95('s','Ölçek',s.s,.05,2)}${stp95('rot','Dönüş (°)',s.rot,5,0)}${stp95('op','Saydamlık',s.op,.05,2)}
   <div class="row"><button data-dv="reset">Sıfırla</button></div><h4>Güvenli alan</h4><label class="chk"><input type="checkbox" data-sfo ${DV95.showSafe?'checked':''}> Çerçeveyi göster</label>
   ${['t','r','b','l'].map(k=>stp95('sf_'+k,{t:'Üst',r:'Sağ',b:'Alt',l:'Sol'}[k]+' pay (px)',DV95.safe[k],2,0)).join('')}<p class="mut">${DV95.showSafe?(()=>{const b=safeBad95();return b.length?'Dışarıda kalan: '+esc95(b.join(', ')):'Tüm HUD ögeleri çerçevenin içinde.';})():''}</p>`;}
  else{const s=get95(it);h=`<div class="row seg">${[.1,.5,1].map(v=>`<button data-step="${v}" class="${DV95.step===v?'on':''}">${v}</button>`).join('')}<span class="mut">adım (birim)</span></div>
   ${stp95('x','X',s.x,DV95.step,2)}${stp95('y','Y (yükseklik)',s.y,DV95.step/5,2)}${stp95('z','Z',s.z,DV95.step,2)}${stp95('ry','Dönüş (°)',s.ry*180/Math.PI,15,0)}${stp95('s','Ölçek',s.s,.05,2)}
   ${s.r!=null?stp95('r','Çarpışma yarıçapı',s.r,.05,2)+`<label class="chk"><input type="checkbox" data-col ${DV95.showCol?'checked':''}> Çarpışma halkasını göster</label>`:'<p class="mut">Bu varlığın çarpışma yarıçapı verisi yok (duvar ızgarası ya da salt görsel). Çarpışma isteğini pinle not et.</p>'}
   <div class="row"><button data-dv="reset">Sıfırla</button>${it.h29?`<button data-dv="split">${IC95(I95.kisi,15)} Müstakil Karakter Olarak Ayır</button>`:''}</div>
   <p class="mut">Canlı önizleme. Oyun kodu değişmez; kalıcı olması için çıktıyı Claude'a ver.</p>`;}}
 else if(DV95.tab==='seed'){const o=it&&it.h29;if(!o)h=`<p class="mut">Halktan birini seç (Varlıklar › Halk ya da Adlı karakterler). Seed, sakinin renk paletini, tenini, başlığını ve boy oranını belirler.</p><div class="row"><button data-dv="chnew">${IC95(I95.arti,15)} Boş müstakil karakter</button></div>`;
  else{const V=DVS95.ov[o.n]||{},sd=o.seed95!=null?o.seed95:o.k,lk=DVS95.lock[o.n]!=null,sp=o.spec95||{};const hx=v=>v==null?'#6a5a4a':'#'+(v>>>0).toString(16).padStart(6,'0').slice(-6);
   h=`<div class="seedb"><span>Seed</span><b class="num">${sd}</b>${lk?`<em>${IC95(I95.kilit,14)} kilitli</em>`:''}</div>
   <div class="row"><button data-dv="seednew">${IC95(I95.zar,15)} Yeni seed</button><button data-dv="seedlock" class="${lk?'on':''}">${IC95(I95.kilit,15)} ${lk?'Kilidi aç':'Seed kilitle'}</button><input class="num w6" type="number" min="0" max="9999" data-seedin value="${sd}"></div>
   ${stp95('ov_h','Boy',V.h||1,.03,2)}${stp95('ov_sh','Omuz',V.sh||1,.04,2)}${stp95('ov_pos','Duruş (öne eğim)',V.pos||0,.05,2)}
   <div class="row"><label>Kıyafet <input type="color" data-ov="col" value="${V.col||hx(sp.col)}"></label><label>Ten <input type="color" data-ov="skin" value="${V.skin||hx(sp.skin)}"></label></div>
   <div class="row"><label>Aksesuar <select data-ov="acc">${ACC95.map(a=>`<option value="${a[0]}"${(V.acc||'')===a[0]?' selected':''}>${a[1]}</option>`).join('')}<option value=""${!V.acc?' selected':''}>Seed'e bırak</option></select></label><label>Renk <input type="color" data-ov="accCol" value="${V.accCol||'#4a3a30'}"></label></div>
   <div class="row"><button data-dv="ovreset">Görünüşü seed'e döndür</button><button data-dv="split">${IC95(I95.kisi,15)} Müstakil Karakter Olarak Ayır</button></div>
   <p class="mut">Kilitli seed ve görünüş yalnız bu cihazda kalır; herkes için kalıcı olması için çıktıyı Claude'a ver.</p>`;}}
 else if(DV95.tab==='kar'){const L=DVS95.chars;h=`<div class="row"><button data-dv="chnew">${IC95(I95.arti,15)} Boş karakter</button>${it&&it.h29?`<button data-dv="split">${IC95(I95.kisi,15)} Seçiliyi ayır</button>`:''}</div>`;
  if(!L.length)h+='<p class="mut">Henüz müstakil karakter yok. Halktan birini seçip "Müstakil Karakter Olarak Ayır"a bas.</p>';
  else{h+='<div class="its">'+L.map((c,i)=>`<button class="it${i===DV95.chSel?' on':''}" data-ch="${i}"><b>${esc95(c.ad)}</b><small>${esc95(c.kaynak)}</small></button>`).join('')+'</div>';
   const c=L[DV95.chSel];if(c){const O=c.oran,D=c.durus;h+=`<h4>Düzenle</h4><div class="row"><input data-chad value="${esc95(c.ad)}"></div>
    ${[['boy','Boy'],['bas','Baş'],['govde','Gövde'],['omuz','Omuz'],['kol','Kol boyu'],['bacak','Bacak boyu']].map(k=>stp95('co_'+k[0],k[1],O[k[0]],.04,2)).join('')}
    ${[['gogus','Göğüs eğimi'],['bas','Baş eğimi'],['kol','Kol açısı']].map(k=>stp95('cd_'+k[0],k[1]+' (°)',D[k[0]]*180/Math.PI,5,0)).join('')}
    <div class="row"><label>Gövde <input type="color" data-cr="govde" value="${c.renk.govde}"></label><label>Ten <input type="color" data-cr="ten" value="${c.renk.ten}"></label><label>Aksesuar <input type="color" data-cr="aksesuar" value="${c.renk.aksesuar}"></label></div>
    <div class="row"><label>Aksesuar <select data-cacc>${ACC95.map(a=>`<option value="${a[0]}"${c.aksesuar===a[0]?' selected':''}>${a[1]}</option>`).join('')}</select></label></div>
    <div class="row"><button data-dv="chdl">${IC95(I95.cikti,15)} Kayıt olarak indir</button><button data-dv="chhere">Yanıma getir</button><button data-dv="chdel">${IC95(I95.sil,15)} Sil</button></div>`;}}}
 else if(DV95.tab==='pin'){h=`<div class="row pinc">${Object.keys(PIN95).map(k=>`<button data-pc="${k}" class="pc pc-${k}${DV95.pinC===k?' on':''}" title="${esc95(PIN95[k][1])}"><i></i>${PIN95[k][0]}</button>`).join('')}</div>
  <p class="mut">${esc95(PIN95[DV95.pinC][1])}. Pin aracını (başlıktaki iğne) seç, sahneye${DV95.hud?' ya da HUD\'a':''} dokun; ya da <button class="lnk" data-dv="pinsel">seçili varlığa pin bırak</button>.</p>`;
  if(!DVS95.pins.length)h+='<p class="mut">Pin yok.</p>';
  else h+=DVS95.pins.map((p,i)=>`<div class="pinr"><span class="pc-${p.c} dot">${i+1}</span><div><small>${PIN95[p.c][0]} · ${p.sx!=null?'HUD '+p.px.join(',')+' px':fmt95(p.x,1)+', '+fmt95(p.y,1)+', '+fmt95(p.z,1)} · ${esc95(p.bolge)}${p.hedef?' · '+esc95(p.hedef):''}</small>
   <textarea data-pn="${i}" rows="2" placeholder="Not: ne yanlış, ne isteniyor?">${esc95(p.not)}</textarea></div><button data-pdel="${i}" title="Sil">${IC95(I95.sil,15)}</button></div>`).join('');}
 else if(DV95.tab==='cikti'){const t=prompt95();h=`<p class="mut">${t.split('\n').length} satır. "Claude'a Kopyala" bunun tamamını panoya alır.</p><textarea class="out" readonly>${esc95(t)}</textarea>
  <div class="row"><button data-dv="copy">${IC95(I95.kopya,15)} Claude'a Kopyala</button><button data-dv="dlall">${IC95(I95.cikti,15)} Dosya olarak indir</button><button data-dv="wipe">${IC95(I95.sil,15)} Kaydı temizle</button></div>
  <h4>Komutlar</h4><p class="mut">bunu 1 sola al · 0,5 ileri al · 2 yukarı al · büyüklüğünü 1,2 yap · %20 büyüt · küçült · 45 derece çevir · sağa 90 derece döndür · çarpışmayı büyüt · çarpışma 0,8 · seed kilitle · kilidi aç · yeni seed · seed 42 · hud ögesini yukarı al · saydamlık 0,6 · kırmızı pin: kol gövdeye giriyor · seç garrod · sıfırla · geri al · yinele · kopyala</p>`;}
 B.innerHTML=h;}
function stp95(k,lab,v,st,d){return`<div class="stp"><span>${lab}</span><button data-st="${k}:-${st}">−</button><input class="num" type="number" step="${st}" data-sv="${k}" value="${fmt95(v,d)}"><button data-st="${k}:${st}">+</button></div>`;}
/* ---- olaylar ---- */
function findIt95(k){return DV95.items.find(i=>i.key===k);}
function val95(k,v,rel){const it=DV95.sel;
 if(k.startsWith('sf_')){const s=k.slice(3);DV95.safe[s]=Math.max(0,rel?DV95.safe[s]+v:v);DVS95.safe=DV95.safe;save95();render95();return;}
 if(k.startsWith('ov_')){const o=it&&it.h29;if(!o)return;const f=k.slice(3),V=DVS95.ov[o.n]||{},cur=V[f]!=null?V[f]:(f==='pos'?0:1);ovSet95(o,{[f]:+(rel?cur+v:v).toFixed(3)});render95();return;}
 if(k.startsWith('co_')||k.startsWith('cd_')){const c=DVS95.chars[DV95.chSel];if(!c)return;const f=k.slice(3);if(k[1]==='o'){c.oran[f]=Math.max(.3,+(rel?c.oran[f]+v:v).toFixed(3));}else{const deg=rel?c.durus[f]*180/Math.PI+v:v;c.durus[f]=+(deg*Math.PI/180).toFixed(4);}
  chBuild95(c,DV95.chSel);save95();render95();return;}
 if(!it)return;edit95(it,s=>{if(k==='ry'){s.ry=rel?s.ry+v*Math.PI/180:v*Math.PI/180;}else if(k==='op'){s.op=Math.max(0,Math.min(1,rel?s.op+v:v));}else if(k==='s'){s.s=Math.max(.05,rel?s.s+v:v);}else if(k==='r'){s.r=Math.max(.05,rel?s.r+v:v);}else s[k]=rel?s[k]+v:v;});render95();}
function click95(e){const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){DV95.tab=d.tab;render95();return;}if(d.cat){DV95.cat[d.cat]=!DV95.cat[d.cat];render95();return;}
 if(d.it){const it=findIt95(d.it);if(it)select95(it);return;}if(d.ch){DV95.chSel=+d.ch;render95();return;}
 if(d.step){DV95.step=+d.step;render95();return;}if(d.pc){DV95.pinC=d.pc;render95();return;}
 if(d.pdel){DVS95.pins.splice(+d.pdel,1);save95();render95();return;}
 if(d.st){const[k,v]=d.st.split(':');val95(k,+v,true);return;}
 const a=d.dv;if(!a)return;
 if(a.startsWith('tool:')){tool95(a.slice(5));return;}
 switch(a){case'close':close95();break;case'side':DV95.ui.classList.toggle('sol');break;case'mini':DV95.ui.classList.toggle('mini');break;case'hud':DV95.hud=!DV95.hud;if(DV95.hud&&DV95.sel&&DV95.sel.kind!=='hud')DV95.sel=null;if(!DV95.hud&&DV95.sel&&DV95.sel.kind==='hud')DV95.sel=null;render95();msg95(DV95.hud?'HUD kipi: HUD ögesine dokun.':'Sahne kipi.');break;
  case'frz':DV95.frz=!DV95.frz;hdr95();msg95(DV95.frz?'Zaman donduruldu (düşman, mermi, tehlike).':'Zaman akıyor.');break;
  case'undo':undo95();render95();break;case'redo':redo95();render95();break;case'scan':scan95();render95();break;
  case'copy':copy95();break;case'reset':if(DV95.sel&&DV95.sel.o0){const o0=DV95.sel.o0;edit95(DV95.sel,s=>Object.assign(s,o0));render95();}break;
  case'split':if(DV95.sel&&DV95.sel.h29)chNew95(DV95.sel.h29);break;case'chnew':chNew95(null);break;
  case'chdl':{const c=DVS95.chars[DV95.chSel];if(c)chDl95(c);break;}
  case'chhere':{const c=DVS95.chars[DV95.chSel];if(c){c.x=null;chBuild95(c,DV95.chSel);save95();}break;}
  case'chdel':{const i=DV95.chSel;if(i>=0){const m=CH95.list[i];if(m&&m.parent)m.parent.remove(m);CH95.list.splice(i,1);DVS95.chars.splice(i,1);DV95.chSel=-1;save95();render95();}break;}
  case'seednew':{const o=DV95.sel&&DV95.sel.h29;if(o){seedSet95(o,(Math.random()*9000|0)+100,false);scanKeep95();render95();msg95('Yeni seed: '+o.seed95);}break;}
  case'seedlock':{const o=DV95.sel&&DV95.sel.h29;if(o){if(DVS95.lock[o.n]!=null){delete DVS95.lock[o.n];if(DVS95.seeds&&DVS95.seeds[o.n])DVS95.seeds[o.n].kilitli=false;save95();msg95('Seed kilidi açıldı (yeniden yüklemede seed\'e döner).');}else{seedSet95(o,o.seed95!=null?o.seed95:o.k,true);msg95('Seed kilitlendi: '+o.seed95);}render95();}break;}
  case'ovreset':{const o=DV95.sel&&DV95.sel.h29;if(o){delete DVS95.ov[o.n];rebuild29_95(o);save95();render95();}break;}
  case'pinsel':{const it=DV95.sel;if(!it)return msg95('Önce bir varlık seç.');if(it.kind==='hud'){const r=it.el.getBoundingClientRect();addPin95({sx:(r.left+r.width/2)/innerWidth,sy:(r.top+r.height/2)/innerHeight,hud:1,hedef:it.name});}else{const s=get95(it);addPin95({x:s.x,y:s.y+1.8,z:s.z,hedef:it.name});}break;}
  case'dlall':{const b=new Blob([prompt95()],{type:'text/plain'});const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='km-studyo-'+new Date().toISOString().slice(0,16).replace(/[:T]/g,'-')+'.md';document.body.appendChild(l);l.click();setTimeout(()=>{URL.revokeObjectURL(l.href);l.remove();},500);break;}
  case'wipe':if(confirm('Pinler, kalibrasyon kayıtları, seed kilitleri ve müstakil karakterler silinsin mi?')){CH95.list.forEach(m=>m&&m.parent&&m.parent.remove(m));CH95.list.length=0;
   const relock=Object.keys(DVS95.lock).concat(Object.keys(DVS95.ov));Object.assign(DVS95,{pins:[],chars:[],lock:{},ov:{},cal:{},hud:{},seeds:{}});DV95.undo.length=DV95.redo.length=0;DV95.touched.clear();save95();
   if(typeof HK29!=='undefined')relock.forEach(n=>{const o=HK29.by[n];if(o&&o.rig)rebuild29_95(o);});render95();msg95('Kayıt temizlendi.');}break;}}
function scanKeep95(){const k=DV95.sel&&DV95.sel.key;scan95();if(k)DV95.sel=findIt95(k)||DV95.sel;}
function input95(e){const t=e.target;
 if(t.classList.contains('dv-q')){if(e.type!=='input')return;DV95.q=t.value;const p=t.selectionStart;render95();const n=DV95.ui.querySelector('.dv-q');if(n){n.focus();n.setSelectionRange(p,p);}return;}
 if(e.type!=='change'&&!t.dataset.pn&&!t.dataset.chad)return;
 if(t.dataset.sv!=null){const v=parseFloat(String(t.value).replace(',','.'));if(isFinite(v))val95(t.dataset.sv,v,false);return;}
 if(t.dataset.pn!=null){const p=DVS95.pins[+t.dataset.pn];if(p){p.not=t.value;save95();}return;}
 if(t.dataset.seedin!=null){const o=DV95.sel&&DV95.sel.h29;const v=parseInt(t.value,10);if(o&&v>=0){seedSet95(o,v,DVS95.lock[o.n]!=null);scanKeep95();render95();}return;}
 if(t.dataset.ov){const o=DV95.sel&&DV95.sel.h29;if(o){ovSet95(o,{[t.dataset.ov]:t.value||null});render95();}return;}
 if(t.dataset.sfo!=null){DV95.showSafe=t.checked;render95();return;}if(t.dataset.col!=null){DV95.showCol=t.checked;return;}
 const c=DVS95.chars[DV95.chSel];if(!c)return;
 if(t.dataset.chad!=null){c.ad=t.value;save95();return;}if(t.dataset.cr){c.renk[t.dataset.cr]=t.value;chBuild95(c,DV95.chSel);save95();return;}
 if(t.dataset.cacc!=null){c.aksesuar=t.value;chBuild95(c,DV95.chSel);save95();render95();}}
/* ---- kısa Türkçe komutlar ---- */
function trl95(s){return String(s||'').replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase().replace(/(\d),(\d)/g,'$1.$2').replace(/\s+/g,' ').trim();}
function cmd95(raw){const s=trl95(raw);if(!s)return'';DV95.cmdLog.push(raw);const it=DV95.sel,num=(re)=>{const m=re.exec(s);return m?parseFloat(m[1]):null;};const N=num(/(-?\d+(?:\.\d+)?)/);
 if(/^(geri al|undo|ctrl ?z)$/.test(s)){undo95();render95();return'';}if(/^(yinele|redo)$/.test(s)){redo95();render95();return'';}
 if(/^(kopyala|claude'?a kopyala)$/.test(s)){copy95();return'';}
 if(/^(kapat|çık)$/.test(s)){close95();return'';}
 if(/^hud( kipi)?$/.test(s)){DV95.hud=!DV95.hud;render95();return DV95.hud?'HUD kipi açık.':'HUD kipi kapalı.';}
 let m=/^(seç|bul|ara) (.+)$/.exec(s);if(m){const q=m[2];const f=DV95.items.find(i=>trl95(i.name).includes(q))||DV95.items.find(i=>trl95(i.name+' '+i.sub).includes(q));if(!f)return'Bulunamadı: '+q;select95(f);return'Seçildi: '+f.name;}
 m=/(kırmızı|kirmizi|pirinç|pirinc|turkuaz|mor) ?pin[: ]*(.*)$/.exec(s)||/pin (kırmızı|kirmizi|pirinç|pirinc|turkuaz|mor)[: ]*(.*)$/.exec(s);
 if(m){const c={kırmızı:'k',kirmizi:'k',pirinç:'p',pirinc:'p',turkuaz:'t',mor:'m'}[m[1]];DV95.pinC=c;const not=String(raw).replace(/^.*?pin[:\s]*/i,'').replace(/^(kırmızı|kirmizi|pirinç|pirinc|turkuaz|mor)[:\s]*/i,'');
  if(!it){DV95.tab='pin';render95();return PIN95[c][0]+' pin seçildi; iğne aracıyla sahneye dokun.';}
  if(it.kind==='hud'){const r=it.el.getBoundingClientRect();addPin95({sx:(r.left+r.width/2)/innerWidth,sy:(r.top+r.height/2)/innerHeight,hud:1,hedef:it.name,not});}else{const g=get95(it);addPin95({x:g.x,y:g.y+1.8,z:g.z,hedef:it.name,not});}return'';}
 if(/seed/.test(s)){const o=it&&it.h29;if(!o)return'Seed için halktan birini seç.';
  if(/(kilidi aç|kilit aç|serbest|çöz)/.test(s)){delete DVS95.lock[o.n];save95();render95();return'Seed kilidi açıldı.';}
  if(/kilitle|kilit/.test(s)){seedSet95(o,o.seed95!=null?o.seed95:o.k,true);scanKeep95();render95();return'Seed kilitlendi: '+o.seed95;}
  if(/(yeni|değiştir|rastgele|yenile)/.test(s)){seedSet95(o,(Math.random()*9000|0)+100,false);scanKeep95();render95();return'Yeni seed: '+o.seed95;}
  if(N!=null){seedSet95(o,Math.max(0,N|0),DVS95.lock[o.n]!=null);scanKeep95();render95();return'Seed: '+(N|0);}return'Seed komutu: seed kilitle · kilidi aç · yeni seed · seed 42';}
 if(!it)return'Önce bir varlık seç (listeden, dokunarak ya da "seç <ad>").';
 if(/hud/.test(s)&&it.kind!=='hud')return'Seçili varlık HUD ögesi değil; HUD kipinde bir HUD ögesi seç.';
 if(/^sıfırla|^sifirla|^reset/.test(s)){if(it.o0){const o0=it.o0;edit95(it,x=>Object.assign(x,o0));render95();}return'Sıfırlandı.';}
 if(/(çarpış|carpis|collider|hitbox)/.test(s)){const g=get95(it);if(g.r==null)return'Bu varlığın çarpışma yarıçapı yok.';let r=g.r;
  if(/büyüt|buyut|genişlet|arttır|artır/.test(s))r=N!=null&&N>0&&N<5&&!/%/.test(s)?r+N:r*(1+(N&&/%/.test(s)?N/100:.15));else if(/küçült|kucult|daralt|azalt/.test(s))r=N!=null&&N>0&&N<5&&!/%/.test(s)?r-N:r/(1+(N&&/%/.test(s)?N/100:.15));else if(N!=null)r=N;
  edit95(it,x=>{x.r=Math.max(.05,r);});render95();return'Çarpışma yarıçapı '+fmt95(Math.max(.05,r));}
 if(/(saydam|opak|şeffaf|opacity|görünürlük)/.test(s)){if(it.kind!=='hud')return'Saydamlık yalnız HUD ögelerinde.';if(N==null)return'Değer ver: saydamlık 0,6';const v=N>1?N/100:N;edit95(it,x=>{x.op=Math.max(0,Math.min(1,v));});render95();return'Saydamlık '+fmt95(v);}
 if(/(derece|°|çevir|döndür|cevir|dondur)/.test(s)){let a=N!=null?N:15;if(/sağa|saga/.test(s))a=-Math.abs(a);if(it.kind==='hud'){edit95(it,x=>{x.rot=/^(\D*)(-?\d.*)?\b(yap|olsun)\b/.test(s)?a:x.rot+a;});}else edit95(it,x=>{x.ry+=a*Math.PI/180;});render95();return fmt95(a,0)+'° çevrildi.';}
 if(/(büyüklü|buyuklu|boyut|ölçe|olce|büyüt|buyut|küçült|kucult|scale)/.test(s)){let f;
  if(/%/.test(s)&&N!=null)f=x=>x*(/küçült|kucult/.test(s)?1/(1+N/100):1+N/100);else if(/büyüt|buyut/.test(s)&&!/yap|olsun/.test(s))f=x=>x*(N!=null&&N>1&&N<5?N:1.1);else if(/küçült|kucult/.test(s)&&!/yap|olsun/.test(s))f=x=>x/(N!=null&&N>1&&N<5?N:1.1);else if(N!=null)f=()=>N;else return'Değer ver: büyüklüğünü 1,2 yap';
  edit95(it,x=>{x.s=Math.max(.05,f(x.s));});render95();return'Ölçek ×'+fmt95(get95(it).s);}
 const dir=/(sola|sol\b)/.test(s)?'sol':/(sağa|saga|sağ\b)/.test(s)?'sag':/(yukarı|yukari|yükselt)/.test(s)?'yuk':/(aşağı|asagi|alçalt)/.test(s)?'asa':/(ileri|öne|one\b)/.test(s)?'ile':/(geri|arkaya|geriye)/.test(s)?'ger':null;
 if(dir){if(it.kind==='hud'){const px=/px|piksel/.test(s)?(N!=null?N:10):(N!=null?N:1)*10;edit95(it,x=>{if(dir==='sol')x.dx-=px;if(dir==='sag')x.dx+=px;if(dir==='yuk'||dir==='ile')x.dy-=px;if(dir==='asa'||dir==='ger')x.dy+=px;});render95();return'HUD '+px+' px taşındı.';}
  const n=N!=null?N:1;const f=new THREE.Vector3();camera.getWorldDirection(f);f.y=0;if(f.lengthSq()<1e-6)f.set(0,0,-1);f.normalize();const r=new THREE.Vector3(-f.z,0,f.x);
  edit95(it,x=>{if(dir==='sol'){x.x-=r.x*n;x.z-=r.z*n;}if(dir==='sag'){x.x+=r.x*n;x.z+=r.z*n;}if(dir==='ile'){x.x+=f.x*n;x.z+=f.z*n;}if(dir==='ger'){x.x-=f.x*n;x.z-=f.z*n;}if(dir==='yuk')x.y+=n;if(dir==='asa')x.y-=n;});
  render95();return n+' birim taşındı (kameraya göre).';}
 return'Anlaşılmadı. Çıktı sekmesinde komut listesi var.';}
/* ---- Claude'a Kopyala: tek temiz istem ---- */
function prompt95(){const L=[],now=new Date(),ver=typeof KMVER!=='undefined'?KMVER:'?';const v3=s=>s?`(${fmt95(s.x)}, ${fmt95(s.y)}, ${fmt95(s.z)})`:'';
 L.push('# Ashbelow · Geliştirici Stüdyosu çıktısı','',`Tarih: ${now.toLocaleString('tr-TR')} · sürüm ${ver} · bölge: ${zoneTag95()} · ekran ${innerWidth}×${innerHeight} @${devicePixelRatio||1}x · ${/iPad|Macintosh.*Mobile|Mac OS.*Touch/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform))?'iPad':/Android/.test(navigator.userAgent)?'Android':'masaüstü'}`,'',
 '## Korunacak kurallar','- Oyun motoru, fizik/çarpışma kodu, beceri sistemi, ekonomi, ganimet tabloları, anlatı ve oyun içi yardım metinleri DEĞİŞMEZ; yalnız aşağıda istenen yerleşim/görünüş/veri düzeltmeleri yapılır.',
 '- 60 FPS şiarı: tools/perf.py kapısı geçmeli; kare başına yeni iş ve yeni dinamik ışık yok.','- Sarmala, üzerine yazma; yeni global için tools/plan.py sonek; yeni modül src/js/x/, yeni stil src/css/.',
 '- Koordinatlar dünya birimi (1 = 1 m; X doğu, Z güney, Y yukarı). Kasaba ızgarası = dünya X/Z. HUD değerleri CSS pikseli (translate/scale/rotate/opacity).','');
 const cal=Object.entries(DVS95.cal);L.push(`## Sahne kalibrasyonları (${cal.length})`);if(!cal.length)L.push('- yok');
 cal.forEach(([k,c])=>{const a=c.once,b=c.sonra,ch=[];if(Math.abs(a.x-b.x)>1e-3||Math.abs(a.z-b.z)>1e-3||Math.abs(a.y-b.y)>1e-3)ch.push(`konum ${v3(a)} → ${v3(b)} (Δ ${fmt95(b.x-a.x)}, ${fmt95(b.y-a.y)}, ${fmt95(b.z-a.z)})`);
  if(Math.abs(a.ry-b.ry)>1e-3)ch.push(`dönüş ${fmt95(a.ry*180/Math.PI,0)}° → ${fmt95(b.ry*180/Math.PI,0)}°`);if(Math.abs(a.s-b.s)>1e-3)ch.push(`ölçek ×${fmt95(a.s)} → ×${fmt95(b.s)}`);
  if(a.r!=null&&Math.abs(a.r-b.r)>1e-3)ch.push(`çarpışma yarıçapı ${fmt95(a.r)} → ${fmt95(b.r)}`);if(a.w!=null&&(a.w!==b.w||a.h!==b.h))ch.push(`boyut ${a.w}×${a.h} → ${b.w}×${b.h}`);
  if(ch.length)L.push(`- ${c.ad} [${c.tur} · ${k} · ${c.bolge}]: ${ch.join('; ')}`);});
 const hud=Object.entries(DVS95.hud);L.push('',`## HUD kalibrasyonları (${hud.length})`);if(!hud.length)L.push('- yok');
 hud.forEach(([k,c])=>{const b=c.sonra,ch=[];if(b.dx||b.dy)ch.push(`kaydır (${b.dx}px, ${b.dy}px)`);if(b.s!==1)ch.push(`ölçek ×${fmt95(b.s)}`);if(b.rot)ch.push(`dönüş ${b.rot}°`);if(b.op!==1)ch.push(`saydamlık ${fmt95(b.op)}`);
  L.push(`- ${c.ad} (${k.slice(4)}): ${ch.join('; ')||'değişiklik yok'} · ekran ${innerWidth}×${innerHeight}`);});
 const sf=DVS95.safe||DV95.safe;if(sf&&(sf.t||sf.r||sf.b||sf.l))L.push(`- Güvenli alan payı (env(safe-area-inset-*) üstüne): üst ${sf.t}px, sağ ${sf.r}px, alt ${sf.b}px, sol ${sf.l}px. Hiçbir HUD ögesi bu çerçevenin dışına taşmamalı.`);
 const sd=Object.values(DVS95.seeds||{}),ov=Object.entries(DVS95.ov);L.push('',`## Halk seed'leri ve görünüş (${sd.length+ov.length})`);if(!sd.length&&!ov.length)L.push('- yok');
 sd.forEach(s=>L.push(`- ${s.ad} (${s.meslek}): seed ${s.ilk} → ${s.seed}${s.kilitli?' · KİLİTLİ (kalıcı yap: rig29 bu sakin için bu seed\'i kullansın)':' · denendi, kilitli değil'}`));
 ov.forEach(([n,V])=>{const p=[];if(V.h)p.push('boy ×'+V.h);if(V.sh)p.push('omuz ×'+V.sh);if(V.pos)p.push('duruş (göğüs öne eğim) '+fmt95(V.pos*180/Math.PI,0)+'°');if(V.col)p.push('kıyafet '+V.col);if(V.skin)p.push('ten '+V.skin);if(V.acc)p.push('aksesuar '+(ACC95.find(a=>a[0]===V.acc)||[0,V.acc])[1]+(V.accCol?' '+V.accCol:''));
  L.push(`- ${n} görünüşü: ${p.join(', ')} (halk verisinde/rig29'da bu sakine özel kalıcı yap)`);});
 L.push('',`## Müstakil karakterler (${DVS95.chars.length})`);if(!DVS95.chars.length)L.push('- yok');
 DVS95.chars.forEach(c=>{L.push(`- ${c.ad} · kaynak: ${c.kaynak} · konum (${fmt95(c.x||0)}, 0, ${fmt95(c.z||0)}) ${c.bolge||''}`,'```json',JSON.stringify({tur:'km-karakter95',ad:c.ad,kaynak:c.kaynak,renk:c.renk,aksesuar:c.aksesuar,oran:c.oran,durus:{gogus_derece:+fmt95(c.durus.gogus*180/Math.PI,1),bas_derece:+fmt95(c.durus.bas*180/Math.PI,1),kol_derece:+fmt95(c.durus.kol*180/Math.PI,1)}}),'```');});
 const PL=DVS95.pins;L.push('',`## Pinler (${PL.length})`);if(!PL.length)L.push('- yok');
 Object.keys(PIN95).forEach(k=>{const ps=PL.map((p,i)=>[p,i]).filter(x=>x[0].c===k);if(!ps.length)return;L.push(`### ${PIN95[k][0]} · ${PIN95[k][1]}`);
  ps.forEach(([p,i])=>L.push(`- #${i+1} ${p.sx!=null?`HUD ekran (${p.px.join(', ')}) px, ekran ${p.ekran}`:`dünya (${fmt95(p.x)}, ${fmt95(p.y)}, ${fmt95(p.z)})`} · ${p.bolge}${p.hedef?' · hedef: '+p.hedef:''} — ${p.not?p.not.replace(/\s+/g,' ').trim():'(not yok)'}`));});
 L.push('','## İstek','Yukarıdaki kalibrasyonları, seed kilitlerini, görünüş ayarlarını ve müstakil karakterleri oyuna kalıcı olarak işle; pinlerdeki notları rengine göre ele al (kırmızı: düzelt, pirinç: yerleşim, turkuaz: yeni ekleme, mor: görsel). Korunacak kurallara uy, değişmeyen her şeyi olduğu gibi bırak, bitirince tools/perf.py ile ölç ve neyi yapıp neyi yapamadığını kısa yaz.');
 return L.join('\n');}
function copy95(){const t=prompt95();const ok=()=>msg95('Panoya kopyalandı ('+t.split('\n').length+' satır). Claude\'a yapıştır.');
 const fb=()=>{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);let r=false;try{r=document.execCommand('copy');}catch(e){}a.remove();if(r)ok();else{DV95.tab='cikti';render95();msg95('Kopyalanamadı; Çıktı sekmesindeki metni seçip kopyala.');}};
 try{if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,fb);else fb();}catch(e){fb();}}
/* ---- zamanı dondur (yalnız açıkken; kapalıyken tek bayrak kontrolü) ---- */
{const _ue=updateEnemies;updateEnemies=function(){if(DV95.open&&DV95.frz)return;return _ue.apply(this,arguments);};}
{const _up=updateProj;updateProj=function(){if(DV95.open&&DV95.frz)return;return _up.apply(this,arguments);};}
{const _uh=updateHaz;updateHaz=function(){if(DV95.open&&DV95.frz)return;return _uh.apply(this,arguments);};}
if(typeof step29==='function'){const _s=step29;step29=function(){if(DV95.open&&DV95.frz)return;return _s.apply(this,arguments);};}
/* bölge değişince seçim ve müstakil karakter ağları düşer (Z.group ile gider) */
{const _sz=switchZone;switchZone=function(){const r=_sz.apply(this,arguments);try{CH95.list.length=0;if(DV95.open){DV95.sel=null;DV95.undo.length=DV95.redo.length=0;DV95.touched.clear();helpers95(null);scan95();render95();}}catch(e){}return r;};}
/* ---- giriş: ?dev=1, köşe, F8, Ayarlar › Geliştirici ---- */
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><button class="btn" data-dv95="1">Geliştirici Stüdyosu (F8)</button> <label class="chk"><input type="checkbox" data-dv76k="1"${devOn95()?' checked':''}> Köşe tetiği (sol üst, basılı tut)</label></div>`;};}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-dv95]')){try{if(typeof closePanel==='function')closePanel();}catch(x){}devSet95(true);setTimeout(open95,60);}});
document.addEventListener('change',e=>{if(e.target&&e.target.dataset&&e.target.dataset.dv76k)devSet95(e.target.checked);});
addEventListener('keydown',e=>{if(e.key==='F8'){e.preventDefault();toggle95();}else if(DV95.open&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')){e.preventDefault();e.shiftKey?redo95():undo95();render95();}});
(()=>{const m=/[?&]dev=([01])/.exec(location.search);if(m){try{localStorage.setItem('km_dev95',m[1]);}catch(e){}DV95.dev=m[1]==='1';}else DV95.dev=devOn95();const go=()=>{corner95();if(m&&m[1]==='1'){const w=setInterval(()=>{if(typeof MODE!=='undefined'&&MODE==='play'&&P&&P.rig){clearInterval(w);open95();}},700);}};
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();})();
