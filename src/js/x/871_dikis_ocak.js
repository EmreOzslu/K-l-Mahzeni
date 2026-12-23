/* 871 · Dikiş ocağı: demircide iki beceriyi tek beceriye diken tezgâh (kural 870'te).
   Demirci panelinin başında bir levha açar; beceri panelinde dikişin taş ve rün satırları kaynak becerilerine döner. renderPanel sarmalanmaz. */
const OCAK871=(()=>{
 const D=DIKIS870,TR=(a,b)=>T16(a,b),S={a:null,b:null,sok:null,yeni:null,p:null};
 const bedel=()=>{const n=D.benim().length;return{g:Math.round((180+45*P.lvl)*(1+n*.6)),demir:5+n*3,ruh:2+n,...(n?{kor:n}:{})};};
 const MA={g:['altın','gold'],demir:['demir','iron'],ruh:['ruh tozu','spirit dust'],kor:['kor özü','ember essence']},var_=k=>k==='g'?P.gold:(P.mats[k]||0);
 const acik=()=>CLASSES[P.cls].sk.filter(k=>D.uygun(k)&&(SKILLS[k].lvl||1)<=P.lvl);
 const ik=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[SKILLS[k].ic]||ICON.empty}</svg>`;
 const bak=()=>{if(S.p!==P){S.p=P;S.a=S.b=S.sok=S.yeni=null;}const L=acik();if(!L.includes(S.a))S.a=null;if(!L.includes(S.b)||S.b===S.a)S.b=null;return L;};
 const sayi=v=>v>=1e5?Math.round(v/1e3)+'B':String(Math.round(v)),sn=v=>String(Math.round(v*10)/10).replace('.',TR(',','.'));
 function sonuc(k){const s=SKILLS[k],i=skillInst(k),h=1-Math.min(50,ST.cdr||0)/100;const el=[...new Set([i.A870.sk.el,i.B870.sk.el])].map(e=>`<i style="background:${ELC[e]}"></i>`).join('');
  return`<div class="dkAd"><span class="dkIk">${ik(k)}</span><div><b>${esc(s.n)}</b><small>${el}${TR('Dikişli beceri','Stitched skill')}</small></div></div><p>${esc(s.d)}</p>
   <div class="dkSay"><span><b>${sayi(i.total)}</b>${TR('hasar','damage')}</span><span><b>${Math.round(i.cost)}</b>${ST.bloodMagic?TR('can','life'):CLASSES[P.cls].res}</span><span><b>${sn(s.cd*(i.cdM||1)*h)}</b>${TR('sn bekleme','s cooldown')}</span></div>`;}
 function html(){if(!P)return'';const L=bak(),M=D.benim(),c=bedel(),k=S.a&&S.b?D.ac(S.a,S.b,P.cls):null,dolu=M.length>=D.EN,ayni=k&&M.includes(k),yet=Object.keys(c).every(q=>var_(q)>=c[q]);
  const yuva=(q,ad)=>{const v=S[q];return`<button type="button" class="dkY${v?' dolu':''}${!v&&(q==='a'||S.a)?' sira':''}" data-dky="${q}" style="--ec:${v?ELC[SKILLS[v].el]:'#6a5a44'}"><small>${ad}</small><span>${v?ik(v):''}</span><b>${v?esc(SKILLS[v].n):TR('Beceri seç','Pick a skill')}</b></button>`;};
  let h=`<div class="dk870"><div class="dkSol"><div class="dkMasa${k?' hazir':''}">${yuva('a',TR('Taşıyan','Carrier'))}<div class="dkIp"><svg viewBox="0 0 64 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20H64"/><path class="x" d="M8 10l10 20M18 10L8 30M27 10l10 20M37 10L27 30M46 10l10 20M56 10L46 30"/></svg><button type="button" class="dkD" data-dkd="1" ${k?'':'disabled'} aria-label="${TR('Sırayı değiştir','Swap order')}"><svg viewBox="0 0 24 24"><path d="M3 8h14l-4-4M21 16H7l4 4" fill="none" stroke="currentColor" stroke-width="2.400"/></svg></button></div>${yuva('b',TR('Öz','Core'))}</div>`;
  if(k){h+=`<div class="dkSon">${sonuc(k)}<div class="dkBed">${Object.keys(c).map(q=>`<span class="${var_(q)>=c[q]?'':'yok'}"><b>${c[q]}</b> ${TR(...MA[q])}</span>`).join('')}</div>
   <button type="button" class="btn pri dkDik" data-dkk="1" ${dolu||ayni||!yet?'disabled':''}>${ayni?TR('Bu dikiş sende var','You already have this'):dolu?TR('Üç dikiş dolu, birini sök','Three stitches held, undo one'):yet?TR('Dik','Stitch'):TR('Malzeme yetmiyor','Not enough materials')}</button></div>`;}
  else h+=`<p class="dkIpucu">${TR('Birinci beceri taşır, ikincisi onun değdiği yerde açılır. Sırayı değiştirirsen başka bir beceri çıkar.','The first skill carries; the second opens where it hits. Swap the order and you get a different skill.')}</p>`;
  if(M.length){h+=`<div class="dkDef"><h4>${TR('Dikişlerin','Your stitches')} ${M.length}/${D.EN}</h4>${M.map(q=>{const s=SKILLS[q],y=P.load.indexOf(q);return`<div class="dkSt${S.yeni===q?' yeni':''}"><span class="dkIk">${ik(q)}</span><div><b>${esc(s.n)}</b><small>${D.ayir(q).map(z=>esc(SKILLS[z].n)).join(' + ')}</small></div><div class="dkEy">${[1,2,3,4].map(i=>`<button type="button" class="dkN${y===i?' on':''}" data-dkt="${q}|${i}" aria-label="${TR('Yuva','Slot')} ${i}">${i}</button>`).join('')}<button type="button" class="dkS" data-dks="${q}">${S.sok===q?TR('Emin misin?','Sure?'):TR('Sök','Undo')}</button></div></div>`;}).join('')}<small class="dkNot">${TR('Sayılar dövüş yuvası. Sökünce malzeme geri gelmez, iki beceri sende kalır.','Numbers are combat slots. Undoing returns no materials; you keep both skills.')}</small></div>`;}
  h+=`</div><div class="dkSag"><h4>${TR('Becerilerin','Your skills')}</h4><div class="dkL">${L.map(q=>{const s=SKILLS[q],r=S.a===q?1:S.b===q?2:0;return`<button type="button" class="dkB${r?' on':''}" data-dkb="${q}" style="--ec:${ELC[s.el]}" aria-pressed="${!!r}"><span>${ik(q)}</span><b>${esc(s.n)}</b>${r?`<i>${r}</i>`:''}</button>`;}).join('')}</div>${L.length<2?`<p class="dkIpucu">${TR('Dikmek için en az iki ücretli beceri açılmalı. Seviye atladıkça burada belirirler.','You need at least two skills that cost resource. They appear here as you level.')}</p>`:''}</div></div>`;return h;}
 function tak(k,i){const j=P.load.indexOf(k);if(j===i)return;if(j>=0)P.load[j]=P.load[i];P.load[i]=k;}
 function dik(){const k=S.a&&S.b&&D.ac(S.a,S.b,P.cls),M=D.benim();if(!k||M.length>=D.EN||M.includes(k)||Z?.kind!=='town')return false;const c=bedel();if(!pay(c)){msg(TR('Malzeme yetmiyor','Not enough materials'));return false;}
  P.dikis870=(P.dikis870||[]).concat([[S.a,S.b]]);D.benim();
  /* taşıyanın yuvasına geçer; o takılı değilse özün, o da yoksa boş yuvaya */
  let i=[S.a,S.b].map(q=>P.load.indexOf(q)).find(q=>q>0);if(!(i>0))i=P.load.findIndex((q,n)=>n>0&&!q);if(i>0)tak(k,i);P.skSeen=P.skSeen||[];if(!P.skSeen.includes(k))P.skSeen.push(k);
  S.yeni=k;S.a=S.b=null;calcStats();refreshSkillBtns();sfx('craft_ok');save();msg(TR('Dikildi: ','Stitched: ')+'<b>'+esc(SKILLS[k].n)+'</b>'+(i>0?TR(' · yuva ',' · slot ')+i:''));return k;}
 function sok(k){const q=D.ayir(k);if(!q||Z?.kind!=='town')return;P.dikis870=(P.dikis870||[]).filter(z=>!(z[0]===q[0]&&z[1]===q[1]));const i=P.load.indexOf(k);D.benim();if(i>=0)P.load[i]=[q[0],q[1]].find(z=>!P.load.includes(z))||null;delete P.cds[k];if(P.sup)delete P.sup[k];S.sok=S.yeni=null;refreshSkillBtns();sfx('break');save();}
 XP.dikis870={t:TR('Dikiş Ocağı','Stitching Forge'),html,bind(B){const on=(q,f)=>B.querySelectorAll(q).forEach(b=>b.onclick=()=>f(b)),ciz=()=>renderPanel();
  on('[data-dkb]',b=>{const k=b.dataset.dkb;S.sok=S.yeni=null;if(S.a===k)S.a=null;else if(S.b===k)S.b=null;else if(!S.a)S.a=k;else S.b=k;sfx('ui_tab');ciz();});
  on('[data-dky]',b=>{S[b.dataset.dky]=null;ciz();});on('[data-dkd]',()=>{[S.a,S.b]=[S.b,S.a];ciz();});
  on('[data-dkk]',b=>{if(b.dataset.is)return;b.dataset.is=1;const m=B.querySelector('.dkMasa');if(m&&!KOR182.reduce.matches){m.classList.add('dikiliyor');sfx('craft');setTimeout(()=>{dik();if(PANEL==='x'&&XK==='dikis870')ciz();},620);}else{dik();ciz();}});
  on('[data-dkt]',b=>{const[k,i]=b.dataset.dkt.split('|');if(!D.benim().includes(k))return;tak(k,+i);refreshSkillBtns();save();sfx('ui_tab');ciz();});
  on('[data-dks]',b=>{const k=b.dataset.dks;if(S.sok!==k){S.sok=k;ciz();return;}sok(k);ciz();});}};
 if(!D.AK)return{S,html};
 /* demirci panelinin başındaki levha */
 {const _nh=npcHTML;npcHTML=function(){const h=_nh.apply(this,arguments);try{if(NPCK!=='smith'||!P)return h;const n=D.benim().length;return`<button type="button" class="dkLevha" data-dkac="1"><span class="dkX" aria-hidden="true"><i></i><i></i></span><span><b>${TR('İki beceriyi dik','Stitch two skills')}</b><small>${n?TR(`${n}/${D.EN} dikişin var`,`${n}/${D.EN} stitches held`):TR('İkisi tek tuşta, yeni bir beceri olur','Both on one button, as a new skill')}</small></span></button>`+h;}catch(e){return h;}};}
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dkac]');if(b&&P&&Z?.kind==='town')openX('dikis870');});
 /* beceri paneli: dikişin taşı ve rünü yok, kaynaklarınki geçer; o satırlar kaynaklar için çizilir */
 const ac=L=>[...new Set(L.flatMap(k=>D.mi(k)?D.ayir(k):[k]))];
 {const _rh=runesHTML;runesHTML=function(){if(!P||!P.load.some(D.mi))return _rh.apply(this,arguments);const o=P.load;P.load=ac(o);try{return _rh.apply(this,arguments);}finally{P.load=o;}};}
 {const _sh=skillsHTML;skillsHTML=function(){const h=_sh.apply(this,arguments);try{if(!P)return h;let r=h;if(P.load.some(D.mi)){const o=P.load,re=/<div class="sup5">[\s\S]*?<div class="aur5">/;P.load=ac(o);let y;try{y=re.exec(_sh.apply(this,arguments));}finally{P.load=o;for(const k in P.sup)if(D.mi(k))delete P.sup[k];}
    if(y)r=h.replace(re,()=>y[0].replace('<div class="sup5">',`<div class="sup5"><p class="dkIpucu">${TR('Dikişli beceri taşlarını ve rünlerini iki kaynağından alır.','A stitched skill takes its gems and runes from its two sources.')}</p>`));}
   return r+`<p class="dkIpucu dkAlt">${TR('Demircide iki beceriyi tek beceriye dikebilirsin.','At the smith you can stitch two skills into one.')}${Z?.kind==='town'?` <button type="button" class="btn sm" data-dkac="1">${TR('Dikiş ocağını aç','Open the stitching forge')}</button>`:''}</p>`;}catch(e){console.warn('ocak871',e);return h;}};}
 /* bir kez haber ver: kaleye dönünce, dikecek iki beceri varken */
 let t=0;XTICK.push(dt=>{t+=dt;if(t<2)return;t=0;if(!P||P.dk870n||Z?.kind!=='town'||MODE!=='play'||PANEL||P.lvl<4)return;if(acik().length>=2){P.dk870n=1;msg(TR('Demirci artık iki beceriyi tek beceriye dikebiliyor','The smith can now stitch two skills into one'));}});
 return{S,html,dik,sok,tak,bedel,acik};
})();
