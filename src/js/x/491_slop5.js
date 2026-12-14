/* ===== x491 · Slop temizliği C5: nişan geri bildirimi (slop #39) =====
   433 fare kilidi devredeyken kilitlenen düşman, 99zzz_di15b'nin ince pirinç hedef halkasıyla gösterilir.
   Yeni halka çizilmez; aynı halka aynı hedefe yumuşakça kayar. SET.slop491=false kapatır. */
XTICK.push(()=>{try{
 if(SET.slop491===false||typeof FARE433==='undefined'||typeof TG15==='undefined')return;
 const e=FARE433.on&&FARE433.e;if(!e||e.dead)return;
 TG15.e=e;TG15.t=performance.now();
}catch(_){}});
