/* ===== x117 · Hata 5 + V2-02 + V3-17 · Para-eşya ipucu · kural listeli ganimet filtresi · etiket havuzu ve tavanı =====
   Hata 5: tüm küre/parşömenler için kısa, net "ne işe yarar" metni (CU14'e eklenir; kodun gerçek davranışından yazıldı)
     ve yerdeki para etiketleri de ipucu verir (fare üstüne gelince, dokunmatikte basılı tut: 99zzzzzz_r3 cuShow14 yolu; anahtar etiket ilk görüldüğünde yazılır).
   V2-02: Filtre Masası (18_km2 XP.filt) altına KURAL LİSTESİ: nadirlik (en az) + tür (yuva) + özellik (metin) → göster/gizle,
     etiket rengi, düşünce ses. Kurallar yukarıdan aşağı; ilk eşleşen kazanır; eşleşme yoksa eski en-düşük-nadirlik kuralı.
     Efsanevi+ eşyayı gizleyen kural yok sayılır (eski güvence korunur).
   V3-17: ekranda en çok N yer etiketi (mobil 12, masaüstü 20). Öncelik: kural rengi/göster > nadirlik > para > yükseltme > yakınlık.
     Fazlası DOM'dan ayrılır (#labels'ta düğüm sayısı tavanı); sıralama saniyede 4 kez, karede yalnız ucuz gizle denetimi. */
const LF117={acc:0,cap:0,on:new Set(),park:new Set(),
 cu:{
  regal:['Büyülü (mavi) eşyayı nadire (sarı) yükseltir, bir özellik ekler','Upgrades a magic (blue) item to rare (yellow), adds one mod'],
  chaos:['Nadir eşyadan rastgele bir özelliği siler, yerine yenisini koyar','Removes a random mod from a rare item and adds a new one'],
  exalt:['Nadir eşyaya yeni bir özellik ekler (boş yer varsa)','Adds a new mod to a rare item (if there is room)'],
  divine:['Özelliklerin sayısal değerlerini yeniden atar; özellikler aynı kalır','Rerolls the numbers of the mods; the mods stay the same'],
  vaal:['Eşyayı BOZAR: %30 değişmez · %30 gizli özellik · %20 baştan doğar · %20 bir özellik güçlenir. Bozuk eşya bir daha işlenemez','CORRUPTS the item: 30% nothing · 30% implicit · 20% reborn · 20% one mod stronger. Corrupted items cannot be changed again'],
  whet:['Silahın kalitesini artırır (daha çok hasar)','Raises weapon quality (more damage)'],
  buz:['Tılsım: soğuk direnci verir','Charm: grants cold resistance'],kor:['Tılsım: ateş direnci verir','Charm: grants fire resistance'],top:['Tılsım: yıldırım direnci verir','Charm: grants lightning resistance']},
 col:['','#ff5a4a','#ffd36a','#7fe0ff','#b07aff','#7fe07f']}
/* ---- Hata 5: metinler ---- */
try{const en=typeof LANG12!=='undefined'&&LANG12==='en'
for(const k in LF117.cu)if(typeof CU14!=='undefined'&&CURR[k]&&(!CU14[k]||k==='vaal'||en))CU14[k]=LF117.cu[k][en?1:0]}catch(e){}
/* ---- V2-02: kurallar ---- */
function lfRules117(){X3()
if(!Array.isArray(P.lf.rules))P.lf.rules=[]
return P.lf.rules}
function lfMatch117(it){if(!it||it.kind!=='gear')return null
for(const r of lfRules117()){if((it.rar||0)<(r.r||0))continue
if(r.s&&it.slot!==r.s&&!(r.s==='ring'&&/^ring/.test(it.slot)))continue
if(r.m){if(it.unid)continue
 const q=String(r.m).toLocaleLowerCase('tr')
 let ok=false
try{for(const m of it.mods||[]){const t=(typeof modText==='function'?modText(m.k,m.v):m.k)||''
if(String(t).toLocaleLowerCase('tr').includes(q)){ok=true
break}}}catch(e){}
if(!ok)continue}
return r}
return null}
{const _lh=lfHide
lfHide=function(it){try{const r=lfMatch117(it)
if(r){if(r.a==='hide')return (it.rar||0)<3
return false}}catch(e){}return _lh.apply(this,arguments)}}
/* Filtre Masası: kural bölümü */
if(typeof XP!=='undefined'&&XP.filt){const F=XP.filt,_h=F.html,_b=F.bind
 const R0=['Normal','Büyülü','Nadir','Efsanevi','Eşsiz','Mitik']
F.html=function(){const h=_h.apply(this,arguments)
 const L=lfRules117(),S=LF117.form||(LF117.form={r:2,s:'',m:'',a:'show',c:3,snd:0})
 const sl=Object.assign({'':t18('Her tür','Any type')},SLN)
return h+`<h4 class="xh4">${t18('Kurallar (yukarıdan aşağı, ilk eşleşen kazanır)','Rules (top to bottom, first match wins)')}</h4>
 <div class="lf117">${L.map((r,i)=>`<div class="lf117r"><span style="${r.c?'color:'+r.c:''}">${r.a==='hide'?'✕':'●'} <b>${R0[r.r||0]}+</b> · ${r.s?SLN[r.s]:t18('her tür','any')}${r.m?` · “${esc(r.m)}”`:''}${r.snd?' · ♪':''}</span>
  <button class="btn sm" data-lf117u="${i}" ${i?'':'disabled'} aria-label="${t18('Yukarı','Up')}">▲</button><button class="btn sm" data-lf117d="${i}" aria-label="${t18('Sil','Delete')}">✕</button></div>`).join('')||`<small class="xnote">${t18('Henüz kural yok.','No rules yet.')}</small>`}</div>
 <div class="lf117f"><label>${t18('En az','At least')} <select data-lf117="r">${R0.map((n,i)=>`<option value="${i}"${S.r===i?' selected':''}>${n}</option>`).join('')}</select></label>
  <label>${t18('Tür','Type')} <select data-lf117="s">${Object.keys(sl).filter(k=>!/ring[12]/.test(k)).map(k=>`<option value="${k}"${S.s===k?' selected':''}>${sl[k]}</option>`).join('')}</select></label>
  <label>${t18('Özellik','Mod')} <input data-lf117="m" maxlength="24" placeholder="${t18('örn. ateş, kritik','e.g. fire, crit')}" value="${esc(S.m)}"></label>
  <span class="lf117c">${LF117.col.map((c,i)=>`<button type="button" class="sw${S.c===i?' on':''}" data-lf117c="${i}" style="${c?'background:'+c:''}" aria-label="${c||t18('renksiz','no colour')}">${c?'':'∅'}</button>`).join('')}</span>
  <button type="button" class="btn sm${S.a==='show'?' pri':''}" data-lf117a="show">${t18('Göster','Show')}</button><button type="button" class="btn sm${S.a==='hide'?' pri':''}" data-lf117a="hide">${t18('Gizle','Hide')}</button>
  <button type="button" class="btn sm${S.snd?' pri':''}" data-lf117s="1">♪ ${t18('Ses','Sound')}</button>
  <button type="button" class="btn pri" data-lf117add="1">${t18('Kural ekle','Add rule')}</button></div>
 <p class="xnote">${t18('Ekrandaki etiket tavanı','On-screen label cap')}: ${MOBILE?12:20} · ${t18('şu an görünen','visible now')}: ${LF117.on.size}</p>`}
F.bind=function(B){const r=_b.apply(this,arguments)
try{const S=LF117.form,re=()=>{renderPanel()
try{save()}catch(e){}}
B.querySelectorAll('[data-lf117]').forEach(e=>e.onchange=e.oninput=()=>{const k=e.dataset.lf117
S[k]=k==='r'?+e.value:e.value})
B.querySelectorAll('[data-lf117c]').forEach(b=>b.onclick=()=>{S.c=+b.dataset.lf117c
renderPanel()})
B.querySelectorAll('[data-lf117a]').forEach(b=>b.onclick=()=>{S.a=b.dataset.lf117a
renderPanel()})
B.querySelectorAll('[data-lf117s]').forEach(b=>b.onclick=()=>{S.snd=S.snd?0:1
renderPanel()})
 const add=B.querySelector('[data-lf117add]')
if(add)add.onclick=()=>{const L=lfRules117()
if(L.length>=12){msg(t18('En çok 12 kural','At most 12 rules'))
return}
L.push({r:S.r,s:S.s,m:String(S.m||'').trim().slice(0,24),a:S.a,c:LF117.col[S.c]||'',snd:S.snd})
S.m=''
re()}
B.querySelectorAll('[data-lf117d]').forEach(b=>b.onclick=()=>{lfRules117().splice(+b.dataset.lf117d,1)
re()})
B.querySelectorAll('[data-lf117u]').forEach(b=>b.onclick=()=>{const L=lfRules117(),i=+b.dataset.lf117u
if(i>0){const t=L[i]
L[i]=L[i-1]
L[i-1]=t}
re()})}catch(e){}return r}}
/* ---- V3-17: etiket havuzu ve tavanı ---- */
function lbPri117(o,d){let p=0
if(o.r117)p+=1000
if(o.kind==='item'&&o.it){p+=(o.it.rar||0)*120
try{if(!o.it.unid&&isUpgrade(o.it)>0)p+=200}catch(e){}}
else if(o.kind==='cur')p+=260
else if(o.kind==='mat')p+=60
return p-d*4}
/* nesne ilk görüldüğünde: kural rengi + ses, para ipucu anahtarı (düşüşler gecikmeli eklendiği için dropItem anında değil) */
function lbFirst117(o){o.f117=1
if(o.kind==='cur'&&o.el&&o.ck){o.el.dataset.cur14=o.ck
return}
if(o.kind!=='item'||!o.it)return
 const m=lfMatch117(o.it)
if(!m)return
if(m.a==='hide'){if((o.it.rar||0)<3)o.lfh=1
return}
o.r117=m
if(m.c&&o.el){o.el.style.color=m.c
o.el.style.boxShadow=`inset 0 0 0 1px ${m.c}`}
if(m.snd)try{sfx('drop3')}catch(x){}}
function lbPick117(){LF117.cap=MOBILE?12:20
 const L=[]
for(const o of Z.ground){if(!o.f117)lbFirst117(o)
if(!o.el||o.lfh)continue
 const d=Math.hypot(o.x-P.x,o.z-P.z)
if(d>23)continue
L.push([lbPri117(o,d),o])}
L.sort((a,b)=>b[0]-a[0])
 const on=new Set()
for(let i=0;i<L.length&&i<LF117.cap;i++)on.add(L[i][1])
LF117.on=on
/* havuz: seçilmeyen etiket DOM'dan ayrılır, seçilen geri takılır (yalnız durum değişince) */
for(const o of Z.ground){if(!o.el)continue
 const want=on.has(o)
if(!want&&o.el.parentNode){o.el.remove()
LF117.park.add(o)}
else if(want&&!o.el.parentNode){try{LBL.appendChild(o.el)}catch(e){}
LF117.park.delete(o)}}}
XTICK.push(dt=>{if(!Z||!Z.ground||!P)return
if((LF117.acc+=dt)<.25)return
LF117.acc=0
lbPick117()})
/* bölge değişince ayrılmış etiketleri unut (nesneler bölgeyle gider) */
{const _sz=switchZone
switchZone=function(){LF117.park.clear()
LF117.on=new Set()
return _sz.apply(this,arguments)}}
