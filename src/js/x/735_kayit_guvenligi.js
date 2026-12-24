/* 735 · V9-B25 · Kayıt güvenliği ve bulut çakışması.
   Doğrulama  Yüklenen kayıtta sınır dışı değer düzeltilir (seviye, altın, kat, bozuk eşya); hiçbir şey sessizce silinmez, bozuk eşya P.karantina735'e gider.
   Mühür      Kayıt, önemli alanlarının özetini taşır (mz735). Özet tutmazsa oyun sürer ama kayıt tabloya ve pazara giremez.
              Bu bir caydırmadır: özet istemcide hesaplanır, kararlı biri aşar. Asıl sınır firestore.rules'tadır.
   Tablo      Gelen her satır biçim ve olabilirlik denetiminden geçer; geçmeyen gösterilmez.
   Bulut      KAPALI gelir: 423 (cihaz kayıt dönemi) bulutu bilerek durdurdu, bu dosya onu açmaz. ?bulut735=1 ile denenir; açılınca da eski
              /slots yedeklerine dokunmaz, yeni dönemin ayrı alanına (/slots_<dönem>) yazar.
              İki cihaz aynı kaydı ayrı ayrı ilerletmişse kimse kimseyi ezmez: iki kayıt yan yana gösterilir, sen seçersin, öbürü yedeklenir.
              Yükleme sunucudaki sürüme koşulludur (updateTime).
   Çıkış      Bulut kapalıyken hesaptan çıkmak ya da hesap değiştirmek bu cihazdaki kayıtları silerdi; artık silmez. Kapatma: ?c735=0 */
PERSIST.push('mz735','kirli735','karantina735');
const DOGRU735=(()=>{const T=(a,b)=>T16(a,b),AK=acik710(735);
 const fnvAdd=(h,s)=>{for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193);}return h;};
 const fnv=s=>(fnvAdd(0x811c9dc5,s)>>>0).toString(36);
 const say=(v,a,b)=>typeof v==='number'&&isFinite(v)&&v>=a&&v<=b;
 /* eşya olabilir mi: '' ya da neden */
 function esya(it){if(!it||typeof it!=='object')return'yok';if(it.kind!=='gear')return'';if(!say(it.rar,0,6)/* 6 = İlahi */)return'nadirlik';if(it.il!==undefined&&!say(it.il,0,600))return'seviye';if(typeof it.slot!=='string'||it.slot.length>12)return'yuva';if(it.q!==undefined&&!say(it.q,0,100))return'kalite';
  if(!Array.isArray(it.mods)||it.mods.length>14)return'özellik sayısı';for(const m of it.mods){if(!m||typeof m!=='object')return'özellik';for(const k in m)if(typeof m[k]==='number'&&!(Math.abs(m[k])<1e6))return'özellik değeri';}
  if(it.imp)for(const k in it.imp)if(typeof it.imp[k]==='number'&&!(Math.abs(it.imp[k])<1e6))return'temel değer';if(typeof it.name==='string'&&(it.name.length>90||/[<>]/.test(it.name)))return'ad';return'';}
 const im=it=>it?`${it.rar}.${it.il}.${it.uid||it.base||''}.${(it.mods||[]).length}`:'-';
 function ozet(d){const e=d.eq||{},inv=d.inv||[];
  // Non-array legacy values retain the previous exception/coercion path.
  if(!Array.isArray(inv)||Object.getPrototypeOf(inv)!==Array.prototype||Object.hasOwn(inv,'map'))return fnv('k735|'+[d.cls,d.lvl,Math.round(d.xp||0),Math.round(d.gold||0),d.maxFloor,d.acts,d.tier,inv.map(im).join(),Object.keys(e).sort().map(k=>k+im(e[k])).join(),(d.stash||[]).length,(d.son730&&d.son730.b&&d.son730.b.y+'/'+d.son730.b.d)||0].join('|'));
  // FNV over the same UTF-16 units and delimiters: save bytes and old seals
  // stay identical without building the full inventory signature string.
  let h=fnvAdd(0x811c9dc5,'k735|'+[d.cls,d.lvl,Math.round(d.xp||0),Math.round(d.gold||0),d.maxFloor,d.acts,d.tier].join('|')+'|');
  for(let i=0;i<inv.length;i++){if(i)h=Math.imul(h^44,0x01000193);if(i in inv)h=fnvAdd(h,im(inv[i]));}
  h=Math.imul(h^124,0x01000193);const keys=Object.keys(e).sort();
  for(let i=0;i<keys.length;i++){if(i)h=Math.imul(h^44,0x01000193);h=fnvAdd(h,keys[i]+im(e[keys[i]]));}
  return(fnvAdd(h,'|'+[(d.stash||[]).length,(d.son730&&d.son730.b&&d.son730.b.y+'/'+d.son730.b.d)||0].join('|'))>>>0).toString(36);
 }
 /* yüklenen oyuncu: düzeltilenlerin listesi */
 function onar(p){const L=[],k=(a,v,n)=>{if(p[a]!==v){L.push(n);p[a]=v;}};
  if(!say(p.lvl,1,100)||p.lvl%1)k('lvl',clamp(Math.round(+p.lvl)||1,1,100),'seviye');if(!say(p.xp,0,1e15))k('xp',0,'tecrübe');if(!say(p.gold,0,1e12))k('gold',say(p.gold,1e12,Infinity)?1e12:0,'altın');
  if(!say(p.maxFloor,1,MAXFLOOR))k('maxFloor',clamp(Math.round(+p.maxFloor)||1,1,MAXFLOOR),'kat');if(!say(p.floor,1,MAXFLOOR))k('floor',clamp(Math.round(+p.floor)||1,1,MAXFLOOR),'kat');if(!say(p.tier||0,0,TIERS.length-1))k('tier',0,'kademe');if(!say(p.treePts||0,0,400))k('treePts',0,'yetenek puanı');
  const kr=(it,n)=>{(p.karantina735=p.karantina735||[]).push({n,t:Date.now(),it});if(p.karantina735.length>20)p.karantina735.shift();L.push(T('bozuk eşya','broken item')+' ('+n+')');};
  const gor=new Set(),cift=it=>{if(!it||!it.iid)return;const a=it.iid+'_'+(it.gen734||0);if(gor.has(a))it.kopya735=1;else gor.add(a);};
  for(const a of['inv','stash'])if(Array.isArray(p[a]))p[a]=p[a].filter(it=>{if(it==null)return a==='stash';const n=esya(it);if(n){kr(it,n);return false;}cift(it);return true;});
  if(p.eq&&typeof p.eq==='object')for(const s in p.eq)if(p.eq[s]){const n=esya(p.eq[s]);if(n){kr(p.eq[s],n);p.eq[s]=null;}else cift(p.eq[s]);}
  /* eski sürüm İlahi'yi (6) bozuk sayıp ayırıyordu: sağlam olanlar yer oldukça çantaya döner */
  if(Array.isArray(p.karantina735)&&Array.isArray(p.inv))p.karantina735=p.karantina735.filter(q=>{const it=q&&q.it;if(!it||q.n!=='nadirlik'||it.rar!==6||esya(it)||p.inv.length>=INV_MAX)return true;cift(it);p.inv.push(it);return false;});
  return L;}
 const kirli=()=>!!(P&&P.kirli735);
 if(AK){const _sv=save;let mp=null;/* kayıt 2,5 sn sonra yazılır (70_perf): mühür yazılan anda hesaplanmalı, yoksa arada toplanan altın dürüst kaydı bozuk gösterir */
  save=function(){if(P&&P!==mp){mp=P;const p=P;try{Object.defineProperty(p,'mz735',{configurable:true,enumerable:true,get:()=>ozet(p),set(){}});}catch(e){}}return _sv.apply(this,arguments);};
  const _ls=loadSave;loadSave=function(){const p=_ls.apply(this,arguments);if(!p)return p;try{let d=null;try{d=JSON.parse(localStorage.getItem(SAVEK)||'null');}catch(e){}
    if(d&&d.mz735&&d.mz735!==ozet(d)){p.kirli735=1;}
    const L=onar(p);if(L.length){p.kirli735=1;try{localStorage.setItem(SAVEK+'_ham735',localStorage.getItem(SAVEK)||'');}catch(e){}setTimeout(()=>{try{msg(`<b style="color:#ffb060">${T('Kayıt onarıldı','Save repaired')}</b> · ${[...new Set(L)].slice(0,4).join(', ')}`);}catch(e){}},2500);}}catch(e){console.warn('735',e);}return p;};}
 /* ---------- tablo satırı ---------- */
 const gun=()=>Math.floor(Date.now()/864e5),imz=(k,r)=>{
  // Preserve old own-key clone semantics (including a legacy '__proto__').
  const o=Object.assign({},r);delete o.h;const keys=Object.keys(o).sort();let h=fnvAdd(0x811c9dc5,'t735|'+k+'|');
  for(let i=0;i<keys.length;i++){if(i)h=Math.imul(h^124,0x01000193);const x=keys[i];h=fnvAdd(h,x+'='+o[x]);}
  return(h>>>0).toString(36);
 };
 const imzala=(k,r)=>{r.h=imz(k,r);return r;};
 function satir(k,r){if(!AK)return true;if(!r||typeof r!=='object'||typeof r.n!=='string'||!r.n||r.n.length>20||/[<>]/.test(r.n)||!CLASSES[r.c]||!say(r.l,1,100)||r.w!==weekNo()||r.h!==imz(k,r))return false;
  if(k==='sonsuz'){const l=typeof r.k==='string'&&r.k?r.k.split(','):[];return say(r.d,1,500)&&r.d%1===0&&l.every(x=>LANET730.L[x])&&l.length<=Math.floor(r.d/5)&&LANET730.yuk(l)===r.y;}
  if(k.startsWith('hiz'))return say(r.t,40,36000)&&r.f===+k.slice(3)&&Math.abs(r.g-gun())<=1&&r.l>=1;
  if(k==='hafta')return say(r.kat,0,3)&&say(r.ol,0,600)&&say(r.t,0,14400)&&(r.kat<3||r.t>=45)&&r.p===HAFTA732.puan(r.kat,r.t,r.ol);
  return false;}
 return{fnv,esya,ozet,onar,kirli,imzala,satir,AK};})();
/* ---------- bulut: üç yönlü eşitleme ---------- */
const BULUT735=(()=>{const T=(a,b)=>T16(a,b),K='km_bulut735';let B={uid:'',i:{}};try{B=JSON.parse(localStorage.getItem(K)||'null')||B;}catch(e){}
 const S={cat:{},ask:0};
 const yaz=()=>{try{localStorage.setItem(K,JSON.stringify(B));}catch(e){}};
 const taban=i=>{if(B.uid!==ACC.uid)B={uid:ACC.uid,i:{}};return B.i[i]||(B.i[i]={t:0,up:''});};
 const saglam=s=>{try{const d=JSON.parse(s);return !!(d&&CLASSES[d.cls]&&d.lvl>=1);}catch(e){return false;}};
 const yedek=(i,s)=>{if(!s)return;try{localStorage.setItem('km_yedek735_'+i,JSON.stringify({t:Date.now(),s}));}catch(e){}};
 const govde=async i=>{const s=localStorage.getItem(slotKey(i));if(!s)return{fields:{t:{integerValue:String(Date.now())},del:{booleanValue:true}}};const p=await gz5(s);return{fields:{t:{integerValue:String(slotT(s)||Date.now())},del:{booleanValue:false},...(p.z?{z:{bytesValue:p.z}}:{s:{stringValue:p.s}})}};};
 const kos=e=>/FAILED_PRECONDITION|ABORTED|ALREADY_EXISTS/.test(String(e&&e.message||e));
 if(!DOGRU735.AK)return{S,B};
 const YOL='/slots_'+SAVE_EPOCH;
 if(!/[?&]bulut735=1/.test(location.search)){/* bulut kapalı: tek kopya cihazda, onu koru */
  const koru=f=>async function(){const h=[];for(let i=0;i<NSLOT;i++){const s=localStorage.getItem(slotKey(i));if(s)h.push([slotKey(i),s]);}const geri=()=>{const b=ACC.busy;ACC.busy=1;try{for(const[k,s]of h)if(!localStorage.getItem(k))localStorage.setItem(k,s);}catch(e){}ACC.busy=b;};
   try{return await f.apply(this,arguments);}finally{geri();if(MODE==='title')try{showTitle(true);}catch(e){}}};
  accLogout=koru(accLogout);accLogin=koru(accLogin);return{S,B,YOL,kapali:1,saglam,yedek};}
 /* yükleme: sunucudaki sürüm bizim bildiğimiz sürüm değilse yazma */
 accPut=async function(i,zorla){const b=taban(i),body=await govde(i),q=!zorla&&b.up?'?currentDocument.updateTime='+encodeURIComponent(b.up):'';
  try{const r=await accFS(YOL+'/'+i+q,{method:'PATCH',body:JSON.stringify(body)});if(r===null&&q){b.up='';return accPut(i,1);}b.t=+body.fields.t.integerValue;b.up=r&&r.updateTime||'';yaz();delete S.cat[i];}
  catch(e){if(!kos(e))throw e;S.cat[i]={};if(MODE==='play'&&!S.uyar){S.uyar=1;msg(`<b style="color:#ffb060">${T('Bulutta başka cihazdan yeni kayıt var','The cloud holds a newer save from another device')}</b> · ${T('ana menüde seçebilirsin, burada oynadığın silinmez','choose on the title screen; nothing you play here is lost')}`);}}};
 accSync=async function(){if(!accOn()||!accReady()||ACC.busy)return;ACC.busy=1;ACC.st=T('Eşitleniyor…','Syncing…');accUI();
  try{const L=await accFS(YOL+'?pageSize=50'),cloud={};for(const d of(L&&L.documents)||[])cloud[+d.name.split('/').pop()]={f:d.fields||{},up:d.updateTime};
   let down=0,up=0,cak=0;
   for(let i=0;i<NSLOT;i++){const k=slotKey(i),loc=localStorage.getItem(k),lt=loc?slotT(loc):0,c=cloud[i],b=taban(i),ct=c?+(c.f.t&&c.f.t.integerValue||0):0,cdel=!!(c&&c.f.del&&c.f.del.booleanValue);
    if(!c){if(loc){b.up='';await accPut(i,1);up++;}continue;}
    if(ct===lt){b.t=ct;b.up=c.up;continue;}
    const yb=b.t>0&&lt!==b.t&&!!loc,bb=b.t>0&&ct!==b.t;/* bu cihazda / bulutta değişti */
    let cs=null;const al=async()=>cs||(cs=await ungz5(c.f).catch(()=>null));
    if(yb&&bb&&!cdel){const s=await al();if(s&&saglam(s)){S.cat[i]={s,ct,up:c.up};cak++;continue;}b.up=c.up;await accPut(i);up++;continue;}/* buluttaki bozuk: yerel kazanır */
    if(b.t>0?bb&&!yb:ct>lt){if(cdel){if(loc){yedek(i,loc);localStorage.removeItem(k);down++;}b.t=ct;b.up=c.up;continue;}
     const s=await al();if(s&&saglam(s)){yedek(i,loc);localStorage.setItem(k,s);b.t=ct;b.up=c.up;down++;}else if(loc&&saglam(loc)){b.up=c.up;await accPut(i);up++;}continue;}
    if(loc){if(!saglam(loc)){const s=await al();if(s&&saglam(s)){yedek(i,loc);localStorage.setItem(k,s);b.t=ct;b.up=c.up;down++;}continue;}b.up=c.up;await accPut(i);up++;}
    else if(b.t>0&&!cdel){b.up=c.up;await accPut(i);up++;}}/* burada silindi, bulutta duruyor */
   yaz();const m=await accFS('',{method:'GET'});if(m&&m.fields&&m.fields.set&&m.fields.set.stringValue&&!localStorage.getItem('km2set'))localStorage.setItem('km2set',m.fields.set.stringValue);
   await accPutMeta();ACC.last=Date.now();accStore();ACC.st=cak?T('Seçim bekliyor','Waiting for your choice'):(down||up)?`${T('Eşitlendi','Synced')} · ${down} ↓ ${up} ↑`:T('Eşit','In sync');
   if(down&&MODE==='title')try{showTitle(true);}catch(e){}
  }catch(e){ACC.st=T('Hata: ','Error: ')+e.message;}
  ACC.busy=0;accUI();if(MODE==='title')sor();};
 const kart=(s,ad)=>{let d={};try{d=JSON.parse(s)||{};}catch(e){}return`<b>${ad}</b><span>${esc(String(d.name||'?').slice(0,20))} · ${CLASSES[d.cls]?CLASSES[d.cls].n:''}</span><span>${T('Seviye','Level')} ${+d.lvl||1} · ${T('en derin','deepest')} ${+d.maxFloor||1} · ${Math.round(+d.gold||0)} altın</span><em>${d._t?new Date(d._t).toLocaleString(T('tr-TR','en-GB')):''}</em>`;};
 function sor(){if(S.ask)return;const i=Object.keys(S.cat).find(x=>S.cat[x].s);if(i===undefined)return;const c=S.cat[i],loc=localStorage.getItem(slotKey(i));S.ask=1;
  modal(`<div class="rcw iki719"><small>${T('Aynı kayıt iki cihazda oynandı','The same save was played on two devices')}</small><h3>${T('Hangisi sürsün?','Which one goes on?')}</h3><p>${T('Seçmediğin kayıt silinmez, bu cihazda yedeklenir.','The one you leave is kept as a backup on this device.')}</p><div class="iki719s"><button class="iki719o" data-c735="yer">${kart(loc,T('Bu cihaz','This device'))}</button><button class="iki719o" data-c735="bul">${kart(c.s,T('Bulut','Cloud'))}</button></div></div>`,o=>o.querySelectorAll('[data-c735]').forEach(b=>b.onclick=async()=>{modalClose();S.ask=0;await sec(+i,b.dataset.c735);sor();}));}
 async function sec(i,k){const c=S.cat[i];if(!c)return;const b=taban(i),loc=localStorage.getItem(slotKey(i));ACC.busy=1;try{if(k==='bul'){yedek(i,loc);localStorage.setItem(slotKey(i),c.s);b.t=c.ct;b.up=c.up;delete S.cat[i];yaz();}else{yedek(i,c.s);b.up=c.up;await accPut(i);}ACC.st=T('Eşitlendi','Synced');}catch(e){ACC.st=T('Hata: ','Error: ')+e.message;}ACC.busy=0;accUI();if(MODE==='title')try{showTitle(true);}catch(e){}}
 return{S,get B(){return B;},taban,sec,sor,yedek,saglam,YOL};})();
