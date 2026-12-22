/* 734 · V9-B24 · Pazar: oyuncular arası ilan. Hesap gerekir; işlem Firestore'da bölünmez (tek commit, koşullu yazma).
   İlan      Belge kimliği eşyanın mührüdür (iid + nesil). Aynı eşya ikinci kez ilan edilemez: belge zaten vardır, silinmez.
   Satın alma  open → sold yazımı belgenin okunan sürümüne bağlıdır; iki alıcıdan yalnız biri kazanır, öbürü altın kaybetmez.
   Vergi     Satıcı parasını alırken %10 Konsey payı kesilir (altın dünyadan çıkar).
   Yarım kalan işlem P.pazar734.is içinde durur ve açılışta sunucuya sorularak tamamlanır ya da geri alınır.
   Sınır: altın oyuncunun kaydındadır, sunucu altının varlığını bilemez; kural yalnız ilanın sahibini, sırasını ve biçimini korur. Kapatma: ?c734=0 */
PERSIST.push('pazar734');
const PAZAR734=(()=>{const T=(a,b)=>T16(a,b),AK=acik710(734),VERGI=.1,ENCOK=8;
 const R0=()=>P.pazar734||(P.pazar734={is:[],il:[]});
 const S={L:[],busy:0,tab:'al',err:'',base:'https://firestore.googleapis.com/v1/'};
 const kok=()=>`projects/${FB5.projectId}/databases/(default)/documents`;
 async function api(p,body,m){const tk=await accTok();const r=await fetch(S.base+kok()+p,{method:m||(body?'POST':'GET'),headers:Object.assign({'Authorization':'Bearer '+tk},body?{'Content-Type':'application/json'}:{}),body:body?JSON.stringify(body):undefined});const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(j.error&&j.error.message||'HTTP '+r.status);e.st=j.error&&j.error.status||'';e.code=r.status;throw e;}return j;}
 const I=v=>({integerValue:String(Math.round(v))}),X=v=>({stringValue:String(v)}),g=(f,k)=>f&&f[k]?(f[k].stringValue!==undefined?f[k].stringValue:+f[k].integerValue):undefined;
 const coz=d=>{const f=d.fields||{};let it=null;try{it=JSON.parse(g(f,'it'));}catch(e){}return{id:d.name.split('/').pop(),up:d.updateTime,uid:g(f,'uid'),n:g(f,'n'),p:g(f,'p'),st:g(f,'st'),b:g(f,'b'),t:g(f,'t'),it};};
 const yaz=(id,fields,mask,on)=>({update:{name:kok()+'/market/'+id,fields},updateMask:mask?{fieldPaths:mask}:undefined,currentDocument:on});
 const oku=async id=>{try{return coz(await api('/market/'+id));}catch(e){if(e.code===404)return null;throw e;}};
 const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
 /* mühür: eşya hangi elden geçerse geçsin aynı iid'yi taşır, her satışta nesli artar */
 const muhur=it=>{if(!it.iid)it.iid=uid();return it.iid+'_'+(it.gen734||0);};
 const satilir=it=>it&&it.kind==='gear'&&!it.bound&&!it.lock&&it.rar>=2&&!it.unid&&!it.kopya735;
 const son=o=>{const r=R0();r.is=r.is.filter(x=>x!==o);save();};
 const hata=e=>{S.err=e&&e.st==='FAILED_PRECONDITION'||e&&e.st==='ABORTED'?T('Biri senden önce davrandı.','Someone was faster.'):e&&e.st==='ALREADY_EXISTS'?T('Bu eşya daha önce ilan edildi. Kopya ilan alınmaz.','This item was listed before. Copies are refused.'):e&&e.st==='PERMISSION_DENIED'?T('Pazar sunucuda henüz açık değil.','The market is not open on the server yet.'):T('Pazara ulaşılamadı.','The market could not be reached.');return S.err;};
 const kesin=e=>e&&e.code>=400&&e.code<500;/* sunucu açıkça reddetti: işlem olmadı */
 async function ilan(it,fiyat){fiyat=Math.floor(+fiyat);if(!accOn())return T('Önce hesabına gir.','Sign in first.');if(P.kirli735)return T('Bu kayıt pazara giremez.','This save cannot use the market.');if(!satilir(it))return T('Bu eşya satılamaz.','This item cannot be sold.');if(!(fiyat>=1&&fiyat<=5e7))return T('Fiyat geçersiz.','Invalid price.');const r=R0();if(r.il.length>=ENCOK)return T('En çok 8 ilan açabilirsin.','You can hold 8 listings.');const i=P.inv.indexOf(it);if(i<0)return T('Eşya çantada değil.','The item is not in your bag.');
  const id=muhur(it),js=JSON.stringify(it);if(js.length>6000)return T('Bu eşya satılamaz.','This item cannot be sold.');const o={k:'ilan',id,it:js,p:fiyat};r.is.push(o);P.inv.splice(i,1);save();
  try{await api(':commit',{writes:[yaz(id,{uid:X(ACC.uid),n:X(String(P.name).slice(0,20)),it:X(js),p:I(fiyat),st:X('open'),b:X(''),t:I(Date.now())},null,{exists:false})]});r.il.push(id);son(o);return'';}
  catch(e){const m=hata(e);if(kesin(e)){geri(js);son(o);}return m;}}
 function geri(js){const it=JSON.parse(js);if(P.inv.some(x=>x&&x.iid===it.iid&&(x.gen734||0)===(it.gen734||0)))return;if(invCnt()<INV_MAX)P.inv.push(it);else dropItem(it,P.x,P.z);}
 function teslim(L){const it=L.it;if(!it)return;it.gen734=(it.gen734||0)+1;it.nw=1;delete it.lock;if(invCnt()<INV_MAX)P.inv.push(it);else dropItem(it,P.x,P.z);}
 async function al(L){if(!accOn())return T('Önce hesabına gir.','Sign in first.');if(P.kirli735)return T('Bu kayıt pazara giremez.','This save cannot use the market.');if(L.uid===ACC.uid)return T('Kendi ilanını alamazsın.','You cannot buy your own listing.');if(P.gold<L.p)return T('Altının yetmiyor.','Not enough gold.');if(invCnt()>=INV_MAX)return T('Çantan dolu.','Your bag is full.');
  const r=R0(),o={k:'al',id:L.id,p:L.p};r.is.push(o);P.gold-=L.p;save();
  try{await api(':commit',{writes:[yaz(L.id,{st:X('sold'),b:X(ACC.uid)},['st','b'],{updateTime:L.up})]});teslim(L);son(o);S.L=S.L.filter(x=>x.id!==L.id);return'';}
  catch(e){const m=hata(e);if(kesin(e)){P.gold+=L.p;son(o);}return m;}}
 async function cek(id){const L=await oku(id);if(!L)return T('İlan yok.','No such listing.');const o={k:'cek',id};if(L.st==='open'){R0().is.push(o);save();try{await api(':commit',{writes:[yaz(id,{st:X('back')},['st'],{updateTime:L.up})]});}catch(e){if(kesin(e))son(o);return hata(e);}L.it&&(teslim(L));bitti(id);son(o);return'';}return topla();}
 const bitti=id=>{const r=R0();r.il=r.il.filter(x=>x!==id);save();};
 /* satılanların parası */
 async function topla(){let top=0;for(const id of R0().il.slice()){const L=await oku(id);if(!L||L.st==='paid'||L.st==='back'){bitti(id);continue;}if(L.st!=='sold')continue;const o={k:'para',id,p:L.p};R0().is.push(o);save();try{await api(':commit',{writes:[yaz(id,{st:X('paid')},['st'],{updateTime:L.up})]});const n=Math.floor(L.p*(1-VERGI));P.gold+=n;top+=n;bitti(id);son(o);}catch(e){if(kesin(e))son(o);hata(e);}}
  if(top){sfx('coins');msg(`<b style="color:#e8c890">${T('Pazar','Market')}</b> · ${top} altın`);save();}return'';}
 /* yarım kalanlar: sunucudaki durum ne diyorsa o */
 async function uzlas(){for(const o of R0().is.slice()){const L=await oku(o.id);
   if(o.k==='ilan'){if(L&&L.uid===ACC.uid){if(!R0().il.includes(o.id))R0().il.push(o.id);}else geri(o.it);}
   else if(o.k==='al'){if(L&&L.st!=='open'&&L.b===ACC.uid)teslim(L);else P.gold+=o.p;}
   else if(o.k==='cek'){if(L&&L.st==='back')teslim(L);if(L&&L.st!=='open')bitti(o.id);}
   else if(o.k==='para'){if(L&&L.st==='paid'){P.gold+=Math.floor(o.p*(1-VERGI));bitti(o.id);}}
   son(o);}}
 async function liste(){const j=await api(':runQuery',{structuredQuery:{from:[{collectionId:'market'}],where:{fieldFilter:{field:{fieldPath:'st'},op:'EQUAL',value:X('open')}},limit:60}});return S.L=(Array.isArray(j)?j:[]).filter(x=>x.document).map(x=>coz(x.document)).filter(L=>L.it&&L.it.kind==='gear'&&typeof L.p==='number'&&(typeof DOGRU735==='undefined'||DOGRU735.esya(L.it)==='')).sort((a,b)=>a.p-b.p);}
 async function yenile(){if(S.busy)return;S.busy=1;S.err='';ciz();try{if(accOn()&&accReady()){await uzlas();await topla();await liste();}}catch(e){hata(e);}S.busy=0;ciz();}
 const ad=it=>`<b class="${typeof rarCls==='function'?rarCls(it):''}">${esc(it.name||it.base||'?')}</b>`;
 const ciz=()=>{if(PANEL==='x'&&XK==='pazar734')renderPanel();};
 XP.pazar734={t:T('Pazar','Market'),html(){if(!accOn())return`<p class="xnote">${T('Pazar hesap ister. Başlık ekranındaki Hesap düğmesinden gir.','The market needs an account. Sign in from the title screen.')}</p>`;const r=R0(),tab=S.tab;
   let h=`<div class="row">${[['al',T('Satın al','Buy')],['sat',T('İlan ver','Sell')],['il',T('İlanlarım','My listings')]].map(([k,n])=>`<button class="btn sm${tab===k?' pri':''}" data-z734="t:${k}">${n}</button>`).join('')}<button class="btn sm" data-z734="yen" ${S.busy?'disabled':''}>${S.busy?T('Yükleniyor…','Loading…'):T('Yenile','Refresh')}</button></div>${S.err?`<p class="xnote" style="color:#ff9a7a">${S.err}</p>`:''}<div class="list">`;
   if(tab==='al')h+=S.L.length?S.L.map(L=>`<div class="li"><span>${ad(L.it)} <small>${esc(L.n||'')} · ${T('seviye','level')} ${L.it.il||L.it.ilvl||1}</small></span><button class="btn sm${P.gold>=L.p?' pri':''}" data-z734="al:${L.id}" ${L.uid===ACC.uid||S.busy?'disabled':''}>${L.p} altın</button></div>`).join(''):`<p class="xnote">${T('Şu an ilan yok.','No listings right now.')}</p>`;
   else if(tab==='sat')h+=P.inv.filter(satilir).slice(0,40).map(it=>`<div class="li"><span>${ad(it)}</span><button class="btn sm" data-z734="sat:${P.inv.indexOf(it)}">${T('İlan ver','List')}</button></div>`).join('')||`<p class="xnote">${T('Satılabilir nadir ya da üstü eşyan yok.','No rare or better item to sell.')}</p>`;
   else h+=r.il.map(id=>`<div class="li"><span>${T('İlan','Listing')} ${esc(id.slice(-8))}</span><button class="btn sm" data-z734="cek:${id}">${T('Geri çek','Withdraw')}</button></div>`).join('')||`<p class="xnote">${T('Açık ilanın yok.','You have no open listing.')}</p>`;
   return h+`</div><p class="xnote">${T('Satıştan %10 Konsey payı kesilir. Paran, pazarı açtığında gelir.','The Council takes 10% of each sale. Your gold arrives when you open the market.')}</p>`;},
  bind(B){B.querySelectorAll('[data-z734]').forEach(b=>b.onclick=async()=>{const[k,v]=b.dataset.z734.split(':');if(k==='t'){S.tab=v;ciz();return;}if(k==='yen'){yenile();return;}if(S.busy)return;
    if(k==='sat'){const it=P.inv[+v];fiyatSor(it);return;}S.busy=1;let e='';try{if(k==='al'){const L=S.L.find(x=>x.id===v);e=L?await al(L):'';if(!e){sfx('coins');}}if(k==='cek')e=await cek(v);}catch(x){e=hata(x);}S.busy=0;S.err=e||'';if(e)sfx('ui_err');ciz();});}};
 function fiyatSor(it){if(!it)return;const v=Math.max(1,itemValue(it)*4|0);const L=[.5,1,2,5].map(k=>Math.max(1,Math.round(v*k)));modal(`<div class="rcw"><h3>${esc(it.name||it.base||'')}</h3><p>${T('Fiyat seç','Choose a price')}</p><div class="xpc">${L.map(p=>`<button class="btn" data-f734="${p}">${p} altın</button>`).join('')}<button class="btn" data-f734="0">${T('Vazgeç','Cancel')}</button></div></div>`,o=>o.querySelectorAll('[data-f734]').forEach(b=>b.onclick=async()=>{const p=+b.dataset.f734;modalClose();if(!p)return;S.busy=1;ciz();S.err=await ilan(it,p);S.busy=0;if(!S.err){sfx('coins');S.tab='il';}ciz();}));}
 function ac(){openX('pazar734');yenile();}
 if(AK){
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-b734]')){try{modalClose();}catch(_){}try{closePanel();}catch(_){}setTimeout(ac,250);}});
  const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${T('Pazar','Market')}</span><button class="btn sm" data-b734="1">${T('Aç','Open')}</button></div>`;};}
 return{S,ilan,al,cek,topla,uzlas,liste,ac,muhur,satilir,rec:R0,oku,VERGI};})();
