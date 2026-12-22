/* 418 · Karakter başına etkin oyun süresi. Birikmiş zar yok: süre dolunca
   yalnız ilk doğal aday teslim edilebilir. İki renk birbirini sıfırlamaz. */
PERSIST.push('tempo418');
const CAD418=(()=>{
 const limit={3:7200,4:36000}, notices=new WeakMap(),minted=new WeakSet();
 // Yalnız yerel ekipman üreticilerinin verdiği yeni nesneler. Hediye,
 // yüklenen kayıt veya önceden sahip olunan bir parçayı kimlikten tahmin etme.
 function mark(it){if(it?.kind==='gear'&&(it.rar===3||it.rar===4))minted.add(it);return it;}
 const gear=makeGear,unique=makeUnique;
 makeGear=function(){return mark(gear.apply(this,arguments));};
 makeUnique=function(){return mark(unique.apply(this,arguments));};
 let player=null,lastAction=false,gap=0,held=false,contract=0;
 function clock(){
  let c=P.tempo418;
  if(!c||typeof c!=='object'||Array.isArray(c))c=P.tempo418={3:0,4:0};
  if(!Number.isFinite(c[3])||c[3]<0)c[3]=0;
  if(!Number.isFinite(c[4])||c[4]<0)c[4]=0;
  return c;
 }
 // Yükleme, doğuş, takvim ve pasif hasar hareket sayılmaz. Kısa aralar ancak
 // ikinci hareket gerçekten gelirse yazılır; bekleyerek veya yeniden açarak dolmaz.
 function engage(){if(P&&MODE==='play'&&!P.dead&&!document.hidden&&!PANEL&&!BOON_OPEN){if(player!==P){held=false;gap=0;player=P;}lastAction=true;}}
 function tick(dt){
  if(!P||P!==player||MODE!=='play'||document.hidden||P.dead||PANEL||BOON_OPEN||!(dt>0&&dt<=1)){
   player=P;lastAction=false;held=false;gap=0;return;
  }
  if(!lastAction&&!(P.moving>.1)){
   if(held&&(gap+=dt)>12){held=false;gap=0;}
   return;
  }
  const c=clock(),inc=dt+gap;lastAction=false;held=true;gap=0;
  c[3]=Math.min(limit[3],c[3]+inc);c[4]=Math.min(limit[4],c[4]+inc);
 }
 ON.add('skill',engage,0,'tempo418');ON.add('roll',engage,0,'tempo418');XTICK.push(tick);
 function ready(r){return !!P&&clock()[r]>=limit[r]-1e-7&&!(r===3&&Z?.reward==='item');}
 function spend(r){clock()[r]=0;save();}
 function target(it){return it?.kind==='gear'&&(it.rar===3||it.rar===4)&&minted.has(it)&&!it.quest&&!it.lock&&!it.shop47;}
 // Satın alma, oyuncu hediyesi ve açıkça belirtilen tek seferlik görev. 'bound'
 // tek başına yeterli değil: Bekçi ve Mühürlü sandıkları da bu alanı kullanıyor.
 function fixed(it,x,z,placeNow=false){contract++;try{return placeNow?dropMilestone469(it,x,z):dropItem(it,x,z);}finally{contract--;}}
 function announce(it,x,z,fn){notices.set(it,fn);return dropItem(it,x,z);}
 function emit(fn,it,x,z,paid=contract>0){
  if(!target(it)||paid)return fn(it,x,z);
  if(!Z||!ready(it.rar))return;
  const ground=Z.ground,n=ground.length;
  const out=fn(it,x,z);
  if(ground.length>n&&ground[n]?.it===it){
   spend(it.rar);const notify=notices.get(it);if(notify)notify();
  }
  return out;
 }
 function later(fn,it,x,z){
  const paid=contract>0,owner=P,zone=Z,source=wardenDropOrigin08;
  return ()=>{if(!paid&&target(it)&&(P!==owner||Z!==zone))return;
   return source?withWardenDropOrigin08(source,()=>emit(fn,it,x,z,paid)):emit(fn,it,x,z,paid);};
 }
 return {ready,emit,later,fixed,announce};
})();
