/* ===== x83 · Demirci önce→sonra (tasarım: "Demirci Ocağı") =====
   Tavlamada seçili eşya için: şu anki tav → her tarifin verebileceği değer aralığı; gerekli malzeme "elde/gereken".
   Yalnız panel çizilirken çalışır. */
Object.assign(T76D,{now:['Şu an','Current'],none:['tav yok','no temper'],after:['Sonra','After'],need:['Gerekli malzeme','Required materials'],gold:['altın','gold']});
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='npc'&&NPCK==='smith'&&!['sell','salv','craft'].includes(PTAB)&&typeof TMPSEL!=='undefined'&&TMPSEL){
 const it=TMPSEL,B=$('#pBody');if(!B||B.querySelector('.ba83'))return r;const cost=60+it.il*9,k=1+it.il*.02;const cur=it.tmp?modText(it.tmp.k,it.tmp.v):T76('none');
 const rows=Object.keys(TEMPER).map(t=>{const T=TEMPER[t];const opts=T.o.map(o=>{const a=o[2]<6?Math.round(o[1]*k*10)/10:Math.round(o[1]*k),b=o[2]<6?Math.round(o[2]*k*10)/10:Math.round(o[2]*k);return esc(modText(o[0],a)).replace(/[\d.,]+/,a+'–'+b);}).join(' · ');
  return `<div class="ba83r"><b>${esc(T.n)}</b><span class="ba83b">${esc(cur)}</span><i>→</i><span class="ba83a">${opts}</span></div>`;}).join('');
 const have=(n,h)=>`<span class="${h>=n?'ok':'no'}">${h}/${n}</span>`;
 const html=`<div class="ba83"><div class="sub">${T76('now')} → ${T76('after')}</div>${rows}<div class="sub">${T76('need')}</div><div class="ba83m">${have(cost,P.gold)} ${T76('gold')} · ${have(3,P.mats.demir||0)} ${MATS.demir.n} · ${have(1,P.mats.ruh||0)} ${MATS.ruh.n}</div></div>`;
 const tip=B.querySelector('.tip');(tip||B).insertAdjacentHTML('beforeend',html);}}catch(e){}return r;};}
