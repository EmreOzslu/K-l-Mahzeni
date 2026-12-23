/* 786 · Demirci gözü: yalnız tanımlanan eşyanın ÖZELLİKLERİNİ taban işçilik aralığına karşı gösterir.
   Zar çekmez, güç puanı uydurmaz, eşyayı/istatistikleri/kaydı değiştirmez. */
const FORGE786=(()=>{
 const n=v=>String(Number(v.toFixed(2)));
 // The native rollAff bounds BEFORE any rarity multiplier, crafting, encounter bonus, etc.
 // Magic's best-of-two multiplier may round integer outcomes differently, so show its upper
 // envelope separately; this is a reference band, never claimed to be a provenance or percentile.
 function range(it,m){
  const a=AFFK[m?.k],v=m?.v;
  if(!a||!Number.isFinite(v)||!Number.isFinite(it?.il)||it.il<1||!Number.isFinite(a.a)||!Number.isFinite(a.b)||(a.sl&&it.slot&&!a.sl.includes(it.slot))||m.fx||it.rar>=4)return null;
  const scale=tierM(it.il,a.p),round=x=>a.f?Math.round(x*10)/10:Math.max(1,Math.round(x));
  const lo=round(a.a*scale),hi=round(a.b*scale);
  if(!Number.isFinite(lo)||!Number.isFinite(hi)||lo>hi)return null;
  const boost=x=>Number.isInteger(x)?Math.round(x*1.3):Math.round(x*1.3*10)/10;
  // If a decimal roll immediately below an integer ceiling rounds to a decimal,
  // its boosted value can exceed the boosted integer. Include that endpoint too.
  const previous=Number((hi-.1).toFixed(1)),boostHigh=a.f&&Number.isInteger(hi)&&previous>=lo?Math.max(boost(hi),boost(previous)):boost(hi);
  const high=it.rar===1?Math.max(hi,boostHigh):hi;
  return {lo,hi,high,p:high>lo?Math.max(0,Math.min(1,(v-lo)/(high-lo))):null,where:v<lo?'below':v>high?'above':v>hi?'boost':'within'};
 }
 function report(it){
  if(!it||it.kind!=='gear'||it.unid||!Array.isArray(it.mods))return [];
  return it.mods.filter(m=>m&&typeof m.k==='string'&&Number.isFinite(m.v)).map(m=>({m,r:range(it,m)}));
 }
 function markup(it,open=false){
  const rows=report(it);if(!rows.length)return '';
  const labels={below:T16('Taban altı','Below base'),above:T16('Taban üstü','Above base'),boost:T16('Büyülü bant','Magic band'),within:T16('Taban bant','Base band')};
  const known=rows.filter(x=>x.r),special=rows.length-known.length;
  const header=T16('DEMİRCİ GÖZÜ','FORGE APPRAISAL');
  let h='<details class="forge786"'+(open?' open':'')+' aria-label="'+esc(header)+'"><summary class="forgeHd786"><span>'+header+'</span><small>'+rows.length+' '+T16('özellik','affixes')+' · '+known.length+' '+T16('referans','references')+'</small></summary>';
  h+='<div class="forgeSummary786"><strong>'+rows.length+'</strong> '+T16('özellik','affixes')+' <span>·</span> <strong>'+known.length+'</strong> '+T16('taban referansı','base references');
  if(special)h+=' <span>·</span> <strong>'+special+'</strong> '+T16('özel','special');
  h+='</div><div class="forgeRows786">';
  for(const {m,r} of rows){
   h+='<div class="forgeRow786"><div class="forgeName786"><span>'+esc(modText(m.k,m.v))+'</span><strong>'+esc(n(m.v))+'</strong></div>';
   if(!r){h+='<div class="forgeSpecial786">'+esc(T16('Özel/sabit özellik · standart zarla kıyaslanamaz.','Special/fixed modifier · not comparable to a standard roll.'))+'</div></div>';continue;}
   const title=T16('Taban','Base')+' '+n(r.lo)+' – '+n(r.hi)+(r.high>r.hi?' · '+T16('büyülü tavan','magic ceiling')+' '+n(r.high):'');
   if(r.p!==null){
    const pct=(r.p*100).toFixed(2),base=(100*(r.hi-r.lo)/(r.high-r.lo)).toFixed(2);
    h+='<div class="forgeTrack786" aria-hidden="true"><i style="--base786:'+base+'%"></i><b class="'+r.where+'" style="--pos786:'+pct+'%"></b></div>';
   }
   h+='<div class="forgeBounds786"><span>'+esc(title)+'</span><em class="'+r.where+'">'+esc(labels[r.where])+'</em></div></div>';
  }
  return h+'</div><p class="forgeNote786">'+esc(T16('Cetvel standart üretim sınırlarını gösterir; işlenmiş ve özel eşyalarda zar geçmişi bilinmez. Yüzdelik şans veya toplam güç puanı değildir. Kuşanma kararını gerçek stat farklarıyla ver.','The scale shows standard generation bounds; crafted and special item roll history is unknown. Not a probability percentile or power score. Use the actual stat comparison to equip.'))+'</p></details>';
 }
 const style=document.createElement('style');style.textContent=`
 #panel .forge786{margin:10px 0;padding:0 9px;background:radial-gradient(ellipse at top left,#34291b 0,#191613 65%);border:1px solid #806742;border-radius:3px;color:#dec7a6;min-width:0}
 #panel .forgeHd786{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:5px;flex-wrap:wrap;min-height:44px;font:600 12px/1.2 Cinzel,serif;letter-spacing:.08em;color:#e2bf7d}
 #panel .forgeHd786::-webkit-details-marker{display:none}
 #panel .forgeHd786:after{content:"";width:6px;height:6px;border-right:1px solid #c8ac79;border-bottom:1px solid #c8ac79;transform:rotate(45deg);margin-right:3px;flex:none}
 #panel .forge786[open]>.forgeHd786{border-bottom:1px solid #80674280}#panel .forge786[open]>.forgeHd786:after{transform:rotate(225deg)}
 #panel .forgeHd786:focus-visible{outline:2px solid #efc591;outline-offset:2px}
 #panel .forgeHd786 small{font:500 10px/1.2 sans-serif;letter-spacing:.01em;color:#ab9881}
 #panel .forgeSummary786{font-size:11px;line-height:1.4;margin:6px 0 8px;color:#b4a38b}
 #panel .forgeSummary786 strong{color:#f3d3a0;font-weight:700}
 #panel .forgeRow786{margin:0 0 9px;padding:0 0 8px;border-bottom:1px solid #3d342b}
 #panel .forgeRow786:last-child{padding-bottom:0;border:0;margin-bottom:0}
 #panel .forgeName786{display:flex;gap:7px;justify-content:space-between;font-size:12px;line-height:1.35;overflow-wrap:anywhere}
 #panel .forgeName786 strong{font:600 14px/1.2 Cinzel,serif;color:#f3d5a5;white-space:nowrap}
 #panel .forgeTrack786{height:9px;margin:6px 5px 4px;position:relative;background:#28221d;border:1px solid #685a46;border-radius:2px}
 #panel .forgeTrack786>i{display:block;width:var(--base786);height:100%;background:linear-gradient(90deg,#514639,#997143,#bfa677)}
 #panel .forgeTrack786>i:after{content:"";position:absolute;left:var(--base786);right:0;height:100%;top:0;background:repeating-linear-gradient(135deg,#75633e70 0 3px,#403a2d70 3px 6px)}
 #panel .forgeTrack786>b{position:absolute;left:var(--pos786);top:50%;width:9px;height:9px;border:1px solid #f4ddac;background:#3c3021;transform:translate(-50%,-50%) rotate(45deg);box-shadow:0 0 0 1px #0f0d0c}
 #panel .forgeTrack786>b.above{background:#a6cc9b}#panel .forgeTrack786>b.below{background:#cc8867}
 #panel .forgeBounds786{display:flex;align-items:baseline;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:10px;color:#af9a80}
 #panel .forgeBounds786 em{font-style:normal;color:#d4c5a9}#panel .forgeBounds786 em.above{color:#badea8}#panel .forgeBounds786 em.below{color:#e0a68d}
 #panel .forgeSpecial786{font-size:10px;margin-top:3px;color:#9bc3c1}
 #panel .forgeNote786{margin:7px 0 8px;font-size:10px;line-height:1.42;color:#b1a294}
 @media(pointer:coarse){/* The native mobile item sheet pins its close control at the right. */
 #panel .forgeHd786{display:grid;grid-template-columns:minmax(0,1fr) 8px;align-content:center;gap:3px;padding:2px 42px 2px 0}
 #panel .forgeHd786>span{grid-column:1;grid-row:1}#panel .forgeHd786>small{grid-column:1;grid-row:2}#panel .forgeHd786:after{grid-column:2;grid-row:1/3;margin:0}
 #panel .forgeHd786{min-height:calc(44px / var(--pz,1));font-size:calc(14px / var(--pz,1))}
 #panel .read637 .forgeHd786{padding-right:0}
 #panel .forge786 :is(.forgeHd786 small,.forgeSummary786,.forgeName786,.forgeBounds786,.forgeSpecial786,.forgeNote786){font-size:calc(12px / var(--pz,1))}
 #panel .forgeName786 strong{font-size:calc(14px / var(--pz,1))}
 }
 `;document.head.append(style);
 let lastOwner=null,lastItem=null,restoring=false;
 // The renderer recreates item details even for the same selection. Keep a
 // local inspection expanded/focused, but never transfer it to another item.
 if(typeof renderPanel==='function'){
  const render=renderPanel;
  renderPanel=function(){
   const same=PANEL==='inv'&&P===lastOwner&&SEL?.it===lastItem,
    prior=same?document.querySelector('#pBody #tip .forge786'):null,
    hadFocus=!!prior&&document.activeElement===prior.querySelector('summary');
   restoring=!!prior?.open;
   let out;
   try{out=render.apply(this,arguments);}finally{restoring=false;}
   lastOwner=PANEL==='inv'?P:null;lastItem=PANEL==='inv'?SEL?.it||null:null;
   if(hadFocus&&same&&lastItem){
    const owner=lastOwner,item=lastItem;
    queueMicrotask(()=>{if(PANEL==='inv'&&P===owner&&SEL?.it===item&&document.activeElement===document.body)
     document.querySelector('#pBody #tip .forge786>summary')?.focus({preventScroll:true});});
   }
   return out;
  };
 }
 if(typeof closePanel==='function'){
  const close=closePanel;closePanel=function(){try{return close.apply(this,arguments);}finally{lastOwner=lastItem=null;restoring=false;}};
 }
 const old=tipHTML;tipHTML=function(it){
  const h=old.apply(this,arguments);
  if(PANEL!=='inv'||SEL?.it!==it||it?.unid||it?.kind!=='gear')return h;
  return h+markup(it,restoring);
 };
 return {range,report,markup};
})();
