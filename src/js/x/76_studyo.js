/* ================= DV76 · Geliştirici Stüdyosu (iPad için sade, oyunun içinde, edilgen katman) =================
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
const DV76={open:false,dev:false,ui:null,cap:null,tab:'liste',tool:'sec',frz:true,hud:false,sel:null,items:[],byObj:null,undo:[],redo:[],
 touched:new Map(),step:.5,q:'',pinC:'k',box:null,ring:null,raf:0,v:null,safe:{t:0,r:0,b:0,l:0},showSafe:false,showCol:true,chSel:-1,cat:{},cmdLog:[]};
const DVK76='km_studyo76';
const DVS76=(()=>{try{const j=JSON.parse(localStorage.getItem(DVK76)||'{}');return Object.assign({pins:[],chars:[],lock:{},ov:{},cal:{},hud:{},safe:null},j);}catch(e){return{pins:[],chars:[],lock:{},ov:{},cal:{},hud:{},safe:null};}})();
let DVT76=0;function save76(){clearTimeout(DVT76);DVT76=setTimeout(()=>{try{localStorage.setItem(DVK76,JSON.stringify(DVS76));}catch(e){}},250);}
const PIN76={k:['Kırmızı','Düzelt · hata · içine geçme · oran','#d8503a'],p:['Pirinç','Yer · yön · boyut · düzen','#c8a050'],t:['Turkuaz','Yeni ekleme · mekanik · nesne · NPC','#3fc0b0'],m:['Mor','Görsel · doku · renk · yapay görünüm temizliği','#9a6ad0']};
const ACC76=[['yok','Aksesuarsız'],['hood','Kukuleta'],['cloak','Pelerin'],['helm','Miğfer'],['pads','Omuzluk']];
/* ---- SVG simgeler (emoji yok) ---- */
const IC76=(p,w)=>`<svg viewBox="0 0 24 24" width="${w||18}" height="${w||18}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I76={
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
function devOn76(){try{return localStorage.getItem('km_dev76')==='1';}catch(e){return false;}}
function devSet76(on){try{localStorage.setItem('km_dev76',on?'1':'0');}catch(e){}DV76.dev=on;corner76();}
function corner76(){let c=document.getElementById('dv76k');if(!DV76.dev){if(c)c.remove();return;}if(c)return;
 c=document.createElement('div');c.id='dv76k';c.title='Geliştirici Stüdyosu (basılı tut)';c.innerHTML='<i></i>';document.body.appendChild(c);
 let t=0;const on=e=>{e.preventDefault();e.stopPropagation();c.classList.add('hold');t=setTimeout(()=>{t=0;c.classList.remove('hold');toggle76();},480);};
 const off=()=>{if(t){clearTimeout(t);t=0;}c.classList.remove('hold');};
 c.addEventListener('pointerdown',on);c.addEventListener('pointerup',off);c.addEventListener('pointercancel',off);c.addEventListener('pointerleave',off);}
function toggle76(){DV76.open?close76():open76();}
function font76(){if(document.getElementById('dv76f'))return;const l=document.createElement('link');l.id='dv76f';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';document.head.appendChild(l);}
function open76(){if(DV76.open)return;if(typeof MODE!=='undefined'&&MODE!=='play'){msg76('Stüdyo oyun içinde açılır (karakterle oyuna gir).');return;}
 if(typeof AT73!=='undefined'&&AT73.open)return;font76();init76();DV76.open=true;DV76.ui.classList.add('on');document.body.classList.add('dv76on');
 if(DVS76.safe)DV76.safe=DVS76.safe;scan76();tool76(DV76.tool);render76();if(!DV76.raf)DV76.raf=requestAnimationFrame(tick76);}
function close76(){if(!DV76.open)return;DV76.open=false;DV76.ui.classList.remove('on');document.body.classList.remove('dv76on');
 cancelAnimationFrame(DV76.raf);DV76.raf=0;helpers76(null);const L=document.getElementById('dv76pins');if(L)L.innerHTML='';const o=document.getElementById('dv76hl');if(o)o.style.display='none';
 const sf=document.getElementById('dv76sf');if(sf)sf.style.display='none';}
function msg76(t){const s=DV76.ui&&DV76.ui.querySelector('.dv-st');if(s){s.textContent=t;s.classList.add('on');clearTimeout(s._t);s._t=setTimeout(()=>s.classList.remove('on'),2600);}}
/* ---- arayüz iskeleti ---- */
function init76(){if(DV76.ui)return;DV76.v=new THREE.Vector3();
 const u=document.createElement('div');u.id='dv76';u.innerHTML=`
 <div class="dv-hd"><b>Stüdyo</b><span class="sp"></span><button data-dv="side" title="Paneli öbür yana al">${IC76(I76.yan)}</button><button data-dv="mini" title="Küçült / aç">${IC76(I76.mini)}</button><button data-dv="close" title="Kapat (F8)">${IC76(I76.kapat)}</button></div>
 <div class="dv-hd dv-tl"><button data-dv="tool:sec" title="Dokunarak seç">${IC76(I76.sec)}</button><button data-dv="tool:pin" title="Pin bırak">${IC76(I76.pin)}</button><button data-dv="tool:oyna" title="Serbest oyna (seçim kapalı)">${IC76(I76.oyna)}</button>
  <button data-dv="hud" title="HUD kipi">${IC76(I76.hud)}</button><button data-dv="frz" title="Zamanı dondur">${IC76(I76.buz)}</button><span class="sp"></span><button data-dv="undo" title="Geri al">${IC76(I76.geri)}</button><button data-dv="redo" title="Yinele">${IC76(I76.ileri)}</button></div>
 <div class="dv-sel"></div>
 <div class="dv-tabs">${[['liste','Varlıklar'],['ayar','Kalibre'],['seed','Seed'],['kar','Karakter'],['pin','Pinler'],['cikti','Çıktı']].map(t=>`<button data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>
 <div class="dv-bd"></div>
 <form class="dv-cmd"><input name="c" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Komut: bunu 1 sola al · 45 derece çevir · seed kilitle"><button type="submit">Uygula</button></form>
 <button class="dv-copy" data-dv="copy">${IC76(I76.kopya,16)} Claude'a Kopyala</button>
 <div class="dv-st" role="status"></div>`;
 document.body.appendChild(u);DV76.ui=u;
 const cap=document.createElement('div');cap.id='dv76c';document.body.appendChild(cap);
 const pins=document.createElement('div');pins.id='dv76pins';document.body.appendChild(pins);
 const hl=document.createElement('div');hl.id='dv76hl';document.body.appendChild(hl);
 const sf=document.createElement('div');sf.id='dv76sf';document.body.appendChild(sf);
 u.addEventListener('click',click76);u.addEventListener('input',input76);u.addEventListener('change',input76);
 u.querySelector('.dv-cmd').addEventListener('submit',e=>{e.preventDefault();const i=e.target.c;const r=cmd76(i.value);if(r)msg76(r);i.value='';});
 cap.addEventListener('pointerdown',tap76);
 ['pointerdown','touchstart','wheel','keydown'].forEach(ev=>u.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));}
function tool76(t){DV76.tool=t;const c=document.getElementById('dv76c');if(c)c.style.display=DV76.open&&t!=='oyna'?'block':'none';hdr76();}
function hdr76(){const u=DV76.ui;if(!u)return;u.querySelectorAll('[data-dv^="tool:"]').forEach(b=>b.classList.toggle('on',b.dataset.dv==='tool:'+DV76.tool));
 u.querySelector('[data-dv="hud"]').classList.toggle('on',DV76.hud);u.querySelector('[data-dv="frz"]').classList.toggle('on',DV76.frz);
 u.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===DV76.tab));
 u.querySelector('[data-dv="undo"]').disabled=!DV76.undo.length;u.querySelector('[data-dv="redo"]').disabled=!DV76.redo.length;}
/* ---- varlık taraması (yalnız açılışta ve "Yenile"de) ---- */
function nm76(s){return String(s||'').replace(/<[^>]*>/g,'').trim();}
function zoneTag76(){if(!Z)return'?';return Z.kind==='town'?'kasaba':Z.world?'açık dünya':(Z.kind||'zindan')+' · perde '+((Z.act|0)+1)+' · kat '+(Z.floor|0);}
function scan76(){const L=[],by=new Map(),add=(it)=>{L.push(it);if(it.obj)by.set(it.obj,it);return it;};
 /* kahraman */
 if(P&&P.rig&&P.rig.root){const C=(typeof CLASSES!=='undefined'&&CLASSES[P.cls])||{n:P.cls};const y=P.yol18||{};
  add({key:'hero',cat:'Kahraman',name:'Kahraman · '+C.n,sub:'yol '+((y.a>=0)?(y.a+1):'—')+' · uyanış/ilah '+((y.g>=0)?(y.g+1):'—')+' · Sv '+P.lvl,obj:P.rig.root,d:P,kind:'3d'});}
 /* düşman, patron */
 (Z.enemies||[]).forEach((e,i)=>{if(!e||e.dead||!e.rig)return;const D=(typeof ENEMY!=='undefined'&&ENEMY[e.t])||{};const n=e.name||D.n||e.t;
  add({key:'en:'+i+':'+e.t,cat:e.boss?'Patronlar':'Düşmanlar',name:nm76(n),sub:(e.t||'')+' · can '+Math.round(e.hp||0),obj:e.rig.root,d:e,kind:'3d'});});
 /* halk (prosedürel, seed'li) ve adlı karakterler */
 const NAMED=/konsey|kapakçı|başı|vali|komutan|sig|kral|lord|reis/i;
 if(typeof HK29!=='undefined'&&Z===TOWN)HK29.list.forEach(o=>{if(!o.root)return;const named=NAMED.test(o.title||'')||/^(konsey|sig|vaiz)$/.test(o.job||'');
  add({key:'h29:'+o.n,cat:named?'Adlı karakterler':'Halk (prosedürel)',name:o.n+' · '+(o.title||''),sub:'seed '+(o.seed76!=null?o.seed76:o.k)+(DVS76.lock[o.n]!=null?' · kilitli':'')+' · '+o.job,obj:o.root,d:o,kind:'3d',h29:o});});
 if(typeof TL10!=='undefined'&&Z===TOWN)TL10.act.forEach(o=>{if(o.h29)return;const ob=o.g||(o.rig&&o.rig.root);if(!ob)return;
  add({key:'tl:'+o.i,cat:'Halk (prosedürel)',name:({guard:'Muhafız',dog:'Köpek',horse:'At',rat:'Sıçan',raven:'Kuzgun',work:'İşçi'}[o.kind]||o.kind)+' #'+o.i,sub:'seed '+o.i,obj:ob,d:o,kind:'3d'});});
 /* etkileşim noktaları: dükkân NPC'leri, kapılar, sandıklar, kaos kapısı… */
 (Z.inter||[]).forEach((it,i)=>{if(it.h29||(it.kind==='npc3'&&it.g&&by.has(it.g)))return;const lab=nm76(it.label)||it.kind;
  const cat=/^npc/.test(it.kind)?'Adlı karakterler':Z.kind==='town'?'Kale noktaları':'Mahzen: kapı · sandık · sunak · geçit';
  const nm=it.kind==='portal'?(/kaos/i.test(lab)?'Kaos Kapısı':'Geçit')+' · '+lab:lab;
  add({key:'in:'+i+':'+it.kind,cat,name:nm,sub:it.kind+' · r '+(+it.r||0).toFixed(2),obj:it.g||null,d:it,kind:'3d'});});
 (Z.labels||[]).forEach((l,i)=>{if(!l||!l.t)return;add({key:'lb:'+i,cat:'Adlı karakterler',name:nm76(l.t),sub:'etiket · '+(l.sub?nm76(l.sub):''),obj:null,d:l,kind:'3d',lab:1});});
 /* binalar ve odalar (veri; nesneye en yakın sahne grubu eşlenir) */
 (Z.houses||[]).forEach((h,i)=>add({key:'ev:'+i,cat:'Kale yapıları',name:'Ev '+(i+1)+(h.n3?' · '+nm76(h.n3):''),sub:'ızgara '+h.x+','+h.y+' · '+h.w+'×'+h.h,obj:null,d:null,kind:'box',bx:{x:h.x,z:h.y,w:h.w,h:h.h}}));
 if(Z.kind!=='town')(Z.rooms||[]).forEach((r,i)=>add({key:'oda:'+i,cat:'Mahzen odaları',name:'Oda '+(i+1),sub:r.w+'×'+r.h+' · merkez '+r.cx+','+r.cy,obj:null,d:null,kind:'box',bx:{x:r.x,z:r.y,w:r.w,h:r.h}}));
 /* sahne nesneleri: GLB dekor ve yapılar (adlı üst düzey gruplar) */
 if(Z.group){const seen=new Set();Z.group.children.forEach((c,i)=>{if(by.has(c)||!c.visible)return;let n=c.name||'';if(!n)c.traverse(x=>{if(!n&&x.userData&&x.userData.name)n=String(x.userData.name);});
  if(!n)return;const k=n.replace(/_(lid|base|LOD\d|[a-d])$/,'');if(seen.has(k+i))return;seen.add(k+i);
  add({key:'ob:'+i+':'+k,cat:/house|wall|tower|gate|roof|bridge|kale|ev_|bld/i.test(k)?'Kale yapıları':'Dekor (GLB)',name:k,sub:'sahne nesnesi',obj:c,d:null,kind:'3d'});});}
 /* HUD */
 const hs=new Set();document.querySelectorAll('#hud [id], #touch [id], #mmw, #lootlog, #banner').forEach(el=>{if(hs.has(el.id)||!el.offsetParent&&getComputedStyle(el).position!=='fixed')return;
  const r=el.getBoundingClientRect();if(r.width<8||r.height<8)return;hs.add(el.id);add({key:'hud:'+el.id,cat:'HUD ögeleri',name:'#'+el.id,sub:hudName76(el),obj:null,el,kind:'hud'});});
 DV76.items=L;DV76.byObj=by;if(DV76.sel&&!L.includes(DV76.sel)){const s=L.find(x=>x.key===DV76.sel.key);DV76.sel=s||null;}}
function hudName76(el){const t=(el.getAttribute('title')||el.getAttribute('aria-label')||'').trim();return t||({plate:'oyuncu çerçevesi',mmw:'mini harita',slots:'beceri yuvaları',xpb:'tecrübe çubuğu',buffs:'etkiler',gold:'altın',bInv:'çanta tuşu',bSet:'ayarlar tuşu',lootlog:'ganimet günlüğü',banner:'afiş'}[el.id]||'arayüz');}
/* ---- durum: oku / yaz (delta ile; oyunun kendi alanlarına dokunur, kodu değiştirmez) ---- */
function get76(it){if(it.kind==='hud'){const h=it.h||{dx:0,dy:0,s:1,rot:0,op:1};return Object.assign({},h);}
 if(it.kind==='box')return{x:it.bx.x,y:0,z:it.bx.z,ry:0,s:1,r:null,w:it.bx.w,h:it.bx.h};
 const d=it.d,o=it.obj;const s={x:d&&typeof d.x==='number'?d.x:o?o.position.x:0,y:o?o.position.y:(d&&d.y)||0,z:d&&typeof d.z==='number'?d.z:o?o.position.z:0,
  ry:d&&typeof d.face==='number'?d.face:o?o.rotation.y:0,s:it.sc||1,r:d&&typeof d.r==='number'&&!it.lab?d.r:null};return s;}
function set76(it,s){if(it.kind==='hud'){it.h=s;const e=it.el;e.style.translate=(s.dx||s.dy)?s.dx+'px '+s.dy+'px':'';e.style.scale=s.s!==1?String(s.s):'';e.style.rotate=s.rot?s.rot+'deg':'';e.style.opacity=s.op!==1?String(s.op):'';return;}
 if(it.kind==='box'){it.bx.x=s.x;it.bx.z=s.z;if(s.w)it.bx.w=s.w;if(s.h)it.bx.h=s.h;return;}
 const c=get76(it),d=it.d,o=it.obj,dx=s.x-c.x,dz=s.z-c.z,dy=s.y-c.y;
 if(d&&typeof d.x==='number'){d.x+=dx;d.z+=dz;}if(o){o.position.x+=dx;o.position.z+=dz;o.position.y+=dy;}else if(d&&typeof d.y==='number')d.y+=dy;
 if(d&&typeof d.face==='number')d.face=s.ry;if(o&&!(d&&typeof d.face==='number'))o.rotation.y=s.ry;
 if(o&&s.s!==it.sc){if(!it.s0)it.s0=o.scale.clone();o.scale.copy(it.s0).multiplyScalar(s.s);}it.sc=s.s;
 if(s.r!=null&&d&&typeof d.r==='number')d.r=Math.max(.05,s.r);
 o&&o.updateMatrixWorld&&o.updateMatrixWorld(true);}
function edit76(it,fn,noUndo){if(!it)return;const b=get76(it);if(!DV76.touched.has(it.key)){it.o0=b;it.zone=zoneTag76();DV76.touched.set(it.key,it);}
 const a=Object.assign({},b);fn(a);set76(it,a);if(!noUndo){DV76.undo.push({it,b,a});if(DV76.undo.length>200)DV76.undo.shift();DV76.redo.length=0;}
 rec76(it);hdr76();selInfo76();}
function rec76(it){const a=get76(it),b=it.o0;if(!b)return;const S=it.kind==='hud'?DVS76.hud:DVS76.cal;S[it.key]={ad:it.name,tur:it.cat,bolge:it.zone,once:rnd76(b),sonra:rnd76(a)};save76();}
function rnd76(s){const o={};for(const k in s){const v=s[k];o[k]=typeof v==='number'?Math.round(v*1000)/1000:v;}return o;}
function undo76(){const u=DV76.undo.pop();if(!u)return msg76('Geri alınacak bir şey yok.');set76(u.it,u.b);DV76.redo.push(u);rec76(u.it);hdr76();selInfo76();msg76('Geri alındı: '+u.it.name);}
function redo76(){const u=DV76.redo.pop();if(!u)return msg76('Yinelenecek bir şey yok.');set76(u.it,u.a);DV76.undo.push(u);rec76(u.it);hdr76();selInfo76();msg76('Yinelendi: '+u.it.name);}
/* ---- seçim ve vurgu ---- */
function select76(it){DV76.sel=it;if(it&&it.kind==='hud'&&!DV76.hud){DV76.hud=true;}selInfo76();render76();}
function helpers76(it){if(DV76.box){DV76.box.parent&&DV76.box.parent.remove(DV76.box);}if(DV76.ring){DV76.ring.parent&&DV76.ring.parent.remove(DV76.ring);}
 if(!it||it.kind==='hud')return;
 if(!DV76.box){DV76.box=new THREE.Box3Helper(new THREE.Box3(),new THREE.Color(0x3fc0b0));DV76.box.material.depthTest=false;DV76.box.material.transparent=true;DV76.box.renderOrder=999;DV76.box.userData.dv76=1;}
 if(!DV76.ring){DV76.ring=new THREE.Mesh(new THREE.RingGeometry(.94,1,48),new THREE.MeshBasicMaterial({color:0xe2603a,transparent:true,opacity:.85,depthTest:false,side:THREE.DoubleSide}));DV76.ring.rotation.x=-Math.PI/2;DV76.ring.renderOrder=999;DV76.ring.userData.dv76=1;}
 scene.add(DV76.box);scene.add(DV76.ring);}
const BX76={b:null};
function tick76(){DV76.raf=requestAnimationFrame(tick76);if(!DV76.open)return;const it=DV76.sel;
 try{if(it&&it.kind!=='hud'){if(!DV76.box||!DV76.box.parent)helpers76(it);const B=DV76.box.box;
   if(it.kind==='box'){B.min.set(it.bx.x,0,it.bx.z);B.max.set(it.bx.x+it.bx.w,3,it.bx.z+it.bx.h);}
   else if(it.obj&&it.obj.parent){B.setFromObject(it.obj);if(B.isEmpty()){const p=it.obj.getWorldPosition(DV76.v);B.min.set(p.x-.5,p.y,p.z-.5);B.max.set(p.x+.5,p.y+2,p.z+.5);}}
   else if(it.d){const x=it.d.x||0,z=it.d.z||0,y=it.lab?(it.d.y||0)-1.6:0;B.min.set(x-.5,y,z-.5);B.max.set(x+.5,y+2,z+.5);}
   const s=get76(it);DV76.ring.visible=DV76.showCol&&s.r!=null;if(DV76.ring.visible){DV76.ring.position.set(s.x,.06,s.z);DV76.ring.scale.setScalar(s.r);}}
  else if(DV76.box&&DV76.box.parent)helpers76(null);
  const hl=document.getElementById('dv76hl');if(it&&it.kind==='hud'&&it.el.isConnected){const r=it.el.getBoundingClientRect();hl.style.display='block';hl.style.left=r.left+'px';hl.style.top=r.top+'px';hl.style.width=r.width+'px';hl.style.height=r.height+'px';}else hl.style.display='none';
  pins76();safe76();}catch(e){console.warn('dv76',e);}}
function safe76(){const sf=document.getElementById('dv76sf');if(!sf)return;const on=DV76.hud&&DV76.showSafe;sf.style.display=on?'block':'none';if(!on)return;const s=DV76.safe;
 sf.style.top=`calc(env(safe-area-inset-top) + ${s.t}px)`;sf.style.right=`calc(env(safe-area-inset-right) + ${s.r}px)`;sf.style.bottom=`calc(env(safe-area-inset-bottom) + ${s.b}px)`;sf.style.left=`calc(env(safe-area-inset-left) + ${s.l}px)`;}
function safeBad76(){const sf=document.getElementById('dv76sf');if(!sf||sf.style.display==='none')return[];const R=sf.getBoundingClientRect(),bad=[];
 DV76.items.forEach(it=>{if(it.kind!=='hud'||!it.el.isConnected)return;const r=it.el.getBoundingClientRect();if(r.left<R.left-1||r.top<R.top-1||r.right>R.right+1||r.bottom>R.bottom+1)bad.push(it.name);});return bad;}
/* ---- dokunarak seç / pin bırak ---- */
const RC76={r:null,m:null};
function tap76(e){e.preventDefault();e.stopPropagation();const x=e.clientX,y=e.clientY;
 if(DV76.hud){const els=document.elementsFromPoint(x,y);let hit=null;for(const el of els){if(el.closest('#dv76,#dv76c,#dv76pins,#dv76hl'))continue;const it=DV76.items.find(i=>i.kind==='hud'&&(i.el===el||i.el.contains(el)));if(it){hit=it;break;}}
  if(DV76.tool==='pin'){addPin76({sx:x/innerWidth,sy:y/innerHeight,hud:1,hedef:hit?hit.name:''});return;}
  if(hit){select76(hit);msg76('Seçildi: '+hit.name);}else msg76('Burada HUD ögesi yok.');return;}
 if(!RC76.r){RC76.r=new THREE.Raycaster();RC76.m=new THREE.Vector2();}
 RC76.m.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);RC76.r.setFromCamera(RC76.m,camera);
 const objs=[];DV76.items.forEach(i=>{if(i.obj&&i.obj.visible&&i.obj.parent)objs.push(i.obj);});
 let hits=[];try{hits=RC76.r.intersectObjects(objs,true).filter(h=>h.object.visible&&!h.object.userData.dv76);}catch(err){}
 let it=null,pt=null;if(hits.length){pt=hits[0].point;let o=hits[0].object;while(o&&!DV76.byObj.has(o))o=o.parent;if(o)it=DV76.byObj.get(o);}
 if(!pt){const t=-RC76.r.ray.origin.y/RC76.r.ray.direction.y;if(t>0)pt=RC76.r.ray.origin.clone().addScaledVector(RC76.r.ray.direction,t);}
 if(!it&&pt){let best=null,bd=1.6;DV76.items.forEach(i=>{if(i.kind!=='3d'||!i.d||typeof i.d.x!=='number')return;const d=Math.hypot(i.d.x-pt.x,i.d.z-pt.z);if(d<bd){bd=d;best=i;}});
  if(!best)DV76.items.forEach(i=>{if(i.kind==='box'&&pt.x>=i.bx.x&&pt.x<=i.bx.x+i.bx.w&&pt.z>=i.bx.z&&pt.z<=i.bx.z+i.bx.h)best=best||i;});it=best;}
 if(DV76.tool==='pin'){if(pt)addPin76({x:pt.x,y:pt.y,z:pt.z,hedef:it?it.name:''});return;}
 if(it){select76(it);msg76('Seçildi: '+it.name);}else msg76('Seçilecek nesne yok; listeden seç.');}
/* ---- pinler ---- */
function addPin76(p){const pin=Object.assign({c:DV76.pinC,not:'',bolge:zoneTag76(),t:Date.now()},p);if(pin.x!=null){pin.x=+pin.x.toFixed(2);pin.y=+pin.y.toFixed(2);pin.z=+pin.z.toFixed(2);}
 if(pin.sx!=null){pin.sx=+pin.sx.toFixed(3);pin.sy=+pin.sy.toFixed(3);pin.px=[Math.round(pin.sx*innerWidth),Math.round(pin.sy*innerHeight)];pin.ekran=innerWidth+'×'+innerHeight;}
 DVS76.pins.push(pin);save76();DV76.tab='pin';render76();msg76(PIN76[pin.c][0]+' pin bırakıldı'+(pin.hedef?' · '+pin.hedef:'')+'. Notunu yaz.');
 setTimeout(()=>{const t=DV76.ui.querySelector('[data-pn="'+(DVS76.pins.length-1)+'"]');if(t)t.focus();},60);}
function pins76(){const L=document.getElementById('dv76pins');if(!L)return;const zt=zoneTag76();let h='';
 DVS76.pins.forEach((p,i)=>{let x,y;if(p.sx!=null){x=p.sx*innerWidth;y=p.sy*innerHeight;}else{if(p.bolge!==zt)return;DV76.v.set(p.x,p.y+.2,p.z).project(camera);if(DV76.v.z>1)return;x=(DV76.v.x+1)/2*innerWidth;y=(1-DV76.v.y)/2*innerHeight;}
  h+=`<i class="dvp dvp-${p.c}" style="left:${x|0}px;top:${y|0}px"><b>${i+1}</b></i>`;});
 if(L._h!==h){L._h=h;L.innerHTML=h;}}
/* ---- seed ve görünüş (halk: HK29) ---- */
{const _br=buildRig;buildRig=function(o){if(DV76.cap){const V=DV76.cap.ov;if(V){if(V.col)o.col=parseInt(V.col.slice(1),16);if(V.skin)o.skin=parseInt(V.skin.slice(1),16);
   if(V.acc){const ac=parseInt((V.accCol||'#4a3a30').slice(1),16);delete o.hood;delete o.cloak;delete o.helm;delete o.pads;if(V.acc!=='yok')o[V.acc]=ac;}}DV76.cap.spec=Object.assign({},o);}
  return _br.apply(this,arguments);};}
if(typeof rig29==='function'){const _r=rig29;rig29=function(o){if(o.rig)return _r.apply(this,arguments);const L=DVS76.lock[o.n],V=DVS76.ov[o.n],k0=o.k;
  DV76.cap={ov:V||null,spec:null};if(L!=null)o.k=L;let r;try{r=_r.apply(this,arguments);}finally{o.seed76=o.k;o.k=k0;o.spec76=DV76.cap.spec;DV76.cap=null;}
  if(V&&o.rig){if(V.h&&V.h!==1)o.rig.root.scale.y*=V.h;if(V.sh&&V.sh!==1&&o.rig.chest)o.rig.chest.scale.x*=V.sh;o.pos76=V.pos||0;}else o.pos76=0;return r;};}
if(typeof pose29==='function'){const _p=pose29;pose29=function(o){const r=_p.apply(this,arguments);if(o.pos76&&o.rig&&o.vis&&o.rig.chest){const c=o.rig.chest;if(c.rotation.x!==c._p76)c.rotation.x+=o.pos76;else c.rotation.x=o.pos76;c._p76=c.rotation.x;}return r;};}
function rebuild29_76(o){if(!o||!o.root)return;try{if(o.rig){o.root.remove(o.rig.root);o.rig.root.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.userData&&m.geometry.userData.m29)m.geometry.dispose();});}
  if(o.inter){const i=TOWN.inter.indexOf(o.inter);if(i>=0)TOWN.inter.splice(i,1);o.inter=null;}o.rig=null;o.root.children.slice().forEach(c=>{if(c.material===HK29.shM)o.root.remove(c);});rig29(o);
  if(DV76.sel&&DV76.sel.h29===o){DV76.sel.obj=o.root;}}catch(e){console.warn('dv76 seed',e);}}
function seedSet76(o,k,lock){const was=DVS76.lock[o.n];if(lock||was!=null)DVS76.lock[o.n]=k;const k0=o.k;if(!lock&&was==null){DVS76.lock[o.n]=k;rebuild29_76(o);delete DVS76.lock[o.n];o.seed76=k;}else rebuild29_76(o);
 DVS76.seeds=DVS76.seeds||{};DVS76.seeds[o.n]={ad:o.n+' · '+(o.title||''),meslek:o.job,ilk:k0,seed:k,kilitli:DVS76.lock[o.n]!=null};save76();}
function ovSet76(o,patch){const V=DVS76.ov[o.n]=Object.assign(DVS76.ov[o.n]||{},patch);for(const k in V)if(V[k]==null||V[k]==='')delete V[k];if(!Object.keys(V).length)delete DVS76.ov[o.n];
 const k=o.seed76!=null?o.seed76:o.k,had=DVS76.lock[o.n]!=null;if(!had)DVS76.lock[o.n]=k;rebuild29_76(o);if(!had)delete DVS76.lock[o.n];save76();}
/* ---- müstakil karakter ---- */
const CH76={list:[]};
function chDef76(src){const sp=src&&src.spec76?src.spec76:{rig:'hum',col:0x6a5a4a,skin:0xc89a78,eye:0x222222};const hx=v=>v==null?null:'#'+(v>>>0).toString(16).padStart(6,'0').slice(-6);
 let acc='yok';for(const a of ['helm','hood','cloak','pads'])if(sp[a]!=null){acc=a;break;}
 return{ad:src?src.n+' (müstakil)':'Yeni karakter',kaynak:src?src.n+' · '+(src.title||'')+' · seed '+(src.seed76!=null?src.seed76:src.k):'boş şablon',
  renk:{govde:hx(sp.col)||'#6a5a4a',ten:hx(sp.skin)||'#c89a78',aksesuar:hx(sp[acc])||'#4a3a30'},aksesuar:acc,
  oran:{boy:1,bas:1,govde:1,omuz:1,kol:1,bacak:1},durus:{gogus:0,bas:0,kol:0}};}
function chBuild76(c,i){const old=CH76.list[i];if(old&&old.parent)old.parent.remove(old);const n=h=>parseInt(String(h).slice(1),16);
 const spec={rig:'hum',col:n(c.renk.govde),skin:n(c.renk.ten),eye:0x222222};if(c.aksesuar!=='yok')spec[c.aksesuar]=n(c.renk.aksesuar);
 const r=buildRig(spec),O=c.oran,D=c.durus;r.root.scale.set(O.boy,O.boy,O.boy);
 if(r.head){r.head.scale.setScalar(O.bas);r.head.rotation.x=D.bas;}if(r.chest){r.chest.scale.set(O.govde*O.omuz,O.govde,O.govde);r.chest.rotation.x=D.gogus;}
 for(const a of [r.armL,r.armR])if(a){a.scale.y=O.kol;}if(r.armL)r.armL.rotation.z=D.kol;if(r.armR)r.armR.rotation.z=-D.kol;for(const l of [r.legL,r.legR])if(l)l.scale.y=O.bacak;
 if(c.x==null){c.x=+(P.x+1.6).toFixed(2);c.z=+(P.z).toFixed(2);c.bolge=zoneTag76();}r.root.position.set(c.x,0,c.z);r.root.userData.ch76=1;
 (Z.group||scene).add(r.root);CH76.list[i]=r.root;return r.root;}
function chNew76(src){const c=chDef76(src);DVS76.chars.push(c);const i=DVS76.chars.length-1;chBuild76(c,i);DV76.chSel=i;DV76.tab='kar';save76();render76();msg76('Müstakil karakter ayrıldı: '+c.ad);}
function chDl76(c){const b=new Blob([JSON.stringify(Object.assign({tur:'km-karakter76',surum:1},c),null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);
 a.download='km-karakter-'+c.ad.toLowerCase().replace(/[^a-z0-9ğüşıöç]+/g,'-').replace(/^-|-$/g,'')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
/* ---- paneller ---- */
function esc76(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function f76(v,d){return(+v).toFixed(d==null?2:d);}
function selInfo76(){const e=DV76.ui&&DV76.ui.querySelector('.dv-sel');if(!e)return;const it=DV76.sel;if(!it){e.innerHTML='<span class="mut">Seçim yok · listeden ya da sahneye dokunarak seç</span>';return;}
 const s=get76(it);const pos=it.kind==='hud'?`Δ ${f76(s.dx,0)}, ${f76(s.dy,0)} px · ×${f76(s.s)} · ${f76(s.rot,0)}° · %${Math.round(s.op*100)}`:`${f76(s.x)}, ${f76(s.y)}, ${f76(s.z)} · ${f76(s.ry*180/Math.PI,0)}° · ×${f76(s.s)}${s.r!=null?' · r '+f76(s.r):''}`;
 e.innerHTML=`<b>${esc76(it.name)}</b><small>${esc76(it.cat)} · ${esc76(it.sub||'')}</small><span class="num">${pos}</span>`;}
function render76(){const u=DV76.ui;if(!u||!DV76.open)return;hdr76();selInfo76();const B=u.querySelector('.dv-bd'),it=DV76.sel;let h='';
 if(DV76.tab==='liste'){const q=DV76.q.toLowerCase(),cats={};DV76.items.forEach(i=>{if(q&&!(i.name+' '+i.sub+' '+i.cat).toLowerCase().includes(q))return;(cats[i.cat]=cats[i.cat]||[]).push(i);});
  const ord=['Kahraman','Adlı karakterler','Patronlar','Halk (prosedürel)','Düşmanlar','Kale yapıları','Kale noktaları','Mahzen odaları','Mahzen: kapı · sandık · sunak · geçit','Dekor (GLB)','HUD ögeleri'];
  h=`<div class="row"><input class="dv-q" value="${esc76(DV76.q)}" placeholder="Ara (ad, tür, seed)"><button data-dv="scan" title="Yenile">Yenile</button></div><p class="mut">${esc76(zoneTag76())} · ${DV76.items.length} varlık. Zindan, düşman ve kale yapıları bulunduğun bölgeden okunur.</p>`;
  Object.keys(cats).sort((a,b)=>(ord.indexOf(a)+99)%99-(ord.indexOf(b)+99)%99).forEach(c=>{const L=cats[c],open=q||DV76.cat[c];h+=`<div class="cat"><button class="cath${open?' on':''}" data-cat="${esc76(c)}">${esc76(c)}<span class="num">${L.length}</span></button>`;
   if(open)h+='<div class="its">'+L.slice(0,160).map(i=>`<button class="it${i===it?' on':''}" data-it="${esc76(i.key)}"><b>${esc76(i.name)}</b><small>${esc76(i.sub||'')}</small></button>`).join('')+(L.length>160?`<p class="mut">+${L.length-160} daha · aramayla daralt</p>`:'')+'</div>';h+='</div>';});}
 else if(DV76.tab==='ayar'){if(!it)h='<p class="mut">Önce bir varlık seç.</p>';else if(it.kind==='hud'){const s=get76(it);
   h=`<p class="mut">HUD kipi: değerler canlıdır, oyunun CSS'ine yazılmaz; kalıcı olması için çıktıyı Claude'a ver.</p>${stp76('dx','Yatay (px)',s.dx,1,0)}${stp76('dy','Dikey (px)',s.dy,1,0)}${stp76('s','Ölçek',s.s,.05,2)}${stp76('rot','Dönüş (°)',s.rot,5,0)}${stp76('op','Saydamlık',s.op,.05,2)}
   <div class="row"><button data-dv="reset">Sıfırla</button></div><h4>Güvenli alan</h4><label class="chk"><input type="checkbox" data-sfo ${DV76.showSafe?'checked':''}> Çerçeveyi göster</label>
   ${['t','r','b','l'].map(k=>stp76('sf_'+k,{t:'Üst',r:'Sağ',b:'Alt',l:'Sol'}[k]+' pay (px)',DV76.safe[k],2,0)).join('')}<p class="mut">${DV76.showSafe?(()=>{const b=safeBad76();return b.length?'Dışarıda kalan: '+esc76(b.join(', ')):'Tüm HUD ögeleri çerçevenin içinde.';})():''}</p>`;}
  else{const s=get76(it);h=`<div class="row seg">${[.1,.5,1].map(v=>`<button data-step="${v}" class="${DV76.step===v?'on':''}">${v}</button>`).join('')}<span class="mut">adım (birim)</span></div>
   ${stp76('x','X',s.x,DV76.step,2)}${stp76('y','Y (yükseklik)',s.y,DV76.step/5,2)}${stp76('z','Z',s.z,DV76.step,2)}${stp76('ry','Dönüş (°)',s.ry*180/Math.PI,15,0)}${stp76('s','Ölçek',s.s,.05,2)}
   ${s.r!=null?stp76('r','Çarpışma yarıçapı',s.r,.05,2)+`<label class="chk"><input type="checkbox" data-col ${DV76.showCol?'checked':''}> Çarpışma halkasını göster</label>`:'<p class="mut">Bu varlığın çarpışma yarıçapı verisi yok (duvar ızgarası ya da salt görsel). Çarpışma isteğini pinle not et.</p>'}
   <div class="row"><button data-dv="reset">Sıfırla</button>${it.h29?`<button data-dv="split">${IC76(I76.kisi,15)} Müstakil Karakter Olarak Ayır</button>`:''}</div>
   <p class="mut">Canlı önizleme. Oyun kodu değişmez; kalıcı olması için çıktıyı Claude'a ver.</p>`;}}
 else if(DV76.tab==='seed'){const o=it&&it.h29;if(!o)h=`<p class="mut">Halktan birini seç (Varlıklar › Halk ya da Adlı karakterler). Seed, sakinin renk paletini, tenini, başlığını ve boy oranını belirler.</p><div class="row"><button data-dv="chnew">${IC76(I76.arti,15)} Boş müstakil karakter</button></div>`;
  else{const V=DVS76.ov[o.n]||{},sd=o.seed76!=null?o.seed76:o.k,lk=DVS76.lock[o.n]!=null,sp=o.spec76||{};const hx=v=>v==null?'#6a5a4a':'#'+(v>>>0).toString(16).padStart(6,'0').slice(-6);
   h=`<div class="seedb"><span>Seed</span><b class="num">${sd}</b>${lk?`<em>${IC76(I76.kilit,14)} kilitli</em>`:''}</div>
   <div class="row"><button data-dv="seednew">${IC76(I76.zar,15)} Yeni seed</button><button data-dv="seedlock" class="${lk?'on':''}">${IC76(I76.kilit,15)} ${lk?'Kilidi aç':'Seed kilitle'}</button><input class="num w6" type="number" min="0" max="9999" data-seedin value="${sd}"></div>
   ${stp76('ov_h','Boy',V.h||1,.03,2)}${stp76('ov_sh','Omuz',V.sh||1,.04,2)}${stp76('ov_pos','Duruş (öne eğim)',V.pos||0,.05,2)}
   <div class="row"><label>Kıyafet <input type="color" data-ov="col" value="${V.col||hx(sp.col)}"></label><label>Ten <input type="color" data-ov="skin" value="${V.skin||hx(sp.skin)}"></label></div>
   <div class="row"><label>Aksesuar <select data-ov="acc">${ACC76.map(a=>`<option value="${a[0]}"${(V.acc||'')===a[0]?' selected':''}>${a[1]}</option>`).join('')}<option value=""${!V.acc?' selected':''}>Seed'e bırak</option></select></label><label>Renk <input type="color" data-ov="accCol" value="${V.accCol||'#4a3a30'}"></label></div>
   <div class="row"><button data-dv="ovreset">Görünüşü seed'e döndür</button><button data-dv="split">${IC76(I76.kisi,15)} Müstakil Karakter Olarak Ayır</button></div>
   <p class="mut">Kilitli seed ve görünüş yalnız bu cihazda kalır; herkes için kalıcı olması için çıktıyı Claude'a ver.</p>`;}}
 else if(DV76.tab==='kar'){const L=DVS76.chars;h=`<div class="row"><button data-dv="chnew">${IC76(I76.arti,15)} Boş karakter</button>${it&&it.h29?`<button data-dv="split">${IC76(I76.kisi,15)} Seçiliyi ayır</button>`:''}</div>`;
  if(!L.length)h+='<p class="mut">Henüz müstakil karakter yok. Halktan birini seçip "Müstakil Karakter Olarak Ayır"a bas.</p>';
  else{h+='<div class="its">'+L.map((c,i)=>`<button class="it${i===DV76.chSel?' on':''}" data-ch="${i}"><b>${esc76(c.ad)}</b><small>${esc76(c.kaynak)}</small></button>`).join('')+'</div>';
   const c=L[DV76.chSel];if(c){const O=c.oran,D=c.durus;h+=`<h4>Düzenle</h4><div class="row"><input data-chad value="${esc76(c.ad)}"></div>
    ${[['boy','Boy'],['bas','Baş'],['govde','Gövde'],['omuz','Omuz'],['kol','Kol boyu'],['bacak','Bacak boyu']].map(k=>stp76('co_'+k[0],k[1],O[k[0]],.04,2)).join('')}
    ${[['gogus','Göğüs eğimi'],['bas','Baş eğimi'],['kol','Kol açısı']].map(k=>stp76('cd_'+k[0],k[1]+' (°)',D[k[0]]*180/Math.PI,5,0)).join('')}
    <div class="row"><label>Gövde <input type="color" data-cr="govde" value="${c.renk.govde}"></label><label>Ten <input type="color" data-cr="ten" value="${c.renk.ten}"></label><label>Aksesuar <input type="color" data-cr="aksesuar" value="${c.renk.aksesuar}"></label></div>
    <div class="row"><label>Aksesuar <select data-cacc>${ACC76.map(a=>`<option value="${a[0]}"${c.aksesuar===a[0]?' selected':''}>${a[1]}</option>`).join('')}</select></label></div>
    <div class="row"><button data-dv="chdl">${IC76(I76.cikti,15)} Kayıt olarak indir</button><button data-dv="chhere">Yanıma getir</button><button data-dv="chdel">${IC76(I76.sil,15)} Sil</button></div>`;}}}
 else if(DV76.tab==='pin'){h=`<div class="row pinc">${Object.keys(PIN76).map(k=>`<button data-pc="${k}" class="pc pc-${k}${DV76.pinC===k?' on':''}" title="${esc76(PIN76[k][1])}"><i></i>${PIN76[k][0]}</button>`).join('')}</div>
  <p class="mut">${esc76(PIN76[DV76.pinC][1])}. Pin aracını (başlıktaki iğne) seç, sahneye${DV76.hud?' ya da HUD\'a':''} dokun; ya da <button class="lnk" data-dv="pinsel">seçili varlığa pin bırak</button>.</p>`;
  if(!DVS76.pins.length)h+='<p class="mut">Pin yok.</p>';
  else h+=DVS76.pins.map((p,i)=>`<div class="pinr"><span class="pc-${p.c} dot">${i+1}</span><div><small>${PIN76[p.c][0]} · ${p.sx!=null?'HUD '+p.px.join(',')+' px':f76(p.x,1)+', '+f76(p.y,1)+', '+f76(p.z,1)} · ${esc76(p.bolge)}${p.hedef?' · '+esc76(p.hedef):''}</small>
   <textarea data-pn="${i}" rows="2" placeholder="Not: ne yanlış, ne isteniyor?">${esc76(p.not)}</textarea></div><button data-pdel="${i}" title="Sil">${IC76(I76.sil,15)}</button></div>`).join('');}
 else if(DV76.tab==='cikti'){const t=prompt76();h=`<p class="mut">${t.split('\n').length} satır. "Claude'a Kopyala" bunun tamamını panoya alır.</p><textarea class="out" readonly>${esc76(t)}</textarea>
  <div class="row"><button data-dv="copy">${IC76(I76.kopya,15)} Claude'a Kopyala</button><button data-dv="dlall">${IC76(I76.cikti,15)} Dosya olarak indir</button><button data-dv="wipe">${IC76(I76.sil,15)} Kaydı temizle</button></div>
  <h4>Komutlar</h4><p class="mut">bunu 1 sola al · 0,5 ileri al · 2 yukarı al · büyüklüğünü 1,2 yap · %20 büyüt · küçült · 45 derece çevir · sağa 90 derece döndür · çarpışmayı büyüt · çarpışma 0,8 · seed kilitle · kilidi aç · yeni seed · seed 42 · hud ögesini yukarı al · saydamlık 0,6 · kırmızı pin: kol gövdeye giriyor · seç garrod · sıfırla · geri al · yinele · kopyala</p>`;}
 B.innerHTML=h;}
function stp76(k,lab,v,st,d){return`<div class="stp"><span>${lab}</span><button data-st="${k}:-${st}">−</button><input class="num" type="number" step="${st}" data-sv="${k}" value="${f76(v,d)}"><button data-st="${k}:${st}">+</button></div>`;}
/* ---- olaylar ---- */
function findIt76(k){return DV76.items.find(i=>i.key===k);}
function val76(k,v,rel){const it=DV76.sel;
 if(k.startsWith('sf_')){const s=k.slice(3);DV76.safe[s]=Math.max(0,rel?DV76.safe[s]+v:v);DVS76.safe=DV76.safe;save76();render76();return;}
 if(k.startsWith('ov_')){const o=it&&it.h29;if(!o)return;const f=k.slice(3),V=DVS76.ov[o.n]||{},cur=V[f]!=null?V[f]:(f==='pos'?0:1);ovSet76(o,{[f]:+(rel?cur+v:v).toFixed(3)});render76();return;}
 if(k.startsWith('co_')||k.startsWith('cd_')){const c=DVS76.chars[DV76.chSel];if(!c)return;const f=k.slice(3);if(k[1]==='o'){c.oran[f]=Math.max(.3,+(rel?c.oran[f]+v:v).toFixed(3));}else{const deg=rel?c.durus[f]*180/Math.PI+v:v;c.durus[f]=+(deg*Math.PI/180).toFixed(4);}
  chBuild76(c,DV76.chSel);save76();render76();return;}
 if(!it)return;edit76(it,s=>{if(k==='ry'){s.ry=rel?s.ry+v*Math.PI/180:v*Math.PI/180;}else if(k==='op'){s.op=Math.max(0,Math.min(1,rel?s.op+v:v));}else if(k==='s'){s.s=Math.max(.05,rel?s.s+v:v);}else if(k==='r'){s.r=Math.max(.05,rel?s.r+v:v);}else s[k]=rel?s[k]+v:v;});render76();}
function click76(e){const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){DV76.tab=d.tab;render76();return;}if(d.cat){DV76.cat[d.cat]=!DV76.cat[d.cat];render76();return;}
 if(d.it){const it=findIt76(d.it);if(it)select76(it);return;}if(d.ch){DV76.chSel=+d.ch;render76();return;}
 if(d.step){DV76.step=+d.step;render76();return;}if(d.pc){DV76.pinC=d.pc;render76();return;}
 if(d.pdel){DVS76.pins.splice(+d.pdel,1);save76();render76();return;}
 if(d.st){const[k,v]=d.st.split(':');val76(k,+v,true);return;}
 const a=d.dv;if(!a)return;
 if(a.startsWith('tool:')){tool76(a.slice(5));return;}
 switch(a){case'close':close76();break;case'side':DV76.ui.classList.toggle('sol');break;case'mini':DV76.ui.classList.toggle('mini');break;case'hud':DV76.hud=!DV76.hud;if(DV76.hud&&DV76.sel&&DV76.sel.kind!=='hud')DV76.sel=null;if(!DV76.hud&&DV76.sel&&DV76.sel.kind==='hud')DV76.sel=null;render76();msg76(DV76.hud?'HUD kipi: HUD ögesine dokun.':'Sahne kipi.');break;
  case'frz':DV76.frz=!DV76.frz;hdr76();msg76(DV76.frz?'Zaman donduruldu (düşman, mermi, tehlike).':'Zaman akıyor.');break;
  case'undo':undo76();render76();break;case'redo':redo76();render76();break;case'scan':scan76();render76();break;
  case'copy':copy76();break;case'reset':if(DV76.sel&&DV76.sel.o0){const o0=DV76.sel.o0;edit76(DV76.sel,s=>Object.assign(s,o0));render76();}break;
  case'split':if(DV76.sel&&DV76.sel.h29)chNew76(DV76.sel.h29);break;case'chnew':chNew76(null);break;
  case'chdl':{const c=DVS76.chars[DV76.chSel];if(c)chDl76(c);break;}
  case'chhere':{const c=DVS76.chars[DV76.chSel];if(c){c.x=null;chBuild76(c,DV76.chSel);save76();}break;}
  case'chdel':{const i=DV76.chSel;if(i>=0){const m=CH76.list[i];if(m&&m.parent)m.parent.remove(m);CH76.list.splice(i,1);DVS76.chars.splice(i,1);DV76.chSel=-1;save76();render76();}break;}
  case'seednew':{const o=DV76.sel&&DV76.sel.h29;if(o){seedSet76(o,(Math.random()*9000|0)+100,false);scanKeep76();render76();msg76('Yeni seed: '+o.seed76);}break;}
  case'seedlock':{const o=DV76.sel&&DV76.sel.h29;if(o){if(DVS76.lock[o.n]!=null){delete DVS76.lock[o.n];if(DVS76.seeds&&DVS76.seeds[o.n])DVS76.seeds[o.n].kilitli=false;save76();msg76('Seed kilidi açıldı (yeniden yüklemede seed\'e döner).');}else{seedSet76(o,o.seed76!=null?o.seed76:o.k,true);msg76('Seed kilitlendi: '+o.seed76);}render76();}break;}
  case'ovreset':{const o=DV76.sel&&DV76.sel.h29;if(o){delete DVS76.ov[o.n];rebuild29_76(o);save76();render76();}break;}
  case'pinsel':{const it=DV76.sel;if(!it)return msg76('Önce bir varlık seç.');if(it.kind==='hud'){const r=it.el.getBoundingClientRect();addPin76({sx:(r.left+r.width/2)/innerWidth,sy:(r.top+r.height/2)/innerHeight,hud:1,hedef:it.name});}else{const s=get76(it);addPin76({x:s.x,y:s.y+1.8,z:s.z,hedef:it.name});}break;}
  case'dlall':{const b=new Blob([prompt76()],{type:'text/plain'});const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='km-studyo-'+new Date().toISOString().slice(0,16).replace(/[:T]/g,'-')+'.md';document.body.appendChild(l);l.click();setTimeout(()=>{URL.revokeObjectURL(l.href);l.remove();},500);break;}
  case'wipe':if(confirm('Pinler, kalibrasyon kayıtları, seed kilitleri ve müstakil karakterler silinsin mi?')){CH76.list.forEach(m=>m&&m.parent&&m.parent.remove(m));CH76.list.length=0;
   const relock=Object.keys(DVS76.lock).concat(Object.keys(DVS76.ov));Object.assign(DVS76,{pins:[],chars:[],lock:{},ov:{},cal:{},hud:{},seeds:{}});DV76.undo.length=DV76.redo.length=0;DV76.touched.clear();save76();
   if(typeof HK29!=='undefined')relock.forEach(n=>{const o=HK29.by[n];if(o&&o.rig)rebuild29_76(o);});render76();msg76('Kayıt temizlendi.');}break;}}
function scanKeep76(){const k=DV76.sel&&DV76.sel.key;scan76();if(k)DV76.sel=findIt76(k)||DV76.sel;}
function input76(e){const t=e.target;
 if(t.classList.contains('dv-q')){if(e.type!=='input')return;DV76.q=t.value;const p=t.selectionStart;render76();const n=DV76.ui.querySelector('.dv-q');if(n){n.focus();n.setSelectionRange(p,p);}return;}
 if(e.type!=='change'&&!t.dataset.pn&&!t.dataset.chad)return;
 if(t.dataset.sv!=null){const v=parseFloat(String(t.value).replace(',','.'));if(isFinite(v))val76(t.dataset.sv,v,false);return;}
 if(t.dataset.pn!=null){const p=DVS76.pins[+t.dataset.pn];if(p){p.not=t.value;save76();}return;}
 if(t.dataset.seedin!=null){const o=DV76.sel&&DV76.sel.h29;const v=parseInt(t.value,10);if(o&&v>=0){seedSet76(o,v,DVS76.lock[o.n]!=null);scanKeep76();render76();}return;}
 if(t.dataset.ov){const o=DV76.sel&&DV76.sel.h29;if(o){ovSet76(o,{[t.dataset.ov]:t.value||null});render76();}return;}
 if(t.dataset.sfo!=null){DV76.showSafe=t.checked;render76();return;}if(t.dataset.col!=null){DV76.showCol=t.checked;return;}
 const c=DVS76.chars[DV76.chSel];if(!c)return;
 if(t.dataset.chad!=null){c.ad=t.value;save76();return;}if(t.dataset.cr){c.renk[t.dataset.cr]=t.value;chBuild76(c,DV76.chSel);save76();return;}
 if(t.dataset.cacc!=null){c.aksesuar=t.value;chBuild76(c,DV76.chSel);save76();render76();}}
/* ---- kısa Türkçe komutlar ---- */
function trl76(s){return String(s||'').replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase().replace(/(\d),(\d)/g,'$1.$2').replace(/\s+/g,' ').trim();}
function cmd76(raw){const s=trl76(raw);if(!s)return'';DV76.cmdLog.push(raw);const it=DV76.sel,num=(re)=>{const m=re.exec(s);return m?parseFloat(m[1]):null;};const N=num(/(-?\d+(?:\.\d+)?)/);
 if(/^(geri al|undo|ctrl ?z)$/.test(s)){undo76();render76();return'';}if(/^(yinele|redo)$/.test(s)){redo76();render76();return'';}
 if(/^(kopyala|claude'?a kopyala)$/.test(s)){copy76();return'';}
 if(/^(kapat|çık)$/.test(s)){close76();return'';}
 if(/^hud( kipi)?$/.test(s)){DV76.hud=!DV76.hud;render76();return DV76.hud?'HUD kipi açık.':'HUD kipi kapalı.';}
 let m=/^(seç|bul|ara) (.+)$/.exec(s);if(m){const q=m[2];const f=DV76.items.find(i=>trl76(i.name).includes(q))||DV76.items.find(i=>trl76(i.name+' '+i.sub).includes(q));if(!f)return'Bulunamadı: '+q;select76(f);return'Seçildi: '+f.name;}
 m=/(kırmızı|kirmizi|pirinç|pirinc|turkuaz|mor) ?pin[: ]*(.*)$/.exec(s)||/pin (kırmızı|kirmizi|pirinç|pirinc|turkuaz|mor)[: ]*(.*)$/.exec(s);
 if(m){const c={kırmızı:'k',kirmizi:'k',pirinç:'p',pirinc:'p',turkuaz:'t',mor:'m'}[m[1]];DV76.pinC=c;const not=String(raw).replace(/^.*?pin[:\s]*/i,'').replace(/^(kırmızı|kirmizi|pirinç|pirinc|turkuaz|mor)[:\s]*/i,'');
  if(!it){DV76.tab='pin';render76();return PIN76[c][0]+' pin seçildi; iğne aracıyla sahneye dokun.';}
  if(it.kind==='hud'){const r=it.el.getBoundingClientRect();addPin76({sx:(r.left+r.width/2)/innerWidth,sy:(r.top+r.height/2)/innerHeight,hud:1,hedef:it.name,not});}else{const g=get76(it);addPin76({x:g.x,y:g.y+1.8,z:g.z,hedef:it.name,not});}return'';}
 if(/seed/.test(s)){const o=it&&it.h29;if(!o)return'Seed için halktan birini seç.';
  if(/(kilidi aç|kilit aç|serbest|çöz)/.test(s)){delete DVS76.lock[o.n];save76();render76();return'Seed kilidi açıldı.';}
  if(/kilitle|kilit/.test(s)){seedSet76(o,o.seed76!=null?o.seed76:o.k,true);scanKeep76();render76();return'Seed kilitlendi: '+o.seed76;}
  if(/(yeni|değiştir|rastgele|yenile)/.test(s)){seedSet76(o,(Math.random()*9000|0)+100,false);scanKeep76();render76();return'Yeni seed: '+o.seed76;}
  if(N!=null){seedSet76(o,Math.max(0,N|0),DVS76.lock[o.n]!=null);scanKeep76();render76();return'Seed: '+(N|0);}return'Seed komutu: seed kilitle · kilidi aç · yeni seed · seed 42';}
 if(!it)return'Önce bir varlık seç (listeden, dokunarak ya da "seç <ad>").';
 if(/hud/.test(s)&&it.kind!=='hud')return'Seçili varlık HUD ögesi değil; HUD kipinde bir HUD ögesi seç.';
 if(/^sıfırla|^sifirla|^reset/.test(s)){if(it.o0){const o0=it.o0;edit76(it,x=>Object.assign(x,o0));render76();}return'Sıfırlandı.';}
 if(/(çarpış|carpis|collider|hitbox)/.test(s)){const g=get76(it);if(g.r==null)return'Bu varlığın çarpışma yarıçapı yok.';let r=g.r;
  if(/büyüt|buyut|genişlet|arttır|artır/.test(s))r=N!=null&&N>0&&N<5&&!/%/.test(s)?r+N:r*(1+(N&&/%/.test(s)?N/100:.15));else if(/küçült|kucult|daralt|azalt/.test(s))r=N!=null&&N>0&&N<5&&!/%/.test(s)?r-N:r/(1+(N&&/%/.test(s)?N/100:.15));else if(N!=null)r=N;
  edit76(it,x=>{x.r=Math.max(.05,r);});render76();return'Çarpışma yarıçapı '+f76(Math.max(.05,r));}
 if(/(saydam|opak|şeffaf|opacity|görünürlük)/.test(s)){if(it.kind!=='hud')return'Saydamlık yalnız HUD ögelerinde.';if(N==null)return'Değer ver: saydamlık 0,6';const v=N>1?N/100:N;edit76(it,x=>{x.op=Math.max(0,Math.min(1,v));});render76();return'Saydamlık '+f76(v);}
 if(/(derece|°|çevir|döndür|cevir|dondur)/.test(s)){let a=N!=null?N:15;if(/sağa|saga/.test(s))a=-Math.abs(a);if(it.kind==='hud'){edit76(it,x=>{x.rot=/^(\D*)(-?\d.*)?\b(yap|olsun)\b/.test(s)?a:x.rot+a;});}else edit76(it,x=>{x.ry+=a*Math.PI/180;});render76();return f76(a,0)+'° çevrildi.';}
 if(/(büyüklü|buyuklu|boyut|ölçe|olce|büyüt|buyut|küçült|kucult|scale)/.test(s)){let f;
  if(/%/.test(s)&&N!=null)f=x=>x*(/küçült|kucult/.test(s)?1/(1+N/100):1+N/100);else if(/büyüt|buyut/.test(s)&&!/yap|olsun/.test(s))f=x=>x*(N!=null&&N>1&&N<5?N:1.1);else if(/küçült|kucult/.test(s)&&!/yap|olsun/.test(s))f=x=>x/(N!=null&&N>1&&N<5?N:1.1);else if(N!=null)f=()=>N;else return'Değer ver: büyüklüğünü 1,2 yap';
  edit76(it,x=>{x.s=Math.max(.05,f(x.s));});render76();return'Ölçek ×'+f76(get76(it).s);}
 const dir=/(sola|sol\b)/.test(s)?'sol':/(sağa|saga|sağ\b)/.test(s)?'sag':/(yukarı|yukari|yükselt)/.test(s)?'yuk':/(aşağı|asagi|alçalt)/.test(s)?'asa':/(ileri|öne|one\b)/.test(s)?'ile':/(geri|arkaya|geriye)/.test(s)?'ger':null;
 if(dir){if(it.kind==='hud'){const px=/px|piksel/.test(s)?(N!=null?N:10):(N!=null?N:1)*10;edit76(it,x=>{if(dir==='sol')x.dx-=px;if(dir==='sag')x.dx+=px;if(dir==='yuk'||dir==='ile')x.dy-=px;if(dir==='asa'||dir==='ger')x.dy+=px;});render76();return'HUD '+px+' px taşındı.';}
  const n=N!=null?N:1;const f=new THREE.Vector3();camera.getWorldDirection(f);f.y=0;if(f.lengthSq()<1e-6)f.set(0,0,-1);f.normalize();const r=new THREE.Vector3(-f.z,0,f.x);
  edit76(it,x=>{if(dir==='sol'){x.x-=r.x*n;x.z-=r.z*n;}if(dir==='sag'){x.x+=r.x*n;x.z+=r.z*n;}if(dir==='ile'){x.x+=f.x*n;x.z+=f.z*n;}if(dir==='ger'){x.x-=f.x*n;x.z-=f.z*n;}if(dir==='yuk')x.y+=n;if(dir==='asa')x.y-=n;});
  render76();return n+' birim taşındı (kameraya göre).';}
 return'Anlaşılmadı. Çıktı sekmesinde komut listesi var.';}
/* ---- Claude'a Kopyala: tek temiz istem ---- */
function prompt76(){const L=[],now=new Date(),ver=typeof KMVER!=='undefined'?KMVER:'?';const v3=s=>s?`(${f76(s.x)}, ${f76(s.y)}, ${f76(s.z)})`:'';
 L.push('# Kül Mahzeni · Geliştirici Stüdyosu çıktısı','',`Tarih: ${now.toLocaleString('tr-TR')} · sürüm ${ver} · bölge: ${zoneTag76()} · ekran ${innerWidth}×${innerHeight} @${devicePixelRatio||1}x · ${/iPad|Macintosh.*Mobile|Mac OS.*Touch/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform))?'iPad':/Android/.test(navigator.userAgent)?'Android':'masaüstü'}`,'',
 '## Korunacak kurallar','- Oyun motoru, fizik/çarpışma kodu, beceri sistemi, ekonomi, ganimet tabloları, anlatı ve oyun içi yardım metinleri DEĞİŞMEZ; yalnız aşağıda istenen yerleşim/görünüş/veri düzeltmeleri yapılır.',
 '- 60 FPS şiarı: tools/perf.py kapısı geçmeli; kare başına yeni iş ve yeni dinamik ışık yok.','- Sarmala, üzerine yazma; yeni global için tools/plan.py sonek; yeni modül src/js/x/, yeni stil src/css/.',
 '- Koordinatlar dünya birimi (1 = 1 m; X doğu, Z güney, Y yukarı). Kasaba ızgarası = dünya X/Z. HUD değerleri CSS pikseli (translate/scale/rotate/opacity).','');
 const cal=Object.entries(DVS76.cal);L.push(`## Sahne kalibrasyonları (${cal.length})`);if(!cal.length)L.push('- yok');
 cal.forEach(([k,c])=>{const a=c.once,b=c.sonra,ch=[];if(Math.abs(a.x-b.x)>1e-3||Math.abs(a.z-b.z)>1e-3||Math.abs(a.y-b.y)>1e-3)ch.push(`konum ${v3(a)} → ${v3(b)} (Δ ${f76(b.x-a.x)}, ${f76(b.y-a.y)}, ${f76(b.z-a.z)})`);
  if(Math.abs(a.ry-b.ry)>1e-3)ch.push(`dönüş ${f76(a.ry*180/Math.PI,0)}° → ${f76(b.ry*180/Math.PI,0)}°`);if(Math.abs(a.s-b.s)>1e-3)ch.push(`ölçek ×${f76(a.s)} → ×${f76(b.s)}`);
  if(a.r!=null&&Math.abs(a.r-b.r)>1e-3)ch.push(`çarpışma yarıçapı ${f76(a.r)} → ${f76(b.r)}`);if(a.w!=null&&(a.w!==b.w||a.h!==b.h))ch.push(`boyut ${a.w}×${a.h} → ${b.w}×${b.h}`);
  if(ch.length)L.push(`- ${c.ad} [${c.tur} · ${k} · ${c.bolge}]: ${ch.join('; ')}`);});
 const hud=Object.entries(DVS76.hud);L.push('',`## HUD kalibrasyonları (${hud.length})`);if(!hud.length)L.push('- yok');
 hud.forEach(([k,c])=>{const b=c.sonra,ch=[];if(b.dx||b.dy)ch.push(`kaydır (${b.dx}px, ${b.dy}px)`);if(b.s!==1)ch.push(`ölçek ×${f76(b.s)}`);if(b.rot)ch.push(`dönüş ${b.rot}°`);if(b.op!==1)ch.push(`saydamlık ${f76(b.op)}`);
  L.push(`- ${c.ad} (${k.slice(4)}): ${ch.join('; ')||'değişiklik yok'} · ekran ${innerWidth}×${innerHeight}`);});
 const sf=DVS76.safe||DV76.safe;if(sf&&(sf.t||sf.r||sf.b||sf.l))L.push(`- Güvenli alan payı (env(safe-area-inset-*) üstüne): üst ${sf.t}px, sağ ${sf.r}px, alt ${sf.b}px, sol ${sf.l}px. Hiçbir HUD ögesi bu çerçevenin dışına taşmamalı.`);
 const sd=Object.values(DVS76.seeds||{}),ov=Object.entries(DVS76.ov);L.push('',`## Halk seed'leri ve görünüş (${sd.length+ov.length})`);if(!sd.length&&!ov.length)L.push('- yok');
 sd.forEach(s=>L.push(`- ${s.ad} (${s.meslek}): seed ${s.ilk} → ${s.seed}${s.kilitli?' · KİLİTLİ (kalıcı yap: rig29 bu sakin için bu seed\'i kullansın)':' · denendi, kilitli değil'}`));
 ov.forEach(([n,V])=>{const p=[];if(V.h)p.push('boy ×'+V.h);if(V.sh)p.push('omuz ×'+V.sh);if(V.pos)p.push('duruş (göğüs öne eğim) '+f76(V.pos*180/Math.PI,0)+'°');if(V.col)p.push('kıyafet '+V.col);if(V.skin)p.push('ten '+V.skin);if(V.acc)p.push('aksesuar '+(ACC76.find(a=>a[0]===V.acc)||[0,V.acc])[1]+(V.accCol?' '+V.accCol:''));
  L.push(`- ${n} görünüşü: ${p.join(', ')} (halk verisinde/rig29'da bu sakine özel kalıcı yap)`);});
 L.push('',`## Müstakil karakterler (${DVS76.chars.length})`);if(!DVS76.chars.length)L.push('- yok');
 DVS76.chars.forEach(c=>{L.push(`- ${c.ad} · kaynak: ${c.kaynak} · konum (${f76(c.x||0)}, 0, ${f76(c.z||0)}) ${c.bolge||''}`,'```json',JSON.stringify({tur:'km-karakter76',ad:c.ad,kaynak:c.kaynak,renk:c.renk,aksesuar:c.aksesuar,oran:c.oran,durus:{gogus_derece:+f76(c.durus.gogus*180/Math.PI,1),bas_derece:+f76(c.durus.bas*180/Math.PI,1),kol_derece:+f76(c.durus.kol*180/Math.PI,1)}}),'```');});
 const PL=DVS76.pins;L.push('',`## Pinler (${PL.length})`);if(!PL.length)L.push('- yok');
 Object.keys(PIN76).forEach(k=>{const ps=PL.map((p,i)=>[p,i]).filter(x=>x[0].c===k);if(!ps.length)return;L.push(`### ${PIN76[k][0]} · ${PIN76[k][1]}`);
  ps.forEach(([p,i])=>L.push(`- #${i+1} ${p.sx!=null?`HUD ekran (${p.px.join(', ')}) px, ekran ${p.ekran}`:`dünya (${f76(p.x)}, ${f76(p.y)}, ${f76(p.z)})`} · ${p.bolge}${p.hedef?' · hedef: '+p.hedef:''} — ${p.not?p.not.replace(/\s+/g,' ').trim():'(not yok)'}`));});
 L.push('','## İstek','Yukarıdaki kalibrasyonları, seed kilitlerini, görünüş ayarlarını ve müstakil karakterleri oyuna kalıcı olarak işle; pinlerdeki notları rengine göre ele al (kırmızı: düzelt, pirinç: yerleşim, turkuaz: yeni ekleme, mor: görsel). Korunacak kurallara uy, değişmeyen her şeyi olduğu gibi bırak, bitirince tools/perf.py ile ölç ve neyi yapıp neyi yapamadığını kısa yaz.');
 return L.join('\n');}
function copy76(){const t=prompt76();const ok=()=>msg76('Panoya kopyalandı ('+t.split('\n').length+' satır). Claude\'a yapıştır.');
 const fb=()=>{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);let r=false;try{r=document.execCommand('copy');}catch(e){}a.remove();if(r)ok();else{DV76.tab='cikti';render76();msg76('Kopyalanamadı; Çıktı sekmesindeki metni seçip kopyala.');}};
 try{if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,fb);else fb();}catch(e){fb();}}
/* ---- zamanı dondur (yalnız açıkken; kapalıyken tek bayrak kontrolü) ---- */
{const _ue=updateEnemies;updateEnemies=function(){if(DV76.open&&DV76.frz)return;return _ue.apply(this,arguments);};}
{const _up=updateProj;updateProj=function(){if(DV76.open&&DV76.frz)return;return _up.apply(this,arguments);};}
{const _uh=updateHaz;updateHaz=function(){if(DV76.open&&DV76.frz)return;return _uh.apply(this,arguments);};}
if(typeof step29==='function'){const _s=step29;step29=function(){if(DV76.open&&DV76.frz)return;return _s.apply(this,arguments);};}
/* bölge değişince seçim ve müstakil karakter ağları düşer (Z.group ile gider) */
{const _sz=switchZone;switchZone=function(){const r=_sz.apply(this,arguments);try{CH76.list.length=0;if(DV76.open){DV76.sel=null;DV76.undo.length=DV76.redo.length=0;DV76.touched.clear();helpers76(null);scan76();render76();}}catch(e){}return r;};}
/* ---- giriş: ?dev=1, köşe, F8, Ayarlar › Geliştirici ---- */
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><button class="btn" data-dv76="1">Geliştirici Stüdyosu (F8)</button> <label class="chk"><input type="checkbox" data-dv76k="1"${devOn76()?' checked':''}> Köşe tetiği (sol üst, basılı tut)</label></div>`;};}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-dv76]')){try{if(typeof closePanel==='function')closePanel();}catch(x){}devSet76(true);setTimeout(open76,60);}});
document.addEventListener('change',e=>{if(e.target&&e.target.dataset&&e.target.dataset.dv76k)devSet76(e.target.checked);});
addEventListener('keydown',e=>{if(e.key==='F8'){e.preventDefault();toggle76();}else if(DV76.open&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')){e.preventDefault();e.shiftKey?redo76():undo76();render76();}});
(()=>{const m=/[?&]dev=([01])/.exec(location.search);if(m){try{localStorage.setItem('km_dev76',m[1]);}catch(e){}DV76.dev=m[1]==='1';}else DV76.dev=devOn76();const go=()=>{corner76();if(m&&m[1]==='1'){const w=setInterval(()=>{if(typeof MODE!=='undefined'&&MODE==='play'&&P&&P.rig){clearInterval(w);open76();}},700);}};
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();})();
