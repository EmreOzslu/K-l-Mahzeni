export function patchAshPayoutCopy50(s){
 const once=(a,b)=>{if(s.split(a).length!==2)throw Error('Unexpected ash payout/copy anchor');s=s.replace(a,b);};
 once(` function ashCashOut(){
  if(!P||!(P.ash522>=3))return 0;
  const n=Math.min(10,P.ash522|0),gold=n*85+n*n*15,dm=n,rh=Math.floor(n/2),kr=n>=6?Math.floor((n-4)/2):0;`,
 ` function ashPayoutQuote(){
  if(!P||!(P.ash522>=3))return null;
  const n=Math.min(10,P.ash522|0);
  return {n,gold:n*85+n*n*15,dm:n,rh:Math.floor(n/2),kr:n>=6?Math.floor((n-4)/2):0};
 }
 function ashCashOut(){
  const quote=ashPayoutQuote();if(!quote)return 0;
  const {n,gold,dm,rh,kr}=quote;`);
 once("ASH,ashCount,ashCashOut,ashHud,onHitElem","ASH,ashCount,ashPayoutQuote,ashCashOut,ashHud,onHitElem");
 once("if(n>0)ASH.el.textContent=T16(`İniş Yükü ×${n} · +%${n*12} ganimet`,`Descent Load ×${n} · +${n*12}% loot`);",
      "if(n>0)ASH.el.textContent=T16(`İniş Yükü ×${n} · Nadir ganimet şansı`,`Descent Load ×${n} · Rarity bonus`);");
 once(" const streak=on267()&&DRN267.seri>=2?T16('Kaleye dönüş iniş serisini bitirir.','Returning ends your descent streak.'):'';\n return `<div class=\"cd\" data-ash-rest-choice18>",
 ` const streak=on267()&&DRN267.seri>=2?T16('Kaleye dönüş iniş serisini bitirir.','Returning ends your descent streak.'):'';
 const q=SLOP522.ashPayoutQuote();
 const payout=q?'<p data-ash-payout50>'+T16('Dönüşte Ocak ödülü: ','Hearth reward on return: ')+
  T16('Altın','Gold')+': +'+T16(gFmt11(q.gold),gFmt11(q.gold).replace(',','.'))+' · '+
  [{v:q.dm,label:T16('Demir Parçası','Iron Shard')},{v:q.rh,label:T16('Ruh Tozu','Soul Dust')},{v:q.kr,label:T16('Kor Özü','Ember Essence')}]
   .filter(m=>m.v>0).map(m=>'+'+m.v+' '+m.label).join(' · ')+'<br>'+
  T16('Dönüşte İniş Yükü sıfırlanır. İnişe devam edersen nadir ganimet şansı artar.','Returning spends your Descent Load. Keep descending to improve gear rarity odds.')+'</p>':'';
 return \`<div class="cd" data-ash-rest-choice18>`);
 once("${streak?`<p>${streak}</p>`:''}<button class=\"btn sm\" type=\"button\" data-ash-rest-retreat18>",
      "${streak?`<p>${streak}</p>`:''}${payout}<button class=\"btn sm\" type=\"button\" data-ash-rest-retreat18>");
 return s;
}
