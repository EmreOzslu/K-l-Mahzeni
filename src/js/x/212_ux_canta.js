/* 212 · Çanta ve demircide nadirliğe göre toplu satış: kilitli eşyayı koru.
   #pBody sabittir; yalnız gerçek satış düğmelerinde çalışır, kare maliyeti yoktur. */
{
 const body=document.getElementById('pBody');
 body?.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-bulk="0"],[data-bulk="1"],[data-sellr="2"]');
  if(!b||b.disabled||!P||!Array.isArray(P.inv))return;
  const rar=Number(b.dataset.sellr??b.dataset.bulk);
  const match=it=>it.kind==='gear'&&it.rar===rar&&!it.unid;
  const locked=P.inv.filter(it=>match(it)&&it.lock).length;
  // Eski nadir satış yolu, satılan eşyanın tekrar işlenebildiği bir kart bırakıyordu.
  if(!locked){
   if(rar===2&&SEL?.src==='inv'&&P.inv.includes(SEL.it)&&match(SEL.it))SEL=null;
   return;
  }
  e.preventDefault();e.stopPropagation();
  let gold=0;
  const keep=P.inv.filter(it=>{
   if(it.lock||!match(it))return true;
   gold+=itemValue(it);return false;
  });
  if(keep.length!==P.inv.length){
   P.inv=keep;P.gold+=gold;SEL=null;
   if(rar!==2)sfx('gold');
   renderPanel();
  }
  const gain=gold?'+'+gold+T16(' altın · ',' gold · '):'';
  msg(gain+T16(locked+' kilitli eşya korundu',locked+' locked '+(locked===1?'item':'items')+' kept'));
 },true);
}
