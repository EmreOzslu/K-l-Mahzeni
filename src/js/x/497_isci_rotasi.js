/* 497 · Eşyayı inceleyene işçilik eşikleri ve kuşanılan parçayla görünüş kademesi.
   Rank, eşya seviyesi ve kuşanma kuralları oyunun kaynaklarından okunur. */
function gearJourney497(it,equipped){
 const isPart=o=>!!o&&o.kind==='gear'&&!o.unid&&['weapon','armor','helm'].includes(o.slot)&&Number.isFinite(o.il);
 if(!isPart(it))return null;
 const rank=rank424(it), worn=isPart(equipped)&&equipped.slot===it.slot&&it!==equipped?rank424(equipped):null;
 const compatible=worn!==null&&(!it.cls||it.cls===P.cls)&&(!equipped.cls||equipped.cls===P.cls);
 const key=trait424(it),oldKey=compatible?trait424(equipped):null;
 return {rank,worn,next:finish424[rank]??null,size:finish424.length,
  compare:compatible?{levels:[equipped.il,it.il],bonus:key&&key===oldKey?[bonus424(equipped),bonus424(it)]:null}:null};
}
function journeyHTML497(it,equipped){
 const s=gearJourney497(it,equipped);if(!s)return '';
 const tx=T16('İşçilik rotası','Craftsmanship track');
 const lvl=(n)=>T16('Eşya sv ','Item lv ')+n;
 const worn=s.worn===null?'':T16(' · Kuşanılı: ',' · Equipped: ')+s.worn+'/'+s.size;
 const note=s.next===null?T16('En yüksek işçilik.','Highest craftsmanship.'):T16('Sonraki basamak: ','Next tier: ')+lvl(s.next);
 const delta=(s.compare?s.compare.levels[1]-s.compare.levels[0]:0);
 const face=s.compare?'<div class="compare497"><b>'+T16('Kuşanılı → İncelenen','Equipped → Inspected')+'</b>'+
  '<span>'+lvl(s.compare.levels[0])+' → '+lvl(s.compare.levels[1])+(delta?' ('+(delta>0?'+':'')+delta+')':'')+'</span>'+
  '<span>'+T16('İşçilik kademesi: ','Craftsmanship tier: ')+s.worn+'/'+s.size+' → '+s.rank+'/'+s.size+'</span>'+
  (s.compare.bonus?'<span>'+T16('Aynı tür işçilik bonusu: ','Same craftsmanship bonus: ')+'+'+s.compare.bonus[0]+' → +'+s.compare.bonus[1]+'</span>':'')+'</div>':'';
 const steps=finish424.map((lv,i)=>'<span'+(i<s.rank?' class="met"':'')+(i+1===s.rank?' aria-current="step"':'')+'>'+lv+'</span>').join('');
 return '<details class="journey497"><summary>'+tx+' <b>'+s.rank+'/'+s.size+worn+'</b></summary>'+
  '<div class="steps497" aria-label="'+T16('Eşya seviyesi eşikleri','Item level thresholds')+'">'+steps+'</div>'+face+'<small>'+note+'</small>'+
  '<small>'+T16('Daha yüksek seviyeli parçalarda açılır; bu eşya kendiliğinden seviye almaz.','Higher-level gear unlocks further tiers; this item does not level up on its own.')+'</small></details>';
}
{
 const base=tipFull;
 tipFull=function(S){
  const out=base.apply(this,arguments),it=S?.it;
  if(P?.cls!=='sovalye'&&P?.cls!=='cadi')return out;
  if(it?.cls&&it.cls!==P.cls)return out;
  const h=journeyHTML497(it,P.eq?.[it?.slot]);
  if(!h)return out;
  const at=out.indexOf('<div class="acts">');
  return at<0?out+h:out.slice(0,at)+h+out.slice(at);
 };
}
