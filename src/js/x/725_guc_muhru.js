/* 725 · V9-B16 · Güç mührü: Efsun Masası'nın "Öz Aktarma" sekmesi bedelli ve geri dönüşsüz oldu.
     Çıkar   eşsiz eşya yok olur, gücü öze dönüşür. Bedel: altın + kor + ruh.
     Mühürle öz, nadir ya da efsanevi eşyaya geçer. Eşyanın sonuncu özelliği silinir, eşya kapanır: bir daha mühürlenmez, dövülmez, geri alınmaz.
   Aynı güç üstünde iki kez çalışmaz. Yeminli eşsizlerin gücü sökülmez. Kapatma: ?c725=0 (eski, bedelsiz sekme döner) */
const MHR725=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(725);let SE=null,SI=null;
 const fee=il=>({g:Math.round(600+il*90),kor:1+Math.floor(il/20),ruh:2+Math.floor(il/12)}),fee2=il=>({g:Math.round(900+il*140),kor:2+Math.floor(il/15),ruh:3+Math.floor(il/10)});
 const can=c=>P.gold>=c.g&&(P.mats.kor||0)>=c.kor&&(P.mats.ruh||0)>=c.ruh,take=c=>{P.gold-=c.g;P.mats.kor-=c.kor;P.mats.ruh-=c.ruh;};
 const ct=c=>`${c.g} ${T('altın','gold')} · ${c.kor} ${MATS.kor.n} · ${c.ruh} ${MATS.ruh.n}`;
 const fxOf=it=>{const k=uEffOf(it);return k&&UEFF[k]?k:null;},own=()=>Object.values(P.eq).concat(P.inv).filter(i=>i&&i.kind==='gear'&&!i.unid);
 const src=i=>i.rar===4&&i.uid&&!i.lock&&fxOf(i)&&fxOf(i)!=='yem493',dst=i=>(i.rar===2||i.rar===3)&&!i.essU&&!i.asp25&&!i.mhr725&&!i.cor&&!i.lock&&(i.mods||[]).length>0;
 function extract(it){if(!it||!src(it))return false;const c=fee(it.il||P.lvl);if(!can(c))return false;take(c);P.ess=P.ess||[];P.ess.push(it.uid);for(const s in P.eq)if(P.eq[s]===it)P.eq[s]=null;const j=P.inv.indexOf(it);if(j>=0)P.inv.splice(j,1);UCACHE.sig='';calcStats();sfx('shatter');save();return true;}
 function seal(i,it){const u=(P.ess||[])[i];if(u==null||!it||!dst(it))return false;const c=fee2(it.il||P.lvl);if(!can(c))return false;take(c);P.ess.splice(i,1);const lost=it.mods.pop();it.essU=u;it.mhr725=1;it.cor=1;it.fp=0;UCACHE.sig='';calcStats();sfx('myth');save();return lost||true;}
 /* 77_r2 uEffOf'u baştan yazınca aktarılan özün gücü hiç çalışmıyordu: geri bağlanır, listede iki kez sayılmaz */
 if(AK){{const _u=uEffOf;uEffOf=function(it){return it&&it.essU&&it.rar<4?_u.call(this,{rar:4,uid:it.essU}):_u.apply(this,arguments);};
   const _a=uActive;uActive=function(){const L=_a.apply(this,arguments);let S0=null;for(const s in P.eq){const it=P.eq[s];if(it&&it.essU&&it.rar<4){const u=UEFF[uEffOf(it)];if(u)(S0=S0||new Set()).add(u);}}if(!S0)return L;const g=new Set();return L.filter(u=>!S0.has(u)||!g.has(u)&&g.add(u));};UCACHE.sig='';}
  const X=XP.ench,_h=X.html,_b=X.bind;X.tabs=X.tabs.map(t=>t[0]==='o'?['o',T('Güç Mührü','Power Seal')]:t);
  const row=(L,cur,a)=>`<div class="xepk">${L.map(it=>`<button class="ic5 r${it.rar}${cur===it?' sel':''}" style="--rc:${itemCol(it)}" ${a}="${it.id}" title="${esc(it.name||it.base)}">${iconSVG(it)}</button>`).join('')||`<small>${T('Uygun eşya yok','No suitable item')}</small>`}</div>`;
  X.html=function(){if((PTAB||'e')!=='o')return _h.apply(this,arguments);X1();const G=own(),S=G.filter(src),D=G.filter(dst);if(!S.includes(SE))SE=null;if(!D.includes(SI))SI=null;const c=SE&&fee(SE.il||P.lvl),d=SI&&fee2(SI.il||P.lvl);
   return `<h4 class="xh4">1 · ${T('Gücü çıkar','Extract a power')}</h4>${row(S,SE,'data-s725')}<p class="xnote">${T('Eşsiz eşya yok olur, gücü öz olarak kalır.','The unique is destroyed; its power remains as an essence.')}</p>${SE?`<div class="xen"><b class="${rarCls(SE)}">${esc(SE.name||SE.base)}</b><small>${esc(UEFF[fxOf(SE)].d)}</small><button class="btn pri" data-x725="1" ${can(c)?'':'disabled'}>${T('Çıkar','Extract')} · ${ct(c)}</button></div>`:''}
<h4 class="xh4">2 · ${T('Başka eşyaya mühürle','Seal into another item')}</h4>${row(D,SI,'data-d725')}<p class="xnote" style="color:#ffb090">${T('Geri dönüşü yok: eşyanın son özelliği silinir ve eşya bir daha işlenemez.','No way back: the item loses its last modifier and can never be worked again.')}</p>${SI?`<div class="xen"><b class="${rarCls(SI)}">${esc(SI.name||SI.base)}</b><small>${T('Silinecek','Will be lost')}: ${esc(modText(SI.mods[SI.mods.length-1].k,SI.mods[SI.mods.length-1].v))}</small><small>${ct(d)}</small></div>`:''}
<div class="xess">${(P.ess||[]).map((u,i)=>`<div><b>${esc((UEFF[uEffOf({rar:4,uid:u})]||{}).d||u)}</b><button class="btn sm" data-m725="${i}" ${SI&&can(d)?'':'disabled'}>${T('Mühürle','Seal')}</button></div>`).join('')||`<small>${T('Henüz öz yok.','No essence yet.')}</small>`}</div>`;};
  X.bind=function(B){if((PTAB||'e')!=='o')return _b.apply(this,arguments);const f=id=>own().find(i=>i.id==id);
   B.querySelectorAll('[data-s725]').forEach(b=>b.onclick=()=>{SE=f(b.dataset.s725);renderPanel();});B.querySelectorAll('[data-d725]').forEach(b=>b.onclick=()=>{SI=f(b.dataset.d725);renderPanel();});
   const x=B.querySelector('[data-x725]');if(x)x.onclick=()=>{if(extract(SE)){SE=null;msg(T('Güç öze dönüştü.','The power is now an essence.'));}renderPanel();};
   B.querySelectorAll('[data-m725]').forEach(b=>b.onclick=()=>{const it=SI;if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent=T('Emin misin? Geri dönüş yok','Sure? No way back');return;}if(seal(+b.dataset.m725,it)){SI=null;msg(`${T('Güç mühürlendi','Power sealed')}: <b>${esc(it.name||it.base)}</b>`);}renderPanel();});};
  {const _tp=tipHTML;tipHTML=function(it){const h=_tp.apply(this,arguments);return it&&it.mhr725?h+`<div class="cor" style="color:#ff9a6a">${T('Mühürlü · bir daha işlenemez','Sealed · cannot be worked again')}</div>`:h;};}
 }
 return{extract,seal,fee,fee2,src,dst};
})();
