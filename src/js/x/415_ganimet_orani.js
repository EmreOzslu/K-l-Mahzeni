/* 415 · Standart patron/elit paketinde renk başına tek ortak karar.
   Çarpanlar bir öldürmede o renkten en az bir düşüş olasılığını ölçekler.
   İlk mahzen I: patron için 45.000 örnekte gözlenen tabana göre %30 / %11 / %3.
   Sonraki kademelerin miktar ve nadirlik zarları korunur; sabit tavan yok. */
const lootKeep415=(()=>{
 const boss=[1,.95,.30*45000/24090,.11*45000/16360,.03*45000/25346];
 const elite=[1,.95,.95,1,.30];
 let owner=null,active=null,seq=UID|0;
 // Bağımsız, alanlara ayrılmış karar: ana ganimet üretecinden yeni zar çekmez.
 function bucket(table){return {table,seed:seq=(seq+1)|0,seen:0,kept:0};}
 function eligible(e){
  return e&&!e.dead&&!e.summon&&!e.noDrop12&&!e.quest&&!e.bound&&!e.duel&&!e.gobLoot&&!e.w4gate&&!e.wboss&&!e.sea&&!e.heart;
 }
 const kill=killEnemy;
 killEnemy=function(e){
  const prev=owner,outer=active;
  owner=eligible(e)&&(e.boss||e.rar===2)?bucket(e.boss?boss:elite):null;active=null;
  try{return kill.apply(this,arguments);}finally{owner=prev;active=outer;}
 };
 const roll=dropLoot;
 dropLoot=function(x,z,rar,isBoss){
  const prev=active;
  // 3-argument elite rolls include the seasonal double roll. Explicit
  // (2,false) event/chest/duel rewards are not enemy packets.
  active=null;
  if(owner&&Z&&Z.kind!=='town'&&!guestNet()){
   if(isBoss&&rar===3&&owner.table===boss)active=owner;
   else if(rar===2&&arguments.length===3&&owner.table===elite)active=owner;
  }
  try{return roll.apply(this,arguments);}finally{active=prev;}
 };
 return function(it){
  const c=active,r=it?.rar;
  if(!c||it.kind!=='gear'||!(r>=1&&r<=4)||it.bound||it.quest||it.lock||it.shop47||it.myth||it.ilahi||it.divine||c.table[r]===1)return true;
  const bit=1<<r;
  if(!(c.seen&bit)){
   let v=c.seed^Math.imul(r,0x9e3779b9);
   v=Math.imul(v^(v>>>16),0x7feb352d);v=Math.imul(v^(v>>>15),0x846ca68b);v=(v^(v>>>16))>>>0;
   c.seen|=bit;if(v<c.table[r]*4294967296)c.kept|=bit;
  }
  return !!(c.kept&bit);
 };
})();
