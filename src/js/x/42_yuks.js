/* ================= YUKS42 · Yükseliş: tüm güç ilerlemesi tek çatı altında =================
 Eskiden güç ilerlemesi beş ayrı yere dağılmıştı: Gelişim paneli (Ağaç / Yükseliş / Karakter + sonradan eklenen "Yeminler" sekmesi),
 Derinlik paneli (Paragon, Güç Kodeksi, Beceri dalları karışık biçimde Tavlama ve Silah takımıyla), ayrı Yeminler paneli, Avlu Ağacı istasyonu
 ve menüde her birine ayrı giriş. Hiçbir mekanik silinmedi ya da kısılmadı; hepsi "Yükseliş" adlı tek merkezin sekmesi oldu:
   Özet · Pasif Ağaç · Yol & Uyanış · Yeminler · Paragon · Güç Kodeksi · Beceri Dalları · Avlu Ağacı · Karakter
 • Özet: zincirin tamamı tek sayfada (ne açık, ne kilitli, ne kadar boş puan var, hangisi neyi besliyor) + doğrudan geçiş.
 • Her sekme kendi panelini aynen açar (iç mantık, kayıt alanı, tıklama işleyicileri olduğu gibi); üstte ortak Yükseliş şeridi gezdirir.
 • Derinlik paneli artık yalnız eşya ustalığıdır (Tavlama · Ustalık, Silah takımı); güç sekmeleri Yükseliş'e taşındı.
 • Menü: Gelişim + Derinlik(güç) + Yeminler + Kül ağacı girişleri tek "Yükseliş" girişinde; rozet tüm boş puanların toplamı.
 Gamepad/klavye Q-E: şerit düğmeleri data-tab="yk:<id>" taşır; renderPanel bunu yakalayıp doğru panele geçer.
 FPS: yalnız panel açılırken çalışır; karede iş yok. ================= */
const YK42={on:!(typeof SET!=='undefined'&&SET.yuks42===false),last:null,
 IT:[
  ['oz','Özet','⟁',{x:'yk42'}],
  ['agac','Pasif Ağaç','⌘',{p:'tree'}],
  ['yol','Yol & Uyanış','✦',{p:'asc'}],
  ['yemin','Yeminler','⚷',{x:'oath'}],
  ['par','Paragon','◈',{x:'dp25',t:'par'}],
  ['asp','Güç Kodeksi','◇',{x:'dp25',t:'asp'}],
  ['br','Beceri Dalları','⑂',{x:'dp25',t:'br'}],
  ['kul','Avlu Ağacı','♣',{x:'tree',st:1}],
  ['kar','Karakter','♙',{p:'char'}]]};
YK42.M={};for(const it of YK42.IT)YK42.M[it[0]]=it;
function try42(f,d){try{const v=f();return v==null?d:v;}catch(e){return d;}}
/* hangi Yükseliş sekmesindeyiz (yoksa null) */
function ctx42(){if(!YK42.on)return null;
 if(PANEL==='pas'){const t=PTAB||'tree';return t==='asc'?'yol':t==='char'?'kar':'agac';}
 if(PANEL!=='x')return null;
 if(XK==='yk42')return 'oz';if(XK==='oath')return 'yemin';if(XK==='tree')return 'kul';
 if(XK==='dp25'){const t=PTAB||'par';if(t==='par'||t==='asp'||t==='br')return t;}
 return null;}
function go42(id){const it=YK42.M[id];if(!it)return false;const o=it[3];SEL=null;
 if(o.p){if(PANEL!=='pas')openPanel('pas',o.p);else{PTAB=o.p;renderPanel();}return true;}
 if(o.st&&typeof TOWN!=='undefined'&&Z!==TOWN){msg('Avlu Ağacı kaledeki istasyonda büyür · <b>T</b> ile kaleye dön');return false;}
 if(!XP[o.x]){msg('Bu bölüm henüz açılmadı');return false;}
 openX(o.x,o.t||null);return true;}
/* sekme başına boş puan / dikkat rozeti */
function badge42(){const b={};if(!P)return b;
 b.agac=P.treePts||0;b.yol=(P.ascPts||0)+try42(()=>{const Y=yolS18();return (P.lvl>=50&&Y.a<0?1:0)+(P.lvl>=100&&Y.a>=0&&Y.g<0?1:0);},0);
 b.par=try42(()=>Math.max(0,parPts25()-parUsed25()),0);
 b.kul=try42(()=>{const t=P.ktree;return (P.seeds||0)>=10+t.lv*5?1:0;},0);
 return b;}
function yolName42(){return try42(()=>{const Y=yolS18();if(Y.a<0)return '';const d=YOLD18[P.cls]&&YOLD18[P.cls][Y.a];return d?d[0]:'';},'');}
/* ---------- Özet sayfası ---------- */
function ozHTML42(){if(!P)return '';const b=badge42(),lv=P.lvl||1,tot=Object.values(b).reduce((a,v)=>a+v,0);
 const Y=try42(()=>yolS18(),{a:-1,g:-1}),yn=yolName42(),O=P.oath||[],pts=try42(()=>parPts25(),0),pu=try42(()=>parUsed25(),0);
 const asp=try42(()=>(P.asp25||[]).length,0),br=try42(()=>Object.keys(P.br25||{}).length,0),kt=P.ktree||{lv:0};
 const on=(c)=>c?'':' lk42';
 const row=(id,durum,acik,neVerir,besler)=>{const it=YK42.M[id],n=b[id]||0;
  return `<div class="yr42${on(acik)}"><button type="button" class="yb42" data-yk42="${id}"><i>${it[2]}</i><b>${it[1]}${n?`<em>${n}</em>`:''}</b><span>${durum}</span></button>`+
   `<p><b>Ne verir:</b> ${neVerir}</p><p class="yz42"><b>Zincirde:</b> ${besler}</p></div>`;};
 let h=`<div class="yh42"><b>Yükseliş</b><small>Karakterinin kalıcı gücünün tamamı bu çatı altında. Sıra yukarıdan aşağıya açılır; her basamak bir sonrakini besler.${tot?` Şu an <b>${tot}</b> harcanmayı bekleyen puan/seçim var.`:' Bekleyen puan yok.'}</small></div>`;
 h+=row('agac',`${P.treePts||0} boş puan · ${Math.max(0,(P.tree||[0]).length-1)} düğüm alındı`,true,
  'Her seviye 1 puan (Sv 100\'e kadar 99). Ağaç sınıf başlangıcından dallanır: hasar türü, savunma, kaynak ve ana düğümler (keystone) burada.',
  'Ağaçta seçtiğin hasar türü ve tarz, Yol seçiminde hangi yolun güçlü olacağını belirler. Sıfırlama altınla, puanlar geri gelir.');
 h+=row('yol',lv<50?`Yükseliş puanı ${P.ascPts||0} · Yol Sv 50'de`:Y.a<0?'<u>Yol seçilmedi!</u>':`${yn}${lv>=100?(Y.g<0?' · <u>İlahlık seçilmedi!</u>':' · İlahlık açık'):' · İlahlık Sv 100'}`,(P.acts||0)>=1||lv>=50,
  'Bölge patronları +2 Yükseliş puanı verir (ilki 1. bölge patronu). Sv 50\'de sınıfının iki yolundan biri: yolun kendi becerisi, nihai becerisi, görev zinciri, yol eşyası, aurası ve oynanışı değiştiren yol kuralı. Sv 100\'de seçtiğin yola bağlı iki ilahlıktan biri (hasar ×1,45, taç, ilahi uyanış).',
  'Yol, Yeminlerin ödününü taşıyacak tarzı belirler; her ilahlık 5 Paragon puanı verir. Yol eşyaları Güç Kodeksi için öz kaynağıdır.');
 h+=row('yemin',O.length?`${O.length}/2 yemin: `+O.map(k=>try42(()=>OATHS[k].n,k)).join(', '):'0/2 yemin · boş',true,
  'Kilit taşları: en fazla 2 yemin. Her biri büyük bir güç verir ama sert bir ödün ister (ör. can yerine kalkan, iksir yerine yaşam emme). Bozmak ücretsizdir; denemekten çekinme.',
  'Yemin, Yolun ve ağacın tamamladığı yapıyı "kilitler": ağaçta güçlendirdiğin kaynağa uyan yemini seç. Paragon panoları yemin ödününü dengelemek için idealdir.');
 h+=row('par',lv<60&&!pts?'Sv 60\'ta açılır':`${pts-pu} boş / ${pts} puan`,lv>=60||pts>0,
  'Sv 60\'tan sonra her seviye 1, her ilahlık 5 puan. Pano başına 15 düğüm; 5 düğümde glif yuvası açılır, elit öldürdükçe glif seviye atlar ve panonun etkisini büyütür.',
  'Seviye tavanı (100) sonrası da büyümeyi sürdüren katman; Yol ve Yemin seçimlerinin zayıf kalan yanını kapatır.');
 h+=row('asp',`${asp} güç kayıtlı`,true,
  'Güç Kodeksi: efsanevi güçleri eşyadan çıkarıp kalıcı olarak kaydet, sonra istediğin eşyaya işle. En iyi değer saklanır.',
  'Yolunun ve yeminin istediği güçleri biriktirdiğin kitaplık; ganimetin tek değerli kısmı kalıcı hâle gelir.');
 h+=row('br',`${br} beceri dalı seçildi`,true,
  'Her beceri için bir dal seçimi (ör. hasar / alan / hız): aynı beceriyi farklı oynatır. Değiştirmek ücretsiz.',
  'Yol becerin ve ağaçtaki tarzınla uyumlu dalları seç; Paragon ve Kodeks bu dalların verdiği çarpanı büyütür.');
 h+=row('kul',`Seviye ${kt.lv||0} · ❦ ${P.seeds||0} tohum`,true,
  'Sezon ağacı: elitler Avlu Tohumu düşürür; tohum dikince ağaç büyür, her seviyede kalıcı ve üst üste binen bir meyve seçersin. Kaledeki istasyonda.',
  'Sezon boyunca tüm basamakların üstüne eklenen genel güç; özellikle Paragon öncesi düşük seviyelerde fark yaratır.');
 h+=row('kar','Değerler, savunma, hasar dökümü',true,
  'Tüm basamakların toplamı: can, kalkan, direnç, hasar, hız ve etkin can.',
  'Yukarıdaki her seçimin sonucunu burada ölç; yapını değiştirdikten sonra kontrol et.');
 return h;}
XP.yk42={t:'Yükseliş',html(){return YK42.on?ozHTML42():'';},
 bind(B){B.querySelectorAll('[data-yk42]').forEach(b=>b.onclick=()=>{sfx('ui_tab');go42(b.dataset.yk42);});}};
/* ---------- ortak şerit ---------- */
function ribbon42(){const T=$('#pTabs');if(!T)return;const c=ctx42();
 if(!c){/* Derinlik yalnız eşya ustalığı: güç sekmeleri Yükseliş'te */
  if(YK42.on&&PANEL==='x'&&XK==='dp25'){T.querySelectorAll('[data-tab="par"],[data-tab="asp"],[data-tab="br"]').forEach(x=>x.remove());const t=$('#pTitle');if(t)t.textContent='Derinlik · Ustalık';}
  return;}
 YK42.last=c;const b=badge42(),it=YK42.M[c];const t=$('#pTitle');if(t)t.textContent='Yükseliş · '+it[1];
 const lock=typeof TOWN!=='undefined'&&Z!==TOWN;
 T.innerHTML=YK42.IT.map(([id,n,ic,o])=>`<button class="tab yk42${id===c?' on':''}${o.st&&lock?' lk42':''}" data-tab="yk:${id}"><i>${ic}</i>${n}${b[id]?`<em>${b[id]}</em>`:''}</button>`).join('');
 T.classList.remove('e26');
 T.querySelectorAll('[data-tab]').forEach(x=>x.onclick=()=>{const id=x.dataset.tab.slice(3);if(id===ctx42())return;sfx('ui_tab');go42(id);});
 const a=T.querySelector('.on');if(a){const l=a.offsetLeft-(T.clientWidth-a.offsetWidth)/2;T.scrollLeft=Math.max(0,l);}
 if(XK==='yk42'&&PANEL==='x'){const B=$('#pBody');if(B)XP.yk42.bind(B);}}
{const _rp=renderPanel;renderPanel=function(){
 if(YK42.on&&typeof PTAB==='string'&&PTAB.startsWith('yk:')){const id=PTAB.slice(3);
  /* gamepad Q/E PTAB'ı doğrudan yazar: geçilemezse önceki sekmeye dön */
  const prev=YK42.last&&YK42.M[YK42.last][3];PTAB=prev&&(prev.p||prev.t)||null;if(PANEL==='pas'&&prev&&!prev.p)PTAB=null;
  if(id!==YK42.last&&go42(id))return;}
 const r=_rp.apply(this,arguments);try{ribbon42();}catch(e){console.warn('yuks42',e);}return r;};}
/* ---------- menü: dağınık girişler tek "Yükseliş" girişinde ---------- */
try{if(YK42.on&&typeof HUB26!=='undefined'){
 const drop={pas:1,'x:oath':1,'s:tree':1};
 for(const cat of HUB26){const L=cat[2];
  for(let i=L.length-1;i>=0;i--){const id=L[i][0];
   if(id==='pas')L[i]=['x:yk42','⟁','Yükseliş','Pasif ağaç · Yol & Uyanış · Yeminler · Paragon · Güç Kodeksi · Beceri dalları · Avlu Ağacı · Karakter'];
   else if(id==='x:dp25')L[i]=['x:dp25','🜂','Derinlik · Ustalık','Tavlama, ustalık ve silah takımı (güç sekmeleri Yükseliş\'te)'];
   else if(drop[id])L.splice(i,1);}}}
 if(typeof badges26==='function'){const _b=badges26;badges26=function(){const o=_b.apply(this,arguments);if(!YK42.on)return o;
  try{const b=badge42();let n=0;for(const k in b)n+=b[k];delete o.pas;delete o['x:dp25'];if(n)o['x:yk42']=n;}catch(e){}return o;};}
 if(typeof hubOpen26==='function'){const _h=hubOpen26;hubOpen26=function(id){if(YK42.on&&id==='x:dp25'){const t=typeof LT26!=='undefined'&&LT26['x:dp25'];if(!t||t==='par'||t==='asp'||t==='br'){openX('dp25','frg');return;}}return _h.apply(this,arguments);};}
}catch(e){console.warn('yuks42 menü',e);}
/* HUD "Gelişim" düğmesi artık Yükseliş */
try{const bp=document.getElementById('bPas');if(bp&&YK42.on){bp.title='Yükseliş (P)';bp.setAttribute('aria-label','Yükseliş');}}catch(e){}
