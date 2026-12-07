/* ===== x116 · V3-06 kalanı · İstasyon panelleri ortak şablon: sol liste · sağ önizleme · tek eylem =====
   N02 demirciyi tasarım diline dizdi; burada üç istasyon aynı yerleşime geçer (docs/tasarim/png/demirci_oca_*):
     Demirci → Üretim (yuva listesi; önizlemede nadirlik seçici, maliyet/eldeki, kuşanılı eşya) · tek düğme "Ocağı yak ve döv"
     Simyacı → Takas (kur listesi + satın al; önizlemede ne verip ne alacağın, eldeki, kürenin işi CU14) · tek düğme
     Kumarbaz → Kumar (yuva listesi; önizlemede şans ve kuşanılı eşya) · tek düğme
   Eylem düğmesi özgün data-* özniteliğini taşır (data-craft / data-ex / data-buy / data-gam): 09_ui renderPanel bağlayıcıları
   aynı işi yapar, ekonomi kodu değişmez. Seçim yalnız tıklamada panel yeniden çizer (kare maliyeti yok). */
const ST116={sel:{},rar:3}
function stTpl116(key,list,cur,prev,act){return `<div class="st116" data-st116k="${key}"><div class="st116l" role="listbox">${list.map(o=>`<button type="button" class="st116i${o.k===cur?' on':''}${o.off?' off':''}" data-st116="${o.k}" role="option" aria-selected="${o.k===cur}"><b>${o.n}</b>${o.s?`<small>${o.s}</small>`:''}</button>`).join('')}</div>
 <div class="st116p">${prev}<div class="st116a">${act}</div></div></div>`}
function stHave116(need,have,lab,col){const ok=have>=need,g=col==='#f1c15a'&&typeof gFmt11==='function'
return `<span class="st116c${ok?'':' no'}"${col?` style="--c:${col}"`:''}>${lab} <b>${g?gFmt11(have):Math.floor(have)}/${g?gFmt11(need):need}</b></span>`}
function stEq116(sl){const it=P.eq&&(P.eq[sl]||(sl==='ring'?(P.eq.ring1||P.eq.ring2):null))
return it?`<div class="st116e"><small>${t18('Kuşanılı','Equipped')}</small> <span class="r${it.rar||0}">${esc(it.name||'')}</span> <small>· iL ${it.il||'?'}</small></div>`:`<div class="st116e"><small>${t18('Bu yuva boş','This slot is empty')}</small></div>`}
function stCraft116(){const rc=craftCost(),L=GSLOTS.map(s=>({k:s,n:SLN[s],s:P.eq&&(P.eq[s]||(s==='ring'?P.eq.ring1:null))?'':t18('boş','empty')})).concat([{k:'charm',n:t18('Tılsım','Charm')}])
 const cur=L.some(o=>o.k===ST116.sel.craft)?ST116.sel.craft:L[0].k,m=P.mats||{}
let prev,act
if(cur==='charm'){const c={gold:400,demir:12,ruh:3}
prev=`<div class="st116h"><b>${t18('Tılsım','Charm')}</b><small>${t18('Çanta tılsımı · rastgele küçük güç','Bag charm · random minor power')}</small></div>
 <div class="st116k">${stHave116(c.gold,P.gold,t18('Altın','Gold'),'#f1c15a')}${stHave116(c.demir,m.demir||0,MATS.demir.n,MATS.demir.c)}${stHave116(c.ruh,m.ruh||0,MATS.ruh.n,MATS.ruh.c)}</div>`
 const ok=P.gold>=c.gold&&(m.demir||0)>=c.demir&&(m.ruh||0)>=c.ruh
act=`<button type="button" class="btn pri" data-craft="charm"${ok?'':' disabled'}>⚒ ${t18('Ocağı yak ve döv','Fire the forge')}</button>`}
else{const r=ST116.rar===2?2:3,c=r===3?{gold:rc.gold*2,ruh:rc.ruh*2,kor:rc.kor}:{gold:rc.gold,demir:rc.demir,ruh:rc.ruh}
prev=`<div class="st116h"><b>${SLN[cur]}</b><small>${t18(`${P.lvl}. seviye · tanımlanmış gelir`,`Level ${P.lvl} · comes identified`)}</small></div>
 <div class="st116r"><button type="button" class="btn sm${r===2?' pri':''}" data-st116r="2"><span class="r2">${t18('Nadir','Rare')}</span></button><button type="button" class="btn sm${r===3?' pri':''}" data-st116r="3"><span class="r3">${t18('Efsanevi','Legendary')}</span></button></div>
 ${stEq116(cur)}
 <div class="st116k">${stHave116(c.gold,P.gold,t18('Altın','Gold'),'#f1c15a')}${c.demir?stHave116(c.demir,m.demir||0,MATS.demir.n,MATS.demir.c):''}${stHave116(c.ruh,m.ruh||0,MATS.ruh.n,MATS.ruh.c)}${c.kor?stHave116(c.kor,m.kor||0,MATS.kor.n,MATS.kor.c):''}</div>`
 const ok=P.gold>=c.gold&&(!c.demir||(m.demir||0)>=c.demir)&&(m.ruh||0)>=c.ruh&&(!c.kor||(m.kor||0)>=c.kor)
act=`<button type="button" class="btn pri" data-craft="${r}:${cur}"${ok?'':' disabled'}>⚒ ${t18('Ocağı yak ve döv','Fire the forge')}</button>`}
return stTpl116('craft',L,cur,prev,act)}
function stExch116(){const L=EXCH.map((e,i)=>({k:'e'+i,n:`${e.g[1]} ${CURR[e.g[0]].s} → ${e.t[1]} ${CURR[e.t[0]].s}`,off:(P.cur[e.g[0]]||0)<e.g[1]})).concat(BUY.map(([c,p],i)=>({k:'b'+i,n:`${t18('Satın al','Buy')}: ${CURR[c].s}`,s:p+' '+t18('altın','gold'),off:P.gold<p})))
 const cur=L.some(o=>o.k===ST116.sel.ex)?ST116.sel.ex:L[0].k,i=+cur.slice(1)
 const d=k=>esc((typeof CU14!=='undefined'&&CU14[k])||CURR[k].d||'')
let prev,act
if(cur[0]==='e'){const e=EXCH[i],ok=(P.cur[e.g[0]]||0)>=e.g[1]
prev=`<div class="st116h"><b>${t18('Takas','Exchange')}</b><small>${t18('Küreleri daha değerlisine çevir','Turn orbs into rarer ones')}</small></div>
 <div class="st116x"><div><small>${t18('Verirsin','You give')}</small><b class="rc">${e.g[1]} × ${esc(CURR[e.g[0]].n)}</b><small>${d(e.g[0])}</small></div><i>→</i><div><small>${t18('Alırsın','You get')}</small><b class="r2">${e.t[1]} × ${esc(CURR[e.t[0]].n)}</b><small>${d(e.t[0])}</small></div></div>
 <div class="st116k">${stHave116(e.g[1],P.cur[e.g[0]]||0,CURR[e.g[0]].s)}<span class="st116c">${CURR[e.t[0]].s} <b>${P.cur[e.t[0]]||0}</b></span></div>`
act=`<button type="button" class="btn pri" data-ex="${i}"${ok?'':' disabled'}>⚗ ${t18('Takas et','Exchange')}</button>`}
else{const[c,p]=BUY[i],ok=P.gold>=p
prev=`<div class="st116h"><b>${esc(CURR[c].n)}</b><small>${d(c)}</small></div>
 <div class="st116k">${stHave116(p,P.gold,t18('Altın','Gold'),'#f1c15a')}<span class="st116c">${CURR[c].s} <b>${P.cur[c]||0}</b></span></div>`
act=`<button type="button" class="btn pri" data-buy="${i}"${ok?'':' disabled'}>⚗ ${t18('Satın al','Buy')} · ${p} ${t18('altın','gold')}</button>`}
return stTpl116('ex',L,cur,prev,act)}
function stGam116(){const c=gambleCost(),L=GSLOTS.map(s=>({k:s,n:SLN[s],s:c+' '+t18('altın','gold'),off:P.gold<c}))
 const cur=L.some(o=>o.k===ST116.sel.gam)?ST116.sel.gam:L[0].k,ok=P.gold>=c
 const prev=`<div class="st116h"><b>${SLN[cur]}</b><small>${t18('Kumar · eşya tanımlanmamış gelir','Gamble · item comes unidentified')}</small></div>
 <div class="st116o">${t18('Nadir ve üstü şansı yüksek · seviye','High chance of rare or better · level')} ${P.lvl}</div>
 ${stEq116(cur)}
 <div class="st116k">${stHave116(c,P.gold,t18('Altın','Gold'),'#f1c15a')}<span class="st116c">${t18('Çanta','Bag')} <b>${invCnt()}/${INV_MAX}</b></span></div>`
 const act=`<button type="button" class="btn pri" data-gam="${cur}"${ok?'':' disabled'}>🎲 ${t18('Zar at','Roll')} · ${c} ${t18('altın','gold')}</button>`
return stTpl116('gam',L,cur,prev,act)}
{const _nh=npcHTML
npcHTML=function(){try{if(SET.st116!==false&&P){const k=NPCK
if(k==='smith'&&PTAB==='craft')return (typeof qHTML8==='function'?qHTML8('smith'):'')+stCraft116()
if(k==='alch'&&(!PTAB||PTAB==='ex'))return stExch116()
if(k==='gam')return stGam116()}}catch(e){console.warn('st116',e)}
return _nh.apply(this,arguments)}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-st116],[data-st116r]')
if(!t||!t.closest('#pBody'))return
 const w=t.closest('.st116')
if(!w)return
if(t.dataset.st116r)ST116.rar=+t.dataset.st116r
else ST116.sel[w.dataset.st116k]=t.dataset.st116
try{sfx('ui_tab')}catch(x){}
 const sc=w.querySelector('.st116l')
 const top=sc?sc.scrollTop:0
renderPanel()
/* liste kaydırması ve kumanda odağı korunur */
try{const w2=document.querySelector('#pBody .st116'),l2=w2&&w2.querySelector('.st116l')
if(l2)l2.scrollTop=top
 const f=t.dataset.st116?w2.querySelector(`[data-st116="${t.dataset.st116}"]`):w2.querySelector(`[data-st116r="${t.dataset.st116r}"]`)
if(f&&document.activeElement===document.body)f.focus({preventScroll:true})}catch(x){}})
