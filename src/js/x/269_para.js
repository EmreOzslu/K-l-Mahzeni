/* PARA269 · V8-10 · Para akışı defteri: altın nereden geliyor, nereye gidiyor?
 Ganimet filtresi zaten vardı (09_ui SET.filt, 18_km2 Filtre Masası, x/117 kural listesi + etiket tavanı); bu modül ekonominin ölçülemeyen yarısını kapatır.
 Yöntem: P.gold'a erişimci (get/set) takılır; her değişimde çağrı yığınından ilk adlı fonksiyon kaynak olarak yazılır.
 40+ ayrı P.gold+=/-= yerini tek tek sarmaya gerek kalmaz; yeni bir gider eklendiğinde de kendiliğinden görünür.
 Kayıt: P.para269 (kalıcı, karakter başına) + oturum toplamı. Ayarlar → "Para akışı" penceresi: gelir/gider kaynakları, net, saatlik hız, gider/gelir oranı.
 Maliyet: yalnız altın değişince; saniyede 40'tan sık değişimde yığın okunmaz ("sık değişim"). Kapatma: SET.para269=false. */
const PARA269={ses:{},t0:Date.now(),n:0,sec:0,
 IGN:/^(loadSave|newPlayer|applySave|migrate|fromSave|loadChar|netApply|pvpRestore)/,
 AD:{dropGold:['Yerden altın','Gold pickup'],pickup:['Yerden altın','Gold pickup'],sellItem:['Satış','Selling'],killEnemy:['Düşman ödülü','Kill reward'],openChest:['Sandık','Chest'],
  payCost:['Zanaat maliyeti','Crafting cost'],dieP:['Ölüm cezası','Death penalty'],playerDie:['Ölüm cezası','Death penalty'],giftCost:['Hediye','Gifts'],dailyReward:['Günlük ödül','Daily reward'],useWheel:['Çark','Wheel']}};
PERSIST.push('para269');
function on269(){return typeof SET==='undefined'||SET.para269!==false;}
function src269(st){const L=String(st||'').split('\n');let i=L.findIndex(l=>/\[as gold\]|set gold|\bset@/.test(l));if(i<0)i=1;
 for(let j=i+1;j<Math.min(L.length,i+6);j++){const l=L[j].trim();let m=l.match(/^at (?:async )?(?:new )?([^\s(]+)\s*\(/)||l.match(/^([^@\s]+)@/);if(!m)continue;
  let n=m[1].replace(/^Object\.|^HTMLButtonElement\.|^HTMLDivElement\./,'');if(!n||/anonymous|^Array\.|^Promise|^set$|^rec269|^XTICK|^after$|^setTimeout/.test(n))continue;return n;}
 return '?';}
function add269(b,k,d){const r=b[k]||(b[k]=[0,0]);if(d>0)r[0]+=d;else r[1]-=d;}
function rec269(d){if(!on269()||!isFinite(d))return;const now=performance.now();if(now-PARA269.sec>1000){PARA269.sec=now;PARA269.n=0;}
 let k=++PARA269.n>40?'~sık':src269(new Error().stack);if(PARA269.IGN.test(k))return;
 add269(PARA269.ses,k,d);if(P){const p=P.para269||(P.para269={t0:Date.now(),k:{}});add269(p.k,k,d);}}
function hook269(){if(!P||typeof P!=='object')return;const d=Object.getOwnPropertyDescriptor(P,'gold');if(d&&d.get&&d.get.k269)return;
 let v=d?(d.get?d.get.call(P):d.value):0;const g=function(){return v;};g.k269=1;
 Object.defineProperty(P,'gold',{configurable:true,enumerable:true,get:g,set(n){const dl=(+n)-(+v);v=n;if(dl)rec269(dl);}});}
setInterval(()=>{try{if(typeof P!=='undefined'&&P&&P.cls)hook269();}catch(e){}},1000);
function ad269(k){const a=PARA269.AD[k]||PARA269.AD[String(k).replace(/\d+$/,'')],en=typeof LANG12!=='undefined'&&LANG12==='en';return a?a[en?1:0]:k==='~sık'?(en?'frequent changes':'sık değişim'):k;}
function fmt269(n){return typeof gFmt11==='function'?gFmt11(Math.round(n)):String(Math.round(n));}
function rows269(b,i){return Object.entries(b).filter(e=>e[1][i]>0).sort((a,c)=>c[1][i]-a[1][i]).slice(0,8)
 .map(([k,v])=>`<div class="li"><span>${esc(ad269(k))}</span><span>${fmt269(v[i])}</span></div>`).join('')||'<div class="li"><span>—</span></div>';}
function sum269(b,i){let s=0;for(const k in b)s+=b[k][i];return s;}
function paraOpen269(){const en=typeof LANG12!=='undefined'&&LANG12==='en',S=PARA269.ses,K=(P&&P.para269&&P.para269.k)||{};
 const blk=(b,h,hr)=>{const gi=sum269(b,0),go=sum269(b,1);return `<small>${h}</small><div class="li"><span>${en?'Income':'Gelir'}</span><span>${fmt269(gi)}</span></div><div class="li"><span>${en?'Spent':'Gider'}</span><span>${fmt269(go)}</span></div>
  <div class="li"><span>${en?'Net':'Net'}${hr?(en?' · per hour':' · saatlik'):''}</span><span>${fmt269(hr?(gi-go)/hr:gi-go)}</span></div><div class="li"><span>${en?'Spent / income':'Gider / gelir'}</span><span>${gi>0?Math.round(go/gi*100)+'%':'—'}</span></div>`;};
 const hr=Math.max(1/60,(Date.now()-PARA269.t0)/36e5);
 modal(`<div class="rcw para269"><small>${en?'GOLD FLOW':'PARA AKIŞI'}</small>${blk(S,en?'THIS SESSION':'BU OTURUM',hr)}
  <small>${en?'SOURCES (SESSION)':'GELİR KAYNAKLARI (OTURUM)'}</small>${rows269(S,0)}<small>${en?'SINKS (SESSION)':'GİDERLER (OTURUM)'}</small>${rows269(S,1)}
  ${blk(K,en?'THIS CHARACTER (SINCE TRACKING)':'BU KARAKTER (KAYIT BAŞINDAN)',0)}<small>${en?'TOP SINKS (CHARACTER)':'EN BÜYÜK GİDERLER (KARAKTER)'}</small>${rows269(K,1)}
  <div class="row"><button class="btn" data-p269="x">${en?'Close':'Kapat'}</button></div></div>`,m=>{const b=m.querySelector('[data-p269]');if(b)b.onclick=()=>modalClose();});}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-para269]');if(!t)return;try{closePanel();}catch(x){}setTimeout(paraOpen269,300);});
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${T16('Para akışı (gelir / gider)','Gold flow (income / spending)')}</span><button class="btn sm" data-para269="1">${T16('Aç','Open')}</button></div>`;};}
