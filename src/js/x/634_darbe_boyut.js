/* Düşman tepkisinde root/body ölçeği dövüşe ait kalır; yalnız eski sıkışma zamanlayıcısı atlanır. */
(()=>{
 const hit=dealHit;
 dealHit=function(e){
  const result=hit.apply(this,arguments);
  // 07_combat ve 60_final aynı sayacı farklı hızlarda tüketiyordu. 60_final önce bitirirse
  // 07'nin root ölçeği geri yazılmıyordu; ayrıca önbellek gerçek boss evresini ezebiliyordu.
  if(e&&e.sq)e.sq=0;
  return result;
 };
})();
