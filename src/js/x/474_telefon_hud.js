/* Eski telefon kayıtlarının piksel kaymaları eski yerleşime aittir.
   Yeni düzen aynı sürükleme aracını ve aynı geçerli ayarları kullanır. */
{
 const ids=['s0','s1','s2','s3','s4','sR','sT'];
 if(!Array.isArray(SET.btn474legacy)){
  const old=SET.btn77m||{};
  SET.btn474legacy=ids.filter(id=>Array.isArray(old[id]));
  saveSet();
 }
 const apply=btApply77;
 btApply77=function(){
  const out=apply.apply(this,arguments);
  for(const id of ids)document.getElementById(id)?.classList.toggle('custom474',SET.btn474legacy.includes(id)&&!!SET.btn77m?.[id]);
  if(KUY146.shown)placeCtx146();
  return out;
 };
 // Let the existing editor save deltas; only reset the legacy baseline marker.
 document.addEventListener('click',e=>{
  if(mode430()==='m'&&e.target.closest?.('[data-bt77="reset"]'))SET.btn474legacy=[];
 },true);
 document.addEventListener('pointerup',()=>{
  if(mode430()==='m'&&BT77.drag)queueMicrotask(btApply77);
 },true);
}
